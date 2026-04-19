import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    toast.success('Logged out successfully');
    navigate('/');
    // Optional: force a refresh if absolutely needed
    // window.location.reload();
  };

  return (
    <motion.nav 
      initial={{ y: -100 }} 
      animate={{ y: 0 }} 
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full h-[80px] flex justify-between items-center px-[5%] bg-black/85 backdrop-blur-md border-b border-border z-50"
    >
      <div className="text-[1.5rem] font-bold tracking-tight">
        <Link to="/"><h3>AI.Scorer</h3></Link>
      </div>
      <div className="flex items-center gap-[30px]">
        <Link to="/" className="font-medium text-[#ccc] hover:text-white transition-colors duration-200">Home</Link>
        <a href="#features" className="font-medium text-[#ccc] hover:text-white transition-colors duration-200">Features</a>
        <a href="#how-it-works" className="font-medium text-[#ccc] hover:text-white transition-colors duration-200">How it works</a>
        {token && <Link to="/profile" className="font-medium text-[#ccc] hover:text-white transition-colors duration-200">My Profile</Link>}
      </div>
      <div className="flex gap-[15px]">
        {token ? (
          <button onClick={handleLogout} className="btn-outline text-white hover:border-white">
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="btn-outline">Log in</Link>
            <Link to="/register" className="btn-solid">Sign up</Link>
          </>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
