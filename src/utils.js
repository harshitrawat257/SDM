const crypto = require('crypto');

/**
 * SHA-1 password hashing as explicitly specified by project requirements.
 * Note: For high-security production deployments, consider upgrading to bcrypt/argon2.
 */
function sha1(input) {
  return crypto.createHash('sha1').update(String(input)).digest('hex');
}

function safeCompareHash(inputPlain, storedHash) {
  const computed = Buffer.from(sha1(inputPlain), 'hex');
  const expected = Buffer.from(String(storedHash || ''), 'hex');
  if (computed.length !== expected.length) return false;
  return crypto.timingSafeEqual(computed, expected);
}

function hashIp(ip) {
  return crypto.createHash('sha256').update(String(ip || 'unknown') + ':hl-salt').digest('hex').slice(0, 24);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatINR(amount) {
  const num = Number(amount) || 0;
  return '₹' + num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function discountPercent(mrp, price) {
  const m = Number(mrp) || 0;
  const p = Number(price) || 0;
  if (m <= 0 || p >= m) return 0;
  return Math.round(((m - p) / m) * 100);
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function safeJsonForScript(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

function parseJsonSafe(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function formatDateReadable(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch {
    return String(iso).slice(0, 10);
  }
}

function getBaseUrl(req) {
  if (process.env.SITE_URL && process.env.SITE_URL.trim()) {
    return process.env.SITE_URL.trim().replace(/\/+$/, '');
  }
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  const host = req.get('x-forwarded-host') || req.get('host') || 'localhost:3000';
  return `${proto}://${host}`.replace(/\/+$/, '');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function sanitizeImageUrl(url) {
  const s = String(url || '').trim();
  if (!s) return '/images/prod-whey.png';
  if (s.startsWith('/') && !s.startsWith('//')) return s;
  if (/^https?:\/\//i.test(s)) return s;
  return '/images/prod-whey.png';
}

function generateToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString('hex');
}

module.exports = {
  sha1,
  safeCompareHash,
  hashIp,
  escapeHtml,
  escapeXml,
  formatINR,
  discountPercent,
  slugify,
  safeJsonForScript,
  parseJsonSafe,
  formatDateReadable,
  getBaseUrl,
  isValidEmail,
  sanitizeImageUrl,
  generateToken
};
