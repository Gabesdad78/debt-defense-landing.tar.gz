# 🚀 Deploy to GitHub + Vercel - Quick Guide

## Step 1: Download & Extract

Download `debt-defense-landing.tar.gz` and extract it:

```bash
# macOS/Linux
tar -xzf debt-defense-landing.tar.gz

# Windows (with 7-Zip or similar)
# Right-click → Extract Here
```

You'll get an `app/` folder with all the project files.

---

## Step 2: Create GitHub Repository

### Option A: GitHub Website
1. Go to [github.com/new](https://github.com/new)
2. Name your repo: `debt-defense-landing`
3. Make it **Public** or **Private**
4. Click **"Create repository"**

### Option B: GitHub CLI
```bash
gh repo create debt-defense-landing --public --source=. --push
```

---

## Step 3: Push Code to GitHub

```bash
# Navigate to the app folder
cd app

# Initialize git
git init
git branch -M main

# Add all files
git add .

# Commit
git commit -m "Initial commit - Debt Defense Landing Page"

# Add remote (replace with your GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/debt-defense-landing.git

# Push to GitHub
git push -u origin main
```

---

## Step 4: Deploy to Vercel

### Option A: Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Sign up/login with GitHub
3. Import your `debt-defense-landing` repository
4. Vercel will auto-detect:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **"Deploy"**
6. Wait ~1 minute for build
7. Your site is live! 🎉

### Option B: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login (opens browser)
vercel login

# Deploy (from project folder)
cd app
vercel

# Follow prompts:
# ? Set up and deploy? [Y/n] → Y
# ? Which scope? [your-username]
# ? Link to existing project? [y/N] → N
# ? What's your project name? [debt-defense-landing]
```

---

## Step 5: Configure Custom Domain (Optional)

1. In Vercel dashboard, click your project
2. Go to **"Settings"** → **"Domains"**
3. Enter your domain: `debtdefenseguide.com`
4. Vercel will show DNS records to add
5. Go to your domain registrar (Namecheap, GoDaddy, etc.)
6. Add the DNS records Vercel provides
7. Wait 5-60 minutes for DNS propagation
8. SSL certificate auto-provisions (HTTPS)

---

## 📁 Project Files Included

```
app/
├── src/                    # React source code
│   ├── App.tsx            # Main landing page
│   ├── index.css          # Styles
│   └── components/ui/     # UI components
├── index.html             # HTML with SEO meta tags
├── vercel.json            # Vercel config
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind CSS
├── vite.config.ts         # Vite config
├── .gitignore             # Git ignore rules
└── README.md              # Documentation
```

---

## 🔧 Environment Variables (Optional)

If you want to connect email capture to a service, create `.env.local`:

```bash
# Example: ConvertKit
VITE_CONVERTKIT_API_KEY=your_key
VITE_CONVERTKIT_FORM_ID=your_form_id

# Example: Mailchimp
VITE_MAILCHIMP_URL=your_url
```

**Note:** Add `.env.local` to `.gitignore` to keep secrets safe!

---

## 🔄 Auto-Deploy on Git Push

Once connected, Vercel automatically:
- ✅ Builds on every push to `main`
- ✅ Creates preview deployments for Pull Requests
- ✅ Updates production on merge

---

## 🆘 Troubleshooting

### Build Fails?
```bash
# Check if it builds locally
cd app
npm install
npm run build
```

### "Command not found: vercel"?
```bash
npm i -g vercel
# or use npx
npx vercel
```

### Git push rejected?
```bash
# Force push (careful!)
git push -f origin main

# Or pull first
git pull origin main --rebase
git push origin main
```

---

## 📞 Need Help?

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **GitHub Docs:** [docs.github.com](https://docs.github.com)
- **Vite Docs:** [vitejs.dev](https://vitejs.dev)

---

**Your landing page will be live at:**
- `https://debt-defense-landing.vercel.app` (default)
- `https://yourdomain.com` (custom domain)
