require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use(cors());

const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:5001';
const UPLOAD_SERVICE_URL = process.env.UPLOAD_SERVICE_URL || 'http://localhost:5002';
const RESULT_SERVICE_URL = process.env.RESULT_SERVICE_URL || 'http://localhost:5004';

app.use('/api/auth', createProxyMiddleware({ 
  target: AUTH_SERVICE_URL, 
  changeOrigin: true,
  pathRewrite: { '^/api/auth': '' }
}));

app.use('/api/upload', createProxyMiddleware({ 
  target: UPLOAD_SERVICE_URL, 
  changeOrigin: true,
  pathRewrite: { '^/api/upload': '' }
}));

app.use('/api/results', createProxyMiddleware({ 
  target: RESULT_SERVICE_URL, 
  changeOrigin: true,
  pathRewrite: { '^/api/results': '' }
}));

app.get('/', (req, res) => {
  res.send('API Gateway is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`API Gateway is running on port ${PORT}`);
});
