// Vercel Serverless Function - Email Capture & Autoresponder
// Endpoint: /api/subscribe

import { Resend } from 'resend';

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default async function handler(req, res) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      headers: corsHeaders 
    });
  }

  try {
    const { email, source = 'landing_page' } = req.body;

    // Validate email
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({ 
        error: 'Please provide a valid email address' 
      });
    }

    // 1. Add to Resend Audience (for list management)
    await addToAudience(email);

    // 2. Send immediate welcome email with guide
    await sendWelcomeEmail(email);

    // 3. Schedule follow-up emails (using Resend broadcast or your own scheduler)
    // Note: For advanced scheduling, you might want to use a tool like ConvertKit, 
    // Mailchimp, or set up a cron job with Vercel Cron

    console.log(`✅ New subscriber: ${email}`);

    return res.status(200).json({ 
      success: true, 
      message: 'Successfully subscribed! Check your inbox for the free guide.',
      email 
    });

  } catch (error) {
    console.error('Subscribe error:', error);
    return res.status(500).json({ 
      error: 'Something went wrong. Please try again.' 
    });
  }
}

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Add subscriber to Resend Audience
async function addToAudience(email) {
  try {
    // Create or update contact in Resend
    await resend.contacts.create({
      email,
      audienceId: process.env.RESEND_AUDIENCE_ID,
      unsubscribed: false,
    });
  } catch (error) {
    // Contact might already exist, that's ok
    console.log('Contact may already exist:', error.message);
  }
}

// Send welcome email with guide
async function sendWelcomeEmail(email) {
  const { data, error } = await resend.emails.send({
    from: 'Debt Defense Guide <guide@debtdefenseguide.com>',
    to: email,
    subject: '📥 Your Free Guide: How to Respond to a Debt Collection Lawsuit',
    html: getWelcomeEmailHTML(),
    text: getWelcomeEmailText(),
  });

  if (error) {
    console.error('Email send error:', error);
    throw error;
  }

  return data;
}

// Welcome Email HTML Template
function getWelcomeEmailHTML() {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Free Debt Defense Guide</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1e3a5f; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
    .button { display: inline-block; background: #c9a227; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
    .highlight { background: #fff3cd; padding: 15px; border-left: 4px solid #c9a227; margin: 20px 0; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; }
    a { color: #1e3a5f; }
  </style>
</head>
<body>
  <div class="header">
    <h1>🛡️ Your Free Guide is Here!</h1>
    <p>Take control of your debt situation today</p>
  </div>
  
  <div class="content">
    <h2>Hi there,</h2>
    
    <p>Thank you for requesting our <strong>Debt Defense Guide</strong>. You're taking the first step toward protecting your rights and your financial future.</p>
    
    <div class="highlight">
      <strong>⏰ IMPORTANT:</strong> If you've been served with a lawsuit, you typically have <strong>20-30 days</strong> to respond. Don't wait!
    </div>
    
    <h3>📥 Download Your Guide:</h3>
    <center>
      <a href="https://debtdefenseguide.com/guide/debt-defense-guide.pdf" class="button">Download Free Guide</a>
    </center>
    
    <h3>🎯 Here's What You'll Learn:</h3>
    <ul>
      <li>✅ How to respond to a debt collection lawsuit (step-by-step)</li>
      <li>✅ Proven legal defenses that actually work</li>
      <li>✅ Statute of limitations by state</li>
      <li>✅ How to stop wage garnishment immediately</li>
      <li>✅ Answer templates for your state</li>
      <li>✅ When to hire a lawyer vs. DIY</li>
    </ul>
    
    <h3>📧 What's Next?</h3>
    <p>Over the next few days, I'll send you additional resources:</p>
    <ul>
      <li><strong>Day 2:</strong> Understanding the statute of limitations</li>
      <li><strong>Day 4:</strong> Common defenses that win cases</li>
      <li><strong>Day 7:</strong> When to consider bankruptcy</li>
    </ul>
    
    <div class="highlight">
      <strong>💡 Quick Tip:</strong> Many debt buyers sue on "time-barred" debt (past the statute of limitations). Check your state's limit - you might have a complete defense!
    </div>
    
    <p>If you have any questions, simply reply to this email. I'm here to help.</p>
    
    <p>Stay strong,<br>
    <strong>The Debt Defense Guide Team</strong></p>
  </div>
  
  <div class="footer">
    <p>You're receiving this because you signed up at debtdefenseguide.com</p>
    <p>
      <a href="{{unsubscribe_url}}">Unsubscribe</a> | 
      <a href="https://debtdefenseguide.com/privacy">Privacy Policy</a>
    </p>
    <p>© 2025 Debt Defense Guide. All rights reserved.</p>
  </div>
</body>
</html>
  `;
}

// Welcome Email Plain Text Version
function getWelcomeEmailText() {
  return `
YOUR FREE DEBT DEFENSE GUIDE

Hi there,

Thank you for requesting our Debt Defense Guide. You're taking the first step toward protecting your rights and your financial future.

⏰ IMPORTANT: If you've been served with a lawsuit, you typically have 20-30 days to respond. Don't wait!

DOWNLOAD YOUR GUIDE:
https://debtdefenseguide.com/guide/debt-defense-guide.pdf

HERE'S WHAT YOU'LL LEARN:
✓ How to respond to a debt collection lawsuit (step-by-step)
✓ Proven legal defenses that actually work
✓ Statute of limitations by state
✓ How to stop wage garnishment immediately
✓ Answer templates for your state
✓ When to hire a lawyer vs. DIY

WHAT'S NEXT?
Over the next few days, I'll send you additional resources:

Day 2: Understanding the statute of limitations
Day 4: Common defenses that win cases  
Day 7: When to consider bankruptcy

💡 QUICK TIP: Many debt buyers sue on "time-barred" debt (past the statute of limitations). Check your state's limit - you might have a complete defense!

If you have any questions, simply reply to this email. I'm here to help.

Stay strong,
The Debt Defense Guide Team

---
You're receiving this because you signed up at debtdefenseguide.com
Unsubscribe: {{unsubscribe_url}}
© 2025 Debt Defense Guide
  `;
}
