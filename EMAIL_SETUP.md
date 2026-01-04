# Email Setup Guide for Gmail

## Overview
The contact form sends two emails:
1. **User Confirmation Email** - Sent to the person who filled the form
2. **Admin Notification Email** - Sent to your Gmail when someone contacts you

## Step 1: Enable 2-Step Verification

1. Go to your Google Account: https://myaccount.google.com/
2. Click on **Security** in the left sidebar
3. Under "Signing in to Google", click **2-Step Verification**
4. Follow the steps to enable it

## Step 2: Generate App Password

1. Go back to **Security** settings
2. Under "Signing in to Google", click **App passwords**
3. You may need to sign in again
4. Select **Mail** as the app
5. Select **Other (Custom name)** as the device
6. Enter "Portfolio Backend" as the name
7. Click **Generate**
8. **Copy the 16-character password** (you'll need this!)

## Step 3: Update .env File

Add these variables to your `backend/.env` file:

```env
# Email Configuration (Gmail)
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-16-character-app-password
# ADMIN_EMAIL is optional - if not set, it will use EMAIL_USER (same email)
ADMIN_EMAIL=your-email@gmail.com
```

**Important Notes:**
- `EMAIL_USER`: Your Gmail address that will **SEND** emails (e.g., `areeba@gmail.com`)
- `EMAIL_APP_PASSWORD`: The 16-character app password you generated (no spaces)
- `ADMIN_EMAIL`: **Optional** - Where you want to **RECEIVE** notification emails. If not set, it defaults to `EMAIL_USER` (same email)

**Since you're the admin, you can use the same email for both:**
- `EMAIL_USER` = Your Gmail (for sending)
- `ADMIN_EMAIL` = Same Gmail (for receiving) - **OR just leave it out!**

## Example .env Configuration

```env
# Server Configuration
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb+srv://areeba:areeba@dbms.imoaaqd.mongodb.net/areeba?retryWrites=true&w=majority

# JWT Secret Key
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration (Gmail)
EMAIL_USER=areeba@gmail.com
EMAIL_APP_PASSWORD=abcd efgh ijkl mnop
ADMIN_EMAIL=areeba@gmail.com
```

**Note:** Remove spaces from the app password when adding to .env:
```
EMAIL_APP_PASSWORD=abcdefghijklmnop
```

## Step 4: Test the Email Functionality

1. Restart your backend server:
   ```powershell
   npm run dev
   ```

2. Test the contact form by sending a POST request:
   ```bash
   curl -X POST http://localhost:5000/api/messages \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Test User",
       "email": "test@example.com",
       "subject": "Test Message",
       "message": "This is a test message from the contact form."
     }'
   ```

3. Check:
   - ✅ User should receive a confirmation email
   - ✅ You (admin) should receive a notification email

## Troubleshooting

### Error: "Invalid login"
- Make sure you're using the **App Password**, not your regular Gmail password
- Verify the app password has no spaces in the .env file
- Check that 2-Step Verification is enabled

### Error: "Connection timeout"
- Check your internet connection
- Verify Gmail SMTP settings are correct
- Try using `smtp.gmail.com` with port 587 if needed

### Emails not sending
- Check server logs for error messages
- Verify all email variables are set in .env
- Make sure you restarted the server after updating .env

### "Less secure app access" error
- This shouldn't happen with App Passwords
- If it does, make sure you're using App Password, not regular password

## Security Best Practices

1. ✅ **Never commit .env file** to Git (already in .gitignore)
2. ✅ **Use App Passwords** instead of your main Gmail password
3. ✅ **Keep App Passwords secret** - treat them like passwords
4. ✅ **Rotate App Passwords** periodically for security

## Alternative Email Providers

If you want to use a different email provider, update the transporter in `utils/emailService.js`:

**Outlook/Hotmail:**
```javascript
service: 'hotmail',
```

**Custom SMTP:**
```javascript
host: 'smtp.yourprovider.com',
port: 587,
secure: false,
```

## Email Templates

The email templates are in `utils/emailService.js`. You can customize:
- `getUserConfirmationTemplate()` - Email sent to users
- `getAdminNotificationTemplate()` - Email sent to you

Both templates are HTML with inline CSS for better email client compatibility.

