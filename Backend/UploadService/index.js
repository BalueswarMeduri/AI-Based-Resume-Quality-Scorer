require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const uploadRoutes = require('./routes/uploadRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Ensure uploads folder exists so multer doesn't crash
const uploadsDir = './uploads';
if (!fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir);
}

// Routes mapped to root since gateway strips /api/upload
app.use('/', uploadRoutes);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
    console.log(`UploadService is running on port ${PORT}`);
});
