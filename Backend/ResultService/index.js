require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const redis = require('redis');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {})
.then(() => console.log('ResultService: Connected to MongoDB'))
.catch(err => console.error('ResultService: MongoDB error:', err));

// Redis connection - using similar setup to UploadService
const redisClient = redis.createClient({
    socket: {
        host: process.env.REDIS_HOST || 'localhost',
        port: process.env.REDIS_PORT || 6379 
    }
});
redisClient.on('error', (err) => console.error('ResultService Redis Error:', err.message));
redisClient.connect().then(() => console.log('ResultService: Connected to Redis')).catch(e => console.error('Redis connection failed', e));

const ResultSchema = new mongoose.Schema({
    fileHash: String,
    userId: String,
    score: Number,
    ats_feedback: [String],
    ai_summary: String
}, { collection: 'results', timestamps: true });

const Result = mongoose.model('Result', ResultSchema);

app.get('/user/:userId', async (req, res) => {
    try {
        const results = await Result.find({ userId: req.params.userId }).sort({ createdAt: 1 });
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

app.get('/:hash', async (req, res) => {
    const { hash } = req.params;
    try {
        // 1. Try Redis first
        const cachedData = await redisClient.get(`score:${hash}`);
        if (cachedData) {
            const parsed = JSON.parse(cachedData);
            return res.json({ 
                ...parsed, 
                ats_feedback: parsed.feedback || [], 
                ai_summary: "Retrieving detailed AI advice from database...", 
                is_cached: true 
            });
        }

        // 2. Try MongoDB
        const result = await Result.findOne({ fileHash: hash });
        if (!result) return res.status(404).json({ message: "Result not found" });
        
        res.json({ ...result.toObject(), is_cached: false });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

const PORT = process.env.PORT || 5004;
app.listen(PORT, () => {
    console.log(`ResultService running on port ${PORT}`);
});
