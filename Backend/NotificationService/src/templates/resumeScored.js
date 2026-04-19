const resumeScoredTemplate = ({ userName, score, feedbackUrl }) => {
  // Simple check for color coding based on score
  let scoreColor = '#ef4444'; // Red for low
  if (score >= 70) scoreColor = '#eab308'; // Yellow for medium
  if (score >= 85) scoreColor = '#22c55e'; // Green for high

  return `
    <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
      <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:12px; padding:30px; box-shadow:0 4px 12px rgba(0,0,0,0.05);">
        
        <!-- Header -->
        <div style="text-align:center;">
          <h2 style="color:#2563eb; margin-bottom:10px;">🎯 Your Resume Score is Ready</h2>
          <p style="color:#6b7280; font-size:14px;">Powered by AI Resume Scorer</p>
        </div>

        <hr style="margin:20px 0; border:none; border-top:1px solid #e5e7eb;" />

        <!-- Greeting -->
        <p style="font-size:16px; color:#111827;">
          Hi <b>${userName}</b>,
        </p>

        <!-- Message -->
        <p style="font-size:15px; color:#374151; line-height:1.5;">
          Great news! Our AI engine has finished processing your resume. Your customized score and feedback are now available.
        </p>

        <!-- Score Details -->
        <div style="background:#f9fafb; padding:20px; border-radius:8px; margin:25px 0; text-align:center; border: 1px solid #f3f4f6;">
          <p style="margin:0; font-size:14px; color:#6b7280; text-transform:uppercase; letter-spacing:1px;">Overall Score</p>
          <div style="font-size:48px; font-weight:bold; color:${scoreColor}; margin:10px 0;">
            ${score}<span style="font-size:24px; color:#9ca3af;">/100</span>
          </div>
        </div>

        <!-- CTA Button -->
        <div style="text-align:center; margin:30px 0;">
          <a href="${feedbackUrl}"
             style="display:inline-block; padding:12px 24px; background:#2563eb; color:white; text-decoration:none; border-radius:6px; font-weight:bold; font-size: 16px;">
             View Detailed Feedback
          </a>
        </div>

        <!-- Footer -->
        <hr style="margin:20px 0; border:none; border-top:1px solid #e5e7eb;" />

        <p style="font-size:13px; color:#6b7280; text-align:center;">
          If you have any questions or need further assistance, please reach out to our support team.
        </p>

        <p style="font-size:12px; color:#9ca3af; text-align:center;">
          © ${new Date().getFullYear()} AI Resume Scorer • Helping you land your dream job
        </p>

      </div>
    </div>
  `;
};

module.exports = resumeScoredTemplate;
