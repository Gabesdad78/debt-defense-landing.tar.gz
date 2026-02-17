// Follow-up Email Templates for Autoresponder Sequence
// These can be triggered via Vercel Cron or manual API calls

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Email sequence configuration
const emailSequence = [
  {
    day: 2,
    subject: '⏳ Is Your Debt Too Old to Collect? (Statute of Limitations)',
    template: 'statuteOfLimitations'
  },
  {
    day: 4,
    subject: '🛡️ 5 Defenses That Win Debt Collection Cases',
    template: 'defenses'
  },
  {
    day: 7,
    subject: '💳 When Bankruptcy Might Be Your Best Option',
    template: 'bankruptcy'
  },
  {
    day: 14,
    subject: '📞 Need Help? Here\'s How to Get Legal Assistance',
    template: 'legalHelp'
  }
];

// Send follow-up email
export async function sendFollowUpEmail(email, templateName) {
  const template = getEmailTemplate(templateName);
  
  const { data, error } = await resend.emails.send({
    from: 'Debt Defense Guide <guide@debtdefenseguide.com>',
    to: email,
    subject: template.subject,
    html: template.html,
    text: template.text,
  });

  if (error) {
    console.error('Follow-up email error:', error);
    throw error;
  }

  return data;
}

// Get email template by name
function getEmailTemplate(name) {
  const templates = {
    statuteOfLimitations: {
      subject: '⏳ Is Your Debt Too Old to Collect? (Statute of Limitations)',
      html: getStatuteEmailHTML(),
      text: getStatuteEmailText()
    },
    defenses: {
      subject: '🛡️ 5 Defenses That Win Debt Collection Cases',
      html: getDefensesEmailHTML(),
      text: getDefensesEmailText()
    },
    bankruptcy: {
      subject: '💳 When Bankruptcy Might Be Your Best Option',
      html: getBankruptcyEmailHTML(),
      text: getBankruptcyEmailText()
    },
    legalHelp: {
      subject: '📞 Need Help? Here\'s How to Get Legal Assistance',
      html: getLegalHelpEmailHTML(),
      text: getLegalHelpEmailText()
    }
  };

  return templates[name] || templates.statuteOfLimitations;
}

// DAY 2: Statute of Limitations Email
function getStatuteEmailHTML() {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1e3a5f; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
    .highlight { background: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 20px 0; }
    .warning { background: #f8d7da; padding: 15px; border-left: 4px solid #dc3545; margin: 20px 0; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
    th { background: #1e3a5f; color: white; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>⏳ Is Your Debt Too Old?</h1>
    <p>The statute of limitations could be your best defense</p>
  </div>
  
  <div class="content">
    <h2>Understanding the Statute of Limitations</h2>
    
    <p>One of the most powerful defenses against debt collection lawsuits is also one of the simplest: <strong>the debt might be too old to collect legally.</strong></p>
    
    <div class="highlight">
      <strong>What is "Time-Barred" Debt?</strong><br>
      Once the statute of limitations expires, the debt becomes "time-barred." This means debt collectors can no longer sue you to collect it. They can still ask for payment, but they can't take you to court.
    </div>
    
    <h3>📊 Statute of Limitations by State (Written Contracts)</h3>
    <table>
      <tr><th>Years</th><th>States</th></tr>
      <tr><td>3 Years</td><td>AL, AK, AZ, AR, CA, CO, DE, DC, MD, MS, NH, NC, SC, VA, WA</td></tr>
      <tr><td>4 Years</td><td>FL, ID, IA, KS, NE, NV, NM, ND, OK, SD, UT</td></tr>
      <tr><td>5 Years</td><td>MT, WY</td></tr>
      <tr><td>6 Years</td><td>CT, GA, HI, IL, IN, KY, LA, ME, MA, MI, MN, MO, NJ, NY, OH, OR, PA, RI, TN, TX, VT, WV, WI</td></tr>
      <tr><td>8+ Years</td><td>OH (8), WY (8), MT (8)</td></tr>
    </table>
    
    <div class="warning">
      <strong>⚠️ WARNING: Don't Reset the Clock!</strong><br>
      In some states, making a payment or even acknowledging the debt can restart the statute of limitations. Before paying anything old, check your state's laws!
    </div>
    
    <h3>🎯 How to Use This Defense</h3>
    <ol>
      <li>Calculate when you last made a payment on the debt</li>
      <li>Check your state's statute of limitations</li>
      <li>If expired, raise this defense in your Answer</li>
      <li>The burden shifts to the collector to prove it's not time-barred</li>
    </ol>
    
    <div class="highlight">
      <strong>💡 Pro Tip:</strong> Debt buyers often purchase old debt hoping you won't know about the statute of limitations. Many cases are dismissed when defendants raise this defense!
    </div>
    
    <p>Tomorrow, I'll share the 5 most common defenses that win debt collection cases.</p>
    
    <p>Stay informed,<br><strong>The Debt Defense Guide Team</strong></p>
  </div>
  
  <div class="footer">
    <p><a href="{{unsubscribe_url}}">Unsubscribe</a> | <a href="https://debtdefenseguide.com/privacy">Privacy</a></p>
  </div>
</body>
</html>
  `;
}

function getStatuteEmailText() {
  return `
IS YOUR DEBT TOO OLD? (Statute of Limitations)

One of the most powerful defenses against debt collection lawsuits is also one of the simplest: the debt might be too old to collect legally.

WHAT IS "TIME-BARRED" DEBT?
Once the statute of limitations expires, the debt becomes "time-barred." This means debt collectors can no longer sue you to collect it.

STATUTE OF LIMITATIONS BY STATE:
3 Years: AL, AK, AZ, AR, CA, CO, DE, DC, MD, MS, NH, NC, SC, VA, WA
4 Years: FL, ID, IA, KS, NE, NV, NM, ND, OK, SD, UT
5 Years: MT, WY
6 Years: CT, GA, HI, IL, IN, KY, LA, ME, MA, MI, MN, MO, NJ, NY, OH, OR, PA, RI, TN, TX, VT, WV, WI

⚠️ WARNING: Don't Reset the Clock!
In some states, making a payment can restart the statute of limitations. Check your state's laws first!

HOW TO USE THIS DEFENSE:
1. Calculate when you last made a payment
2. Check your state's statute of limitations
3. If expired, raise this defense in your Answer
4. The burden shifts to the collector

💡 Pro Tip: Debt buyers often purchase old debt hoping you won't know about the statute of limitations!

Tomorrow: 5 Defenses That Win Debt Collection Cases

The Debt Defense Guide Team
  `;
}

// DAY 4: Defenses Email
function getDefensesEmailHTML() {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1e3a5f; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
    .defense { background: white; padding: 20px; margin: 15px 0; border-left: 4px solid #c9a227; border-radius: 4px; }
    .highlight { background: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 20px 0; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>🛡️ 5 Defenses That Win Cases</h1>
    <p>You have more options than you think</p>
  </div>
  
  <div class="content">
    <h2>Common Defenses Against Debt Collection Lawsuits</h2>
    
    <p>Debt collectors win by default when people don't respond. But when you fight back with valid defenses, <strong>many cases are dismissed or settled favorably.</strong></p>
    
    <div class="defense">
      <h3>1. ⏳ Statute of Limitations</h3>
      <p>The debt is too old to sue on. Once expired, the collector has no legal right to sue. This is one of the most common winning defenses.</p>
    </div>
    
    <div class="defense">
      <h3>2. 📄 Lack of Standing</h3>
      <p>Debt buyers must prove they own YOUR specific debt with proper documentation. Most can't produce the required chain of assignment.</p>
    </div>
    
    <div class="defense">
      <h3>3. 🔍 Insufficient Documentation</h3>
      <p>Collectors must prove: (a) you owe the debt, (b) the amount is correct, (c) they have the right to collect. Often they can't.</p>
    </div>
    
    <div class="defense">
      <h3>4. 📬 Improper Service</h3>
      <p>If you weren't properly served with the lawsuit papers, the case can be dismissed entirely. Check your state's service requirements.</p>
    </div>
    
    <div class="defense">
      <h3>5. 💰 Payment or Settlement</h3>
      <p>If you already paid the debt or reached a settlement, provide proof. This is a complete defense to the lawsuit.</p>
    </div>
    
    <div class="highlight">
      <strong>🎯 Key Insight:</strong> You can raise MULTIPLE defenses in your Answer. Even if one fails, another might win your case!
    </div>
    
    <h3>What to Do Next:</h3>
    <ol>
      <li>Review your situation against these defenses</li>
      <li>Gather any supporting documentation</li>
      <li>Include applicable defenses in your Answer</li>
      <li>File your Answer before the deadline</li>
    </ol>
    
    <p>Next, I'll discuss when bankruptcy might be the right choice.</p>
    
    <p>You've got this!<br><strong>The Debt Defense Guide Team</strong></p>
  </div>
  
  <div class="footer">
    <p><a href="{{unsubscribe_url}}">Unsubscribe</a> | <a href="https://debtdefenseguide.com/privacy">Privacy</a></p>
  </div>
</body>
</html>
  `;
}

function getDefensesEmailText() {
  return `
5 DEFENSES THAT WIN DEBT COLLECTION CASES

Debt collectors win by default when people don't respond. But when you fight back with valid defenses, many cases are dismissed.

1. ⏳ STATUTE OF LIMITATIONS
The debt is too old to sue on. Once expired, the collector has no legal right to sue.

2. 📄 LACK OF STANDING  
Debt buyers must prove they own YOUR specific debt with proper documentation. Most can't.

3. 🔍 INSUFFICIENT DOCUMENTATION
Collectors must prove: (a) you owe the debt, (b) the amount is correct, (c) they have the right to collect.

4. 📬 IMPROPER SERVICE
If you weren't properly served with the lawsuit papers, the case can be dismissed.

5. 💰 PAYMENT OR SETTLEMENT
If you already paid the debt or reached a settlement, provide proof.

🎯 KEY INSIGHT: You can raise MULTIPLE defenses in your Answer!

WHAT TO DO NEXT:
1. Review your situation against these defenses
2. Gather supporting documentation
3. Include applicable defenses in your Answer
4. File before the deadline

Next: When Bankruptcy Might Be Right

The Debt Defense Guide Team
  `;
}

// DAY 7: Bankruptcy Email
function getBankruptcyEmailHTML() {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1e3a5f; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
    .highlight { background: #e7f3ff; padding: 15px; border-left: 4px solid #0066cc; margin: 20px 0; }
    .warning { background: #fff3cd; padding: 15px; border-left: 4px solid #c9a227; margin: 20px 0; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>💳 When Bankruptcy Makes Sense</h1>
    <p>It's not the end - it's a fresh start</p>
  </div>
  
  <div class="content">
    <h2>Should You Consider Bankruptcy?</h2>
    
    <p>Bankruptcy has a bad reputation, but for many people facing overwhelming debt, <strong>it's the most powerful tool available.</strong> Here's when it might be right for you:</p>
    
    <div class="highlight">
      <strong>Signs Bankruptcy Might Help:</strong>
      <ul>
        <li>You have multiple debts you can't pay</li>
        <li>Wage garnishment is taking your paycheck</li>
        <li>You're using credit cards for basic necessities</li>
        <li>Your debt is more than 40% of your annual income</li>
        <li>You have no realistic way to pay off debts in 5 years</li>
      </ul>
    </div>
    
    <h3>📋 Chapter 7 vs Chapter 13</h3>
    
    <table style="width:100%; border-collapse: collapse; margin: 20px 0;">
      <tr style="background: #1e3a5f; color: white;">
        <th style="padding: 10px;">Chapter 7</th>
        <th style="padding: 10px;">Chapter 13</th>
      </tr>
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Liquidation</td>
        <td style="padding: 10px; border: 1px solid #ddd;">Reorganization</td>
      </tr>
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Debts discharged in 3-4 months</td>
        <td style="padding: 10px; border: 1px solid #ddd;">3-5 year payment plan</td>
      </tr>
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Must pass means test</td>
        <td style="padding: 10px; border: 1px solid #ddd;">Regular income required</td>
      </tr>
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Non-exempt assets may be sold</td>
        <td style="padding: 10px; border: 1px solid #ddd;">Keep your property</td>
      </tr>
    </table>
    
    <div class="warning">
      <strong>⚠️ Debts That CAN'T Be Discharged:</strong>
      <ul>
        <li>Recent taxes (usually under 3 years)</li>
        <li>Student loans (in most cases)</li>
        <li>Child support and alimony</li>
        <li>Debts from fraud or criminal activity</li>
      </ul>
    </div>
    
    <h3>🛑 The Automatic Stay</h3>
    <p>When you file bankruptcy, the <strong>automatic stay</strong> immediately stops:</p>
    <ul>
      <li>✓ All collection calls and letters</li>
      <li>✓ Wage garnishments</li>
      <li>✓ Foreclosure proceedings</li>
      <li>✓ Repossessions</li>
      <li>✓ Lawsuits</li>
    </ul>
    
    <div class="highlight">
      <strong>💡 Did You Know?</strong> Filing bankruptcy stops a wage garnishment immediately - even if the creditor already has a judgment against you!
    </div>
    
    <h3>Next Steps:</h3>
    <p>If you're considering bankruptcy, speak with a bankruptcy attorney. Many offer free consultations and can help you understand your options.</p>
    
    <p>Take care,<br><strong>The Debt Defense Guide Team</strong></p>
  </div>
  
  <div class="footer">
    <p><a href="{{unsubscribe_url}}">Unsubscribe</a> | <a href="https://debtdefenseguide.com/privacy">Privacy</a></p>
  </div>
</body>
</html>
  `;
}

function getBankruptcyEmailText() {
  return `
WHEN BANKRUPTCY MAKES SENSE

Bankruptcy has a bad reputation, but for many people facing overwhelming debt, it's the most powerful tool available.

SIGNS BANKRUPTCY MIGHT HELP:
- You have multiple debts you can't pay
- Wage garnishment is taking your paycheck
- You're using credit cards for basic necessities
- Your debt is more than 40% of your annual income
- No realistic way to pay off debts in 5 years

CHAPTER 7 vs CHAPTER 13:

Chapter 7 (Liquidation):
- Debts discharged in 3-4 months
- Must pass means test
- Non-exempt assets may be sold

Chapter 13 (Reorganization):
- 3-5 year payment plan
- Regular income required
- Keep your property

⚠️ DEBTS THAT CAN'T BE DISCHARGED:
- Recent taxes
- Student loans (most cases)
- Child support and alimony
- Debts from fraud

THE AUTOMATIC STAY:
When you file bankruptcy, collection activity STOPS immediately:
✓ Collection calls and letters
✓ Wage garnishments
✓ Foreclosure proceedings
✓ Repossessions
✓ Lawsuits

💡 Did You Know? Filing bankruptcy stops wage garnishment immediately!

NEXT STEPS:
Speak with a bankruptcy attorney. Many offer free consultations.

The Debt Defense Guide Team
  `;
}

// DAY 14: Legal Help Email
function getLegalHelpEmailHTML() {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #1e3a5f; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
    .resource { background: white; padding: 20px; margin: 15px 0; border-left: 4px solid #c9a227; border-radius: 4px; }
    .highlight { background: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 20px 0; }
    .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>📞 Need Legal Help?</h1>
    <p>Resources to get the assistance you need</p>
  </div>
  
  <div class="content">
    <h2>Free and Low-Cost Legal Resources</h2>
    
    <p>If you're feeling overwhelmed or your case is complex, <strong>you don't have to go it alone.</strong> Here are resources to help:</p>
    
    <div class="resource">
      <h3>🏛️ Legal Aid Societies</h3>
      <p>Free legal help for low-income individuals. Search "Legal Aid [Your State]" or visit:</p>
      <p><a href="https://www.lsc.gov/find-legal-aid">lsc.gov/find-legal-aid</a></p>
    </div>
    
    <div class="resource">
      <h3>🎓 Law School Clinics</h3>
      <p>Many law schools offer free clinics where students (supervised by attorneys) help with consumer debt cases.</p>
    </div>
    
    <div class="resource">
      <h3>📋 State Bar Referral Services</h3>
      <p>Your state bar association can refer you to attorneys who specialize in debt defense. Many offer:</p>
      <ul>
        <li>Free initial consultations</li>
        <li>Reduced-fee programs</li>
        <li>Payment plans</li>
      </ul>
    </div>
    
    <div class="resource">
      <h3>💻 Online Legal Services</h3>
      <p>Platforms like Avvo, LegalZoom, and Rocket Lawyer can connect you with attorneys and provide document templates.</p>
    </div>
    
    <div class="highlight">
      <strong>🎯 When to Hire an Attorney:</strong>
      <ul>
        <li>The debt amount is large ($5,000+)</li>
        <li>You have complex defenses</li>
        <li>The creditor has a history of aggressive litigation</li>
        <li>You're considering bankruptcy</li>
        <li>You're not comfortable representing yourself</li>
      </ul>
    </div>
    
    <h3>Questions to Ask a Potential Attorney:</h3>
    <ol>
      <li>Do you specialize in debt defense/consumer law?</li>
      <li>What are your fees and payment options?</li>
      <li>What outcomes can I realistically expect?</li>
      <li>How will you communicate with me about my case?</li>
    </ol>
    
    <p>Remember: <strong>The consultation is for YOU to interview the attorney.</strong> Don't be afraid to ask questions and shop around.</p>
    
    <p>You're not alone in this. Help is available.</p>
    
    <p>Best of luck,<br><strong>The Debt Defense Guide Team</strong></p>
    
    <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
    
    <p style="font-size: 14px; color: #666;">
      <strong>P.S.</strong> If you found our guide helpful, please consider sharing it with someone who might need it. You could help them protect their rights too.
    </p>
  </div>
  
  <div class="footer">
    <p><a href="{{unsubscribe_url}}">Unsubscribe</a> | <a href="https://debtdefenseguide.com/privacy">Privacy</a></p>
  </div>
</body>
</html>
  `;
}

function getLegalHelpEmailText() {
  return `
NEED LEGAL HELP?

If you're feeling overwhelmed or your case is complex, you don't have to go it alone.

FREE AND LOW-COST RESOURCES:

🏛️ LEGAL AID SOCIETIES
Free legal help for low-income individuals.
Search "Legal Aid [Your State]" or visit: lsc.gov/find-legal-aid

🎓 LAW SCHOOL CLINICS
Many law schools offer free clinics where students (supervised by attorneys) help with debt cases.

📋 STATE BAR REFERRAL SERVICES
Your state bar can refer you to debt defense attorneys. Many offer:
- Free initial consultations
- Reduced-fee programs
- Payment plans

💻 ONLINE LEGAL SERVICES
Avvo, LegalZoom, Rocket Lawyer connect you with attorneys and provide templates.

🎯 WHEN TO HIRE AN ATTORNEY:
- The debt amount is large ($5,000+)
- You have complex defenses
- The creditor is aggressive
- You're considering bankruptcy
- You're not comfortable representing yourself

QUESTIONS TO ASK AN ATTORNEY:
1. Do you specialize in debt defense?
2. What are your fees and payment options?
3. What outcomes can I realistically expect?
4. How will you communicate with me?

Remember: The consultation is for YOU to interview the attorney!

You're not alone. Help is available.

Best of luck,
The Debt Defense Guide Team

P.S. If you found our guide helpful, please share it with someone who might need it.
  `;
}

export { emailSequence };
