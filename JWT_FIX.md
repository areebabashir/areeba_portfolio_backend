# JWT Signature Error Fix

## Problem
"Invalid signature" error means the JWT_SECRET used to sign tokens doesn't match the one used to verify them.

## Solution

### Step 1: Restart Backend Server
The server needs to be restarted to load the correct JWT_SECRET from .env:

```powershell
# Stop the current server (Ctrl+C)
# Then restart:
cd backend
npm run dev
```

### Step 2: Clear Old Tokens
Old tokens were signed with a different secret. Clear them:

**In browser console:**
```javascript
localStorage.clear();
```

### Step 3: Login Again
After clearing and restarting, login again:
- Email: `areeba@gmail.com`
- Password: `areeba123`

## Verify JWT_SECRET

Run this to check if JWT_SECRET is loaded correctly:
```powershell
cd backend
node scripts/verifyJWT.js
```

You should see:
```
🔑 JWT_SECRET Configuration:
   Length: [number]
   ✅ Token created successfully
   ✅ Token verified successfully
```

## Why This Happens

1. **Server restarted** - Old tokens signed with previous secret
2. **.env changed** - Tokens signed before .env update
3. **Secret mismatch** - Different secrets in different files

## Prevention

Always restart the backend server after changing JWT_SECRET in .env file.

