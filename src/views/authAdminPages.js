const { escapeHtml, formatINR, formatDateReadable, parseJsonSafe } = require('../utils');
const { renderPage } = require('./layout');

function renderLoginPage({ baseUrl, user }) {
  const bodyHtml = `
  <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
    <div class="lg:col-span-6 space-y-5 reveal reveal-left">
      <span class="section-kicker">Welcome Back</span>
      <h1 class="font-display text-5xl sm:text-6xl font-extrabold uppercase text-white leading-[0.95]">Sign In To Harshit Lifts</h1>
      <p class="text-ash leading-relaxed">Access your orders, saved delivery address, GDPR one-click data export, or Admin store console.</p>
      <div class="forge-card rounded-2xl p-5 space-y-2 text-xs font-mono text-ash">
        <p class="text-ember-glow font-bold uppercase tracking-wider">Quick Access Info</p>
        <p>Demo User: <span class="text-white">lifter@harshitlifts.com</span> / <span class="text-white">Lifter@123</span></p>
        <p>Admin: <span class="text-white">admin@gmail.com</span> / <span class="text-white">Admin@123</span></p>
      </div>
    </div>

    <div class="lg:col-span-6 reveal reveal-right">
      <div class="glass-panel rounded-2xl p-7 sm:p-9 border border-white/10 shadow-2xl">
        <h2 class="font-display text-3xl font-extrabold uppercase text-white mb-6">Account Login</h2>
        <form id="login-form" class="space-y-4">
          <div>
            <label for="login-email" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Email Address</label>
            <input type="email" id="login-email" name="email" required autocomplete="email" class="input-forge" placeholder="you@email.com">
          </div>
          <div>
            <label for="login-password" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Password</label>
            <input type="password" id="login-password" name="password" required autocomplete="current-password" class="input-forge" placeholder="Enter your password">
          </div>
          <p id="login-error" class="hidden text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg p-3"></p>
          <button type="submit" class="btn-ember w-full text-sm py-3.5">Sign In</button>
        </form>
        <p class="text-sm text-ash text-center mt-6">New lifter? <a href="/register" class="text-ember-glow font-semibold hover:underline">Create a free account</a></p>
      </div>
    </div>
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: 'Login | Harshit Lifts',
    description: 'Sign in to your Harshit Lifts customer or administrator account.',
    canonicalPath: '/login',
    robots: 'noindex, nofollow',
    bodyHtml
  });
}

function renderRegisterPage({ baseUrl, user }) {
  const bodyHtml = `
  <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
    <div class="lg:col-span-5 space-y-5 reveal reveal-left">
      <span class="section-kicker">Join The Squad</span>
      <h1 class="font-display text-5xl sm:text-6xl font-extrabold uppercase text-white leading-[0.95]">Create Your Free Account</h1>
      <p class="text-ash leading-relaxed">Track every supplement order, speed through checkout, save your shipping details, and unlock full GDPR data ownership.</p>
      <ul class="space-y-2.5 text-sm text-gray-300">
        <li class="flex items-center gap-2"><span class="text-ember font-bold">✓</span> SHA-1 password digest protection (per spec)</li>
        <li class="flex items-center gap-2"><span class="text-ember font-bold">✓</span> Use <strong class="font-mono text-white">LIFTS10</strong> for 10% off your first stack</li>
        <li class="flex items-center gap-2"><span class="text-ember font-bold">✓</span> Instant JSON data export &amp; delete anytime</li>
      </ul>
    </div>

    <div class="lg:col-span-7 reveal reveal-right">
      <div class="glass-panel rounded-2xl p-7 sm:p-9 border border-white/10 shadow-2xl">
        <h2 class="font-display text-3xl font-extrabold uppercase text-white mb-6">User Registration</h2>
        <form id="register-form" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="reg-name" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Full Name</label>
              <input type="text" id="reg-name" name="name" required class="input-forge" placeholder="Harshit Verma">
            </div>
            <div>
              <label for="reg-contact" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Contact Number</label>
              <input type="tel" id="reg-contact" name="contact" required class="input-forge" placeholder="+91 98765 43210">
            </div>
          </div>
          <div>
            <label for="reg-email" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Email Address</label>
            <input type="email" id="reg-email" name="email" required class="input-forge" placeholder="you@email.com">
          </div>
          <div>
            <label for="reg-address" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Delivery Address</label>
            <textarea id="reg-address" name="address" rows="2" required class="input-forge" placeholder="Flat, Street, City, State, PIN Code"></textarea>
          </div>
          <div>
            <label for="reg-password" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Password (min 6 chars)</label>
            <input type="password" id="reg-password" name="password" required minlength="6" class="input-forge" placeholder="Create a strong password">
          </div>
          <label class="flex items-start gap-2.5 text-xs text-ash cursor-pointer pt-1">
            <input type="checkbox" required class="mt-0.5 w-4 h-4 accent-[#FF4500] shrink-0">
            <span>I agree to the <a href="/terms-and-conditions" class="text-ember-glow underline">Terms &amp; Conditions</a>, <a href="/privacy-policy" class="text-ember-glow underline">Privacy Policy</a>, and GDPR data processing notice.</span>
          </label>
          <p id="register-error" class="hidden text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg p-3"></p>
          <button type="submit" class="btn-ember w-full text-sm py-3.5">Create Account</button>
        </form>
        <p class="text-sm text-ash text-center mt-6">Already have an account? <a href="/login" class="text-ember-glow font-semibold hover:underline">Sign in</a></p>
      </div>
    </div>
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: 'Register | Harshit Lifts',
    description: 'Create your Harshit Lifts account to track supplement orders and manage preferences.',
    canonicalPath: '/register',
    robots: 'noindex, nofollow',
    bodyHtml
  });
}

function renderAccountPage({ baseUrl, user, orders }) {
  const bodyHtml = `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
      <div>
        <span class="section-kicker">Member Dashboard</span>
        <h1 class="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-1">Welcome, ${escapeHtml(user.name)}</h1>
        <p class="text-sm text-ash font-mono mt-1">${escapeHtml(user.email)} • Member since ${formatDateReadable(user.created_at)}</p>
      </div>
      <div class="flex flex-wrap gap-2.5">
        ${user.role === 'admin' ? `<a href="/admin" class="btn-ember !py-2.5 !px-4 text-xs">Admin Panel</a>` : ''}
        <a href="/api/account/export" class="btn-ghost !py-2.5 !px-4 text-xs">Export My Data (JSON)</a>
        <button type="button" data-logout class="btn-ghost !py-2.5 !px-4 text-xs">Logout</button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
      <!-- Profile Editor -->
      <div class="lg:col-span-5">
        <div class="glass-panel rounded-2xl p-6 sm:p-7 border border-white/10 space-y-5">
          <h2 class="font-display text-2xl font-extrabold uppercase text-white">Profile &amp; Delivery Info</h2>
          <form id="profile-form" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Full Name</label>
              <input type="text" name="name" required value="${escapeHtml(user.name)}" class="input-forge">
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Email (Read-only)</label>
              <input type="email" value="${escapeHtml(user.email)}" disabled class="input-forge opacity-60 cursor-not-allowed">
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Contact Number</label>
              <input type="tel" name="contact" required value="${escapeHtml(user.contact)}" class="input-forge">
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Shipping Address</label>
              <textarea name="address" rows="3" required class="input-forge">${escapeHtml(user.address)}</textarea>
            </div>
            <button type="submit" class="btn-ember w-full text-xs py-3">Save Changes</button>
          </form>

          ${user.role !== 'admin' ? `
            <div class="pt-5 border-t border-white/10">
              <p class="text-xs text-smoke mb-2">GDPR Right to Erasure (Article 17)</p>
              <button type="button" id="delete-account-btn" class="w-full py-2.5 px-4 rounded-lg text-xs font-bold uppercase tracking-wider border border-red-500/40 text-red-400 hover:bg-red-500/15 transition">
                Delete My Account Permanently
              </button>
            </div>
          ` : ''}
        </div>
      </div>

      <!-- Order History -->
      <div class="lg:col-span-7">
        <div class="glass-panel rounded-2xl p-6 sm:p-7 border border-white/10">
          <div class="flex items-center justify-between mb-5">
            <h2 class="font-display text-2xl font-extrabold uppercase text-white">Order History (${orders.length})</h2>
            <a href="/supplements" class="text-xs font-bold uppercase tracking-wider text-ember-glow hover:underline">Shop More →</a>
          </div>
          ${orders.length
            ? `<div class="space-y-4">
                 ${orders.map(o => {
                   const items = parseJsonSafe(o.items_json, []);
                   const badgeCls = o.status === 'Delivered'
                     ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                     : o.status === 'Shipped'
                       ? 'bg-sky-500/15 text-sky-300 border-sky-400/40'
                       : 'bg-ember/15 text-ember-glow border-ember/40';
                   return `
                   <div class="rounded-xl bg-steel/70 border border-white/10 p-5 space-y-3">
                     <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                       <div>
                         <p class="font-mono text-sm font-bold text-white">${escapeHtml(o.order_code)}</p>
                         <p class="text-[11px] text-smoke">${formatDateReadable(o.created_at)} • ${escapeHtml(o.payment_method)}</p>
                       </div>
                       <div class="flex items-center gap-3">
                         <span class="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-bold border ${badgeCls}">${escapeHtml(o.status)}</span>
                         <span class="font-mono font-bold text-white">${formatINR(o.total)}</span>
                       </div>
                     </div>
                     <ul class="space-y-1.5 text-xs text-ash">
                       ${items.map(it => `<li class="flex justify-between"><span>${it.qty}× <strong class="text-gray-200">${escapeHtml(it.name)}</strong> (${escapeHtml(it.flavor || 'Std')})</span><span class="font-mono text-white">${formatINR(it.price * it.qty)}</span></li>`).join('')}
                     </ul>
                   </div>`;
                 }).join('')}
               </div>`
            : `<div class="text-center py-12 space-y-3">
                 <p class="text-ash">You haven't placed an order yet.</p>
                 <a href="/supplements" class="btn-ember text-xs">Explore Supplements</a>
               </div>`
          }
        </div>
      </div>
    </div>
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: 'My Account | Harshit Lifts',
    description: 'Manage your Harshit Lifts profile, order history, and GDPR data privacy preferences.',
    canonicalPath: '/account',
    robots: 'noindex, nofollow',
    bodyHtml
  });
}

function renderAdminPage({ baseUrl, user, stats, supplements, blogs, usersList, orders, gdprRequests, messages }) {
  const bodyHtml = `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
    <!-- Top Bar -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/10">
      <div>
        <span class="section-kicker">Administrator Console</span>
        <h1 class="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-1">Harshit Lifts Command</h1>
        <p class="text-xs font-mono text-smoke mt-1">Signed in as ${escapeHtml(user.email)} • SQLite Persistent Store</p>
      </div>
      <div class="flex flex-wrap gap-2.5">
        <a href="/sitemap.xml" target="_blank" class="btn-ghost !py-2 !px-3.5 text-[11px]">Sitemap.xml</a>
        <a href="/robots.txt" target="_blank" class="btn-ghost !py-2 !px-3.5 text-[11px]">Robots.txt</a>
        <button type="button" data-logout class="btn-ghost !py-2 !px-3.5 text-[11px]">Logout</button>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 my-8">
      <div class="forge-card rounded-xl p-5">
        <p class="text-[10px] font-mono uppercase text-smoke">Supplements</p>
        <p class="font-display text-4xl font-extrabold text-white mt-1">${stats.supplements}</p>
      </div>
      <div class="forge-card rounded-xl p-5">
        <p class="text-[10px] font-mono uppercase text-smoke">SEO Blogs</p>
        <p class="font-display text-4xl font-extrabold text-ember-glow mt-1">${stats.blogs}</p>
      </div>
      <div class="forge-card rounded-xl p-5">
        <p class="text-[10px] font-mono uppercase text-smoke">Users</p>
        <p class="font-display text-4xl font-extrabold text-white mt-1">${stats.users}</p>
      </div>
      <div class="forge-card rounded-xl p-5">
        <p class="text-[10px] font-mono uppercase text-smoke">Orders</p>
        <p class="font-display text-4xl font-extrabold text-white mt-1">${stats.orders}</p>
      </div>
      <div class="forge-card rounded-xl p-5 col-span-2 lg:col-span-1">
        <p class="text-[10px] font-mono uppercase text-smoke">Revenue</p>
        <p class="font-display text-4xl font-extrabold text-emerald-400 mt-1">${formatINR(stats.revenue)}</p>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex flex-wrap gap-2 mb-6" role="tablist">
      <button type="button" data-admin-tab="supplements" class="admin-tab-btn px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-ember text-white">Supplements (${supplements.length})</button>
      <button type="button" data-admin-tab="blogs" class="admin-tab-btn px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-steel border border-white/10 text-ash hover:text-white">SEO Blogs (${blogs.length})</button>
      <button type="button" data-admin-tab="orders" class="admin-tab-btn px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-steel border border-white/10 text-ash hover:text-white">Orders (${orders.length})</button>
      <button type="button" data-admin-tab="users" class="admin-tab-btn px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-steel border border-white/10 text-ash hover:text-white">Users (${usersList.length})</button>
      <button type="button" data-admin-tab="compliance" class="admin-tab-btn px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-steel border border-white/10 text-ash hover:text-white">GDPR &amp; Inbox (${gdprRequests.length + messages.length})</button>
    </div>

    <!-- Supplements Panel -->
    <div data-admin-panel="supplements" class="space-y-6">
      <div class="glass-panel rounded-2xl p-6 border border-white/10">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-display text-2xl font-extrabold uppercase text-white" id="supp-form-title">Add New Supplement</h2>
          <button type="button" id="supp-reset-btn" class="hidden text-xs font-mono text-ash hover:text-white">Cancel Edit</button>
        </div>
        <form id="admin-supp-form" class="grid grid-cols-1 md:grid-cols-12 gap-4">
          <input type="hidden" name="id" id="supp-id">
          <div class="md:col-span-4">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Supplement Name *</label>
            <input type="text" name="name" required class="input-forge !py-2 text-sm" placeholder="e.g. HyperDrive Creatine">
          </div>
          <div class="md:col-span-3">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Category *</label>
            <select name="category" required class="input-forge !py-2 text-sm">
              <option>Protein</option>
              <option>Strength</option>
              <option>Pre-Workout</option>
              <option>Recovery</option>
              <option>Mass Gainer</option>
              <option>Wellness</option>
              <option>Fat Loss</option>
            </select>
          </div>
          <div class="md:col-span-2">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">MRP (₹) *</label>
            <input type="number" name="mrp" required min="1" class="input-forge !py-2 text-sm font-mono">
          </div>
          <div class="md:col-span-2">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Offer Price (₹) *</label>
            <input type="number" name="price" required min="1" class="input-forge !py-2 text-sm font-mono">
          </div>
          <div class="md:col-span-1">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Stock</label>
            <input type="number" name="stock" value="50" min="0" class="input-forge !py-2 text-sm font-mono">
          </div>

          <div class="md:col-span-3">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Weight</label>
            <input type="text" name="weight" value="1 kg" class="input-forge !py-2 text-sm">
          </div>
          <div class="md:col-span-2">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Servings</label>
            <input type="number" name="servings" value="30" min="1" class="input-forge !py-2 text-sm font-mono">
          </div>
          <div class="md:col-span-3">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Serving Size</label>
            <input type="text" name="serving_size" value="33g (1 scoop)" class="input-forge !py-2 text-sm">
          </div>
          <div class="md:col-span-4">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Image Path</label>
            <select name="image" class="input-forge !py-2 text-sm">
              <option value="/images/prod-whey.jpg">Whey Studio Shot</option>
              <option value="/images/prod-creatine.jpg">Creatine Studio Shot</option>
              <option value="/images/prod-preworkout.jpg">Pre-Workout Studio Shot</option>
              <option value="/images/prod-recovery.jpg">Recovery Studio Shot</option>
              <option value="/images/prod-gainer.jpg">Gainer/Casein Studio Shot</option>
              <option value="/images/prod-essentials.jpg">Vitamins/Omega Studio Shot</option>
            </select>
          </div>

          <div class="md:col-span-6">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Tagline</label>
            <input type="text" name="tagline" class="input-forge !py-2 text-sm" placeholder="Short punchy benefit line">
          </div>
          <div class="md:col-span-3">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Flavors (comma-separated)</label>
            <input type="text" name="flavors" value="Chocolate,Vanilla" class="input-forge !py-2 text-sm">
          </div>
          <div class="md:col-span-3">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Badge</label>
            <input type="text" name="badge" placeholder="New / Bestseller" class="input-forge !py-2 text-sm">
          </div>

          <div class="md:col-span-6">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Short Description</label>
            <textarea name="short_desc" rows="2" class="input-forge !py-2 text-sm"></textarea>
          </div>
          <div class="md:col-span-6">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Ingredients</label>
            <textarea name="ingredients" rows="2" class="input-forge !py-2 text-sm"></textarea>
          </div>

          <div class="md:col-span-12 flex flex-wrap items-center justify-between gap-4 pt-2">
            <label class="inline-flex items-center gap-2 text-xs text-ash cursor-pointer">
              <input type="checkbox" name="is_featured" value="1" class="w-4 h-4 accent-[#FF4500]">
              Feature on Homepage
            </label>
            <button type="submit" class="btn-ember !py-2.5 !px-6 text-xs" id="supp-submit-btn">Save Supplement</button>
          </div>
        </form>
      </div>

      <div class="glass-panel rounded-2xl border border-white/10 overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-steel/80 text-[11px] font-mono uppercase text-ash border-b border-white/10">
            <tr>
              <th class="py-3.5 px-4">Product</th>
              <th class="py-3.5 px-4">Category</th>
              <th class="py-3.5 px-4">MRP</th>
              <th class="py-3.5 px-4">Price</th>
              <th class="py-3.5 px-4">Stock</th>
              <th class="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            ${supplements.map(s => `
              <tr class="hover:bg-white/[0.02]">
                <td class="py-3 px-4">
                  <div class="flex items-center gap-3">
                    <img src="${escapeHtml(s.image)}" alt="" class="w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0">
                    <div>
                      <a href="/supplements/${escapeHtml(s.slug)}" class="font-bold text-white hover:text-ember-glow">${escapeHtml(s.name)}</a>
                      <p class="text-[11px] text-smoke font-mono">${escapeHtml(s.weight)} ${s.is_featured ? '• ★ Featured' : ''}</p>
                    </div>
                  </div>
                </td>
                <td class="py-3 px-4 text-ash text-xs">${escapeHtml(s.category)}</td>
                <td class="py-3 px-4 font-mono text-smoke">${formatINR(s.mrp)}</td>
                <td class="py-3 px-4 font-mono font-bold text-white">${formatINR(s.price)}</td>
                <td class="py-3 px-4 font-mono ${s.stock < 10 ? 'text-amber-400' : 'text-emerald-400'}">${s.stock}</td>
                <td class="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                  <button type="button" class="edit-supp-btn text-xs font-mono text-ember-glow hover:underline" data-id="${s.id}">Edit</button>
                  <button type="button" class="del-supp-btn text-xs font-mono text-red-400 hover:underline" data-id="${s.id}">Delete</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Blogs Panel -->
    <div data-admin-panel="blogs" class="hidden space-y-6">
      <div class="glass-panel rounded-2xl p-6 border border-white/10">
        <h2 class="font-display text-2xl font-extrabold uppercase text-white mb-4">Publish New SEO Blog Post</h2>
        <form id="admin-blog-form" class="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div class="md:col-span-6">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Blog Title *</label>
            <input type="text" name="title" required class="input-forge !py-2 text-sm" placeholder="SEO-friendly H1 headline">
          </div>
          <div class="md:col-span-3">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Category</label>
            <input type="text" name="category" value="Nutrition Guide" class="input-forge !py-2 text-sm">
          </div>
          <div class="md:col-span-3">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Read Time</label>
            <input type="text" name="read_time" value="7 min read" class="input-forge !py-2 text-sm">
          </div>
          <div class="md:col-span-6">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Meta Description *</label>
            <input type="text" name="meta_description" required class="input-forge !py-2 text-sm" placeholder="145–160 char description for Google & Bing">
          </div>
          <div class="md:col-span-6">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Meta Keywords (comma-separated)</label>
            <input type="text" name="meta_keywords" class="input-forge !py-2 text-sm" placeholder="whey protein, fitness guide, creatine">
          </div>
          <div class="md:col-span-12">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Excerpt *</label>
            <input type="text" name="excerpt" required class="input-forge !py-2 text-sm">
          </div>
          <div class="md:col-span-12">
            <label class="block text-[11px] font-mono uppercase text-ash mb-1">Article Content (HTML supported) *</label>
            <textarea name="content" rows="4" required class="input-forge !py-2 text-sm font-mono" placeholder="<h2>Section</h2><p>Content...</p>"></textarea>
          </div>
          <div class="md:col-span-12 text-right">
            <button type="submit" class="btn-ember !py-2.5 !px-6 text-xs">Publish Blog</button>
          </div>
        </form>
      </div>

      <div class="glass-panel rounded-2xl border border-white/10 overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-steel/80 text-[11px] font-mono uppercase text-ash border-b border-white/10">
            <tr><th class="py-3 px-4">Title</th><th class="py-3 px-4">Category</th><th class="py-3 px-4">Published</th><th class="py-3 px-4 text-right">Actions</th></tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            ${blogs.map(b => `
              <tr>
                <td class="py-3 px-4"><a href="/blog/${escapeHtml(b.slug)}" class="font-semibold text-white hover:text-ember-glow">${escapeHtml(b.title)}</a></td>
                <td class="py-3 px-4 text-xs text-ash">${escapeHtml(b.category)}</td>
                <td class="py-3 px-4 text-xs font-mono text-smoke">${escapeHtml(b.published_at)}</td>
                <td class="py-3 px-4 text-right">
                  <button type="button" class="del-blog-btn text-xs font-mono text-red-400 hover:underline" data-id="${b.id}">Delete</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Orders Panel -->
    <div data-admin-panel="orders" class="hidden glass-panel rounded-2xl border border-white/10 overflow-x-auto">
      <table class="w-full text-sm text-left">
        <thead class="bg-steel/80 text-[11px] font-mono uppercase text-ash border-b border-white/10">
          <tr><th class="py-3 px-4">Order ID</th><th class="py-3 px-4">Customer</th><th class="py-3 px-4">Total</th><th class="py-3 px-4">Payment</th><th class="py-3 px-4">Status</th></tr>
        </thead>
        <tbody class="divide-y divide-white/[0.06]">
          ${orders.map(o => `
            <tr>
              <td class="py-3 px-4 font-mono font-bold text-white">${escapeHtml(o.order_code)}</td>
              <td class="py-3 px-4"><p class="text-white font-medium">${escapeHtml(o.customer_name)}</p><p class="text-xs text-smoke">${escapeHtml(o.customer_email)}</p></td>
              <td class="py-3 px-4 font-mono text-white">${formatINR(o.total)}</td>
              <td class="py-3 px-4 text-xs font-mono text-ash">${escapeHtml(o.payment_method)}</td>
              <td class="py-3 px-4">
                <select data-order-status="${o.id}" class="input-forge !py-1.5 !px-2 text-xs font-mono w-36">
                  ${['Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(st => `<option ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <!-- Users Panel -->
    <div data-admin-panel="users" class="hidden glass-panel rounded-2xl border border-white/10 overflow-x-auto">
      <table class="w-full text-sm text-left">
        <thead class="bg-steel/80 text-[11px] font-mono uppercase text-ash border-b border-white/10">
          <tr><th class="py-3 px-4">Name</th><th class="py-3 px-4">Email</th><th class="py-3 px-4">Contact</th><th class="py-3 px-4">Address</th><th class="py-3 px-4">Role</th><th class="py-3 px-4">SHA-1 Digest</th></tr>
        </thead>
        <tbody class="divide-y divide-white/[0.06]">
          ${usersList.map(u => `
            <tr>
              <td class="py-3 px-4 font-semibold text-white">${escapeHtml(u.name)}</td>
              <td class="py-3 px-4 text-xs text-ash">${escapeHtml(u.email)}</td>
              <td class="py-3 px-4 text-xs font-mono text-ash">${escapeHtml(u.contact)}</td>
              <td class="py-3 px-4 text-xs text-smoke max-w-xs truncate">${escapeHtml(u.address)}</td>
              <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${u.role === 'admin' ? 'bg-ember/20 text-ember-glow' : 'bg-steel text-ash'}">${escapeHtml(u.role)}</span></td>
              <td class="py-3 px-4 text-[10px] font-mono text-smoke">${escapeHtml(String(u.password_sha1).slice(0, 12))}…</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <!-- GDPR & Contact Inbox Panel -->
    <div data-admin-panel="compliance" class="hidden space-y-6">
      <div class="glass-panel rounded-2xl p-6 border border-white/10">
        <h3 class="font-display text-2xl font-extrabold uppercase text-white mb-4">GDPR Data Requests (${gdprRequests.length})</h3>
        ${gdprRequests.length
          ? `<div class="space-y-3">${gdprRequests.map(r => `<div class="p-4 rounded-xl bg-steel/70 border border-white/10 text-xs flex flex-wrap justify-between gap-2"><div><strong class="text-white">${escapeHtml(r.name)}</strong> (${escapeHtml(r.email)}) — <span class="text-ember-glow">${escapeHtml(r.request_type)}</span><p class="text-smoke mt-1">${escapeHtml(r.details || 'No extra details')}</p></div><span class="font-mono text-emerald-400">${escapeHtml(r.status)} • ${escapeHtml(r.created_at)}</span></div>`).join('')}</div>`
          : `<p class="text-sm text-smoke">No GDPR requests submitted yet.</p>`
        }
      </div>
      <div class="glass-panel rounded-2xl p-6 border border-white/10">
        <h3 class="font-display text-2xl font-extrabold uppercase text-white mb-4">Contact Messages (${messages.length})</h3>
        ${messages.length
          ? `<div class="space-y-3">${messages.map(m => `<div class="p-4 rounded-xl bg-steel/70 border border-white/10 text-xs"><p class="text-white font-bold">${escapeHtml(m.subject)} <span class="font-normal text-smoke">— ${escapeHtml(m.name)} (${escapeHtml(m.email)})</span></p><p class="text-ash mt-1">${escapeHtml(m.message)}</p></div>`).join('')}</div>`
          : `<p class="text-sm text-smoke">No contact messages yet.</p>`
        }
      </div>
    </div>
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: 'Admin Console | Harshit Lifts',
    description: 'Harshit Lifts administration panel for supplements, blogs, users, orders, and GDPR requests.',
    canonicalPath: '/admin',
    robots: 'noindex, nofollow',
    bodyHtml,
    extraScripts: `<script src="/js/admin.js" defer></script>`
  });
}

module.exports = {
  renderLoginPage,
  renderRegisterPage,
  renderAccountPage,
  renderAdminPage
};
