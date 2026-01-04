import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Log secret length for debugging (don't log the actual secret)
if (process.env.NODE_ENV !== 'production') {
  console.log('🔑 JWT_SECRET loaded, length:', JWT_SECRET.length);
}

// Register first admin user
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if any user exists
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      return res.status(403).json({ 
        message: 'Registration is closed. Only one admin user allowed.' 
      });
    }

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ 
        message: 'Please provide all required fields' 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        message: 'Password must be at least 6 characters' 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    if (existingUser) {
      return res.status(400).json({ 
        message: 'User already exists' 
      });
    }

    // Create user
    const user = new User({
      username,
      email,
      password,
      role: 'admin',
    });

    await user.save();

    // Generate token
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { 
      expiresIn: '7d' 
    });

    res.status(201).json({
      message: 'Admin user created successfully',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('Login attempt for:', email);

    if (!email || !password) {
      return res.status(400).json({ 
        message: 'Please provide email and password' 
      });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      console.log('User not found:', email);
      return res.status(401).json({ 
        message: 'Invalid credentials' 
      });
    }

    console.log('User found:', user.email, 'Role:', user.role);

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      console.log('Password mismatch for:', email);
      return res.status(401).json({ 
        message: 'Invalid credentials' 
      });
    }

    // Check if admin
    if (user.role !== 'admin') {
      console.log('Non-admin user attempted login:', email);
      return res.status(403).json({ 
        message: 'Access denied. Admin role required' 
      });
    }

    // Generate token
    try {
      const token = jwt.sign({ userId: user._id.toString() }, JWT_SECRET, { 
        expiresIn: '7d' 
      });

      console.log('Login successful for:', email);
      console.log('Token generated, length:', token.length);

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user._id.toString(),
          username: user.username,
          email: user.email,
          role: user.role,
        },
      });
    } catch (tokenError) {
      console.error('Token generation error:', tokenError);
      throw tokenError;
    }
  } catch (error) {
    console.error('Login error details:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Get current user
export const getCurrentUser = async (req, res) => {
  try {
    res.json({
      user: {
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

