import Message from '../models/Message.js';
import { sendUserConfirmationEmail, sendAdminNotificationEmail } from '../utils/emailService.js';

// Create message (public - contact form)
export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ 
        message: 'Name, email, and message are required' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        message: 'Please provide a valid email address' 
      });
    }

    const newMessage = new Message({
      name,
      email,
      subject: subject || '',
      message,
      read: false,
    });

    await newMessage.save();

    // Send emails asynchronously (don't wait for them to complete)
    Promise.all([
      sendUserConfirmationEmail(email, name, subject, message),
      sendAdminNotificationEmail(name, email, subject, message),
    ]).catch((error) => {
      console.error('Error sending emails:', error);
      // Don't fail the request if emails fail
    });

    res.status(201).json({ 
      message: 'Message sent successfully. You will receive a confirmation email shortly.', 
      data: newMessage 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Get all messages
export const getAllMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Get single message
export const getMessageById = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ 
        message: 'Message not found' 
      });
    }
    res.json(message);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Mark message as read
export const markMessageAsRead = async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!message) {
      return res.status(404).json({ 
        message: 'Message not found' 
      });
    }
    res.json({ 
      message: 'Message marked as read', 
      data: message 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Delete message
export const deleteMessage = async (req, res) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ 
        message: 'Message not found' 
      });
    }
    res.json({ 
      message: 'Message deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

