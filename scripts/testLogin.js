import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const testLogin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/devfolio');
    console.log('✅ Connected to MongoDB');

    const user = await User.findOne({ email: 'areeba@gmail.com' });
    
    if (!user) {
      console.log('❌ User not found!');
      console.log('Run: npm run seed:admin');
      process.exit(1);
    }

    console.log('✅ User found:');
    console.log('   Email:', user.email);
    console.log('   Username:', user.username);
    console.log('   Role:', user.role);
    console.log('   Password hash exists:', !!user.password);
    console.log('   Password length:', user.password?.length);

    // Test password comparison
    const testPassword = 'areeba123';
    const isMatch = await user.comparePassword(testPassword);
    console.log('   Password match:', isMatch);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

testLogin();

