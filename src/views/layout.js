const { escapeHtml, formatINR, discountPercent } = require('../utils');
const { renderSeoHead } = require('../seo');

function renderHeader(user) {
  const userNav = user
    ? user.role === 'admin'
      ? `<a href="/admin" class="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-ember/15 border border-ember/50 text-ember-glow hover:bg-ember hover:text-white transition">
           <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
           Admin
         </a>`
      : `<a href="/account" class="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-alabaster hover:border-ember/60 hover:text-white transition">
           <span class="w-5 h-5 rounded-full bg-ember text-white inline-flex items-center justify-center text-[10px]">${escapeHtml((user.name || 'U')[0].toUpperCase())}</span>
           ${escapeHtml((user.name || 'Account').split(' ')[0])}
         </a>`
    : `<a href="/login" class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-ash hover:text-white border border-white/10 hover:border-ember/50 transition">
         <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>
         Login
       </a>`;

  const mobileUserLinks = user
    ? user.role === 'admin'
      ? `<a href="/admin" class="block py-2.5 text-sm font-bold uppercase tracking-wider text-ember-glow">Admin Panel</a>
         <button type="button" data-logout class="block w-full text-left py-2.5 text-sm font-semibold text-ash hover:text-white">Logout</button>`
      : `<a href="/account" class="block py-2.5 text-sm font-bold uppercase tracking-wider text-white">My Account (${escapeHtml(user.name)})</a>
         <button type="button" data-logout class="block w-full text-left py-2.5 text-sm font-semibold text-ash hover:text-white">Logout</button>`
    : `<div class="grid grid-cols-2 gap-3 pt-2">
         <a href="/login" class="btn-ghost !py-2.5 text-xs">Login</a>
         <a href="/register" class="btn-ember !py-2.5 text-xs">Join Now</a>
       </div>`;

  return `
  <div id="scroll-progress" aria-hidden="true"></div>
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <!-- Announcement Bar -->
  <div class="bg-gradient-to-r from-ember-dark via-ember to-ember-dark text-white text-[11px] sm:text-xs font-semibold tracking-wider uppercase py-2 px-4 text-center">
    <span class="inline-flex items-center gap-2">
      <svg class="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clip-rule="evenodd"/></svg>
      Free Express Shipping Above ₹1,999 &nbsp;•&nbsp; Code <strong class="font-mono bg-black/25 px-1.5 py-0.5 rounded">LIFTS10</strong> for Extra 10% Off
    </span>
  </div>

  <!-- Main Navigation -->
  <header id="site-header" class="sticky top-0 z-50 border-b border-white/[0.07] bg-obsidian/85 backdrop-blur-xl transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-[72px] gap-4">
        <a href="/" class="flex items-center shrink-0 group" aria-label="Harshit Lifts Home">
          <img src="/images/logo.svg?v=2" alt="Harshit Lifts Logo" width="232" height="44" class="h-10 sm:h-11 w-auto transition-transform duration-300 group-hover:scale-[1.03]">
        </a>

        <nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-7">
          <a href="/" class="text-xs font-bold uppercase tracking-[0.12em] text-ash hover:text-white transition">Home</a>
          <a href="/supplements" class="text-xs font-bold uppercase tracking-[0.12em] text-ash hover:text-white transition">Supplements</a>
          <a href="/blog" class="text-xs font-bold uppercase tracking-[0.12em] text-ash hover:text-white transition">Training Blog</a>
          <a href="/about" class="text-xs font-bold uppercase tracking-[0.12em] text-ash hover:text-white transition">About</a>
          <a href="/contact" class="text-xs font-bold uppercase tracking-[0.12em] text-ash hover:text-white transition">Contact</a>
        </nav>

        <div class="flex items-center gap-2.5 sm:gap-3">
          ${userNav}
          ${user && user.role === 'admin'
            ? `<button type="button" data-logout class="hidden sm:inline-flex items-center px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-ash hover:text-white transition" title="Logout">Logout</button>`
            : ''
          }
          <button type="button" id="cart-toggle" aria-label="Open shopping cart" class="relative inline-flex items-center justify-center w-10 h-10 rounded-lg bg-steel border border-white/10 hover:border-ember/60 text-alabaster transition group">
            <svg class="w-5 h-5 group-hover:text-ember-glow transition" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"/></svg>
            <span id="cart-badge" class="hidden absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-ember text-white text-[10px] font-bold font-mono flex items-center justify-center shadow-ember">0</span>
          </button>
          <button type="button" id="mobile-menu-toggle" aria-label="Toggle menu" aria-expanded="false" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-steel border border-white/10 text-alabaster hover:border-ember/60 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div id="mobile-menu" class="lg:hidden border-t border-white/[0.07]">
        <nav aria-label="Mobile Navigation" class="py-4 space-y-1">
          <a href="/" class="block py-2.5 text-sm font-bold uppercase tracking-wider text-ash hover:text-white">Home</a>
          <a href="/supplements" class="block py-2.5 text-sm font-bold uppercase tracking-wider text-ash hover:text-white">Supplements</a>
          <a href="/blog" class="block py-2.5 text-sm font-bold uppercase tracking-wider text-ash hover:text-white">Training Blog</a>
          <a href="/about" class="block py-2.5 text-sm font-bold uppercase tracking-wider text-ash hover:text-white">About Harshit Lifts</a>
          <a href="/contact" class="block py-2.5 text-sm font-bold uppercase tracking-wider text-ash hover:text-white">Contact</a>
          <a href="/gdpr-compliance" class="block py-2.5 text-sm font-bold uppercase tracking-wider text-ash hover:text-white">GDPR & Privacy</a>
          <div class="pt-3 border-t border-white/10">${mobileUserLinks}</div>
        </nav>
      </div>
    </div>
  </header>`;
}

function renderFooter() {
  return `
  <footer class="relative border-t border-white/[0.08] bg-forge mt-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
        <!-- Brand -->
        <div class="lg:col-span-4 space-y-4">
          <a href="/" class="inline-block">
            <img src="/images/logo.svg?v=2" alt="Harshit Lifts" width="232" height="44" class="h-11 w-auto" loading="lazy">
          </a>
          <p class="text-sm text-ash leading-relaxed max-w-sm">
            Clinical-grade, third-party lab-tested sports nutrition engineered for serious lifters. Zero amino spiking, zero hidden proprietary blends — just verified strength.
          </p>
          <div class="flex flex-wrap gap-2 pt-1">
            <span class="px-2.5 py-1 rounded border border-white/10 bg-steel text-[10px] font-mono uppercase tracking-wider text-ash">ISO-17025 Tested</span>
            <span class="px-2.5 py-1 rounded border border-white/10 bg-steel text-[10px] font-mono uppercase tracking-wider text-ash">GMP Certified</span>
            <span class="px-2.5 py-1 rounded border border-white/10 bg-steel text-[10px] font-mono uppercase tracking-wider text-ash">GDPR Ready</span>
          </div>
        </div>

        <!-- Shop -->
        <div class="lg:col-span-2">
          <h3 class="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">Supplements</h3>
          <ul class="space-y-2.5 text-sm text-ash">
            <li><a href="/supplements" class="hover:text-ember-glow transition">All Supplements</a></li>
            <li><a href="/supplements?category=Protein" class="hover:text-ember-glow transition">Whey Protein</a></li>
            <li><a href="/supplements?category=Strength" class="hover:text-ember-glow transition">Creatine</a></li>
            <li><a href="/supplements?category=Pre-Workout" class="hover:text-ember-glow transition">Pre-Workout</a></li>
            <li><a href="/supplements?category=Recovery" class="hover:text-ember-glow transition">EAA &amp; Recovery</a></li>
            <li><a href="/supplements?category=Wellness" class="hover:text-ember-glow transition">Omega-3 &amp; Vitamins</a></li>
          </ul>
        </div>

        <!-- Resources -->
        <div class="lg:col-span-2">
          <h3 class="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">Resources</h3>
          <ul class="space-y-2.5 text-sm text-ash">
            <li><a href="/blog" class="hover:text-ember-glow transition">Training Blog</a></li>
            <li><a href="/#macro-calculator" class="hover:text-ember-glow transition">Protein Calculator</a></li>
            <li><a href="/about" class="hover:text-ember-glow transition">Lab Testing &amp; Story</a></li>
            <li><a href="/contact" class="hover:text-ember-glow transition">Contact Support</a></li>
            <li><a href="/sitemap.xml" class="hover:text-ember-glow transition">XML Sitemap</a></li>
            <li><a href="/robots.txt" class="hover:text-ember-glow transition">Robots.txt</a></li>
          </ul>
        </div>

        <!-- Legal & Newsletter -->
        <div class="lg:col-span-4 space-y-6">
          <div>
            <h3 class="text-xs font-bold uppercase tracking-[0.16em] text-white mb-3">Legal &amp; Compliance</h3>
            <ul class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-ash">
              <li><a href="/terms-and-conditions" class="hover:text-ember-glow transition">Terms &amp; Conditions</a></li>
              <li><a href="/privacy-policy" class="hover:text-ember-glow transition">Privacy Policy</a></li>
              <li><a href="/cookie-policy" class="hover:text-ember-glow transition">Cookie Policy</a></li>
              <li><a href="/gdpr-compliance" class="hover:text-ember-glow transition">GDPR Compliance</a></li>
              <li class="col-span-2">
                <button type="button" id="open-cookie-settings" class="text-ember-glow hover:underline text-sm font-medium">
                  Manage Cookie Preferences
                </button>
              </li>
            </ul>
          </div>

          <form id="newsletter-form" class="space-y-2.5">
            <label for="newsletter-email" class="block text-xs font-bold uppercase tracking-[0.14em] text-white">Join The Forge Dispatch</label>
            <div class="flex gap-2">
              <input type="email" id="newsletter-email" name="email" required placeholder="your@email.com" class="input-forge !py-2.5 text-sm">
              <button type="submit" class="btn-ember !py-2.5 !px-4 text-xs shrink-0">Join</button>
            </div>
            <p class="text-[11px] text-smoke">Weekly hypertrophy guides &amp; exclusive drop alerts. Unsubscribe anytime.</p>
          </form>
        </div>
      </div>

      <div class="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-smoke">
        <p>&copy; ${new Date().getFullYear()} <strong class="text-ash">Harshit Lifts</strong>. All rights reserved. Prices inclusive of applicable taxes (MRP shown on all packs).</p>
        <p>Built for pure strength • <a href="/account" class="hover:text-white transition">Account</a> • <a href="/admin" class="hover:text-white transition">Admin</a></p>
      </div>
    </div>
  </footer>`;
}

function renderCartDrawer() {
  return `
  <!-- Slide-Over Cart Drawer -->
  <div id="cart-backdrop" class="drawer-backdrop fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"></div>
  <aside id="cart-drawer" aria-label="Shopping Cart" class="drawer-panel fixed top-0 right-0 z-[80] h-full w-full max-w-md bg-forge border-l border-white/10 shadow-2xl flex flex-col">
    <div class="flex items-center justify-between px-6 py-5 border-b border-white/10">
      <div>
        <h2 class="font-display text-2xl font-extrabold uppercase tracking-wide text-white">Your Lift Bag</h2>
        <p class="text-xs text-smoke">Free shipping unlocks at ₹1,999</p>
      </div>
      <button type="button" id="cart-close" aria-label="Close cart" class="w-9 h-9 rounded-lg bg-steel border border-white/10 text-ash hover:text-white hover:border-ember transition flex items-center justify-center">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    <!-- Free shipping meter -->
    <div class="px-6 py-3 bg-steel/60 border-b border-white/[0.06]">
      <div class="flex justify-between text-[11px] font-mono text-ash mb-1.5">
        <span id="shipping-meter-text">Add ₹1,999 more for FREE Shipping</span>
        <span id="shipping-meter-pct">0%</span>
      </div>
      <div class="h-1.5 rounded-full bg-iron overflow-hidden">
        <div id="shipping-meter-bar" class="h-full bg-gradient-to-r from-ember to-volt transition-all duration-500" style="width:0%"></div>
      </div>
    </div>

    <div id="cart-items" class="flex-1 overflow-y-auto px-6 py-4 space-y-4"></div>

    <div class="border-t border-white/10 p-6 space-y-3 bg-obsidian/70">
      <div class="flex gap-2">
        <input type="text" id="cart-coupon" placeholder="Coupon (try LIFTS10)" class="input-forge !py-2 text-xs uppercase font-mono">
        <button type="button" id="apply-coupon" class="btn-ghost !py-2 !px-3.5 text-xs shrink-0">Apply</button>
      </div>
      <div class="space-y-1.5 text-sm">
        <div class="flex justify-between text-ash"><span>Subtotal</span><span id="cart-subtotal" class="font-mono text-white">₹0</span></div>
        <div id="cart-discount-row" class="hidden flex justify-between text-emerald-400"><span>Discount (LIFTS10)</span><span id="cart-discount" class="font-mono">-₹0</span></div>
        <div class="flex justify-between text-ash"><span>Shipping</span><span id="cart-shipping" class="font-mono text-white">FREE</span></div>
        <div class="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10"><span>Total</span><span id="cart-total" class="font-mono text-ember-glow">₹0</span></div>
      </div>
      <button type="button" id="cart-checkout-btn" class="btn-ember w-full text-sm">Proceed to Checkout</button>
    </div>
  </aside>

  <!-- Checkout Modal -->
  <div id="checkout-modal" class="hidden fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
    <div class="glass-panel rounded-2xl w-full max-w-lg max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-white/15">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-display text-3xl font-extrabold uppercase text-white">Complete Order</h3>
        <button type="button" id="checkout-close" class="w-9 h-9 rounded-lg bg-steel border border-white/10 text-ash hover:text-white flex items-center justify-center">✕</button>
      </div>
      <form id="checkout-form" class="space-y-4">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Full Name</label>
          <input type="text" name="customer_name" required class="input-forge" placeholder="Your full name">
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Email</label>
            <input type="email" name="customer_email" required class="input-forge" placeholder="you@email.com">
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Contact Number</label>
            <input type="tel" name="customer_contact" required class="input-forge" placeholder="+91 98765 43210">
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Shipping Address</label>
          <textarea name="shipping_address" rows="3" required class="input-forge" placeholder="House / Flat, Street, City, State, PIN code"></textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1">Payment Method</label>
          <select name="payment_method" class="input-forge">
            <option value="COD">Cash on Delivery (COD)</option>
            <option value="UPI">UPI (Simulated Instant Pay)</option>
            <option value="CARD">Credit / Debit Card (Simulated)</option>
          </select>
        </div>
        <button type="submit" class="btn-ember w-full text-sm">Place Order Now</button>
      </form>
    </div>
  </div>`;
}

function renderCookieConsent() {
  return `
  <!-- GDPR Cookie Consent Banner -->
  <div id="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie Consent" class="hidden fixed bottom-4 left-4 right-4 z-[85] max-w-4xl mx-auto">
    <div class="glass-panel rounded-2xl p-5 sm:p-6 border border-ember/35 shadow-2xl">
      <div class="flex flex-col lg:flex-row lg:items-center gap-5">
        <div class="flex-1 space-y-1.5">
          <div class="flex items-center gap-2">
            <span class="badge-ember !text-[10px]">Cookie &amp; GDPR Notice</span>
          </div>
          <h3 class="text-base font-bold text-white">Your Privacy, Your Control</h3>
          <p class="text-xs sm:text-sm text-ash leading-relaxed">
            Harshit Lifts uses essential cookies to keep your cart and account secure, plus optional analytics and marketing cookies to enhance recommendations.
            Read our <a href="/cookie-policy" class="text-ember-glow underline">Cookie Policy</a>,
            <a href="/privacy-policy" class="text-ember-glow underline">Privacy Policy</a> &amp;
            <a href="/gdpr-compliance" class="text-ember-glow underline">GDPR Rights</a>.
          </p>
        </div>
        <div class="flex flex-wrap gap-2.5 shrink-0">
          <button type="button" id="cookie-customize" class="btn-ghost !py-2.5 !px-4 text-xs">Customize</button>
          <button type="button" id="cookie-reject" class="btn-ghost !py-2.5 !px-4 text-xs">Reject Non-Essential</button>
          <button type="button" id="cookie-accept-all" class="btn-ember !py-2.5 !px-5 text-xs">Accept All</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Granular Cookie Preferences Modal -->
  <div id="cookie-modal" role="dialog" aria-modal="true" aria-label="Manage Cookie Preferences" class="hidden fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
    <div class="glass-panel rounded-2xl w-full max-w-lg p-6 sm:p-7 border border-white/15 shadow-2xl space-y-5">
      <div class="flex items-center justify-between">
        <h3 class="font-display text-2xl font-extrabold uppercase text-white">Cookie Preferences</h3>
        <button type="button" id="cookie-modal-close" class="w-8 h-8 rounded-lg bg-steel border border-white/10 text-ash hover:text-white flex items-center justify-center">✕</button>
      </div>
      <div class="space-y-3">
        <div class="p-4 rounded-xl bg-steel/70 border border-white/10 flex items-start justify-between gap-4">
          <div>
            <p class="text-sm font-bold text-white">Strictly Necessary Cookies</p>
            <p class="text-xs text-ash mt-0.5">Required for login sessions, CSRF safety, cart state, and saving this consent choice.</p>
          </div>
          <span class="text-[11px] font-mono uppercase text-emerald-400 font-bold shrink-0">Always On</span>
        </div>
        <label class="p-4 rounded-xl bg-steel/70 border border-white/10 flex items-start justify-between gap-4 cursor-pointer hover:border-ember/40 transition">
          <div>
            <p class="text-sm font-bold text-white">Analytics &amp; Performance</p>
            <p class="text-xs text-ash mt-0.5">Helps us understand top-performing supplements and improve page load speed.</p>
          </div>
          <input type="checkbox" id="pref-analytics" class="mt-1 w-5 h-5 accent-[#FF4500] shrink-0">
        </label>
        <label class="p-4 rounded-xl bg-steel/70 border border-white/10 flex items-start justify-between gap-4 cursor-pointer hover:border-ember/40 transition">
          <div>
            <p class="text-sm font-bold text-white">Marketing &amp; Personalization</p>
            <p class="text-xs text-ash mt-0.5">Enables tailored stack recommendations and special launch discount alerts.</p>
          </div>
          <input type="checkbox" id="pref-marketing" class="mt-1 w-5 h-5 accent-[#FF4500] shrink-0">
        </label>
      </div>
      <div class="flex justify-end gap-2.5 pt-2">
        <button type="button" id="cookie-save-prefs" class="btn-ember !py-2.5 !px-5 text-xs">Save Preferences</button>
      </div>
    </div>
  </div>`;
}

function renderProductCard(product, idx = 0) {
  const off = discountPercent(product.mrp, product.price);
  const firstFlavor = (product.flavors || 'Standard').split(',')[0].trim();
  const delayClass = idx % 3 === 1 ? 'style="transition-delay:80ms"' : idx % 3 === 2 ? 'style="transition-delay:160ms"' : '';

  return `
  <article class="forge-card card-sheen rounded-2xl overflow-hidden flex flex-col reveal tilt-card" ${delayClass}>
    <div class="relative aspect-square bg-forge overflow-hidden group">
      <a href="/supplements/${escapeHtml(product.slug)}" class="block w-full h-full">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} - ${escapeHtml(product.category)} supplement by Harshit Lifts" loading="lazy" width="500" height="500" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
      </a>
      <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent pointer-events-none"></div>
      <div class="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
        ${product.badge ? `<span class="badge-ember !text-[10px]">${escapeHtml(product.badge)}</span>` : ''}
        ${off > 0 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">-${off}% OFF</span>` : ''}
      </div>
      <span class="absolute bottom-3 left-3 text-[10px] font-mono uppercase tracking-widest text-white/80 bg-black/50 backdrop-blur px-2 py-1 rounded z-10">${escapeHtml(product.category)}</span>
      <span class="absolute bottom-3 right-3 text-xs font-mono font-semibold text-amber-400 bg-black/50 backdrop-blur px-2 py-1 rounded flex items-center gap-1 z-10">
        ★ ${Number(product.rating || 4.8).toFixed(1)}
      </span>
    </div>

    <div class="p-5 flex-1 flex flex-col">
      <a href="/supplements/${escapeHtml(product.slug)}" class="group">
        <h3 class="font-display text-2xl font-extrabold uppercase tracking-tight text-white group-hover:text-ember-glow transition leading-tight">${escapeHtml(product.name)}</h3>
      </a>
      <p class="text-xs text-ash mt-1 line-clamp-2 leading-relaxed">${escapeHtml(product.short_desc)}</p>

      <div class="mt-3 flex items-center gap-2 text-[11px] font-mono text-smoke">
        <span>${escapeHtml(product.weight)}</span>
        <span>•</span>
        <span>${product.servings} servings</span>
      </div>

      <div class="mt-auto pt-4 flex items-end justify-between gap-3 border-t border-white/[0.06] mt-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-xl font-extrabold font-mono text-white">${formatINR(product.price)}</span>
            ${product.mrp > product.price ? `<span class="text-xs font-mono text-smoke line-through">MRP ${formatINR(product.mrp)}</span>` : ''}
          </div>
          <p class="text-[10px] text-emerald-400 font-medium">${product.stock > 0 ? 'In Stock • Ready to Ship' : 'Out of Stock'}</p>
        </div>
        <button
          type="button"
          class="btn-ember !py-2.5 !px-3.5 text-[11px] shrink-0 add-to-cart-btn"
          data-id="${product.id}"
          data-slug="${escapeHtml(product.slug)}"
          data-name="${escapeHtml(product.name)}"
          data-price="${product.price}"
          data-mrp="${product.mrp}"
          data-flavor="${escapeHtml(firstFlavor)}"
          data-image="${escapeHtml(product.image)}"
          ${product.stock <= 0 ? 'disabled' : ''}>
          ${product.stock > 0 ? '+ Add' : 'Sold Out'}
        </button>
      </div>
    </div>
  </article>`;
}

function renderPage({
  baseUrl,
  user = null,
  title,
  description,
  keywords,
  canonicalPath = '/',
  ogImage = '/images/hero-banner.jpg',
  ogType = 'website',
  robots,
  schemas = [],
  bodyHtml = '',
  extraScripts = ''
}) {
  const head = renderSeoHead({
    baseUrl,
    title,
    description,
    keywords,
    canonicalPath,
    ogImage,
    ogType,
    robots,
    schemas
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  ${head}
</head>
<body class="bg-obsidian text-alabaster min-h-screen flex flex-col">
  ${renderHeader(user)}
  <main id="main-content" class="flex-1">
    ${bodyHtml}
  </main>
  ${renderFooter()}
  ${renderCartDrawer()}
  ${renderCookieConsent()}

  <!-- Toast Stack -->
  <div id="toast-container" class="fixed top-24 right-4 z-[100] flex flex-col gap-2.5 pointer-events-none max-w-xs w-full"></div>

  <script src="/js/main.js" defer></script>
  ${extraScripts}
</body>
</html>`;
}

module.exports = { renderPage, renderProductCard };
