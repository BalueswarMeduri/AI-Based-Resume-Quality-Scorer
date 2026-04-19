import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a resume file first.');
      return;
    }

    const formData = new FormData();
    // Appending text fields like userId BEFORE the file ensures multer processes it correctly into req.body
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.id) {
      formData.append('userId', user.id);
    }
    
    formData.append('resume', file);

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.data.cached) {
        toast.success('Instant Score! Found in cache.');
        navigate(`/results/${response.data.fileHash || response.data.score.fileHash}`);
      } else {
        toast.success(response.data.message || 'File uploaded! Parsing started.');
        // Wait a few seconds for processing then navigate
        setTimeout(() => {
            navigate(`/results/${response.data.fileHash}`);
        }, 3000);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-[60px] px-5 min-h-[calc(100vh-80px)] bg-secondary">
      <motion.div 
        className="w-full max-w-[600px] bg-black px-[40px] py-[50px] rounded-[24px] border border-border flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-[2.2rem] font-semibold tracking-[-1px] mb-3 text-white">Upload Resume</h2>
        <p className="text-muted text-center mb-8">Securely upload your resume (PDF or DOCX) for deep AI analysis.</p>
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept=".pdf,.doc,.docx" 
          className="hidden" 
        />

        <div 
          onClick={() => fileInputRef.current.click()}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`w-full h-[200px] border-2 border-dashed ${file ? 'border-white bg-white/5' : 'border-[#333]'} rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-white transition-colors duration-300`}
        >
          {file ? (
            <p className="text-white font-medium">{file.name}</p>
          ) : (
            <p className="text-[#888] font-medium">Drag & Drop or Click to Select</p>
          )}
        </div>
        
        <button 
          onClick={handleUpload}
          disabled={loading || !file}
          className="btn-solid w-full mt-6 py-4 disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Analyze Resume'}
        </button>
      </motion.div>
    </div>
  );
};

export default UploadPage;
