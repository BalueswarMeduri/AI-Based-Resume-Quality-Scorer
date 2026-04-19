import pika
import json
import os
import sys
import redis
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

REDIS_PASSWORD = os.environ.get('REDIS_PASSWORD')
REDIS_HOST = os.environ.get('REDIS_HOST', 'localhost')
REDIS_PORT = os.environ.get('REDIS_PORT', 6379)

redis_args = {
    "host": REDIS_HOST,
    "port": REDIS_PORT,
    "decode_responses": True
}
if REDIS_PASSWORD and REDIS_PASSWORD != '':
    redis_args["password"] = REDIS_PASSWORD

try:
    redis_client = redis.Redis(**redis_args)
    redis_client.ping()
    print("ScoringService: Connected to Redis")
except Exception as e:
    print(f"ScoringService: Redis connection failed: {e}")
    redis_client = None

RABBITMQ_URL = os.environ.get('RABBITMQ_URL', 'amqp://localhost')

IDEAL_CORPUS = """
python javascript react node sql aws docker kubernetes microservices 
leadership management developed engineered spearheaded optimized scaled 
agile scrum ci/cd testing communication teamwork problem-solving scalable
architecture backend frontend datastructures algorithms git
"""

def calculate_ats_score(parsed_data):
    raw_text = parsed_data.get('raw_text', '').lower()
    entities = parsed_data.get('entities', [])
    
    score = 0
    feedback = []
    
    if len(raw_text) < 100:
        feedback.append("Resume is too short to effectively pass ATS algorithms.")
        return 20, feedback
        
    try:
        vectorizer = TfidfVectorizer(stop_words='english')
        tfidf_matrix = vectorizer.fit_transform([IDEAL_CORPUS, raw_text])
        similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
        
        keyword_score = min(similarity * 300, 40)
        score += keyword_score
        
        if keyword_score < 15:
            feedback.append("Low keyword match. Consider adding more industry-standard technical keywords (e.g., Cloud, DB, Frameworks).")
        else:
            feedback.append("Excellent keyword alignment with industry standards and tech stacks.")
            
    except Exception as e:
        print(f"Error in TF-IDF: {e}")
        
    words = raw_text.split()
    if 300 <= len(words) <= 1000:
        score += 15
        feedback.append("Resume length is optimal.")
    else:
        score += 5
        feedback.append("Resume length is either too sparse or overly verbose. Aim for 300-1000 highly targeted words.")
        
    strong_verbs = ["led", "developed", "managed", "designed", "optimized", "increased", "reduced", "spearheaded", "created", "architected"]
    verb_count = sum(1 for verb in strong_verbs if verb in raw_text)
    
    verb_score = min(verb_count * 5, 25)
    score += verb_score
    if verb_score < 15:
        feedback.append("Lacking strong action verbs. Swap weak phrasing for high-impact verbs (e.g., 'Optimized', 'Spearheaded').")
    else:
        feedback.append("Strong usage of action verbs naturally conveying leadership, ownership, and execution.")
        
    org_count = sum(1 for e in entities if e.get('label') == 'ORG')
    date_count = sum(1 for e in entities if e.get('label') == 'DATE')
    
    if org_count > 0 and date_count > 0:
        score += 20
        feedback.append("Clear employment history detected (ATS cleanly parsed Company Names and Dates).")
    else:
        score += 5
        feedback.append("ATS struggled to cleanly parse previous Organizations or Employment Dates into structured columns.")
        
    final_score = int(min(score, 100))
    final_score = max(final_score, 35)
    
    return final_score, feedback

def callback(ch, method, properties, body):
    try:
        data = json.loads(body)
        fileHash = data.get('fileHash')
        userId = data.get('userId')
        parsedData = data.get('parsedData', {})
        
        print(f"\n[*] Received scoring job for fileHash: {fileHash}")
        
        final_score, feedback = calculate_ats_score(parsedData)
        
        score_result = {
            "fileHash": fileHash,
            "userId": userId,
            "score": final_score,
            "feedback": feedback
        }
        
        print(f"[*] Computed ATS Score: {final_score}/100")
        
        if redis_client:
            redis_client.setex(f"score:{fileHash}", 86400, json.dumps(score_result))
            print(f"[*] Saved Score to Redis cache")
        
        ch.basic_publish(
            exchange='',
            routing_key='feedback.queue',
            body=json.dumps(score_result)
        )
        print(f"[x] Forwarded Score to feedback.queue")
        
    except Exception as e:
        print(f"[!] Error processing score: {e}")
        
    ch.basic_ack(delivery_tag=method.delivery_tag)

def main():
    connection = pika.BlockingConnection(pika.URLParameters(RABBITMQ_URL))
    channel = connection.channel()
    
    channel.queue_declare(queue='score.queue', durable=True)
    channel.queue_declare(queue='feedback.queue', durable=True)
    
    channel.basic_qos(prefetch_count=1)
    channel.basic_consume(queue='score.queue', on_message_callback=callback)
    
    print(' [*] ScoringService started.')
    print(' [*] Waiting for parsed JSON messages on score.queue. To exit press CTRL+C')
    channel.start_consuming()

if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        print('Interrupted')
        try:
            sys.exit(0)
        except SystemExit:
            pass
