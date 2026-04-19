const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const amqp = require('amqplib');
const redis = require('redis');

const redisOptions = {
    socket: {
        host: process.env.REDIS_HOST || 'localhost',
        port: process.env.REDIS_PORT || 6379 
    }
};

// Only append password if it exists and we're not hitting default localhost without a real setup
if (process.env.REDIS_PASSWORD && process.env.REDIS_PASSWORD !== '') {
    redisOptions.password = process.env.REDIS_PASSWORD;
}

const redisClient = redis.createClient(redisOptions);

redisClient.on('error', (err) => console.error('UploadService Redis Error:', err.message));

(async () => {
    try {
        await redisClient.connect();
        console.log('UploadService: Connected to Redis');
    } catch(e) {
        console.error('UploadService: Redis connection failed:', e);
    }
})();

async function publishToQueue(queueName, data) {
    try {
        const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');
        const channel = await connection.createChannel();
        await channel.assertQueue(queueName, { durable: true });
        
        channel.sendToQueue(queueName, Buffer.from(JSON.stringify(data)));
        console.log(`[x] Sent to ${queueName}`);
        
        setTimeout(() => { connection.close(); }, 500);
    } catch (err) {
        console.error("RabbitMQ publish error:", err);
    }
}

exports.uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const fileBuffer = fs.readFileSync(req.file.path);
        const hashSum = crypto.createHash('sha256');
        hashSum.update(fileBuffer);
        const fileHash = hashSum.digest('hex');

        let cachedScore = null;
        try {
             cachedScore = await redisClient.get(`score:${fileHash}`);
        } catch (redisErr) {
             console.error("Redis get failed (maybe not connected?)", redisErr);
        }
        
        if (cachedScore) {
            fs.unlinkSync(req.file.path);
            return res.status(200).json({ 
                message: "Resume score fetched from cache", 
                score: JSON.parse(cachedScore),
                cached: true
            });
        }

        const userId = req.body.userId || 'anonymous'; 
        const jobPayload = {
            fileHash: fileHash,
            localPath: path.resolve(req.file.path),
            userId: userId,
            mimetype: req.file.mimetype,
            originalName: req.file.originalname
        };

        await publishToQueue('parse.queue', jobPayload);

        res.status(202).json({
            message: "Resume successfully uploaded. Analysis job queued.",
            fileHash: fileHash,
            queued: true
        });

    } catch (error) {
        console.error("Upload error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};
