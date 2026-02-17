# 🚀 Quick Start - Autoresponder Setup

Your landing page is now ready with email capture! Here's how to activate the autoresponder.

---

## ✅ What's Already Done

- ✅ Email capture form connected to API
- ✅ Welcome email template created
- ✅ 4 follow-up emails written
- ✅ Resend integration ready
- ✅ Error handling added

---

## 🎯 3-Step Setup

### Step 1: Sign Up for Resend (2 minutes)

1. Go to **[resend.com](https://resend.com)**
2. Create free account
3. Get your API key (starts with `re_`)
4. Create an Audience (email list)

### Step 2: Add to Vercel (2 minutes)

1. Go to **[vercel.com/dashboard](https://vercel.com/dashboard)**
2. Click your project
3. Go to **Settings** → **Environment Variables**
4. Add:
   - `RESEND_API_KEY` = your_api_key
   - `RESEND_AUDIENCE_ID` = your_audience_id
5. Click **Save** and **Redeploy**

### Step 3: Test It (1 minute)

1. Go to your live site
2. Enter your email
3. Check inbox for welcome email

---

## 📧 Email Sequence

| Day | Subject | Content |
|-----|---------|---------|
| 0 | 📥 Your Free Guide | Welcome + guide download |
| 2 | ⏳ Statute of Limitations | Is your debt too old? |
| 4 | 🛡️ 5 Defenses | Defenses that win cases |
| 7 | 💳 Bankruptcy | When bankruptcy makes sense |
| 14 | 📞 Legal Help | Free/low-cost legal resources |

---

## 🔗 Your Files

| File | Purpose |
|------|---------|
| `/api/subscribe.js` | Email capture API + welcome email |
| `/api/send-followup.js` | Follow-up email templates |
| `AUTORESPONDER_SETUP.md` | Full setup guide |
| `.env.example` | Environment variables template |

---

## 💡 Need Help?

- **Full Guide**: See `AUTORESPONDER_SETUP.md`
- **Resend Docs**: [resend.com/docs](https://resend.com/docs)
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)

---

**You're 5 minutes away from a working autoresponder!** 🎉
