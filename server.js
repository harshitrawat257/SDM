require('dotenv').config();
const path = require('path');
const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const db = require('./src/db');
const {
  sha1,
  safeCompareHash,
  hashIp,
  escapeXml,
  slugify,
  getBaseUrl,
  isValidEmail,
  sanitizeImageUrl,
  generateToken
} = require('./src/utils');
const {
  renderHomePage,
  renderCatalogPage,
  renderProductDetailPage,
  renderBlogListPage,
  renderBlogDetailPage
} = require('./src/views/pages');
const {
  renderAboutPage,
  renderContactPage,
  renderTermsPage,
  renderPrivacyPage,
  renderCookiePage,
  renderGdprPage,
  renderNotFoundPage
} = require('./src/views/infoLegalPages');
const {
  renderLoginPage,
  renderRegisterPage,
  renderAccountPage,
  renderAdminPage
} = require('./src/views/authAdminPages');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
app.disable('x-powered-by');

// Compression for fast Core Web Vitals
app.use(compression());

// Security Headers with CSP compatible with Google Fonts & inline JSON-LD
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: IS_PROD ? [] : null
      }
    },
    crossOriginEmbedderPolicy: false
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());

// Static assets with smart caching
app.use(
  express.static(path.join(__dirname, 'public'), {
    maxAge: IS_PROD ? '7d' : 0,
    etag: true
  })
);

// Rate limiters
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please try again shortly.' }
});

const publicFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please wait a moment.' }
});

// Session helper middleware
const SESSION_COOKIE = 'hl_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function setSessionCookie(res, token) {
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: IS_PROD,
    maxAge: SESSION_TTL_MS,
    path: '/'
  });
}

function attachUser(req, _res, next) {
  const token = req.cookies && req.cookies[SESSION_COOKIE];
  req.user = null;
  if (token) {
    const row = db.get(
      `SELECT u.id, u.name, u.email, u.contact, u.address, u.role, u.created_at, s.expires_at
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`,
      [token]
    );
    if (row && row.expires_at > Date.now()) {
      req.user = {
        id: row.id,
        name: row.name,
        email: row.email,
        contact: row.contact,
        address: row.address,
        role: row.role,
        created_at: row.created_at
      };
    } else if (row) {
      db.run('DELETE FROM sessions WHERE token = ?', [token]);
    }
  }
  next();
}
app.use(attachUser);

function requireAuthPage(req, res, next) {
  if (!req.user) return res.redirect('/login');
  next();
}

function requireAdminPage(req, res, next) {
  if (!req.user) return res.redirect('/login');
  if (req.user.role !== 'admin') return res.status(403).redirect('/account');
  next();
}

function requireAuthApi(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Authentication required' });
  next();
}

function requireAdminApi(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Authentication required' });
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
  next();
}

// Helper for category counts
function getCategories() {
  return db.all(
    `SELECT category AS name, COUNT(*) AS count
     FROM supplements
     GROUP BY category
     ORDER BY count DESC, category ASC`
  );
}

// ---------- Health Check (Render) ----------
app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'harshit-lifts', timestamp: new Date().toISOString() });
});

// ---------- SEO: robots.txt (Allow ALL Bots) ----------
app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const txt = [
    '# Harshit Lifts — Allow all search engine & AI crawlers',
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    ''
  ].join('\n');
  res.type('text/plain').send(txt);
});

// ---------- SEO: Dynamic sitemap.xml ----------
app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const today = new Date().toISOString().slice(0, 10);

  const staticPages = [
    { path: '/', changefreq: 'daily', priority: '1.0', lastmod: today },
    { path: '/supplements', changefreq: 'daily', priority: '0.95', lastmod: today },
    { path: '/blog', changefreq: 'weekly', priority: '0.9', lastmod: today },
    { path: '/about', changefreq: 'monthly', priority: '0.7', lastmod: today },
    { path: '/contact', changefreq: 'monthly', priority: '0.7', lastmod: today },
    { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.4', lastmod: today },
    { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4', lastmod: today },
    { path: '/cookie-policy', changefreq: 'yearly', priority: '0.4', lastmod: today },
    { path: '/gdpr-compliance', changefreq: 'yearly', priority: '0.4', lastmod: today }
  ];

  const products = db.all('SELECT slug, updated_at FROM supplements ORDER BY id ASC');
  const blogs = db.all('SELECT slug, updated_at, published_at FROM blogs ORDER BY published_at DESC');

  const urls = [
    ...staticPages.map(
      (p) => `  <url>
    <loc>${escapeXml(baseUrl + p.path)}</loc>
    <lastmod>${escapeXml(p.lastmod)}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    ),
    ...products.map(
      (p) => `  <url>
    <loc>${escapeXml(`${baseUrl}/supplements/${p.slug}`)}</loc>
    <lastmod>${escapeXml(String(p.updated_at || today).slice(0, 10))}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`
    ),
    ...blogs.map(
      (b) => `  <url>
    <loc>${escapeXml(`${baseUrl}/blog/${b.slug}`)}</loc>
    <lastmod>${escapeXml(String(b.updated_at || b.published_at || today).slice(0, 10))}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  res.type('application/xml').send(xml);
});

// ---------- SSR Public Pages ----------
app.get('/', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const featured = db.all('SELECT * FROM supplements ORDER BY is_featured DESC, rating DESC, id ASC LIMIT 6');
  const countRow = db.get('SELECT COUNT(*) AS count FROM supplements');
  const blogs = db.all('SELECT * FROM blogs ORDER BY published_at DESC, id DESC');
  const categories = getCategories();
  res.send(renderHomePage({ baseUrl, user: req.user, featured, allCount: countRow.count, blogs, categories }));
});

app.get('/supplements', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const selectedCategory = String(req.query.category || 'All').trim();
  const searchQuery = String(req.query.q || '').trim();
  const sortBy = String(req.query.sort || 'featured').trim();

  const where = [];
  const params = [];
  if (selectedCategory && selectedCategory !== 'All') {
    where.push('category = ?');
    params.push(selectedCategory);
  }
  if (searchQuery) {
    where.push('(name LIKE ? OR short_desc LIKE ? OR category LIKE ? OR ingredients LIKE ?)');
    const like = `%${searchQuery}%`;
    params.push(like, like, like, like);
  }

  let orderBy = 'is_featured DESC, rating DESC, id ASC';
  if (sortBy === 'price_asc') orderBy = 'price ASC';
  else if (sortBy === 'price_desc') orderBy = 'price DESC';
  else if (sortBy === 'rating') orderBy = 'rating DESC, reviews_count DESC';

  const sql = `SELECT * FROM supplements ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ${orderBy}`;
  const products = db.all(sql, params);
  res.send(renderCatalogPage({ baseUrl, user: req.user, products, categories: getCategories(), selectedCategory, searchQuery, sortBy }));
});

app.get('/supplements/:slug', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const product = db.get('SELECT * FROM supplements WHERE slug = ?', [req.params.slug]);
  if (!product) return res.status(404).send(renderNotFoundPage({ baseUrl, user: req.user }));
  const related = db.all('SELECT * FROM supplements WHERE id != ? ORDER BY is_featured DESC, RANDOM() LIMIT 3', [product.id]);
  res.send(renderProductDetailPage({ baseUrl, user: req.user, product, related }));
});

app.get('/blog', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const blogs = db.all('SELECT * FROM blogs ORDER BY published_at DESC, id DESC');
  res.send(renderBlogListPage({ baseUrl, user: req.user, blogs }));
});

app.get('/blog/:slug', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const blog = db.get('SELECT * FROM blogs WHERE slug = ?', [req.params.slug]);
  if (!blog) return res.status(404).send(renderNotFoundPage({ baseUrl, user: req.user }));
  const moreBlogs = db.all('SELECT slug, title, category, excerpt FROM blogs WHERE id != ? ORDER BY published_at DESC LIMIT 3', [blog.id]);
  res.send(renderBlogDetailPage({ baseUrl, user: req.user, blog, moreBlogs }));
});

app.get('/about', (req, res) => res.send(renderAboutPage({ baseUrl: getBaseUrl(req), user: req.user })));
app.get('/contact', (req, res) => res.send(renderContactPage({ baseUrl: getBaseUrl(req), user: req.user })));
app.get('/terms-and-conditions', (req, res) => res.send(renderTermsPage({ baseUrl: getBaseUrl(req), user: req.user })));
app.get('/privacy-policy', (req, res) => res.send(renderPrivacyPage({ baseUrl: getBaseUrl(req), user: req.user })));
app.get('/cookie-policy', (req, res) => res.send(renderCookiePage({ baseUrl: getBaseUrl(req), user: req.user })));
app.get('/gdpr-compliance', (req, res) => res.send(renderGdprPage({ baseUrl: getBaseUrl(req), user: req.user })));

// ---------- Auth, Account & Admin Pages ----------
app.get('/login', (req, res) => {
  if (req.user) return res.redirect(req.user.role === 'admin' ? '/admin' : '/account');
  res.send(renderLoginPage({ baseUrl: getBaseUrl(req), user: null }));
});

app.get('/register', (req, res) => {
  if (req.user) return res.redirect('/account');
  res.send(renderRegisterPage({ baseUrl: getBaseUrl(req), user: null }));
});

app.get('/account', requireAuthPage, (req, res) => {
  const orders = db.all('SELECT * FROM orders WHERE user_id = ? OR lower(customer_email) = ? ORDER BY id DESC', [
    req.user.id,
    req.user.email.toLowerCase()
  ]);
  res.send(renderAccountPage({ baseUrl: getBaseUrl(req), user: req.user, orders }));
});

app.get('/admin', requireAdminPage, (req, res) => {
  const supplements = db.all('SELECT * FROM supplements ORDER BY id DESC');
  const blogs = db.all('SELECT * FROM blogs ORDER BY published_at DESC, id DESC');
  const usersList = db.all('SELECT id, name, email, contact, address, role, password_sha1, created_at FROM users ORDER BY id DESC');
  const orders = db.all('SELECT * FROM orders ORDER BY id DESC');
  const gdprRequests = db.all('SELECT * FROM gdpr_requests ORDER BY id DESC');
  const messages = db.all('SELECT * FROM contact_messages ORDER BY id DESC');
  const revRow = db.get("SELECT COALESCE(SUM(total), 0) AS total FROM orders WHERE status != 'Cancelled'");

  const stats = {
    supplements: supplements.length,
    blogs: blogs.length,
    users: usersList.length,
    orders: orders.length,
    revenue: revRow ? revRow.total : 0
  };
  res.send(
    renderAdminPage({
      baseUrl: getBaseUrl(req),
      user: req.user,
      stats,
      supplements,
      blogs,
      usersList,
      orders,
      gdprRequests,
      messages
    })
  );
});

// ---------- REST API: Auth ----------
app.post('/api/auth/register', authLimiter, (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const contact = String(req.body.contact || '').trim();
  const address = String(req.body.address || '').trim();
  const password = String(req.body.password || '');

  if (name.length < 2) return res.status(400).json({ error: 'Please enter your full name.' });
  if (!isValidEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (contact.length < 7) return res.status(400).json({ error: 'Please enter a valid contact number.' });
  if (address.length < 5) return res.status(400).json({ error: 'Please enter your delivery address.' });
  if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters.' });

  const exists = db.get('SELECT id FROM users WHERE lower(email) = ?', [email]);
  if (exists) return res.status(409).json({ error: 'An account with this email already exists.' });

  const passwordSha1 = sha1(password);
  const result = db.run(
    `INSERT INTO users (name, email, contact, address, password_sha1, role)
     VALUES (?, ?, ?, ?, ?, 'user')`,
    [name, email, contact, address, passwordSha1]
  );

  const token = generateToken();
  db.run('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)', [
    token,
    result.lastInsertRowid,
    Date.now() + SESSION_TTL_MS
  ]);
  setSessionCookie(res, token);

  res.status(201).json({
    user: { id: result.lastInsertRowid, name, email, contact, address, role: 'user' }
  });
});

app.post('/api/auth/login', authLimiter, (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });

  const user = db.get('SELECT * FROM users WHERE lower(email) = ?', [email]);
  if (!user || !safeCompareHash(password, user.password_sha1)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = generateToken();
  db.run('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)', [
    token,
    user.id,
    Date.now() + SESSION_TTL_MS
  ]);
  setSessionCookie(res, token);

  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      contact: user.contact,
      address: user.address,
      role: user.role
    }
  });
});

app.post('/api/auth/logout', (req, res) => {
  const token = req.cookies && req.cookies[SESSION_COOKIE];
  if (token) db.run('DELETE FROM sessions WHERE token = ?', [token]);
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.json({ ok: true });
});

// ---------- REST API: Account & GDPR Self-Service ----------
app.put('/api/account/profile', requireAuthApi, (req, res) => {
  const name = String(req.body.name || '').trim();
  const contact = String(req.body.contact || '').trim();
  const address = String(req.body.address || '').trim();
  if (name.length < 2 || contact.length < 7 || address.length < 5) {
    return res.status(400).json({ error: 'Please complete all profile fields validly.' });
  }
  db.run(
    `UPDATE users SET name = ?, contact = ?, address = ?, updated_at = datetime('now') WHERE id = ?`,
    [name, contact, address, req.user.id]
  );
  res.json({ ok: true });
});

app.get('/api/account/export', requireAuthApi, (req, res) => {
  const orders = db.all('SELECT order_code, subtotal, discount, shipping, total, payment_method, status, items_json, created_at FROM orders WHERE user_id = ?', [
    req.user.id
  ]);
  const gdprRequests = db.all('SELECT request_type, details, status, created_at FROM gdpr_requests WHERE lower(email) = ?', [
    req.user.email.toLowerCase()
  ]);
  const payload = {
    exported_at: new Date().toISOString(),
    controller: 'Harshit Lifts',
    gdpr_basis: 'Article 15 & 20 Data Portability Export',
    profile: req.user,
    orders,
    gdpr_requests: gdprRequests
  };
  res.setHeader('Content-Disposition', `attachment; filename="harshit-lifts-data-${req.user.id}.json"`);
  res.json(payload);
});

app.delete('/api/account', requireAuthApi, (req, res) => {
  if (req.user.role === 'admin') return res.status(400).json({ error: 'Admin account cannot be self-deleted.' });
  db.run('DELETE FROM sessions WHERE user_id = ?', [req.user.id]);
  db.run('DELETE FROM users WHERE id = ?', [req.user.id]);
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.json({ ok: true });
});

// ---------- REST API: Public Store Data ----------
app.get('/api/supplements', (req, res) => {
  const rows = db.all('SELECT * FROM supplements ORDER BY is_featured DESC, id ASC');
  res.json(rows);
});

app.get('/api/supplements/:id', (req, res) => {
  const row = db.get('SELECT * FROM supplements WHERE id = ? OR slug = ?', [req.params.id, req.params.id]);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(row);
});

app.post('/api/orders', publicFormLimiter, (req, res) => {
  const customer_name = String(req.body.customer_name || '').trim();
  const customer_email = String(req.body.customer_email || '').trim().toLowerCase();
  const customer_contact = String(req.body.customer_contact || '').trim();
  const shipping_address = String(req.body.shipping_address || '').trim();
  const payment_method = ['COD', 'UPI', 'CARD'].includes(req.body.payment_method) ? req.body.payment_method : 'COD';
  const rawItems = Array.isArray(req.body.items) ? req.body.items : [];
  const coupon = String(req.body.coupon || '').trim().toUpperCase();

  if (!customer_name || !isValidEmail(customer_email) || !customer_contact || !shipping_address) {
    return res.status(400).json({ error: 'Please complete all shipping fields.' });
  }
  if (!rawItems.length) return res.status(400).json({ error: 'Your cart is empty.' });

  // Re-verify prices server-side from SQLite so client cannot tamper with totals
  const verifiedItems = [];
  let subtotal = 0;
  for (const item of rawItems.slice(0, 30)) {
    const product = db.get('SELECT id, name, price, image, stock FROM supplements WHERE id = ?', [Number(item.id)]);
    if (!product) continue;
    const qty = Math.max(1, Math.min(20, parseInt(item.qty, 10) || 1));
    subtotal += Number(product.price) * qty;
    verifiedItems.push({
      id: product.id,
      name: product.name,
      flavor: String(item.flavor || 'Standard').slice(0, 60),
      price: Number(product.price),
      qty,
      image: product.image
    });
  }
  if (!verifiedItems.length) return res.status(400).json({ error: 'No valid products in cart.' });

  const discount = coupon === 'LIFTS10' ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount >= 1999 ? 0 : 99;
  const total = afterDiscount + shipping;
  const orderCode = `HL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  db.run(
    `INSERT INTO orders (
      order_code, user_id, customer_name, customer_email, customer_contact,
      shipping_address, items_json, subtotal, discount, shipping, total, payment_method, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmed')`,
    [
      orderCode,
      req.user ? req.user.id : null,
      customer_name,
      customer_email,
      customer_contact,
      shipping_address,
      JSON.stringify(verifiedItems),
      subtotal,
      discount,
      shipping,
      total,
      payment_method
    ]
  );

  res.status(201).json({ order_code: orderCode, total, subtotal, discount, shipping });
});

// ---------- REST API: Consent, GDPR, Contact & Newsletter ----------
app.post('/api/consent', (req, res) => {
  const visitorId = (req.cookies && req.cookies.hl_vid) || generateToken(8);
  const analytics = req.body.analytics ? 1 : 0;
  const marketing = req.body.marketing ? 1 : 0;
  const version = String(req.body.version || '1.0').slice(0, 12);
  db.run(
    `INSERT INTO consent_logs (visitor_id, necessary, analytics, marketing, consent_version, ip_hash, user_agent)
     VALUES (?, 1, ?, ?, ?, ?, ?)`,
    [visitorId, analytics, marketing, version, hashIp(req.ip), String(req.get('user-agent') || '').slice(0, 200)]
  );
  res.cookie('hl_vid', visitorId, { maxAge: 1000 * 60 * 60 * 24 * 180, sameSite: 'lax', httpOnly: true });
  res.json({ ok: true });
});

app.post('/api/gdpr', publicFormLimiter, (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const request_type = String(req.body.request_type || '').trim();
  const details = String(req.body.details || '').trim().slice(0, 2000);
  if (!name || !isValidEmail(email) || !request_type) {
    return res.status(400).json({ error: 'Name, valid email, and request type are required.' });
  }
  const r = db.run(
    'INSERT INTO gdpr_requests (name, email, request_type, details) VALUES (?, ?, ?, ?)',
    [name, email, request_type, details]
  );
  res.status(201).json({ ok: true, id: r.lastInsertRowid });
});

app.post('/api/contact', publicFormLimiter, (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const subject = String(req.body.subject || '').trim().slice(0, 160);
  const message = String(req.body.message || '').trim().slice(0, 3000);
  if (!name || !isValidEmail(email) || !message) {
    return res.status(400).json({ error: 'Please complete all required fields.' });
  }
  db.run('INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)', [
    name,
    email,
    subject,
    message
  ]);
  res.status(201).json({ ok: true });
});

app.post('/api/newsletter', publicFormLimiter, (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  if (!isValidEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  const existing = db.get('SELECT id FROM newsletter WHERE lower(email) = ?', [email]);
  if (existing) return res.json({ ok: true, message: 'You are already subscribed to The Forge Dispatch!' });
  db.run('INSERT INTO newsletter (email) VALUES (?)', [email]);
  res.status(201).json({ ok: true, message: 'Subscribed! Watch your inbox for drops & guides.' });
});

// ---------- REST API: Admin CRUD ----------
app.post('/api/admin/supplements', requireAdminApi, (req, res) => {
  const name = String(req.body.name || '').trim();
  const category = String(req.body.category || 'Protein').trim();
  const mrp = Number(req.body.mrp);
  const price = Number(req.body.price);
  if (!name || !(mrp > 0) || !(price > 0)) {
    return res.status(400).json({ error: 'Name, MRP, and Offer Price are required.' });
  }
  let slug = slugify(name) || `supplement-${Date.now()}`;
  if (db.get('SELECT id FROM supplements WHERE slug = ?', [slug])) {
    slug = `${slug}-${Math.floor(100 + Math.random() * 900)}`;
  }

  const r = db.run(
    `INSERT INTO supplements (
      slug, name, tagline, category, mrp, price, weight, servings, serving_size,
      flavors, badge, image, short_desc, full_desc, benefits_json, ingredients,
      nutrition_facts_json, usage_instructions, warnings, stock, is_featured,
      meta_title, meta_description, meta_keywords
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '[]', ?, '[]', ?, ?, ?, ?, ?, ?, ?)`,
    [
      slug,
      name,
      String(req.body.tagline || '').trim(),
      category,
      mrp,
      price,
      String(req.body.weight || '1 kg').trim(),
      Math.max(1, parseInt(req.body.servings, 10) || 30),
      String(req.body.serving_size || '33g (1 scoop)').trim(),
      String(req.body.flavors || 'Standard').trim(),
      String(req.body.badge || '').trim(),
      sanitizeImageUrl(req.body.image),
      String(req.body.short_desc || '').trim(),
      String(req.body.full_desc || req.body.short_desc || '').trim(),
      String(req.body.ingredients || 'See product label.').trim(),
      'Follow label directions with water or milk.',
      'For healthy adults 18+ only. Store in a cool, dry place.',
      Math.max(0, parseInt(req.body.stock, 10) || 0),
      req.body.is_featured ? 1 : 0,
      `${name} — MRP ₹${mrp} | Harshit Lifts`,
      String(req.body.short_desc || `${name} lab-tested ${category} supplement by Harshit Lifts.`).slice(0, 160),
      `${name.toLowerCase()}, ${category.toLowerCase()}, harshit lifts`
    ]
  );
  res.status(201).json({ ok: true, id: r.lastInsertRowid, slug });
});

app.put('/api/admin/supplements/:id', requireAdminApi, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.get('SELECT id FROM supplements WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'Supplement not found' });

  db.run(
    `UPDATE supplements SET
      name = ?, tagline = ?, category = ?, mrp = ?, price = ?, weight = ?, servings = ?,
      serving_size = ?, flavors = ?, badge = ?, image = ?, short_desc = ?, ingredients = ?,
      stock = ?, is_featured = ?, updated_at = datetime('now')
     WHERE id = ?`,
    [
      String(req.body.name || '').trim(),
      String(req.body.tagline || '').trim(),
      String(req.body.category || 'Protein').trim(),
      Number(req.body.mrp) || 0,
      Number(req.body.price) || 0,
      String(req.body.weight || '').trim(),
      Math.max(1, parseInt(req.body.servings, 10) || 30),
      String(req.body.serving_size || '').trim(),
      String(req.body.flavors || '').trim(),
      String(req.body.badge || '').trim(),
      sanitizeImageUrl(req.body.image),
      String(req.body.short_desc || '').trim(),
      String(req.body.ingredients || '').trim(),
      Math.max(0, parseInt(req.body.stock, 10) || 0),
      req.body.is_featured ? 1 : 0,
      id
    ]
  );
  res.json({ ok: true });
});

app.delete('/api/admin/supplements/:id', requireAdminApi, (req, res) => {
  db.run('DELETE FROM supplements WHERE id = ?', [Number(req.params.id)]);
  res.json({ ok: true });
});

app.post('/api/admin/blogs', requireAdminApi, (req, res) => {
  const title = String(req.body.title || '').trim();
  const excerpt = String(req.body.excerpt || '').trim();
  const content = String(req.body.content || '').trim();
  if (!title || !excerpt || !content) return res.status(400).json({ error: 'Title, excerpt, and content are required.' });
  let slug = slugify(title) || `blog-${Date.now()}`;
  if (db.get('SELECT id FROM blogs WHERE slug = ?', [slug])) {
    slug = `${slug}-${Math.floor(100 + Math.random() * 900)}`;
  }
  const today = new Date().toISOString().slice(0, 10);
  const r = db.run(
    `INSERT INTO blogs (slug, title, category, author, read_time, image, excerpt, content, tags, meta_title, meta_description, meta_keywords, published_at, updated_at)
     VALUES (?, ?, ?, 'Harshit Verma, CSCS', ?, '/images/blog-training.jpg', ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      slug,
      title,
      String(req.body.category || 'Nutrition Guide').trim(),
      String(req.body.read_time || '6 min read').trim(),
      excerpt,
      content,
      String(req.body.meta_keywords || '').trim(),
      `${title} | Harshit Lifts`,
      String(req.body.meta_description || excerpt).slice(0, 165),
      String(req.body.meta_keywords || '').trim(),
      today,
      today
    ]
  );
  res.status(201).json({ ok: true, id: r.lastInsertRowid, slug });
});

app.delete('/api/admin/blogs/:id', requireAdminApi, (req, res) => {
  db.run('DELETE FROM blogs WHERE id = ?', [Number(req.params.id)]);
  res.json({ ok: true });
});

app.put('/api/admin/orders/:id', requireAdminApi, (req, res) => {
  const allowed = ['Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const status = String(req.body.status || '');
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid status' });
  db.run('UPDATE orders SET status = ? WHERE id = ?', [status, Number(req.params.id)]);
  res.json({ ok: true });
});

// ---------- 404 Handler ----------
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.status(404).send(renderNotFoundPage({ baseUrl: getBaseUrl(req), user: req.user }));
});

// ---------- Global Error Handler ----------
app.use((err, req, res, _next) => {
  console.error('Server error:', err);
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: 'Internal server error' });
  }
  res.status(500).send('<h1>500 — Something went wrong on Harshit Lifts</h1><p><a href="/">Return Home</a></p>');
});

// ---------- Boot ----------
async function start() {
  await db.initDb();
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Harshit Lifts running at http://localhost:${PORT} (DB: ${db.getDbPath()})`);
  });

  const shutdown = () => {
    try {
      db.persistDb();
    } catch {
      /* ignore */
    }
    server.close(() => process.exit(0));
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

start().catch((err) => {
  console.error('Failed to start Harshit Lifts:', err);
  process.exit(1);
});
