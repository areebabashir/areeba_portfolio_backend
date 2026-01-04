import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/devfolio');
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'areeba@gmail.com' });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
      console.log('   Email: areeba@gmail.com');
      console.log('   Username:', existingAdmin.username);
      process.exit(0);
    }

    // Create admin user
    const admin = new User({
      username: 'areeba',
      email: 'areeba@gmail.com',
      password: 'areeba123',
      role: 'admin',
    });

    await admin.save();
    console.log('✅ Admin user created successfully!');
    console.log('   Email: areeba@gmail.com');
    console.log('   Password: areeba123');
    console.log('   Username: areeba');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();

