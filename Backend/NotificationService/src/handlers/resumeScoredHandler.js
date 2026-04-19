const { sendEmail } = require('../services/emailService');
const resumeScoredTemplate = require('../templates/resumeScored');

const handleResumeScored = async (data) => {
  const { email, userName, score, feedbackUrl } = data;
  
  const subject = `🎯 Your Resume Score is Ready!`;
  const text = `Hello ${userName}, your resume has been successfully scored. Your current score is ${score}/100.`;
  const html = resumeScoredTemplate({ 
    userName: userName || 'User', 
    score, 
    feedbackUrl: feedbackUrl || 'http://localhost:3000/dashboard'
  });
  
  await sendEmail({ to: email, subject, text, html });
  
  console.log(`✅ Handled RESUME_SCORED for ${email}`);
};

module.exports = handleResumeScored;
