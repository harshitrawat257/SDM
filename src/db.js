const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');
const { sha1 } = require('./utils');
const { SUPPLEMENTS, BLOGS } = require('./seedData');

const DB_PATH = path.resolve(process.env.DB_PATH || path.join(__dirname, '..', 'data', 'harshit-lifts.db'));

let SQL = null;
let db = null;
let saveQueued = false;

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function persistDb() {
  if (!db) return;
  ensureDir(DB_PATH);
  const data = db.export();
  const buffer = Buffer.from(data);
  const tmpPath = DB_PATH + '.tmp';
  fs.writeFileSync(tmpPath, buffer);
  fs.renameSync(tmpPath, DB_PATH);
}

function scheduleSave() {
  if (saveQueued) return;
  saveQueued = true;
  persistDb();
  saveQueued = false;
}

function all(sql, params = []) {
  const stmt = db.prepare(sql);
  try {
    if (params && params.length) stmt.bind(params);
    const rows = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    return rows;
  } finally {
    stmt.free();
  }
}

function get(sql, params = []) {
  const rows = all(sql, params);
  return rows.length ? rows[0] : null;
}

function run(sql, params = []) {
  const stmt = db.prepare(sql);
  try {
    if (params && params.length) stmt.bind(params);
    stmt.step();
  } finally {
    stmt.free();
  }
  const lastIdRow = get('SELECT last_insert_rowid() AS id');
  const changesRow = get('SELECT changes() AS changes');
  scheduleSave();
  return {
    lastInsertRowid: lastIdRow ? lastIdRow.id : 0,
    changes: changesRow ? changesRow.changes : 0
  };
}

function exec(sql) {
  db.exec(sql);
  scheduleSave();
}

function initSchema() {
  exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      contact TEXT NOT NULL DEFAULT '',
      address TEXT NOT NULL DEFAULT '',
      password_sha1 TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user', 'admin')),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS supplements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      tagline TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      mrp REAL NOT NULL,
      price REAL NOT NULL,
      weight TEXT NOT NULL DEFAULT '',
      servings INTEGER NOT NULL DEFAULT 30,
      serving_size TEXT NOT NULL DEFAULT '',
      flavors TEXT NOT NULL DEFAULT '',
      badge TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '/images/prod-whey.jpg',
      short_desc TEXT NOT NULL DEFAULT '',
      full_desc TEXT NOT NULL DEFAULT '',
      benefits_json TEXT NOT NULL DEFAULT '[]',
      ingredients TEXT NOT NULL DEFAULT '',
      nutrition_facts_json TEXT NOT NULL DEFAULT '[]',
      usage_instructions TEXT NOT NULL DEFAULT '',
      warnings TEXT NOT NULL DEFAULT '',
      stock INTEGER NOT NULL DEFAULT 0,
      rating REAL NOT NULL DEFAULT 4.8,
      reviews_count INTEGER NOT NULL DEFAULT 0,
      is_featured INTEGER NOT NULL DEFAULT 0,
      meta_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      meta_keywords TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Fitness',
      author TEXT NOT NULL DEFAULT 'Harshit Verma, CSCS',
      read_time TEXT NOT NULL DEFAULT '6 min read',
      image TEXT NOT NULL DEFAULT '/images/blog-training.jpg',
      excerpt TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      faqs_json TEXT NOT NULL DEFAULT '[]',
      tags TEXT NOT NULL DEFAULT '',
      meta_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      meta_keywords TEXT NOT NULL DEFAULT '',
      published_at TEXT NOT NULL DEFAULT (date('now')),
      updated_at TEXT NOT NULL DEFAULT (date('now'))
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_code TEXT NOT NULL UNIQUE,
      user_id INTEGER,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_contact TEXT NOT NULL,
      shipping_address TEXT NOT NULL,
      items_json TEXT NOT NULL,
      subtotal REAL NOT NULL,
      discount REAL NOT NULL DEFAULT 0,
      shipping REAL NOT NULL DEFAULT 0,
      total REAL NOT NULL,
      payment_method TEXT NOT NULL DEFAULT 'COD',
      status TEXT NOT NULL DEFAULT 'Confirmed',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS consent_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      visitor_id TEXT NOT NULL,
      necessary INTEGER NOT NULL DEFAULT 1,
      analytics INTEGER NOT NULL DEFAULT 0,
      marketing INTEGER NOT NULL DEFAULT 0,
      consent_version TEXT NOT NULL DEFAULT '1.0',
      ip_hash TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gdpr_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      request_type TEXT NOT NULL,
      details TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Received',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS newsletter (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_supplements_category ON supplements(category);
    CREATE INDEX IF NOT EXISTS idx_supplements_featured ON supplements(is_featured);
    CREATE INDEX IF NOT EXISTS idx_blogs_published ON blogs(published_at DESC);
    CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
  `);
}

function seedDatabase() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@gmail.com').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

  const existingAdmin = get('SELECT id FROM users WHERE lower(email) = ?', [adminEmail]);
  if (!existingAdmin) {
    run(
      `INSERT INTO users (name, email, contact, address, password_sha1, role)
       VALUES (?, ?, ?, ?, ?, 'admin')`,
      [
        'Harshit Admin',
        adminEmail,
        '+91 98765 00001',
        'Harshit Lifts HQ, Sector 18, Gurugram, Haryana 122015, India',
        sha1(adminPassword)
      ]
    );
  }

  // Seed one demo lifter account for quick testing
  const demoEmail = 'lifter@harshitlifts.com';
  const existingDemo = get('SELECT id FROM users WHERE lower(email) = ?', [demoEmail]);
  if (!existingDemo) {
    run(
      `INSERT INTO users (name, email, contact, address, password_sha1, role)
       VALUES (?, ?, ?, ?, ?, 'user')`,
      [
        'Aarav Sharma',
        demoEmail,
        '+91 98765 43210',
        '42 Iron Forge Lane, Indiranagar, Bengaluru 560038, India',
        sha1('Lifter@123')
      ]
    );
  }

  // Seed supplements only when empty so admin edits/deletes persist across restarts
  const suppCount = get('SELECT COUNT(*) AS count FROM supplements');
  if (!suppCount || suppCount.count === 0) {
    for (const s of SUPPLEMENTS) {
      run(
        `INSERT OR IGNORE INTO supplements (
          slug, name, tagline, category, mrp, price, weight, servings, serving_size,
          flavors, badge, image, short_desc, full_desc, benefits_json, ingredients,
          nutrition_facts_json, usage_instructions, warnings, stock, rating, reviews_count,
          is_featured, meta_title, meta_description, meta_keywords
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          s.slug, s.name, s.tagline, s.category, s.mrp, s.price, s.weight, s.servings,
          s.serving_size, s.flavors, s.badge, s.image, s.short_desc, s.full_desc,
          JSON.stringify(s.benefits || []), s.ingredients,
          JSON.stringify(s.nutrition_facts || []), s.usage_instructions, s.warnings,
          s.stock, s.rating, s.reviews_count, s.is_featured ? 1 : 0,
          s.meta_title, s.meta_description, s.meta_keywords
        ]
      );
    }
  }

  // Seed blogs only when empty
  const blogCount = get('SELECT COUNT(*) AS count FROM blogs');
  if (!blogCount || blogCount.count === 0) {
    for (const b of BLOGS) {
      run(
        `INSERT OR IGNORE INTO blogs (
          slug, title, category, author, read_time, image, excerpt, content,
          faqs_json, tags, meta_title, meta_description, meta_keywords, published_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          b.slug, b.title, b.category, b.author, b.read_time, b.image, b.excerpt, b.content,
          JSON.stringify(b.faqs || []), b.tags, b.meta_title, b.meta_description,
          b.meta_keywords, b.published_at, b.updated_at
        ]
      );
    }
  }

  // Seed one sample order for demo realism
  const orderCount = get('SELECT COUNT(*) AS count FROM orders');
  if (!orderCount || orderCount.count === 0) {
    const demoUser = get('SELECT id FROM users WHERE lower(email) = ?', [demoEmail]);
    if (demoUser) {
      run(
        `INSERT OR IGNORE INTO orders (
          order_code, user_id, customer_name, customer_email, customer_contact,
          shipping_address, items_json, subtotal, discount, shipping, total, payment_method, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'HL-2026-1001',
          demoUser.id,
          'Aarav Sharma',
          demoEmail,
          '+91 98765 43210',
          '42 Iron Forge Lane, Indiranagar, Bengaluru 560038, India',
          JSON.stringify([
            { name: 'Nitro Isolate 100% Whey', flavor: 'Belgian Dark Chocolate', price: 3499, qty: 1, image: '/images/prod-whey.jpg' },
            { name: 'PureCre 200M Creatine', flavor: 'Unflavored Pure', price: 899, qty: 1, image: '/images/prod-creatine.jpg' }
          ]),
          4398,
          0,
          0,
          4398,
          'UPI',
          'Delivered'
        ]
      );
    }
  }

  // Clean expired sessions
  run('DELETE FROM sessions WHERE expires_at < ?', [Date.now()]);
}

async function initDb() {
  ensureDir(DB_PATH);
  SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }
  initSchema();
  seedDatabase();
  persistDb();
  return db;
}

function getDbPath() {
  return DB_PATH;
}

module.exports = {
  initDb,
  all,
  get,
  run,
  exec,
  persistDb,
  getDbPath
};
