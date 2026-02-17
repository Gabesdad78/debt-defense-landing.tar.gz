# 📧 Autoresponder Setup Guide

This guide will walk you through setting up the email autoresponder for your Debt Defense Guide landing page.

## 🎯 What You'll Get

When someone submits their email:
1. **Immediately**: Welcome email with guide download link
2. **Day 2**: Statute of limitations explanation
3. **Day 4**: Common defenses that win cases
4. **Day 7**: When to consider bankruptcy
5. **Day 14**: How to get legal help

---

## Step 1: Sign Up for Resend (Recommended)

Resend is the easiest email service for Vercel - generous free tier and simple setup.

### 1.1 Create Account
1. Go to [resend.com](https://resend.com)
2. Sign up with your email
3. Verify your email address

### 1.2 Get Your API Key
1. In Resend dashboard, click **"API Keys"**
2. Click **"Create API Key"**
3. Name it: `Debt Defense Guide`
4. Select **"Sending access"**
5. Copy the key (starts with `re_`)

### 1.3 Create an Audience (Email List)
1. Go to **"Audiences"** in Resend
2. Click **"Create Audience"**
3. Name it: `Debt Defense Subscribers`
4. Copy the Audience ID

### 1.4 Verify Your Domain (Optional but Recommended)
1. Go to **"Domains"** in Resend
2. Click **"Add Domain"**
3. Enter your domain (e.g., `debtdefenseguide.com`)
4. Follow DNS instructions to verify
5. This improves email deliverability

---

## Step 2: Add Environment Variables to Vercel

### 2.1 Go to Vercel Dashboard
1. Visit [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your `debt-defense-landing` project

### 2.2 Add Environment Variables
1. Go to **"Settings"** tab
2. Click **"Environment Variables"**
3. Add these variables:

```
RESEND_API_KEY=re_your_api_key_here
RESEND_AUDIENCE_ID=your_audience_id_here
```

4. Click **"Save"**
5. **Redeploy** your project (Settings → Git → Redeploy)

---

## Step 3: Test the Email Capture

### 3.1 Test Locally (Optional)
```bash
# Create .env.local file
cp .env.example .env.local

# Edit with your actual keys
nano .env.local

# Run dev server
npm run dev
```

### 3.2 Test on Production
1. Go to your live Vercel URL
2. Enter a test email
3. Check your inbox for the welcome email
4. Verify the email looks correct

---

## Step 4: Set Up Follow-Up Email Sequence

The follow-up emails are ready in `/api/send-followup.js`. To send them automatically, you have several options:

### Option A: Vercel Cron (Recommended - Free)

Add to your `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/send-followups",
      "schedule": "0 10 * * *"
    }
  ]
}
```

Then create `/api/cron/send-followups.js` to trigger the follow-up emails daily.

### Option B: ConvertKit/Mailchimp (Easier)

If you want a simpler solution, you can:
1. Keep Resend for the welcome email
2. Use ConvertKit or Mailchimp for the email sequence
3. Add subscribers to both services

### Option C: Manual Trigger

For testing, you can manually trigger follow-ups via API:

```bash
curl -X POST https://your-site.com/api/send-followup \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "template": "statuteOfLimitations"}'
```

---

## Step 5: Connect to ConvertKit (Alternative)

If you prefer ConvertKit for the email sequence:

### 5.1 Get ConvertKit API Key
1. Go to [convertkit.com](https://convertkit.com)
2. Sign up for a free account
3. Go to **Settings** → **Advanced** → **API**
4. Copy your API key and secret

### 5.2 Update the Subscribe API

Modify `/api/subscribe.js` to also add to ConvertKit:

```javascript
// Add to subscribe.js
async function addToConvertKit(email) {
  const response = await fetch('https://api.convertkit.com/v3/subscribers', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      api_key: process.env.CONVERTKIT_API_KEY,
      email,
    }),
  });
  return response.json();
}

// Call in handler
await addToConvertKit(email);
```

### 5.3 Set Up Email Sequence in ConvertKit
1. Create an automation
2. Trigger: "Subscribes to form"
3. Add email sequence with delays
4. Copy email content from `/api/send-followup.js`

---

## 📊 Email Analytics

### Resend Dashboard
Track in Resend:
- Emails sent
- Delivery rate
- Open rate
- Click rate
- Bounces
- Complaints

### Add Tracking Pixels (Optional)

Add to email templates for better tracking:

```html
<img src="https://your-site.com/api/track?email={{email}}&campaign=welcome" width="1" height="1" />
```

---

## 🔧 Customization

### Change Email Content

Edit these files:
- `/api/subscribe.js` - Welcome email
- `/api/send-followup.js` - Follow-up emails

### Change Sender Name/Email

In `/api/subscribe.js`:
```javascript
from: 'Your Name <you@yourdomain.com>',
```

### Add More Follow-Up Emails

In `/api/send-followup.js`, add to `emailSequence`:

```javascript
{
  day: 21,
  subject: 'Your New Subject',
  template: 'newTemplate'
}
```

Then add the template function.

---

## 🚨 Troubleshooting

### Emails Not Sending?

1. Check Vercel logs: **Deployments** → **Latest** → **Functions**
2. Verify environment variables are set
3. Check Resend dashboard for errors
4. Test with a verified email address

### Emails Going to Spam?

1. Verify your domain in Resend
2. Set up SPF/DKIM records
3. Use a professional sender name
4. Avoid spammy words in subject lines
5. Include unsubscribe link

### API Errors?

Check browser console for:
- CORS errors (should be handled)
- 500 errors (check Vercel logs)
- Network errors

---

## 📈 Next Steps

1. **Set up Google Analytics** - Track conversions
2. **Add Facebook Pixel** - Retarget visitors
3. **A/B test subject lines** - Improve open rates
4. **Monitor spam complaints** - Keep list clean
5. **Segment your list** - Different sequences for different users

---

## 💡 Pro Tips

- **Warm up your domain** - Send small batches first
- **Clean your list** - Remove bounced emails
- **Personalize emails** - Use subscriber's name
- **Mobile optimize** - Most emails opened on phones
- **Test before sending** - Always send test emails

---

## 📞 Support

- **Resend Docs**: [resend.com/docs](https://resend.com/docs)
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **ConvertKit Docs**: [help.convertkit.com](https://help.convertkit.com)

---

**Your autoresponder is now ready to nurture leads and provide value!** 🎉
