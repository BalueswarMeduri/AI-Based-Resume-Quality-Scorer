import pika
import json
import os
from pymongo import MongoClient
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

# MongoDB setup
client = MongoClient(os.getenv('MONGO_URI'))
db = client['AI-Resume']
results_collection = db['results']

# Groq setup (Using OpenAI SDK with Groq base_url)
groq_client = OpenAI(
    api_key=os.getenv('GROQ_API_KEY'),
    base_url=os.getenv('GROQ_BASE_URL', 'https://api.groq.com/openai/v1')
)

RABBITMQ_URL = os.getenv('RABBITMQ_URL', 'amqp://localhost')

def get_ai_feedback(score, feedback_list):
    try:
        prompt = f"""
        A candidate's resume received an ATS score of {score}/100.
        Specific feedback points: {', '.join(feedback_list)}
        
        Please provide a professional, constructive, and detailed executive summary (max 150 words) 
        on how they can improve their resume for better ATS performance and recruiter visibility.
        """
        
        response = groq_client.chat.completions.create(
            model="llama-3.3-70b-versatile", # High quality Llama 3 model on Groq
            messages=[
                {"role": "system", "content": "You are an expert career coach and ATS optimization specialist."},
                {"role": "user", "content": prompt}
            ]
        )
        return response.choices[0].message.content
    except Exception as e:
        print(f"!!! GROQ API ERROR: {e}")
        return "AI Feedback currently unavailable. Please check your GROQ_API_KEY in the FeedbackService/.env file."

def callback(ch, method, properties, body):
    try:
        data = json.loads(body)
        print(f"\n[*] Received feedback job for fileHash: {data.get('fileHash')}")
        
        # Get detailed AI feedback from Groq
        ai_summary = get_ai_feedback(data['score'], data['feedback'])
        
        # Combine everything
        from datetime import datetime, timezone
        final_result = {
            "fileHash": data['fileHash'],
            "userId": data['userId'],
            "score": data['score'],
            "ats_feedback": data['feedback'],
            "ai_summary": ai_summary,
            "processed_at": "worker",
            "createdAt": datetime.now(timezone.utc).isoformat()
        }
        
        # Save to MongoDB
        results_collection.update_one(
            {"fileHash": data['fileHash']},
            {"$set": final_result},
            upsert=True
        )
        print(f"[x] Successfully saved final report (via Groq) to MongoDB")
        
    except Exception as e:
        print(f"[!] Error in FeedbackService: {e}")
        
    ch.basic_ack(delivery_tag=method.delivery_tag)

def main():
    connection = pika.BlockingConnection(pika.URLParameters(RABBITMQ_URL))
    channel = connection.channel()
    
    channel.queue_declare(queue='feedback.queue', durable=True)
    channel.basic_qos(prefetch_count=1)
    channel.basic_consume(queue='feedback.queue', on_message_callback=callback)
    
    print(' [*] FeedbackService (Groq/Llama3) started.')
    print(' [*] Waiting for messages on feedback.queue. To exit press CTRL+C')
    channel.start_consuming()

if __name__ == '__main__':
    main()
