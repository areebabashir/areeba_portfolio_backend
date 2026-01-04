# Contact Form Flow - What Happens When Someone Fills the Form

## Complete Flow

When someone submits the contact form on your portfolio website:

### 1. **Message Saved to Database** ✅
- The message is saved in MongoDB
- Includes: name, email, subject, message, timestamp
- You can view all messages in your dashboard

### 2. **Two Emails Are Sent** 📧

#### Email #1: User Confirmation (to the person who filled the form)
- **Sent to:** The email address they provided in the form
- **Subject:** "Thank You for Contacting Me!"
- **Content:** 
  - Thank you message
  - Confirmation that you received their message
  - Their message content (for their records)
  - Professional response time expectation

#### Email #2: Admin Notification (to YOU)
- **Sent to:** Your Gmail (EMAIL_USER or ADMIN_EMAIL)
- **Subject:** "New Contact Form Message: [their subject]"
- **Content:**
  - Who sent the message (name and email)
  - The subject and message content
  - Date and time
  - **Reply button** - You can click to reply directly to them

### 3. **Response to Frontend** ✅
- API returns success message
- User sees confirmation on the website

## Example Scenario

**Someone fills your contact form:**
- Name: "John Doe"
- Email: "john@example.com"
- Subject: "Job Opportunity"
- Message: "I'd like to discuss a project with you..."

**What happens:**

1. ✅ Message saved in database
2. 📧 **John receives email:**
   ```
   From: Portfolio <your-email@gmail.com>
   To: john@example.com
   Subject: Thank You for Contacting Me!
   ```
   - Confirmation that you received his message
   - Copy of his message

3. 📧 **YOU receive email:**
   ```
   From: Portfolio Contact Form <your-email@gmail.com>
   To: your-email@gmail.com (your Gmail)
   Subject: New Contact Form Message: Job Opportunity
   ```
   - Notification about new message
   - John's contact info
   - His message
   - Reply button to email John directly

4. ✅ **In your dashboard:**
   - You can see the message in `/dashboard/messages`
   - Mark as read
   - View all details

## Benefits

✅ **User gets confirmation** - They know you received their message  
✅ **You get notified** - You know immediately when someone contacts you  
✅ **Professional** - Automated, branded emails  
✅ **Easy to reply** - Click reply in your email to respond  
✅ **All messages saved** - View in dashboard anytime  

## Configuration Needed

To enable emails, add to your `.env` file:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-app-password
# ADMIN_EMAIL is optional - defaults to EMAIL_USER if not set
```

That's it! The system handles everything automatically.

