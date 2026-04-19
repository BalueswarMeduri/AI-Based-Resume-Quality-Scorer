require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {})
.then(() => console.log('AuthService: Connected to MongoDB'))
.catch(err => console.error('AuthService: MongoDB connection error:', err));

// Routes
app.use('/', authRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`AuthService running on port ${PORT}`);
});
