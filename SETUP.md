# Quick Setup Guide

## Step 1: Install Dependencies
```bash
cd backend
npm install
```

## Step 2: Create .env File
Create a `.env` file in the `backend` directory with the following content:

```env
# Server Configuration
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/devfolio

# JWT Secret Key (change this to a random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Note:** 
- For local MongoDB: Use `mongodb://localhost:27017/devfolio`
- For MongoDB Atlas: Use `mongodb+srv://username:password@cluster.mongodb.net/devfolio?retryWrites=true&w=majority`
- Change `JWT_SECRET` to a secure random string in production

## Step 3: Start MongoDB
Make sure MongoDB is running on your system.

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start it manually:
mongod
```

**macOS/Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod
# Or
brew services start mongodb-community
```

## Step 4: Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

## Step 5: Register First Admin User

Once the server is running, register your first admin user:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "your-secure-password"
  }'
```

**Important:** Only the first user can be registered. After that, registration is closed.

## Step 6: Login and Get Token

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "your-secure-password"
  }'
```

Save the token from the response for authenticated API calls.

## Testing the API

Test the health endpoint:
```bash
curl http://localhost:5000/api/health
```

You should see:
```json
{"status":"OK","message":"Server is running"}
```

## Next Steps

- Update your frontend to connect to `http://localhost:5000`
- Use the JWT token in the Authorization header for protected routes
- See `README.md` for full API documentation

