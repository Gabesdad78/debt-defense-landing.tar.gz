# 📧 Formspree Setup Guide (5 Minutes)

Formspree is a free service that handles form submissions for static sites. No backend needed!

---

## 🎯 What You Get

- ✅ Free plan: 50 submissions/month
- ✅ Email notifications
- ✅ CSV export of subscribers
- ✅ Spam protection
- ✅ Works with any static host

---

## Step 1: Create Formspree Account (2 min)

1. Go to **[formspree.io](https://formspree.io)**
2. Click **"Sign Up Free"**
3. Sign up with email or GitHub
4. Verify your email

---

## Step 2: Create Your Form (2 min)

1. In Formspree dashboard, click **"+ New Form"**
2. Name it: `Debt Defense Guide`
3. Click **"Create Form"**
4. Copy your **Form ID** (looks like: `xeqwdjkr`)

---

## Step 3: Update Your Code (1 min)

1. Open `src/App.tsx`
2. Find this line:
   ```javascript
   const FORMSPREE_ID = 'YOUR_FORM_ID'
   ```
3. Replace with your actual Form ID:
   ```javascript
   const FORMSPREE_ID = 'xeqwdjkr'  // Your actual ID
   ```

---

## Step 4: Rebuild & Redeploy

```bash
# Build
npm run build

# Deploy (your method)
```

---

## Step 5: Test It

1. Go to your live site
2. Enter an email
3. Submit the form
4. Check Formspree dashboard - you should see the submission!

---

## 📧 Email Notifications

Formspree automatically sends you an email for each submission:

**Subject:** New submission from Debt Defense Guide

**Body:**
```
email: subscriber@example.com
source: landing_page
```

---

## 📊 View All Subscribers

In Formspree dashboard:
1. Click your form
2. Go to **"Submissions"** tab
3. View all emails
4. Export as CSV if needed

---

## 🔄 Autoresponder Options

Formspree doesn't send autoresponders. You have options:

### Option A: Manual Follow-Up (Free)
1. Export CSV from Formspree
2. Import to Gmail/Outlook
3. Send emails manually

### Option B: Connect to ConvertKit/Mailchimp (Recommended)
1. Use Formspree for capture
2. Set up Zapier integration
3. Auto-add to ConvertKit
4. ConvertKit sends autoresponder sequence

### Option C: Use Getform + Make.com
1. Switch to [getform.io](https://getform.io)
2. Connect to Make.com (formerly Integromat)
3. Trigger email sequence

---

## 💰 Formspree Pricing

| Plan | Submissions | Price |
|------|-------------|-------|
| Free | 50/month | $0 |
| Gold | 1,000/month | $8 |
| Platinum | 10,000/month | $20 |

Start with free - upgrade when you hit 50/month (good problem to have!)

---

## 🛡️ Spam Protection

Formspree includes:
- honeypot fields
- rate limiting
- automatic spam filtering

You can also enable reCAPTCHA in form settings.

---

## 🔗 Alternative Form Services

| Service | Free Tier | Best For |
|---------|-----------|----------|
| **Formspree** | 50/mo | Simple, reliable |
| **Getform** | 100/mo | More integrations |
| **FormSubmit** | Unlimited | Very basic |
| ** Basin** | 100/mo | Modern UI |
| **Airtable Forms** | 1,000/mo | Database + forms |

---

## ✅ Quick Checklist

- [ ] Created Formspree account
- [ ] Created new form
- [ ] Copied Form ID
- [ ] Updated App.tsx with Form ID
- [ ] Rebuilt and redeployed
- [ ] Tested form submission
- [ ] Verified email notification

---

**Your email capture will work in under 5 minutes!** 🎉
