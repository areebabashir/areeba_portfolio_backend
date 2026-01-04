import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

console.log('🔑 JWT_SECRET Configuration:');
console.log('   Length:', JWT_SECRET.length);
console.log('   Value:', JWT_SECRET.substring(0, 20) + '...');
console.log('   From .env:', !!process.env.JWT_SECRET);

// Test token creation and verification
try {
  const testPayload = { userId: 'test123' };
  const token = jwt.sign(testPayload, JWT_SECRET, { expiresIn: '1h' });
  console.log('\n✅ Token created successfully');
  console.log('   Token length:', token.length);
  
  const decoded = jwt.verify(token, JWT_SECRET);
  console.log('✅ Token verified successfully');
  console.log('   Decoded:', decoded);
} catch (error) {
  console.error('❌ JWT test failed:', error.message);
}

