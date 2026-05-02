# AI-Based Resume ATS Scorer

An intelligent, microservice-based web application that analyzes and scores user resumes against industry-standard Application Tracking Systems (ATS) criteria. It extracts textual data, calculates mathematical cosine-similarity scores using Machine Learning (`TF-IDF`), and utilizes a modern LLM (Groq Llama 3) to generate comprehensive improvement feedback.

![Microservices Architecture](https://img.shields.io/badge/Architecture-Microservices-blue)
![React](https://img.shields.io/badge/Frontend-React.js-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/ML-Python-3776AB?logo=python&logoColor=white)
![Docker](https://img.shields.io/badge/Containerization-Docker-2496ED?logo=docker&logoColor=white)

---

## 🏗️ System Architecture

This project strictly follows a **Microservices Architecture** to completely decouple the fast HTTP I/O requests from the heavy Machine Learning background tasks, offering substantial performance and fault-tolerance boosts over traditional monoliths. 

### The Services Setup
1. **API Gateway (Node.js)** - Single unified entry point handling reverse-proxy logic bridging Frontend requests to independent backend port clusters.
2. **Auth Service (Node.js)** - Secures routes utilizing JWT and hashes passwords using `bcrypt`.
3. **Upload Service (Node.js)** - Secure file handler applying SHA-256 caching strategies to drop physical payloads to a Shared Docker volume securely. 
4. **Result Service (Node.js)** - Fast query API endpoint utilized by React dashboards to paint historical timeline metrics graphs.
5. **Parsing Service (Python)** - A worker queue interpreting `PyPDF2` unstructured texts and pulling Name Entity Recognition (NER) models via `spaCy`.
6. **Scoring Service (Python)** - Pure statistical math microservice generating `scikit-learn` `TF-IDF` vectors parsing keyword matches.
7. **Feedback Service (Python)** - External LLM query constructor converting low numeric metrics into digestible, human-readable improvement phrasing.

### The Pipeline 
* **Caching & Deduplication:** Redis is aggressively placed right after the Upload handler. If a file is recognized by its SHA-256 byte payload, the request completely bypasses the Python infrastructure natively rendering `O(1)` query speeds.
* **Message Broker queuing:** All microservices run completely asynchronously utilizing `RabbitMQ (AMQP)` preventing Node HTTP timeouts when analyzing 100+ PDF data structures concurrently.

---

## 🚀 Running the Project (Docker)

The entirety of the platform is containerized using `docker-compose`. All dependencies (`spaCy` ML models, internal `vite` builds, `nginx` static file serving logic) are handled inside explicit `Dockerfile` parameters. 

### 1. Requirements
* Docker Desktop installed and running.
* You need valid `.env` environments set across the backend paths. (MongoDB connection URIs, Groq API Secrets).

### 2. Execution
Close any currently running terminal Node/Python commands locking their designated explicit localhost ports, open your root directory and run:

```bash
docker-compose up --build -d
```

### 3. Usage
Once the orchestrated 8+ containers assert healthy `depends_on` hooks:
- Visit your frontend client at **http://localhost:3000**
- View the unified backend API Gateway correctly listening at **http://localhost:5000**

---

## ⚙️ Tech Stack Breakdown

* **Frontend:** React, Vite, TailwindCSS, Recharts (Data Visualization). Served by **Nginx (Alpine)**.
* **Core APIs:** Node.js, Express, Mongoose (MongoDB).
* **Machine Learning & Queuing:** Python 3.11, Pika (RabbitMQ), Scikit-Learn, PyPDF2, SpaCy.
* **Infrastructure:** RabbitMQ Broker, Ultrafast Redis Cache Instances. 

---

## 💡 Highlight Features

* **Instant Deduplication Routing:** Avoids AI server degradation dynamically caching identical hashed inputs.
* **Smart File Stream Catching:** Implementing `Multer` effectively chunking unidentifiable browser blobs. 
* **Fluid Chart Timelines:** Graceful historical query fetching preventing NaN/Invalid Time mathematical errors.
* **LLM Prompts:** Zero algorithmic templating. Every feedback sentence generated on ATS outputs is explicitly unique via `Llama-3`.

## Demo Video Link:   

https://drive.google.com/file/d/1gGuutypzm5LFcIEmB61E1rhzP7wOXblN/view?usp=drive_link 

 

## Code Review Link :  

https://drive.google.com/file/d/1f-UAb2qLxn48uCpZ2mqReCbrXFWbN25C/view?usp=drive_link 

  
