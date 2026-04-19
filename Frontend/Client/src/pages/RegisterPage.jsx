import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ 
    name: '', email: '', mobile: '', password: '' 
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.mobile || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', formData);
      toast.success(response.data.message || "Registration successful!");
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-[60px] px-5 min-h-[calc(100vh-80px)] bg-secondary">
      <motion.div 
        className="w-full max-w-[460px] bg-black px-[40px] py-[50px] rounded-[24px] border border-border shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-[40px]">
          <h2 className="text-[2.2rem] font-semibold tracking-[-1px] mb-3 text-white">Create an account</h2>
          <p className="text-muted">Start scoring your resumes with AI today.</p>
        </div>
        
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="text-left">
            <label className="block text-[0.95rem] font-medium mb-2 text-[#ddd]" htmlFor="name">Full Name</label>
            <input 
              className="w-full px-4 py-3.5 rounded-xl border border-border bg-secondary text-white font-sans text-base transition-all duration-200 focus:outline-none focus:border-white focus:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
              type="text" 
              id="name" 
              name="name" 
              placeholder="John Doe" 
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="text-left">
            <label className="block text-[0.95rem] font-medium mb-2 text-[#ddd]" htmlFor="email">Email address</label>
            <input 
              className="w-full px-4 py-3.5 rounded-xl border border-border bg-secondary text-white font-sans text-base transition-all duration-200 focus:outline-none focus:border-white focus:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
              type="email" 
              id="email" 
              name="email" 
              placeholder="you@example.com" 
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="text-left">
            <label className="block text-[0.95rem] font-medium mb-2 text-[#ddd]" htmlFor="mobile">Mobile Number</label>
            <input 
              className="w-full px-4 py-3.5 rounded-xl border border-border bg-secondary text-white font-sans text-base transition-all duration-200 focus:outline-none focus:border-white focus:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
              type="tel" 
              id="mobile" 
              name="mobile" 
              placeholder="+1 (555) 000-0000" 
              value={formData.mobile}
              onChange={handleChange}
            />
          </div>
          
          <div className="text-left">
            <label className="block text-[0.95rem] font-medium mb-2 text-[#ddd]" htmlFor="password">Password</label>
            <input 
              className="w-full px-4 py-3.5 rounded-xl border border-border bg-secondary text-white font-sans text-base transition-all duration-200 focus:outline-none focus:border-white focus:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
              type="password" 
              id="password" 
              name="password" 
              placeholder="Create a secure password" 
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          
          <motion.button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 mt-2.5 text-[1.05rem] rounded-xl bg-white text-black font-semibold hover:bg-[#e0e0e0] transition-colors disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? "Creating account..." : "Create account"}
          </motion.button>
        </form>

        <div className="text-center mt-6 text-[0.95rem] text-muted">
          <p>Already have an account? <Link to="/login" className="font-semibold text-white">Log in</Link></p>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
