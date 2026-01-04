# MongoDB Setup Guide for Windows

## Option 1: Install and Run MongoDB Locally

### Step 1: Install MongoDB Community Edition

1. Download MongoDB from: https://www.mongodb.com/try/download/community
2. Choose Windows x64 version
3. Run the installer and follow the setup wizard
4. **Important:** During installation, check "Install MongoDB as a Service" and "Install MongoDB Compass"

### Step 2: Start MongoDB Service

**If installed as a service (recommended):**
- MongoDB should start automatically
- To check if it's running:
  - Open Services (Win + R, type `services.msc`)
  - Look for "MongoDB" service
  - If it's not running, right-click and select "Start"

**If not installed as a service:**
```powershell
# Navigate to MongoDB bin directory (usually)
cd "C:\Program Files\MongoDB\Server\7.0\bin"

# Start MongoDB
.\mongod.exe
```

### Step 3: Verify MongoDB is Running

Open a new PowerShell window and test:
```powershell
# Connect to MongoDB
mongosh
# Or if mongosh is not available:
mongo
```

If you see the MongoDB shell prompt, it's working!

## Option 2: Use MongoDB Atlas (Cloud - Recommended for Development)

### Step 1: Create Free MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account
3. Create a free cluster (M0 - Free tier)

### Step 2: Get Connection String

1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with `devfolio` or your preferred database name

### Step 3: Update .env File

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/devfolio?retryWrites=true&w=majority
```

**Important:** 
- Replace `username` with your MongoDB Atlas username
- Replace `password` with your MongoDB Atlas password
- Replace `cluster0.xxxxx` with your actual cluster address

### Step 4: Configure Network Access

1. In MongoDB Atlas, go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your IP
4. Click "Confirm"

## Option 3: Use Docker (Alternative)

If you have Docker installed:

```powershell
# Pull MongoDB image
docker pull mongo

# Run MongoDB container
docker run -d -p 27017:27017 --name mongodb mongo

# Your connection string remains:
MONGODB_URI=mongodb://localhost:27017/devfolio
```

## Testing the Connection

After setting up MongoDB, test your backend:

```powershell
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

## Troubleshooting

### Error: "connect ECONNREFUSED"

**Solution:** MongoDB is not running
- Check if MongoDB service is running (Services app)
- Or start MongoDB manually
- Or use MongoDB Atlas instead

### Error: "Authentication failed"

**Solution:** Check your MongoDB Atlas credentials
- Verify username and password in connection string
- Make sure database user has proper permissions

### Error: "Network access denied"

**Solution:** Add your IP to MongoDB Atlas whitelist
- Go to Network Access in MongoDB Atlas
- Add your current IP address

## Quick Start Commands

**Local MongoDB:**
```powershell
# Start MongoDB service
net start MongoDB

# Or if installed manually
cd "C:\Program Files\MongoDB\Server\7.0\bin"
.\mongod.exe
```

**MongoDB Atlas:**
- Just update your `.env` file with the connection string
- No local installation needed!

