import pika
import json
import os
import sys

# Attempt to load spacy
try:
    import spacy
    try:
        nlp = spacy.load("en_core_web_sm")
    except OSError:
        import spacy.cli
        spacy.cli.download("en_core_web_sm")
        nlp = spacy.load("en_core_web_sm")
except ImportError:
    print("spaCy is not installed. Run: pip install spacy")
    sys.exit(1)

import PyPDF2
from docx import Document

RABBITMQ_URL = os.environ.get('RABBITMQ_URL', 'amqp://localhost')

def extract_text_from_pdf(pdf_path):
    text = ""
    try:
        with open(pdf_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
    except Exception as e:
        print(f"Error reading PDF: {e}")
    return text

def extract_text_from_docx(docx_path):
    text = ""
    try:
        doc = Document(docx_path)
        for para in doc.paragraphs:
            text += para.text + "\n"
    except Exception as e:
        print(f"Error reading DOCX: {e}")
    return text
    
def parse_resume(text):
    # Basic Spacy extraction for mockup
    doc = nlp(text)
    
    # Extract entities
    entities = [{"text": ent.text, "label": ent.label_} for ent in doc.ents]
    
    # Mock structured JSON grouping
    parsed_data = {
        "raw_text": text[:5000],  # trim for safety if extremely large
        "entities": entities
    }
    return parsed_data

def callback(ch, method, properties, body):
    try:
        job = json.loads(body)
        print(f"\n[*] Received parsing job for fileHash: {job.get('fileHash')}")
        
        file_path = job.get('localPath')
        if not file_path or not os.path.exists(file_path):
            print(f"[-] File not found: {file_path}")
            ch.basic_ack(delivery_tag=method.delivery_tag)
            return
            
        mimetype = job.get('mimetype', '')
        print(f"[*] Extracting text from {file_path}...")
        
        # Extract text
        if 'pdf' in mimetype or file_path.endswith('.pdf'):
            text = extract_text_from_pdf(file_path)
        elif 'word' in mimetype or file_path.endswith('.docx'):
            text = extract_text_from_docx(file_path)
        else:
            text = "Unsupported file format."
            
        print(f"[*] Extracted {len(text)} characters. Running spaCy NER...")
        
        # Parse it
        parsed_data = parse_resume(text)
        
        # Forward to scoring queue
        score_payload = {
            "fileHash": job.get('fileHash'),
            "userId": job.get('userId'),
            "parsedData": parsed_data
        }
        
        ch.basic_publish(
            exchange='',
            routing_key='score.queue',
            body=json.dumps(score_payload)
        )
        print(f"[x] Successfully parsed and sent structured JSON to score.queue")
        
    except Exception as e:
        print(f"[!] Error processing message: {e}")
    
    # Always ack so it doesn't get stuck infinitely in queue if it crashes
    ch.basic_ack(delivery_tag=method.delivery_tag)

def main():
    connection = pika.BlockingConnection(pika.URLParameters(RABBITMQ_URL))
    channel = connection.channel()
    
    # Ensure both queues exist
    channel.queue_declare(queue='parse.queue', durable=True)
    channel.queue_declare(queue='score.queue', durable=True)
    
    # Setting prefetch count to 1 ensures that RabbitMQ doesn't give more than one message to a worker at a time.
    channel.basic_qos(prefetch_count=1)
    
    channel.basic_consume(queue='parse.queue', on_message_callback=callback)
    
    print(' [*] ParsingService started.')
    print(' [*] Waiting for messages on parse.queue. To exit press CTRL+C')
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
