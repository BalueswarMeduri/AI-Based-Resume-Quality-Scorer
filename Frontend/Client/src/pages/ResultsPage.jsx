import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

const ResultsPage = () => {
  const { hash } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/results/${hash}`);
        setResult(response.data);
      } catch (err) {
        console.error(err);
        // If not found yet, maybe it's still processing
        if (err.response?.status === 404) {
             // We could poll here, but for now just show error
             toast.error("Result still processing... please wait a few seconds and refresh.");
        } else {
            toast.error("Failed to load results.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [hash]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-80px)] bg-primary">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-white"></div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col justify-center items-center h-[calc(100vh-80px)] bg-primary text-white">
        <h2 className="text-2xl mb-4">No report found yet.</h2>
        <p className="text-muted mb-8 text-center px-5">Your resume might still be in the AI analysis pipeline.<br/>Try refreshing in a few moments.</p>
        <button onClick={() => window.location.reload()} className="btn-solid">Refresh Page</button>
      </div>
    );
  }

  return (
    <div className="py-[60px] px-[5%] max-w-[1000px] mx-auto min-h-screen bg-primary text-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        {/* {result.is_cached && (
            <div className="absolute top-[-30px] right-0 bg-white/10 border border-white/20 text-[10px] py-1 px-3 rounded-full flex items-center gap-2 text-white/60">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                FETCHED FROM REDIS CACHE
            </div>
        )} */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
            <div>
                <h1 className="text-[3rem] font-bold tracking-tight mb-2"><span className="text-gradient">Analysis Complete.</span></h1>
                <p className="text-[#888] text-lg">Detailed ATS & AI feedback report for your resume.</p>
            </div>
            <div className="relative flex items-center justify-center w-[150px] h-[150px]">
                <svg className="w-full h-full transform -rotate-90">
                    <circle 
                        cx="75" cy="75" r="65" 
                        stroke="#222" strokeWidth="8" fill="transparent" 
                    />
                    <motion.circle 
                        cx="75" cy="75" r="65" 
                        stroke="white" strokeWidth="8" fill="transparent"
                        strokeDasharray="408"
                        initial={{ strokeDashoffset: 408 }}
                        animate={{ strokeDashoffset: 408 - (408 * result.score) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-bold">{result.score}</span>
                    <span className="text-xs text-[#888] uppercase tracking-widest font-bold">ATS Score</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="p-8 bg-black border border-border rounded-3xl">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    ATS Structural Feedback
                </h3>
                <ul className="space-y-4">
                    {result.ats_feedback.map((item, idx) => (
                        <li key={idx} className="flex gap-3 text-[#ccc] text-sm leading-relaxed">
                            <span className="text-white mt-1">•</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="p-8 bg-black border border-border rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[100px] pointer-events-none group-hover:bg-white/10 transition-colors duration-500"></div>
                
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-white tracking-tight">AI Executive Summary</h3>
                        <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Deep Analysis Engine</p>
                    </div>
                </div>

                <div className="relative z-10">
                    <p className="text-[#ccc] text-md leading-[1.8] font-light">
                        <span className="text-white font-semibold">Executive Summary: </span>
                        {result.ai_summary.replace("Executive Summary:", "").replace("Executive Summary", "").trim()}
                    </p>
                </div>

                <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-[10px] font-bold">AI</div>
                        <span className="text-xs text-[#555] italic">Llama-3-Analysis-Engine</span>
                    </div>
                    <div className="flex gap-1">
                        {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20"></div>)}
                    </div>
                </div>
            </div>
        </div>

        <div className="text-center">
             <Link to="/upload" className="btn-outline px-10 py-4 opacity-50 hover:opacity-100 transition-opacity">
                Upload Another Resume
             </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultsPage;
