/* Harshit Lifts — Frontend Interactive Engine & Animations */
(function () {
  'use strict';

  const CART_KEY = 'hl_cart_v1';
  const CONSENT_KEY = 'hl_cookie_consent_v1';
  const FREE_SHIP_THRESHOLD = 1999;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Toast Notifications ----------
  function toast(message, type = 'success') {
    const stack = document.getElementById('toast-container');
    if (!stack) return;
    const el = document.createElement('div');
    const accent =
      type === 'error'
        ? 'border-red-500/50 bg-red-950/90 text-red-100'
        : type === 'info'
          ? 'border-sky-400/50 bg-slate-900/95 text-sky-100'
          : 'border-ember/60 bg-forge/95 text-white';
    el.className = `pointer-events-auto rounded-xl border ${accent} px-4 py-3 text-xs font-semibold shadow-2xl backdrop-blur-lg transition-all duration-300 translate-x-6 opacity-0 flex items-center gap-2.5`;
    el.innerHTML = `<span class="w-2 h-2 rounded-full ${type === 'error' ? 'bg-red-400' : type === 'info' ? 'bg-sky-400' : 'bg-ember'} shrink-0"></span><span></span>`;
    el.querySelector('span:last-child').textContent = message;
    stack.appendChild(el);
    requestAnimationFrame(() => {
      el.classList.remove('translate-x-6', 'opacity-0');
    });
    setTimeout(() => {
      el.classList.add('translate-x-6', 'opacity-0');
      setTimeout(() => el.remove(), 320);
    }, 3400);
  }
  window.hlToast = toast;

  function formatINR(num) {
    return '₹' + (Number(num) || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }

  // ---------- Scroll Progress Bar & Sticky Header ----------
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');
  function onScroll() {
    const y = window.scrollY || 0;
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, (y / h) * 100) : 0;
      progressBar.style.width = pct + '%';
    }
    if (header) {
      if (y > 24) {
        header.classList.add('bg-obsidian/95', 'shadow-lg', 'border-white/[0.12]');
      } else {
        header.classList.remove('bg-obsidian/95', 'shadow-lg', 'border-white/[0.12]');
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile Menu ----------
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // ---------- Scroll Reveal Observer ----------
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // ---------- Animated Stat Counters ----------
  const counters = document.querySelectorAll('[data-counter]');
  function runCounter(el) {
    const target = parseFloat(el.dataset.counter || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    if (reducedMotion) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(tick);
  }
  if (counters.length) {
    const cObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            cObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((c) => cObs.observe(c));
  }

  // ---------- Subtle 3D Tilt Cards ----------
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ---------- Protein & Stack Calculator ----------
  const macroWeight = document.getElementById('calc-weight');
  const macroGoal = document.getElementById('calc-goal');
  const macroDays = document.getElementById('calc-days');
  function updateMacros() {
    if (!macroWeight || !macroGoal || !macroDays) return;
    const w = Math.max(35, Math.min(180, parseFloat(macroWeight.value) || 72));
    const goal = macroGoal.value;
    const days = parseInt(macroDays.value, 10) || 4;
    const activity = days >= 6 ? 35 : days >= 4 ? 33 : 30;
    let proteinMult = 2.0;
    let calOffset = 0;
    let stack = 'Nitro Isolate Whey + PureCre 200M Creatine + Ignite-X Pre-Workout';

    if (goal === 'lean_bulk') {
      proteinMult = 1.9;
      calOffset = 320;
      stack = 'BulkForge Clean Mass Gainer + PureCre 200M + NightIron Casein';
    } else if (goal === 'cut') {
      proteinMult = 2.2;
      calOffset = -420;
      stack = 'Nitro Isolate Whey + ThermoShred Lean Cut + Hydra EAA+BCAA';
    }

    const protein = Math.round(w * proteinMult);
    const calories = Math.round(w * activity + calOffset);
    const water = Math.max(2.5, (w * 0.048)).toFixed(1);

    document.getElementById('res-protein').textContent = protein + 'g';
    document.getElementById('res-calories').textContent = calories.toLocaleString('en-IN');
    document.getElementById('res-creatine').textContent = w >= 85 ? '5g' : '3–5g';
    document.getElementById('res-water').textContent = water + 'L';
    document.getElementById('res-stack').textContent = stack;
  }
  if (macroWeight) {
    [macroWeight, macroGoal, macroDays].forEach((el) => el.addEventListener('input', updateMacros));
    updateMacros();
  }

  // ---------- PDP Flavor Selector ----------
  const pdpAddBtn = document.getElementById('pdp-add-btn');
  document.querySelectorAll('.flavor-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.flavor-pill').forEach((p) => {
        p.classList.remove('bg-ember', 'border-ember', 'text-white');
        p.classList.add('bg-steel', 'border-white/10', 'text-ash');
      });
      pill.classList.remove('bg-steel', 'border-white/10', 'text-ash');
      pill.classList.add('bg-ember', 'border-ember', 'text-white');
      if (pdpAddBtn) pdpAddBtn.dataset.flavor = pill.dataset.flavor || 'Standard';
    });
  });

  // ---------- Shopping Cart Drawer ----------
  let appliedCoupon = '';
  function getCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  }
  function openCart() {
    document.getElementById('cart-backdrop')?.classList.add('open');
    document.getElementById('cart-drawer')?.classList.add('open');
  }
  function closeCart() {
    document.getElementById('cart-backdrop')?.classList.remove('open');
    document.getElementById('cart-drawer')?.classList.remove('open');
  }

  function renderCart() {
    const cart = getCart();
    const badge = document.getElementById('cart-badge');
    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    if (badge) {
      badge.textContent = String(totalQty);
      badge.classList.toggle('hidden', totalQty === 0);
    }

    const container = document.getElementById('cart-items');
    if (!container) return;

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = appliedCoupon === 'LIFTS10' ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = subtotal - discount;
    const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIP_THRESHOLD ? 0 : 99;
    const total = afterDiscount + shipping;

    const pct = Math.min(100, Math.round((subtotal / FREE_SHIP_THRESHOLD) * 100));
    const meterText = document.getElementById('shipping-meter-text');
    const meterPct = document.getElementById('shipping-meter-pct');
    const meterBar = document.getElementById('shipping-meter-bar');
    if (meterBar) meterBar.style.width = pct + '%';
    if (meterPct) meterPct.textContent = pct + '%';
    if (meterText) {
      meterText.textContent =
        subtotal >= FREE_SHIP_THRESHOLD
          ? 'FREE Express Shipping Unlocked!'
          : `Add ${formatINR(FREE_SHIP_THRESHOLD - subtotal)} more for FREE Shipping`;
    }

    document.getElementById('cart-subtotal').textContent = formatINR(subtotal);
    const dRow = document.getElementById('cart-discount-row');
    if (dRow) dRow.classList.toggle('hidden', discount === 0);
    document.getElementById('cart-discount').textContent = '-' + formatINR(discount);
    document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : formatINR(shipping);
    document.getElementById('cart-total').textContent = formatINR(total);

    if (!cart.length) {
      container.innerHTML = `<div class="text-center py-14 space-y-3">
        <p class="font-display text-2xl font-extrabold uppercase text-white">Your Bag Is Empty</p>
        <p class="text-xs text-smoke">Fuel up with lab-tested whey protein, creatine &amp; pre-workout.</p>
        <a href="/supplements" class="btn-ember !py-2.5 !px-5 text-xs inline-flex">Shop Supplements</a>
      </div>`;
      return;
    }

    container.innerHTML = '';
    cart.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'flex gap-3.5 p-3 rounded-xl bg-steel/80 border border-white/10';
      row.innerHTML = `
        <img src="${item.image}" alt="" class="w-16 h-16 rounded-lg object-cover border border-white/10 shrink-0">
        <div class="flex-1 min-w-0">
          <p class="text-sm font-bold text-white truncate"></p>
          <p class="text-[11px] text-smoke truncate"></p>
          <div class="flex items-center justify-between mt-2">
            <span class="font-mono text-sm font-bold text-ember-glow">${formatINR(item.price * item.qty)}</span>
            <div class="flex items-center gap-1.5">
              <button type="button" data-qty-dec="${idx}" class="w-6 h-6 rounded bg-plate text-white text-xs font-bold hover:bg-ember transition">−</button>
              <span class="w-6 text-center text-xs font-mono text-white">${item.qty}</span>
              <button type="button" data-qty-inc="${idx}" class="w-6 h-6 rounded bg-plate text-white text-xs font-bold hover:bg-ember transition">+</button>
              <button type="button" data-qty-rm="${idx}" class="ml-1 text-[11px] text-smoke hover:text-red-400">✕</button>
            </div>
          </div>
        </div>`;
      row.querySelector('p.text-sm').textContent = item.name;
      row.querySelector('p.text-\\[11px\\]').textContent = item.flavor || 'Standard';
      container.appendChild(row);
    });

    container.querySelectorAll('[data-qty-dec]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const c = getCart();
        const i = Number(btn.dataset.qtyDec);
        if (c[i]) {
          c[i].qty -= 1;
          if (c[i].qty <= 0) c.splice(i, 1);
          saveCart(c);
        }
      })
    );
    container.querySelectorAll('[data-qty-inc]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const c = getCart();
        const i = Number(btn.dataset.qtyInc);
        if (c[i]) {
          c[i].qty = Math.min(20, c[i].qty + 1);
          saveCart(c);
        }
      })
    );
    container.querySelectorAll('[data-qty-rm]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const c = getCart();
        c.splice(Number(btn.dataset.qtyRm), 1);
        saveCart(c);
      })
    );
  }

  function addToCartFromBtn(btn) {
    const id = Number(btn.dataset.id);
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const mrp = Number(btn.dataset.mrp || price);
    const flavor = btn.dataset.flavor || 'Standard';
    const image = btn.dataset.image || '/images/prod-whey.jpg';
    const cart = getCart();
    const existing = cart.find((item) => item.id === id && item.flavor === flavor);
    if (existing) existing.qty = Math.min(20, existing.qty + 1);
    else cart.push({ id, name, price, mrp, flavor, image, qty: 1 });
    saveCart(cart);
    toast(`${name} added to Lift Bag!`);
    openCart();
  }

  document.querySelectorAll('.add-to-cart-btn').forEach((btn) =>
    btn.addEventListener('click', () => addToCartFromBtn(btn))
  );
  if (pdpAddBtn) {
    pdpAddBtn.addEventListener('click', () => addToCartFromBtn(pdpAddBtn));
  }

  document.getElementById('cart-toggle')?.addEventListener('click', openCart);
  document.getElementById('cart-close')?.addEventListener('click', closeCart);
  document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);

  document.getElementById('apply-coupon')?.addEventListener('click', () => {
    const code = (document.getElementById('cart-coupon')?.value || '').trim().toUpperCase();
    if (code === 'LIFTS10') {
      appliedCoupon = 'LIFTS10';
      toast('LIFTS10 applied — 10% OFF!');
    } else {
      appliedCoupon = '';
      toast('Invalid coupon. Try LIFTS10', 'error');
    }
    renderCart();
  });

  // Checkout Modal
  const checkoutModal = document.getElementById('checkout-modal');
  document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
    if (!getCart().length) {
      toast('Add at least one supplement first', 'info');
      return;
    }
    closeCart();
    checkoutModal?.classList.remove('hidden');
  });
  document.getElementById('checkout-close')?.addEventListener('click', () => {
    checkoutModal?.classList.add('hidden');
  });
  document.getElementById('checkout-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form).entries());
    data.items = getCart();
    data.coupon = appliedCoupon;
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (!res.ok) return toast(json.error || 'Order failed', 'error');
      localStorage.removeItem(CART_KEY);
      appliedCoupon = '';
      renderCart();
      checkoutModal?.classList.add('hidden');
      form.reset();
      toast(`Order ${json.order_code} confirmed! Total ${formatINR(json.total)}`);
    } catch {
      toast('Network error while placing order', 'error');
    }
  });

  renderCart();

  // ---------- Auth Forms ----------
  document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('login-error');
    errEl?.classList.add('hidden');
    const data = Object.fromEntries(new FormData(e.target).entries());
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = json.error || 'Invalid credentials';
          errEl.classList.remove('hidden');
        }
        return;
      }
      toast(`Welcome back, ${json.user.name}!`);
      setTimeout(() => {
        window.location.href = json.user.role === 'admin' ? '/admin' : '/account';
      }, 450);
    } catch {
      toast('Login request failed', 'error');
    }
  });

  document.getElementById('register-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('register-error');
    errEl?.classList.add('hidden');
    const data = Object.fromEntries(new FormData(e.target).entries());
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = json.error || 'Registration failed';
          errEl.classList.remove('hidden');
        }
        return;
      }
      toast('Account created! Redirecting...');
      setTimeout(() => {
        window.location.href = '/account';
      }, 500);
    } catch {
      toast('Registration failed', 'error');
    }
  });

  document.querySelectorAll('[data-logout]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      await fetch('/api/auth/logout', { method: 'POST' });
      toast('Logged out successfully', 'info');
      setTimeout(() => {
        window.location.href = '/';
      }, 350);
    })
  );

  // Profile Update & Account Deletion
  document.getElementById('profile-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('/api/account/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) return toast(json.error || 'Update failed', 'error');
    toast('Profile updated successfully!');
  });

  document.getElementById('delete-account-btn')?.addEventListener('click', async () => {
    if (!confirm('Permanently delete your account and personal profile (GDPR Art. 17)? This cannot be undone.')) return;
    const res = await fetch('/api/account', { method: 'DELETE' });
    if (res.ok) {
      toast('Account permanently erased', 'info');
      setTimeout(() => (window.location.href = '/'), 500);
    } else {
      toast('Unable to delete account', 'error');
    }
  });

  // ---------- Contact, Newsletter & GDPR Forms ----------
  document.getElementById('newsletter-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const res = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const json = await res.json();
    if (!res.ok) return toast(json.error || 'Subscription failed', 'error');
    e.target.reset();
    toast(json.message || 'Welcome to The Forge Dispatch!');
  });

  document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) return toast(json.error || 'Failed to send message', 'error');
    e.target.reset();
    toast('Message received! We will respond within 24 hours.');
  });

  document.getElementById('gdpr-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('/api/gdpr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) return toast(json.error || 'Could not submit request', 'error');
    e.target.reset();
    toast('GDPR Request logged securely (Ref #' + json.id + ')');
  });

  // ---------- GDPR Cookie Consent Engine ----------
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieModal = document.getElementById('cookie-modal');
  const prefAnalytics = document.getElementById('pref-analytics');
  const prefMarketing = document.getElementById('pref-marketing');

  function getSavedConsent() {
    try {
      return JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
    } catch {
      return null;
    }
  }

  async function saveConsent(analytics, marketing) {
    const payload = {
      necessary: true,
      analytics: !!analytics,
      marketing: !!marketing,
      version: '1.0',
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    document.cookie = `hl_cookie_consent=v1_a${payload.analytics ? 1 : 0}_m${payload.marketing ? 1 : 0}; path=/; max-age=${60 * 60 * 24 * 180}; SameSite=Lax`;
    cookieBanner?.classList.add('hidden');
    cookieModal?.classList.add('hidden');
    try {
      await fetch('/api/consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch {
      /* non-fatal */
    }
    toast('Cookie preferences saved');
  }

  function openCookieModal() {
    const saved = getSavedConsent();
    if (prefAnalytics) prefAnalytics.checked = saved ? !!saved.analytics : true;
    if (prefMarketing) prefMarketing.checked = saved ? !!saved.marketing : false;
    cookieModal?.classList.remove('hidden');
  }

  if (!getSavedConsent() && cookieBanner) {
    setTimeout(() => cookieBanner.classList.remove('hidden'), 650);
  }

  document.getElementById('cookie-accept-all')?.addEventListener('click', () => saveConsent(true, true));
  document.getElementById('cookie-reject')?.addEventListener('click', () => saveConsent(false, false));
  document.getElementById('cookie-customize')?.addEventListener('click', openCookieModal);
  document.getElementById('open-cookie-settings')?.addEventListener('click', openCookieModal);
  document.querySelectorAll('[data-reopen-cookies]').forEach((b) => b.addEventListener('click', openCookieModal));
  document.getElementById('cookie-modal-close')?.addEventListener('click', () => cookieModal?.classList.add('hidden'));
  document.getElementById('cookie-save-prefs')?.addEventListener('click', () =>
    saveConsent(!!prefAnalytics?.checked, !!prefMarketing?.checked)
  );
})();
