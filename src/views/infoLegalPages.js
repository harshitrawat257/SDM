const { escapeHtml } = require('../utils');
const { renderPage } = require('./layout');
const { buildOrganizationSchema, buildBreadcrumbSchema } = require('../seo');

function renderAboutPage({ baseUrl, user }) {
  const bodyHtml = `
  <section class="relative overflow-hidden border-b border-white/[0.07] bg-forge">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-6 space-y-5 reveal reveal-left">
        <span class="section-kicker">Our Story</span>
        <h1 class="font-display text-5xl sm:text-6xl font-extrabold uppercase text-white leading-[0.96]">Forged For Lifters Who Demand The Truth</h1>
        <p class="text-ash text-lg leading-relaxed">
          Harshit Lifts started inside a gritty neighborhood iron gym with one frustration: bloated supplement labels packed with cheap maltodextrin, hidden proprietary blends, and questionable protein purity.
        </p>
        <p class="text-gray-300 leading-relaxed">
          Today, every Harshit Lifts formula is engineered around clinical human research, transparent milligram disclosures, ISO-17025 independent lab verification, and honest direct-to-lifter MRP pricing.
        </p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="/supplements" class="btn-ember text-xs px-7 py-3.5">Explore Catalog</a>
          <a href="/blog" class="btn-ghost text-xs px-6 py-3.5">Read Research Blog</a>
        </div>
      </div>
      <div class="lg:col-span-6 reveal reveal-right">
        <div class="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <img src="/images/blog-training.jpg" alt="Athlete chalked hands gripping heavy Olympic barbell at Harshit Lifts" width="900" height="560" class="w-full h-full object-cover">
        </div>
      </div>
    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-5">
      <div class="forge-card rounded-2xl p-6 text-center reveal">
        <p class="font-display text-5xl font-extrabold text-ember-glow">100%</p>
        <p class="text-xs font-mono uppercase text-ash mt-1">Batch Lab Verified</p>
      </div>
      <div class="forge-card rounded-2xl p-6 text-center reveal" style="transition-delay:60ms">
        <p class="font-display text-5xl font-extrabold text-white">0g</p>
        <p class="text-xs font-mono uppercase text-ash mt-1">Amino Spiking Fillers</p>
      </div>
      <div class="forge-card rounded-2xl p-6 text-center reveal" style="transition-delay:120ms">
        <p class="font-display text-5xl font-extrabold text-white">12+</p>
        <p class="text-xs font-mono uppercase text-ash mt-1">Clinical Formulas</p>
      </div>
      <div class="forge-card rounded-2xl p-6 text-center reveal" style="transition-delay:180ms">
        <p class="font-display text-5xl font-extrabold text-ember-glow">4.9★</p>
        <p class="text-xs font-mono uppercase text-ash mt-1">Average Rating</p>
      </div>
    </div>
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: 'About Harshit Lifts | Lab-Tested Supplement Brand & Quality Promise',
    description: 'Learn how Harshit Lifts engineers transparent, ISO-17025 lab-tested whey protein, creatine, pre-workout and recovery supplements without proprietary blends or fillers.',
    keywords: 'about harshit lifts, lab tested supplements india, honest whey protein brand, GMP certified fitness brand',
    canonicalPath: '/about',
    schemas: [
      buildOrganizationSchema(baseUrl),
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', url: '/' },
        { name: 'About', url: '/about' }
      ])
    ],
    bodyHtml
  });
}

function renderContactPage({ baseUrl, user }) {
  const bodyHtml = `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
    <nav aria-label="Breadcrumb" class="text-xs font-mono text-smoke mb-4">
      <a href="/" class="hover:text-white">Home</a> <span class="mx-2">/</span> <span class="text-ember-glow">Contact</span>
    </nav>
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-5 space-y-6 reveal reveal-left">
        <span class="section-kicker">Athlete Support</span>
        <h1 class="font-display text-5xl sm:text-6xl font-extrabold uppercase text-white leading-none">Talk To The Forge Team</h1>
        <p class="text-ash leading-relaxed">Questions about supplement stacks, batch lab reports, shipping orders, or wholesale gym partnerships? We respond within 24 business hours.</p>

        <div class="space-y-4 pt-2">
          <div class="forge-card rounded-xl p-4">
            <p class="text-[11px] font-mono uppercase text-ember-glow">Support Email</p>
            <p class="text-white font-semibold mt-0.5">support@harshitlifts.com</p>
          </div>
          <div class="forge-card rounded-xl p-4">
            <p class="text-[11px] font-mono uppercase text-ember-glow">Phone / WhatsApp</p>
            <p class="text-white font-semibold mt-0.5">+91 98765 00001 (Mon–Sat, 9 AM – 7 PM IST)</p>
          </div>
          <div class="forge-card rounded-xl p-4">
            <p class="text-[11px] font-mono uppercase text-ember-glow">Headquarters</p>
            <p class="text-white font-semibold mt-0.5">Sector 18, Cyber Forge Hub, Gurugram, Haryana 122015, India</p>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 reveal reveal-right">
        <div class="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10">
          <h2 class="font-display text-3xl font-extrabold uppercase text-white mb-5">Send Us A Message</h2>
          <form id="contact-form" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Full Name</label>
                <input type="text" name="name" required class="input-forge" placeholder="Your name">
              </div>
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Email Address</label>
                <input type="email" name="email" required class="input-forge" placeholder="you@email.com">
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Subject</label>
              <input type="text" name="subject" required class="input-forge" placeholder="Order query, product advice, wholesale...">
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Message</label>
              <textarea name="message" rows="5" required class="input-forge" placeholder="Tell us how we can help..."></textarea>
            </div>
            <button type="submit" class="btn-ember text-sm px-8 py-3.5">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: 'Contact Harshit Lifts | Customer Support & Stack Consultation',
    description: 'Contact Harshit Lifts for supplement stack guidance, order support, lab verification certificates, or gym wholesale partnerships.',
    keywords: 'contact harshit lifts, supplement support india, gym wholesale supplements',
    canonicalPath: '/contact',
    schemas: [
      buildOrganizationSchema(baseUrl),
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', url: '/' },
        { name: 'Contact', url: '/contact' }
      ])
    ],
    bodyHtml
  });
}

function renderLegalWrapper({ baseUrl, user, title, description, keywords, canonicalPath, heading, badge, updated, contentHtml, extraHtml = '' }) {
  const bodyHtml = `
  <section class="border-b border-white/[0.07] bg-forge bg-forge-grid">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav aria-label="Breadcrumb" class="text-xs font-mono text-smoke mb-4">
        <a href="/" class="hover:text-white">Home</a> <span class="mx-2">/</span> <span class="text-ember-glow">${escapeHtml(heading)}</span>
      </nav>
      <span class="badge-ember mb-3">${escapeHtml(badge)}</span>
      <h1 class="font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">${escapeHtml(heading)}</h1>
      <p class="text-xs font-mono text-smoke mt-3">Last Updated: ${escapeHtml(updated)} • Harshit Lifts Legal &amp; Compliance</p>
    </div>
  </section>

  <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex flex-wrap gap-2 mb-8 text-xs font-mono">
      <a href="/terms-and-conditions" class="px-3 py-1.5 rounded-lg border ${canonicalPath === '/terms-and-conditions' ? 'bg-ember border-ember text-white' : 'bg-steel border-white/10 text-ash hover:text-white'}">Terms</a>
      <a href="/privacy-policy" class="px-3 py-1.5 rounded-lg border ${canonicalPath === '/privacy-policy' ? 'bg-ember border-ember text-white' : 'bg-steel border-white/10 text-ash hover:text-white'}">Privacy</a>
      <a href="/cookie-policy" class="px-3 py-1.5 rounded-lg border ${canonicalPath === '/cookie-policy' ? 'bg-ember border-ember text-white' : 'bg-steel border-white/10 text-ash hover:text-white'}">Cookie Policy</a>
      <a href="/gdpr-compliance" class="px-3 py-1.5 rounded-lg border ${canonicalPath === '/gdpr-compliance' ? 'bg-ember border-ember text-white' : 'bg-steel border-white/10 text-ash hover:text-white'}">GDPR</a>
    </div>
    <div class="prose-forge glass-panel rounded-2xl p-6 sm:p-10 border border-white/10">
      ${contentHtml}
    </div>
    ${extraHtml}
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title,
    description,
    keywords,
    canonicalPath,
    schemas: [
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', url: '/' },
        { name: heading, url: canonicalPath }
      ])
    ],
    bodyHtml
  });
}

function renderTermsPage({ baseUrl, user }) {
  return renderLegalWrapper({
    baseUrl,
    user,
    title: 'Terms and Conditions | Harshit Lifts',
    description: 'Read the Harshit Lifts Terms and Conditions governing website use, supplement purchases, MRP pricing, shipping, returns, and health disclaimers.',
    keywords: 'harshit lifts terms and conditions, supplement store policies, user agreement',
    canonicalPath: '/terms-and-conditions',
    heading: 'Terms & Conditions',
    badge: 'Legal Agreement',
    updated: 'December 23, 2026',
    contentHtml: `
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing, browsing, registering an account on, or purchasing products from <strong>Harshit Lifts</strong>, you agree to be legally bound by these Terms and Conditions, our <a href="/privacy-policy">Privacy Policy</a>, and our <a href="/cookie-policy">Cookie Policy</a>.</p>
      <h2>2. Dietary Supplement Disclaimer</h2>
      <p>All supplements listed on Harshit Lifts are nutritional/dietary supplements formulated for healthy active adults aged 18+. They are <strong>not intended to diagnose, treat, cure, or prevent any disease</strong>. Consult a qualified physician before beginning any supplementation program, especially if pregnant, nursing, taking prescription medication, or managing a medical condition.</p>
      <h2>3. Pricing, MRP &amp; Orders</h2>
      <ul>
        <li>Every product prominently displays its official Maximum Retail Price (<strong>MRP</strong>) inclusive of applicable taxes alongside any active Harshit Lifts offer price.</li>
        <li>We reserve the right to cancel or refund any order arising from obvious pricing errors, stock shortages, or suspected fraudulent activity.</li>
        <li>Simulated checkout modes (UPI/Card demo) on this staging/demo build do not charge real payment cards.</li>
      </ul>
      <h2>4. User Accounts &amp; Security</h2>
      <p>When registering, you must provide accurate Name, Email, Contact Number, and Address details. You are responsible for safeguarding your login credentials and notifying us immediately of unauthorized account use.</p>
      <h2>5. Returns &amp; Refunds</h2>
      <p>For hygiene and safety compliance, opened or tampered supplement containers cannot be returned. Unopened, seal-intact packs may be requested for return or replacement within 7 days of delivery if damaged in transit.</p>
      <h2>6. Intellectual Property</h2>
      <p>All Harshit Lifts logos, custom graphics, product copy, blog articles, nutrition tables, and software code are the exclusive intellectual property of Harshit Lifts and may not be republished without prior written consent.</p>
      <h2>7. Governing Law &amp; Contact</h2>
      <p>These Terms are governed by applicable Indian laws (and mandatory EU consumer protections where applicable). Questions? Email <strong>legal@harshitlifts.com</strong>.</p>
    `
  });
}

function renderPrivacyPage({ baseUrl, user }) {
  return renderLegalWrapper({
    baseUrl,
    user,
    title: 'Privacy Policy | Harshit Lifts',
    description: 'Learn how Harshit Lifts collects, secures, stores, and protects your personal data including name, email, contact, shipping address, and consent logs.',
    keywords: 'harshit lifts privacy policy, data protection policy, customer privacy',
    canonicalPath: '/privacy-policy',
    heading: 'Privacy Policy',
    badge: 'Data Protection',
    updated: 'December 23, 2026',
    contentHtml: `
      <h2>1. Data We Collect</h2>
      <p>To operate our supplement store smoothly, Harshit Lifts collects only the minimum personal information necessary:</p>
      <ul>
        <li><strong>Account Data:</strong> Full Name, Email Address, Contact Number, Shipping Address, and cryptographic password digest (never stored in plain text).</li>
        <li><strong>Order Data:</strong> Purchased supplements, quantities, pricing, shipping details, and fulfillment status.</li>
        <li><strong>Consent &amp; Technical Logs:</strong> Cookie consent preference flags, timestamped consent version, truncated IP hash, and browser user-agent string for compliance auditing.</li>
        <li><strong>Voluntary Inquiries:</strong> Contact form submissions, newsletter subscriptions, and GDPR data requests.</li>
      </ul>
      <h2>2. How We Use Your Data</h2>
      <p>We process your data solely to fulfill supplement orders, authenticate your account, provide customer support, publish security/policy updates, send opted-in newsletters, and improve our content via consented analytics.</p>
      <h2>3. Legal Basis for Processing</h2>
      <p>We rely on <strong>Contract Performance</strong> (account &amp; orders), <strong>Explicit Consent</strong> (optional cookies &amp; newsletter), <strong>Legal Obligation</strong> (tax &amp; audit logs), and <strong>Legitimate Interest</strong> (fraud prevention &amp; security).</p>
      <h2>4. Data Sharing &amp; Retention</h2>
      <p>Harshit Lifts <strong>never sells your personal information</strong>. Data is retained only as long as your account remains active or as legally required for financial/compliance records. You may export or delete your account anytime from your <a href="/account">Account Dashboard</a> or our <a href="/gdpr-compliance">GDPR Portal</a>.</p>
      <h2>5. Security Measures</h2>
      <p>We enforce HTTP security headers (Helmet), rate-limiting on authentication routes, parameterized SQL queries to prevent SQL injection, HttpOnly session cookies, and output escaping against XSS attacks.</p>
      <h2>6. Contact Our Data Protection Officer</h2>
      <p>Reach us at <strong>privacy@harshitlifts.com</strong> with any privacy inquiry or complaint.</p>
    `
  });
}

function renderCookiePage({ baseUrl, user }) {
  return renderLegalWrapper({
    baseUrl,
    user,
    title: 'Cookie Policy | Harshit Lifts',
    description: 'Detailed Harshit Lifts Cookie Policy covering essential session cookies, optional analytics, marketing cookies, consent logging, and how to update your preferences anytime.',
    keywords: 'cookie policy, gdpr cookie consent, harshit lifts cookies',
    canonicalPath: '/cookie-policy',
    heading: 'Cookie Policy',
    badge: 'Cookie Transparency',
    updated: 'December 23, 2026',
    contentHtml: `
      <h2>1. What Are Cookies?</h2>
      <p>Cookies are tiny text files stored in your browser when you visit a website. They help preserve login sessions, keep items in your Lift Bag, remember your privacy choices, and help us optimize site speed.</p>
      <h2>2. Categories of Cookies We Use</h2>
      <table>
        <thead><tr><th>Category</th><th>Cookie Name</th><th>Purpose</th><th>Consent</th></tr></thead>
        <tbody>
          <tr><td><strong>Essential</strong></td><td><code>hl_session</code></td><td>HttpOnly login session authentication</td><td>Always Active</td></tr>
          <tr><td><strong>Essential</strong></td><td><code>hl_cookie_consent</code></td><td>Stores your chosen cookie consent version</td><td>Always Active</td></tr>
          <tr><td><strong>Essential</strong></td><td><code>hl_cart</code> (localStorage)</td><td>Saves supplements inside your Lift Bag</td><td>Always Active</td></tr>
          <tr><td><strong>Analytics</strong></td><td><code>_hl_analytics</code></td><td>Anonymous aggregate page &amp; performance metrics</td><td>Opt-In Required</td></tr>
          <tr><td><strong>Marketing</strong></td><td><code>_hl_promo</code></td><td>Personalized stack offers &amp; drop alerts</td><td>Opt-In Required</td></tr>
        </tbody>
      </table>
      <h2>3. Consent Recording &amp; Auditability</h2>
      <p>When you click <em>Accept All</em>, <em>Reject Non-Essential</em>, or <em>Save Preferences</em> on our Cookie Consent Banner, your decision is stored locally and logged in our SQLite <code>consent_logs</code> table with a timestamp, consent version (v1.0), and anonymized IP hash for GDPR accountability.</p>
      <h2>4. Changing or Withdrawing Consent</h2>
      <p>You may withdraw or change your cookie preferences at any time with one click using the button below or in the site footer.</p>
      <p><button type="button" data-reopen-cookies class="btn-ember text-xs mt-2">Open Cookie Preferences</button></p>
    `
  });
}

function renderGdprPage({ baseUrl, user }) {
  const formHtml = `
  <div class="mt-10 glass-panel rounded-2xl p-6 sm:p-8 border border-ember/35">
    <h2 class="font-display text-3xl font-extrabold uppercase text-white mb-2">Submit a GDPR Data Subject Request</h2>
    <p class="text-sm text-ash mb-6">Exercise your rights under Articles 15–22 of the EU GDPR. All requests are logged securely and processed within 30 days (usually within 48 hours).</p>
    <form id="gdpr-form" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Full Name</label>
          <input type="text" name="name" required value="${escapeHtml(user ? user.name : '')}" class="input-forge" placeholder="Your full name">
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Account Email</label>
          <input type="email" name="email" required value="${escapeHtml(user ? user.email : '')}" class="input-forge" placeholder="you@email.com">
        </div>
      </div>
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Request Type</label>
        <select name="request_type" required class="input-forge">
          <option value="Access / Data Export (Art. 15 & 20)">Access / Export My Personal Data (Art. 15 &amp; 20)</option>
          <option value="Rectification (Art. 16)">Rectification — Correct Inaccurate Data (Art. 16)</option>
          <option value="Erasure / Right to be Forgotten (Art. 17)">Erasure — Delete My Data (Art. 17)</option>
          <option value="Restriction of Processing (Art. 18)">Restriction of Processing (Art. 18)</option>
          <option value="Object to Marketing (Art. 21)">Object to Direct Marketing (Art. 21)</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Additional Details (Optional)</label>
        <textarea name="details" rows="3" class="input-forge" placeholder="Specify any details to help us verify and process your request..."></textarea>
      </div>
      <div class="flex flex-wrap gap-3 pt-1">
        <button type="submit" class="btn-ember text-xs px-7 py-3.5">Submit GDPR Request</button>
        ${user ? `<a href="/api/account/export" class="btn-ghost text-xs px-6 py-3.5">Instant JSON Data Export</a>` : ''}
      </div>
    </form>
  </div>`;

  return renderLegalWrapper({
    baseUrl,
    user,
    title: 'GDPR Compliance & Data Rights Portal | Harshit Lifts',
    description: 'Harshit Lifts is committed to EU GDPR compliance. Review your rights to access, rectify, export, restrict, or erase personal data and submit a live DSR request.',
    keywords: 'gdpr compliance, data subject request, right to erasure, harshit lifts gdpr, data privacy rights',
    canonicalPath: '/gdpr-compliance',
    heading: 'GDPR Compliance',
    badge: 'EU GDPR Articles 12–22',
    updated: 'December 23, 2026',
    contentHtml: `
      <h2>Our Commitment to GDPR</h2>
      <p>Harshit Lifts respects global privacy rights and implements core principles of the <strong>General Data Protection Regulation (EU) 2016/679</strong>: lawfulness, transparency, purpose limitation, data minimization, storage limitation, and integrity.</p>
      <h2>Your Rights Under GDPR</h2>
      <ul>
        <li><strong>Right of Access (Article 15):</strong> Obtain confirmation and a copy of all personal data we hold about you.</li>
        <li><strong>Right to Rectification (Article 16):</strong> Update inaccurate or incomplete Name, Contact, or Address details anytime.</li>
        <li><strong>Right to Erasure (Article 17):</strong> Request permanent deletion of your account and personal records ("Right to be Forgotten").</li>
        <li><strong>Right to Restrict Processing (Article 18):</strong> Limit how your personal data is processed while under review.</li>
        <li><strong>Right to Data Portability (Article 20):</strong> Download your profile and order history in machine-readable JSON format.</li>
        <li><strong>Right to Object (Article 21):</strong> Withdraw consent for optional cookies or marketing emails immediately.</li>
      </ul>
      <h2>Logged-In Instant Self-Service</h2>
      <p>Authenticated users can immediately edit their details, export a full machine-readable JSON archive of their profile and orders, or delete their account from their <a href="/account">Account Dashboard</a>.</p>
    `,
    extraHtml: formHtml
  });
}

function renderNotFoundPage({ baseUrl, user }) {
  return renderPage({
    baseUrl,
    user,
    title: '404 — Page Not Found | Harshit Lifts',
    description: 'The page you are looking for could not be found on Harshit Lifts.',
    robots: 'noindex, nofollow',
    canonicalPath: '/404',
    bodyHtml: `
    <section class="max-w-3xl mx-auto px-4 py-28 text-center space-y-6">
      <p class="font-display text-8xl sm:text-9xl font-extrabold gradient-text-ember leading-none">404</p>
      <h1 class="font-display text-4xl font-extrabold uppercase text-white">Rack Empty — Page Not Found</h1>
      <p class="text-ash max-w-md mx-auto">That link may have moved or been dropped. Head back to our supplement catalog or training blog.</p>
      <div class="flex flex-wrap justify-center gap-3 pt-2">
        <a href="/" class="btn-ember text-xs">Go Home</a>
        <a href="/supplements" class="btn-ghost text-xs">Shop Supplements</a>
      </div>
    </section>`
  });
}

module.exports = {
  renderAboutPage,
  renderContactPage,
  renderTermsPage,
  renderPrivacyPage,
  renderCookiePage,
  renderGdprPage,
  renderNotFoundPage
};
