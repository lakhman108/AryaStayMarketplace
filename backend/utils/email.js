const nodemailer = require('nodemailer');
const config = require('../config');

// Create reusable transporter with better configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Verify transporter configuration on startup
transporter.verify(function(error, success) {
  if (error) {
    console.error('❌ Email transporter verification failed:', error);
  } else {
    console.log('✅ Email server is ready to send messages');
  }
});

/**
 * Send verification email with 6-digit code
 * @param {string} email - Recipient email
 * @param {string} verificationCode - 6-digit verification code
 * @param {string} userName - User's name
 */
const sendVerificationEmail = async (email, verificationCode, userName = 'User') => {
  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: email,
    subject: '🔐 Your Verification Code - Araya Stay',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .code-box { background: white; border: 2px dashed #667eea; padding: 20px; text-align: center; margin: 20px 0; border-radius: 8px; }
          .code { font-size: 36px; font-weight: bold; color: #667eea; letter-spacing: 8px; font-family: 'Courier New', monospace; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          .warning { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🏠 Welcome to Araya Stay!</h1>
          </div>
          <div class="content">
            <h2>Hi ${userName},</h2>
            <p>Thank you for registering with Araya Stay! To complete your registration, please use the verification code below:</p>
            
            <div class="code-box">
              <p style="margin: 0; color: #666; font-size: 14px;">Your Verification Code</p>
              <div class="code">${verificationCode}</div>
            </div>
            
            <div class="warning">
              <strong>⏰ Important:</strong> This code will expire in 15 minutes.
            </div>
            
            <p><strong>Security Tips:</strong></p>
            <ul>
              <li>Never share this code with anyone</li>
              <li>Araya Stay will never ask for this code via phone or email</li>
              <li>If you didn't request this code, please ignore this email</li>
            </ul>
            
            <p>Best regards,<br>The Araya Stay Team</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Araya Stay. All rights reserved.</p>
            <p>This is an automated email. Please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Verification code sent to ${email}`);
    console.log('Message ID:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending verification email:', error);
    console.error('Error details:', {
      code: error.code,
      command: error.command,
      response: error.response,
      responseCode: error.responseCode
    });
    return { success: false, error: error.message };
  }
};

/**
 * Send welcome email after verification
 * @param {string} email - Recipient email
 * @param {string} userName - User's name
 */
const sendWelcomeEmail = async (email, userName = 'User') => {
  const dashboardUrl = `${process.env.FRONTEND_URL}/dashboard`;
  
  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: email,
    subject: '🎉 Welcome to Araya Stay - Email Verified!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; padding: 15px 30px; background: #10b981; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          .feature { background: white; padding: 15px; margin: 10px 0; border-left: 4px solid #10b981; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Email Verified Successfully!</h1>
          </div>
          <div class="content">
            <h2>Welcome aboard, ${userName}!</h2>
            <p>Your email has been verified and your account is now fully activated.</p>
            
            <div style="text-align: center;">
              <a href="${dashboardUrl}" class="button">🚀 Go to Dashboard</a>
            </div>
            
            <h3>What's Next?</h3>
            <div class="feature">
              <strong>🏠 List Your Property</strong><br>
              Start earning by listing your property on Araya Stay.
            </div>
            <div class="feature">
              <strong>🔍 Browse Listings</strong><br>
              Discover amazing places to stay around the world.
            </div>
            <div class="feature">
              <strong>⭐ Manage Bookings</strong><br>
              Keep track of your reservations and hosting activities.
            </div>
            
            <p>If you have any questions, feel free to reach out to our support team.</p>
            
            <p>Happy hosting!<br>The Araya Stay Team</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Araya Stay. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Welcome email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('❌ Error sending welcome email:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Resend verification code
 * @param {string} email - Recipient email
 * @param {string} verificationCode - 6-digit verification code
 * @param {string} userName - User's name
 */
const resendVerificationEmail = async (email, verificationCode, userName = 'User') => {
  return await sendVerificationEmail(email, verificationCode, userName);
};

module.exports = {
  sendVerificationEmail,
  sendWelcomeEmail,
  resendVerificationEmail
};
