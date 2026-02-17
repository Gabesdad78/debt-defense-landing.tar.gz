# Debt Defense Guide - Landing Page

An SEO-optimized, high-converting landing page for debt litigation and bankruptcy services with email capture functionality.

![Tech Stack](https://img.shields.io/badge/React-18-blue?logo=react)
![Tech Stack](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tech Stack](https://img.shields.io/badge/Tailwind_CSS-3-blue?logo=tailwindcss)
![Tech Stack](https://img.shields.io/badge/Vite-5-blue?logo=vite)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
├── src/
│   ├── components/ui/     # shadcn/ui components
│   ├── App.tsx            # Main application
│   ├── App.css            # App styles
│   ├── index.css          # Global styles
│   └── main.tsx           # Entry point
├── index.html             # HTML template with SEO meta tags
├── vercel.json            # Vercel deployment config
├── tailwind.config.js     # Tailwind CSS config
├── vite.config.ts         # Vite configuration
└── package.json           # Dependencies
```

## 🌐 Deployment Guide

### Step 1: Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote (replace with your GitHub repo URL)
git remote add origin https://github.com/YOUR_USERNAME/debt-defense-landing.git

# Push to main branch
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Option A: Vercel Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Vite framework
5. Click **"Deploy"**

#### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel
```

### Step 3: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click **"Settings"** → **"Domains"**
3. Add your domain (e.g., `debtdefenseguide.com`)
4. Follow DNS configuration instructions

## 🎯 SEO Features

- ✅ Optimized meta tags for debt collection keywords
- ✅ FAQ structured data (Schema.org)
- ✅ Open Graph tags for social sharing
- ✅ Semantic HTML structure
- ✅ Fast loading with Vite optimization
- ✅ Mobile-responsive design

## 📊 Keywords Targeted

| Keyword | Monthly Searches |
|---------|-----------------|
| statute of limitations debt collection | 8,100 |
| stop wage garnishment | 5,400 |
| debt collection lawsuit | 3,600 |
| debt litigation | 2,400 |
| how to respond to debt collection lawsuit | 1,900 |
| time-barred debt | 1,300 |

## 🎨 Design System

| Color | Hex | Usage |
|-------|-----|-------|
| Navy | `#1e3a5f` | Primary brand, headers |
| Gold | `#c9a227` | CTAs, accents, highlights |
| Red | `#e74c3c` | Urgency, warnings |
| Gray | `#f8f9fa` | Backgrounds |

## 📧 Email Capture

The landing page includes email capture forms that:
- Validate email format
- Show loading state
- Display success confirmation
- Include privacy/trust signals

**Note:** Connect to your email service (ConvertKit, Mailchimp, etc.) by modifying the `handleSubmit` function in `App.tsx`.

## 🔧 Customization

### Change Colors
Edit `src/index.css` and update CSS variables:
```css
--navy: 212 52% 24%;
--gold: 45 72% 47%;
```

### Update Content
Edit `src/App.tsx` to modify:
- Headlines
- Feature cards
- FAQ questions
- Testimonials

### Add Analytics
Add your tracking code to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

## 📄 License

MIT License - feel free to use for your projects.

---

Built with ❤️ using React + Vite + Tailwind CSS
