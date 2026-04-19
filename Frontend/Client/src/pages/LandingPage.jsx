import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <>
      <motion.section 
        className="flex flex-col items-center text-center py-[100px] px-[5%] max-w-[900px] mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[800px] max-h-[800px] bg-glow-gradient z-[-1] pointer-events-none"></div>
        <motion.div variants={itemVariants} className="border border-white/10 px-4 py-2 rounded-full text-[0.85rem] font-medium mb-[10px] bg-white/5 backdrop-blur-md inline-block text-[#ccc]">
          ✨ The Ultimate AI Resume Screener
        </motion.div>
        <motion.h1 variants={itemVariants} className="text-[4.5rem] leading-[1.1] font-semibold tracking-[-2.5px] mb-6">
          <span className="text-gradient">Score your resume.</span><br/>Land your dream job.
        </motion.h1>
        <motion.p variants={itemVariants} className="text-[1.25rem] text-[#aaa] leading-[1.6] max-w-[600px] mb-10">
          Upload your resume and get instant, actionable feedback based on AI analysis. We evaluate ATS formatting, keyword matching, and experience depth against millions of job descriptions.
        </motion.p>
        <motion.div variants={itemVariants} className="flex gap-4">
          <Link 
            to={localStorage.getItem('token') ? "/upload" : "/register"} 
            className="btn-solid px-10 py-4 text-[1.1rem]"
          >
            {localStorage.getItem('token') ? "Go to Dashboard" : "Get Started Free"}
          </Link>
          <Link to={localStorage.getItem('token') ? "/profile" : "/login"} className="btn-outline px-10 py-4 text-[1.1rem] hover:bg-white/10">
            View Analysis
          </Link>
        </motion.div>
      </motion.section>

      <section className="py-[140px] px-[5%] bg-black text-white relative overflow-hidden" id="features">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,rgba(0,0,0,0)_70%)] pointer-events-none"></div>
        
        <motion.div 
          className="text-center mb-20 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[3rem] font-medium tracking-[-2px] text-white"><span className="text-gradient">Powering your career with AI</span></h2>
        </motion.div>
        
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-[60px] max-w-[1200px] mx-auto relative z-10">
          <motion.div 
            className="flex flex-col py-[30px] border-t border-white/15 transition-all duration-400 ease-in-out hover:border-white hover:-translate-y-[5px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            <div className="text-[1rem] font-normal mb-[30px] text-[#888] tracking-[2px]">01 //</div>
            <h3 className="text-[1.8rem] font-normal mb-4 tracking-[-0.5px] text-white">ATS Optimization</h3>
            <p className="text-[#999] leading-[1.7] text-[1.05rem] font-light">Ensure your resume effortlessly navigates strict Applicant Tracking Systems with mathematically proven formatting before landing on a recruiter's desk.</p>
          </motion.div>

          <motion.div 
            className="flex flex-col py-[30px] border-t border-white/15 transition-all duration-400 ease-in-out hover:border-white hover:-translate-y-[5px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <div className="text-[1rem] font-normal mb-[30px] text-[#888] tracking-[2px]">02 //</div>
            <h3 className="text-[1.8rem] font-normal mb-4 tracking-[-0.5px] text-white">Semantic Matching</h3>
            <p className="text-[#999] leading-[1.7] text-[1.05rem] font-light">Utilize an advanced TF-IDF analysis to measure your exact keyword overlap and contextual alignment with your target job descriptions.</p>
          </motion.div>

          <motion.div 
            className="flex flex-col py-[30px] border-t border-white/15 transition-all duration-400 ease-in-out hover:border-white hover:-translate-y-[5px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            <div className="text-[1rem] font-normal mb-[30px] text-[#888] tracking-[2px]">03 //</div>
            <h3 className="text-[1.8rem] font-normal mb-4 tracking-[-0.5px] text-white">Actionable Intelligence</h3>
            <p className="text-[#999] leading-[1.7] text-[1.05rem] font-light">Receive surgically precise recommendations to elevate the impact, verbs, and numerical strength of your experience bullet points.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-[140px] px-[5%] bg-black relative border-t border-white/5" id="how-it-works">
        <motion.div 
          className="text-center mb-20 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[3rem] font-medium tracking-[-2px] text-white"><span className="text-gradient">How it works</span></h2>
        </motion.div>

        <div className="flex flex-col gap-[70px] max-w-[800px] mx-auto relative before:content-[''] before:absolute before:top-0 before:left-[29px] max-md:before:left-[24px] before:w-[1px] before:h-full before:bg-fade-line before:z-0">
          <motion.div 
            className="flex gap-[40px] max-md:gap-[20px] relative z-10"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="w-[60px] h-[60px] rounded-full bg-black border border-white/20 flex items-center justify-center text-[1.2rem] font-normal text-white shrink-0 shadow-[0_0_20px_rgba(255,255,255,0.05)] font-mono">1</div>
            <div className="pt-3">
              <h3 className="text-[1.8rem] font-medium mb-4 text-white tracking-[-0.5px]">Upload & Extract</h3>
              <p className="text-[#999] leading-[1.7] text-[1.1rem] font-light">Just upload your PDF or DOCX resume safely into our system. Our AI parsing engine immediately extracts every bit of data into structured semantic sections flawlessly.</p>
            </div>
          </motion.div>

          <motion.div 
            className="flex gap-[40px] max-md:gap-[20px] relative z-10"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <div className="w-[60px] h-[60px] rounded-full bg-black border border-white/20 flex items-center justify-center text-[1.2rem] font-normal text-white shrink-0 shadow-[0_0_20px_rgba(255,255,255,0.05)] font-mono">2</div>
            <div className="pt-3">
              <h3 className="text-[1.8rem] font-medium mb-4 text-white tracking-[-0.5px]">Deep AI Analysis</h3>
              <p className="text-[#999] leading-[1.7] text-[1.1rem] font-light">Five localized AI modules run instantaneously, independently comparing your format, skills, vocabulary, and achievements against strict ATS rules and top matching jobs.</p>
            </div>
          </motion.div>

          <motion.div 
            className="flex gap-[40px] max-md:gap-[20px] relative z-10"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <div className="w-[60px] h-[60px] rounded-full bg-black border border-white/20 flex items-center justify-center text-[1.2rem] font-normal text-white shrink-0 shadow-[0_0_20px_rgba(255,255,255,0.05)] font-mono">3</div>
            <div className="pt-3">
              <h3 className="text-[1.8rem] font-medium mb-4 text-white tracking-[-0.5px]">Receive Actionable Feedback</h3>
              <p className="text-[#999] leading-[1.7] text-[1.1rem] font-light">Get a detailed dashboard report outlining exactly what to fix. Whether it's adding a specific skill or rewriting a weak bullet point with stronger action verbs.</p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default LandingPage;
