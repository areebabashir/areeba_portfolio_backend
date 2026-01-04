import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter for Gmail
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD, // Use App Password, not regular password
    },
  });
};

// Email template for user confirmation
const getUserConfirmationTemplate = (name, subject, message) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .container {
          background: #f9f9f9;
          padding: 30px;
          border-radius: 10px;
          border: 1px solid #e0e0e0;
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px;
          border-radius: 10px 10px 0 0;
          text-align: center;
        }
        .content {
          background: white;
          padding: 30px;
          border-radius: 0 0 10px 10px;
        }
        .message-box {
          background: #f5f5f5;
          padding: 15px;
          border-left: 4px solid #667eea;
          margin: 20px 0;
        }
        .footer {
          text-align: center;
          margin-top: 20px;
          color: #666;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Thank You for Contacting Me!</h1>
        </div>
        <div class="content">
          <p>Hi <strong>${name}</strong>,</p>
          <p>Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
          
          <div class="message-box">
            <p><strong>Subject:</strong> ${subject || 'No subject'}</p>
            <p><strong>Your Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          </div>
          
          <p>I typically respond within 24-48 hours. If your inquiry is urgent, please feel free to reach out through other channels.</p>
          <p>Best regards,<br><strong>Portfolio Team</strong></p>
        </div>
        <div class="footer">
          <p>This is an automated confirmation email. Please do not reply to this message.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Email template for admin notification
const getAdminNotificationTemplate = (name, email, subject, message, date) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .container {
          background: #f9f9f9;
          padding: 30px;
          border-radius: 10px;
          border: 1px solid #e0e0e0;
        }
        .header {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          color: white;
          padding: 20px;
          border-radius: 10px 10px 0 0;
          text-align: center;
        }
        .content {
          background: white;
          padding: 30px;
          border-radius: 0 0 10px 10px;
        }
        .info-box {
          background: #f5f5f5;
          padding: 15px;
          border-left: 4px solid #f5576c;
          margin: 15px 0;
        }
        .message-box {
          background: #fff3cd;
          padding: 15px;
          border-left: 4px solid #ffc107;
          margin: 20px 0;
        }
        .button {
          display: inline-block;
          padding: 12px 24px;
          background: #667eea;
          color: white;
          text-decoration: none;
          border-radius: 5px;
          margin-top: 20px;
        }
        .footer {
          text-align: center;
          margin-top: 20px;
          color: #666;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔔 New Contact Form Message</h1>
        </div>
        <div class="content">
          <p>You have received a new message from your portfolio contact form.</p>
          
          <div class="info-box">
            <p><strong>From:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Subject:</strong> ${subject || 'No subject'}</p>
            <p><strong>Date:</strong> ${date}</p>
          </div>
          
          <div class="message-box">
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          </div>
          
          <p>
            <a href="mailto:${email}" class="button">Reply to ${name}</a>
          </p>
        </div>
        <div class="footer">
          <p>This is an automated notification from your portfolio website.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Send email to user (confirmation)
export const sendUserConfirmationEmail = async (userEmail, userName, subject, message) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
      console.warn('⚠️ Email credentials not configured. Skipping user confirmation email.');
      return { success: false, message: 'Email not configured' };
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: `"Portfolio" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: 'Thank You for Contacting Me!',
      html: getUserConfirmationTemplate(userName, subject, message),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ User confirmation email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending user confirmation email:', error);
    return { success: false, error: error.message };
  }
};

// Send email to admin (notification)
export const sendAdminNotificationEmail = async (name, email, subject, message) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
      console.warn('⚠️ Email credentials not configured. Skipping admin notification email.');
      return { success: false, message: 'Email not configured' };
    }

    const transporter = createTransporter();
    // Use ADMIN_EMAIL if set, otherwise use EMAIL_USER (same email for sending and receiving)
    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
    const date = new Date().toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const mailOptions = {
      from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
      to: adminEmail,
      subject: `New Contact Form Message: ${subject || 'No Subject'}`,
      html: getAdminNotificationTemplate(name, email, subject, message, date),
      replyTo: email, // Makes it easy to reply directly
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Admin notification email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending admin notification email:', error);
    return { success: false, error: error.message };
  }
};

