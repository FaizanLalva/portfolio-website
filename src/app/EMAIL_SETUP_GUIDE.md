# 📧 Email Contact Form Setup Guide

The contact form is configured to send emails to **lalvafaizan@gmail.com** using EmailJS. Follow these steps to set it up:

## Quick Setup (5 minutes)

### 1. Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### 2. Set Up Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** and connect your Gmail account (lalvafaizan@gmail.com)
4. Note down your **Service ID** (something like `service_xxxxxxxx`)

### 3. Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template:

```
Subject: {{subject}} - Portfolio Contact

Hi Faizan,

You have a new message from your portfolio website:

From: {{from_name}} ({{from_email}})
Subject: {{subject}}

Message:
{{message}}

Best regards,
Portfolio Contact Form
```

4. Note down your **Template ID** (something like `template_xxxxxxxx`)

### 4. Get Public Key
1. Go to **Account** → **General**
2. Find your **Public Key** (something like `xxxxxxxxxx`)

### 5. Update the Code
Replace these values in `/components/Contact.tsx` around line 35:

```javascript
service_id: 'service_xxxxxxxx', // Replace with your Service ID
template_id: 'template_xxxxxxxx', // Replace with your Template ID  
user_id: 'xxxxxxxxxx', // Replace with your Public Key
```

## Alternative: Temporary Email Fallback

If you want a quick solution without EmailJS setup, the form currently shows a helpful error message directing users to email you directly at lalvafaizan@gmail.com.

## Test the Form

1. Fill out the contact form on your website
2. Click "Send Message"
3. Check your Gmail inbox for the message
4. Success! 🎉

## Troubleshooting

- **CORS Issues**: Make sure your domain is allowed in EmailJS settings
- **Rate Limits**: Free EmailJS accounts have monthly limits
- **Gmail Issues**: Ensure 2FA is enabled and app passwords are configured

## Security Notes

- Your EmailJS public key is safe to expose in client-side code
- All sensitive data (like your private key) stays on EmailJS servers
- Gmail integration uses OAuth2 for secure authentication

The contact form includes proper loading states, success messages, and error handling for the best user experience!