const { escapeHtml, formatINR, discountPercent, formatDateReadable, parseJsonSafe } = require('../utils');
const { renderPage, renderProductCard } = require('./layout');
const {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildBreadcrumbSchema,
  buildProductSchema,
  buildBlogSchema,
  buildFaqSchema
} = require('../seo');

function renderHomePage({ baseUrl, user, featured, allCount, blogs, categories }) {
  const heroProducts = featured.slice(0, 6);
  const latestBlogs = blogs.slice(0, 3);

  const bodyHtml = `
  <!-- Hero Section -->
  <section class="relative overflow-hidden border-b border-white/[0.06] bg-obsidian">
    <!-- Background Image with Overlay -->
    <div class="absolute inset-0">
      <img src="/images/hero-banner.jpg" alt="Harshit Lifts obsidian supplement lineup next to barbell weight plates" width="1600" height="900" class="w-full h-full object-cover object-center opacity-75">
      <div class="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/88 to-obsidian/30"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/40"></div>
      <div class="absolute -bottom-32 left-1/4 w-[520px] h-[520px] rounded-full bg-ember/20 blur-[120px] animate-pulse-glow pointer-events-none"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
      <div class="max-w-2xl space-y-6">
        <div class="hero-animate hero-delay-1 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/50 border border-ember/40 backdrop-blur">
          <span class="w-2 h-2 rounded-full bg-ember animate-pulse"></span>
          <span class="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-ember-glow">Batch-Verified • Zero Amino Spiking</span>
        </div>

        <h1 class="hero-animate hero-delay-2 font-display font-display-tight text-5xl sm:text-7xl lg:text-[88px] font-extrabold uppercase text-white tracking-tight">
          Forge Iron.<br>
          <span class="gradient-text-ember">Fuel Pure Gains.</span>
        </h1>

        <p class="hero-animate hero-delay-3 text-base sm:text-lg text-gray-300 leading-relaxed max-w-xl">
          Third-party lab-tested <strong class="text-white">whey protein isolate</strong>, <strong class="text-white">200-mesh creatine monohydrate</strong>, clinical-dose <strong class="text-white">pre-workouts</strong> &amp; recovery essentials engineered by <strong class="text-white">Harshit Lifts</strong>. Full MRP transparency. Zero filler.
        </p>

        <div class="hero-animate hero-delay-4 flex flex-wrap items-center gap-4 pt-2">
          <a href="/supplements" class="btn-ember text-sm px-8 py-4">
            Shop All Supplements
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
          </a>
          <a href="#macro-calculator" class="btn-ghost text-sm px-7 py-4">
            Protein Calculator
          </a>
        </div>

        <!-- Animated Stat Strip -->
        <div class="hero-animate hero-delay-4 grid grid-cols-2 sm:grid-cols-4 gap-5 pt-8 border-t border-white/10 mt-8">
          <div>
            <p class="font-display text-3xl sm:text-4xl font-extrabold text-white"><span data-counter="27">0</span>g</p>
            <p class="text-[11px] font-mono uppercase tracking-wider text-ash">Isolate Protein</p>
          </div>
          <div>
            <p class="font-display text-3xl sm:text-4xl font-extrabold text-ember-glow"><span data-counter="99.9" data-decimals="1">0</span>%</p>
            <p class="text-[11px] font-mono uppercase tracking-wider text-ash">Creatine Purity</p>
          </div>
          <div>
            <p class="font-display text-3xl sm:text-4xl font-extrabold text-white"><span data-counter="50">0</span>K+</p>
            <p class="text-[11px] font-mono uppercase tracking-wider text-ash">Active Lifters</p>
          </div>
          <div>
            <p class="font-display text-3xl sm:text-4xl font-extrabold text-white"><span data-counter="${allCount}">0</span>+</p>
            <p class="text-[11px] font-mono uppercase tracking-wider text-ash">Lab Formulas</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Kinetic Infinite Marquee -->
  <div class="marquee-wrap relative overflow-hidden border-b border-white/[0.08] bg-forge py-4 select-none">
    <div class="marquee-track flex w-max animate-marquee items-center gap-12 font-display text-xl sm:text-2xl font-extrabold uppercase tracking-[0.14em] text-white/80">
      ${Array(2).fill(`
        <span class="flex items-center gap-3"><span class="text-ember">◆</span> ISO-17025 LAB TESTED</span>
        <span class="flex items-center gap-3"><span class="text-ember">◆</span> ZERO PROPRIETARY BLENDS</span>
        <span class="flex items-center gap-3"><span class="text-ember">◆</span> 100% AUTHENTIC MRP PRICING</span>
        <span class="flex items-center gap-3"><span class="text-ember">◆</span> BANNED SUBSTANCE FREE</span>
        <span class="flex items-center gap-3"><span class="text-ember">◆</span> EXPRESS PAN-INDIA SHIPPING</span>
        <span class="flex items-center gap-3"><span class="text-ember">◆</span> HEAVY METAL VERIFIED</span>
      `).join('')}
    </div>
  </div>

  <!-- Category Selector Grid -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal">
      <div>
        <span class="section-kicker">Precision Fuel</span>
        <h2 class="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-2">Shop By Training Goal</h2>
      </div>
      <a href="/supplements" class="text-xs font-bold uppercase tracking-[0.15em] text-ember-glow hover:text-white transition inline-flex items-center gap-1.5">
        View Full Catalog (${allCount}) →
      </a>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      ${categories.map((cat, idx) => `
        <a href="/supplements?category=${encodeURIComponent(cat.name)}" class="forge-card rounded-xl p-5 text-center group reveal" style="transition-delay:${idx * 50}ms">
          <div class="w-12 h-12 mx-auto rounded-xl bg-ember/10 border border-ember/30 flex items-center justify-center text-ember-glow mb-3 group-hover:bg-ember group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/></svg>
          </div>
          <h3 class="font-display text-xl font-extrabold uppercase text-white group-hover:text-ember-glow transition">${escapeHtml(cat.name)}</h3>
          <p class="text-[11px] font-mono text-smoke mt-1">${cat.count} products</p>
        </a>
      `).join('')}
    </div>
  </section>

  <!-- Featured Best-Sellers -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal">
      <div>
        <span class="section-kicker">Athlete Favorites</span>
        <h2 class="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-2">Flagship Supplements</h2>
      </div>
      <p class="text-sm text-ash max-w-md">Every tub shows full transparent MRP, verified serving sizes, complete ingredient panels, and clinical dosages.</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${heroProducts.map((p, i) => renderProductCard(p, i)).join('')}
    </div>

    <div class="text-center mt-12 reveal">
      <a href="/supplements" class="btn-ghost text-sm px-9 py-4">Explore All ${allCount} Supplements With MRP &amp; Info →</a>
    </div>
  </section>

  <!-- Interactive Protein & Stack Calculator -->
  <section id="macro-calculator" class="relative py-20 bg-forge border-y border-white/[0.07] bg-forge-grid overflow-hidden">
    <div class="absolute top-0 right-0 w-96 h-96 bg-ember/15 rounded-full blur-[120px] pointer-events-none"></div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-5 space-y-5 reveal reveal-left">
          <span class="section-kicker">Interactive Tool</span>
          <h2 class="font-display text-4xl sm:text-6xl font-extrabold uppercase text-white leading-none">Dial In Your Daily Protein &amp; Stack</h2>
          <p class="text-ash leading-relaxed">
            Guessing your protein and creatine intake slows muscle growth. Enter your bodyweight, goal, and weekly lifting frequency to get an instant science-backed target and Harshit Lifts supplement stack.
          </p>
          <ul class="space-y-2.5 text-sm text-gray-300">
            <li class="flex items-center gap-2.5"><span class="text-ember font-bold">✓</span> Evidence-based 1.8–2.2g/kg protein multiplier</li>
            <li class="flex items-center gap-2.5"><span class="text-ember font-bold">✓</span> Calorie range calibrated to Cut, Recomp, or Lean Bulk</li>
            <li class="flex items-center gap-2.5"><span class="text-ember font-bold">✓</span> Zero signup required — instant results</li>
          </ul>
        </div>

        <div class="lg:col-span-7 reveal reveal-right">
          <div class="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl">
            <form id="macro-form" class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label for="calc-weight" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Weight (kg)</label>
                <input type="number" id="calc-weight" value="72" min="35" max="180" class="input-forge font-mono">
              </div>
              <div>
                <label for="calc-goal" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Primary Goal</label>
                <select id="calc-goal" class="input-forge">
                  <option value="lean_bulk">Lean Bulk (+Size)</option>
                  <option value="cut">Fat Loss (Shred)</option>
                  <option value="recomp" selected>Strength &amp; Recomp</option>
                </select>
              </div>
              <div>
                <label for="calc-days" class="block text-xs font-semibold uppercase tracking-wider text-ash mb-1.5">Lifting Days / Week</label>
                <select id="calc-days" class="input-forge">
                  <option value="3">3 Days</option>
                  <option value="4" selected>4–5 Days</option>
                  <option value="6">6 Days (Hard)</option>
                </select>
              </div>
            </form>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div class="rounded-xl bg-obsidian/80 border border-white/10 p-4 text-center">
                <p class="text-[10px] font-mono uppercase tracking-wider text-smoke">Protein Target</p>
                <p id="res-protein" class="font-display text-3xl font-extrabold text-ember-glow mt-1">144g</p>
              </div>
              <div class="rounded-xl bg-obsidian/80 border border-white/10 p-4 text-center">
                <p class="text-[10px] font-mono uppercase tracking-wider text-smoke">Daily Calories</p>
                <p id="res-calories" class="font-display text-3xl font-extrabold text-white mt-1">2,376</p>
              </div>
              <div class="rounded-xl bg-obsidian/80 border border-white/10 p-4 text-center">
                <p class="text-[10px] font-mono uppercase tracking-wider text-smoke">Creatine</p>
                <p id="res-creatine" class="font-display text-3xl font-extrabold text-white mt-1">3–5g</p>
              </div>
              <div class="rounded-xl bg-obsidian/80 border border-white/10 p-4 text-center">
                <p class="text-[10px] font-mono uppercase tracking-wider text-smoke">Water Goal</p>
                <p id="res-water" class="font-display text-3xl font-extrabold text-sky-400 mt-1">3.6L</p>
              </div>
            </div>

            <div class="rounded-xl bg-ember/10 border border-ember/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p class="text-[11px] font-mono uppercase tracking-wider text-ember-glow font-bold">Recommended Stack</p>
                <p id="res-stack" class="text-sm font-semibold text-white mt-0.5">Nitro Isolate Whey + PureCre 200M Creatine + Ignite-X Pre-Workout</p>
              </div>
              <a href="/supplements" class="btn-ember !py-2.5 !px-4 text-xs shrink-0">Shop Stack</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Why Harshit Lifts Pillars -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
    <div class="text-center max-w-2xl mx-auto mb-14 reveal">
      <span class="section-kicker justify-center">The Harshit Lifts Standard</span>
      <h2 class="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-2">Built On Proof, Not Hype</h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="forge-card rounded-2xl p-7 reveal">
        <div class="w-12 h-12 rounded-xl bg-ember/15 border border-ember/40 flex items-center justify-center text-ember-glow font-mono font-bold text-lg mb-5">01</div>
        <h3 class="font-display text-2xl font-extrabold uppercase text-white mb-2">Independent Lab Verification</h3>
        <p class="text-sm text-ash leading-relaxed">Every batch is assayed by ISO-17025 accredited laboratories for exact protein percentage, heavy-metal safety (lead, mercury, arsenic), and microbiological purity.</p>
      </div>
      <div class="forge-card rounded-2xl p-7 reveal" style="transition-delay:90ms">
        <div class="w-12 h-12 rounded-xl bg-ember/15 border border-ember/40 flex items-center justify-center text-ember-glow font-mono font-bold text-lg mb-5">02</div>
        <h3 class="font-display text-2xl font-extrabold uppercase text-white mb-2">100% Open Formula Labels</h3>
        <p class="text-sm text-ash leading-relaxed">Zero sneaky proprietary blends. Every milligram of L-Citrulline, Beta-Alanine, Creatine, EPA/DHA, and DigeZyme® is printed transparently right on the supplement facts panel.</p>
      </div>
      <div class="forge-card rounded-2xl p-7 reveal" style="transition-delay:180ms">
        <div class="w-12 h-12 rounded-xl bg-ember/15 border border-ember/40 flex items-center justify-center text-ember-glow font-mono font-bold text-lg mb-5">03</div>
        <h3 class="font-display text-2xl font-extrabold uppercase text-white mb-2">Fair Direct-To-Lifter MRP</h3>
        <p class="text-sm text-ash leading-relaxed">By cutting middleman distributor markups, we deliver ultra-pure imported raw whey, pharmaceutical creatine, and clinical actives at honest prices with clear MRP on every item.</p>
      </div>
    </div>
  </section>

  <!-- Latest SEO Training Blogs -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal">
      <div>
        <span class="section-kicker">Evidence-Based Guides</span>
        <h2 class="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-2">From The Iron Journal</h2>
      </div>
      <a href="/blog" class="text-xs font-bold uppercase tracking-[0.15em] text-ember-glow hover:text-white transition">Read All ${blogs.length} Guides →</a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      ${latestBlogs.map((blog, idx) => `
        <article class="forge-card rounded-2xl overflow-hidden flex flex-col reveal" style="transition-delay:${idx * 80}ms">
          <a href="/blog/${escapeHtml(blog.slug)}" class="block relative aspect-[16/10] overflow-hidden group">
            <img src="${escapeHtml(blog.image)}" alt="${escapeHtml(blog.title)}" loading="lazy" width="600" height="375" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
            <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"></div>
            <span class="badge-ember absolute top-3 left-3 !text-[10px]">${escapeHtml(blog.category)}</span>
          </a>
          <div class="p-6 flex-1 flex flex-col">
            <p class="text-[11px] font-mono text-smoke mb-2">${formatDateReadable(blog.published_at)} • ${escapeHtml(blog.read_time)}</p>
            <a href="/blog/${escapeHtml(blog.slug)}" class="group">
              <h3 class="font-display text-2xl font-extrabold uppercase text-white leading-tight group-hover:text-ember-glow transition">${escapeHtml(blog.title)}</h3>
            </a>
            <p class="text-sm text-ash mt-2.5 line-clamp-3 leading-relaxed">${escapeHtml(blog.excerpt)}</p>
            <a href="/blog/${escapeHtml(blog.slug)}" class="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ember-glow hover:text-white transition">
              Read Full Guide →
            </a>
          </div>
        </article>
      `).join('')}
    </div>
  </section>

  <!-- Brand Conversion Banner -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
    <div class="relative rounded-3xl overflow-hidden border border-ember/30 bg-gradient-to-br from-steel via-forge to-obsidian p-8 sm:p-14 reveal">
      <div class="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-ember/25 blur-[90px] pointer-events-none"></div>
      <div class="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div class="max-w-2xl space-y-3">
          <span class="badge-ember">Member Exclusive</span>
          <h2 class="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white">Join The Harshit Lifts Squad</h2>
          <p class="text-ash leading-relaxed">Create your free account to track orders, save your shipping details, unlock GDPR one-click data control, and apply <strong class="text-white font-mono">LIFTS10</strong> for 10% off your first stack.</p>
        </div>
        <div class="flex flex-wrap gap-3 shrink-0">
          <a href="/register" class="btn-ember text-sm px-8 py-4">Create Free Account</a>
          <a href="/supplements" class="btn-ghost text-sm px-7 py-4">Browse Catalog</a>
        </div>
      </div>
    </div>
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: 'Harshit Lifts | Best Whey Protein, Creatine, Pre-Workout & Gym Supplements',
    description: 'Shop Harshit Lifts for lab-tested whey protein isolate, 200-mesh creatine monohydrate, clinical pre-workouts, EAAs, mass gainers & omega-3. Full MRP transparency & science-backed blogs.',
    keywords: 'Harshit Lifts, best whey protein India, whey protein isolate, creatine monohydrate, pre workout supplement, EAA BCAA recovery, gym supplements online, bodybuilding nutrition, clean mass gainer, lab tested protein',
    canonicalPath: '/',
    ogImage: '/images/hero-banner.jpg',
    schemas: [buildOrganizationSchema(baseUrl), buildWebSiteSchema(baseUrl)],
    bodyHtml
  });
}

function renderCatalogPage({ baseUrl, user, products, categories, selectedCategory, searchQuery, sortBy }) {
  const pageTitle = selectedCategory && selectedCategory !== 'All'
    ? `${selectedCategory} Supplements — MRP, Nutrition Facts & Prices | Harshit Lifts`
    : 'All Gym Supplements With MRP, Ingredients & Nutrition Info | Harshit Lifts';

  const bodyHtml = `
  <section class="border-b border-white/[0.07] bg-forge bg-forge-grid">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <nav aria-label="Breadcrumb" class="text-xs font-mono text-smoke mb-4">
        <a href="/" class="hover:text-white">Home</a> <span class="mx-2">/</span> <span class="text-ember-glow">Supplements</span>
      </nav>
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span class="section-kicker">Full Supplement Catalog</span>
          <h1 class="font-display text-5xl sm:text-6xl font-extrabold uppercase text-white mt-2">
            ${selectedCategory && selectedCategory !== 'All' ? escapeHtml(selectedCategory) + ' Formulas' : 'All Supplements'}
          </h1>
          <p class="text-ash mt-2 max-w-2xl">Browse every Harshit Lifts supplement with transparent MRP, live offer prices, complete nutrition facts, ingredients, usage instructions, and verified stock.</p>
        </div>
        <span class="text-xs font-mono text-ash bg-steel border border-white/10 px-4 py-2 rounded-lg shrink-0">
          Showing <strong class="text-white">${products.length}</strong> product${products.length === 1 ? '' : 's'}
        </span>
      </div>

      <!-- Search & Filter Bar -->
      <form method="GET" action="/supplements" class="mt-8 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div class="md:col-span-5">
          <input type="search" name="q" value="${escapeHtml(searchQuery || '')}" placeholder="Search whey, creatine, pre-workout, omega-3..." class="input-forge">
        </div>
        <div class="md:col-span-3">
          <select name="category" class="input-forge">
            <option value="All">All Categories</option>
            ${categories.map(c => `<option value="${escapeHtml(c.name)}" ${selectedCategory === c.name ? 'selected' : ''}>${escapeHtml(c.name)} (${c.count})</option>`).join('')}
          </select>
        </div>
        <div class="md:col-span-2">
          <select name="sort" class="input-forge">
            <option value="featured" ${sortBy === 'featured' ? 'selected' : ''}>Featured</option>
            <option value="price_asc" ${sortBy === 'price_asc' ? 'selected' : ''}>Price: Low → High</option>
            <option value="price_desc" ${sortBy === 'price_desc' ? 'selected' : ''}>Price: High → Low</option>
            <option value="rating" ${sortBy === 'rating' ? 'selected' : ''}>Top Rated</option>
          </select>
        </div>
        <div class="md:col-span-2">
          <button type="submit" class="btn-ember w-full h-full !py-3 text-xs">Filter</button>
        </div>
      </form>

      <!-- Quick Category Chips -->
      <div class="flex flex-wrap gap-2 mt-5">
        <a href="/supplements" class="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition ${!selectedCategory || selectedCategory === 'All' ? 'bg-ember border-ember text-white' : 'bg-steel border-white/10 text-ash hover:border-ember/50 hover:text-white'}">All</a>
        ${categories.map(c => `
          <a href="/supplements?category=${encodeURIComponent(c.name)}" class="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition ${selectedCategory === c.name ? 'bg-ember border-ember text-white' : 'bg-steel border-white/10 text-ash hover:border-ember/50 hover:text-white'}">${escapeHtml(c.name)}</a>
        `).join('')}
      </div>
    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    ${products.length
      ? `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
           ${products.map((p, idx) => renderProductCard(p, idx)).join('')}
         </div>`
      : `<div class="glass-panel rounded-2xl p-12 text-center">
           <h2 class="font-display text-3xl font-extrabold uppercase text-white">No Supplements Match</h2>
           <p class="text-ash mt-2">Try clearing your search filter or exploring all lab-tested categories.</p>
           <a href="/supplements" class="btn-ember mt-6 text-xs">Reset Filters</a>
         </div>`
    }
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: pageTitle,
    description: 'Explore the complete Harshit Lifts catalog: Whey Protein Isolate, Blend, Micellar Casein, Micronized Creatine, Pre-Workout, EAA+BCAA, Mass Gainer, Omega-3, Multivitamin, ZMA & Fat Burner with full MRP and nutrition facts.',
    keywords: 'buy gym supplements india, whey protein price mrp, creatine price, pre workout price, harshit lifts catalog, supplement nutrition facts',
    canonicalPath: '/supplements',
    schemas: [
      buildOrganizationSchema(baseUrl),
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', url: '/' },
        { name: 'Supplements', url: '/supplements' }
      ])
    ],
    bodyHtml
  });
}

function renderProductDetailPage({ baseUrl, user, product, related }) {
  const off = discountPercent(product.mrp, product.price);
  const flavors = (product.flavors || 'Standard').split(',').map(s => s.trim()).filter(Boolean);
  const benefits = parseJsonSafe(product.benefits_json, []);
  const facts = parseJsonSafe(product.nutrition_facts_json, []);

  const bodyHtml = `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
    <nav aria-label="Breadcrumb" class="text-xs font-mono text-smoke mb-8">
      <a href="/" class="hover:text-white">Home</a> <span class="mx-2">/</span>
      <a href="/supplements" class="hover:text-white">Supplements</a> <span class="mx-2">/</span>
      <a href="/supplements?category=${encodeURIComponent(product.category)}" class="hover:text-white">${escapeHtml(product.category)}</a> <span class="mx-2">/</span>
      <span class="text-ember-glow">${escapeHtml(product.name)}</span>
    </nav>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <!-- Image Panel -->
      <div class="lg:col-span-5 reveal reveal-left">
        <div class="relative rounded-3xl overflow-hidden border border-white/10 bg-forge group">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} - ${escapeHtml(product.tagline)}" width="700" height="700" class="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105">
          <div class="absolute top-4 left-4 flex flex-wrap gap-2">
            ${product.badge ? `<span class="badge-ember">${escapeHtml(product.badge)}</span>` : ''}
            ${off > 0 ? `<span class="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 border border-emerald-400/50 text-emerald-300">SAVE ${off}%</span>` : ''}
          </div>
        </div>
        <div class="grid grid-cols-3 gap-3 mt-4 text-center">
          <div class="rounded-xl bg-steel border border-white/10 p-3">
            <p class="text-[10px] font-mono uppercase text-smoke">Net Weight</p>
            <p class="text-xs font-bold text-white mt-0.5">${escapeHtml(product.weight)}</p>
          </div>
          <div class="rounded-xl bg-steel border border-white/10 p-3">
            <p class="text-[10px] font-mono uppercase text-smoke">Servings</p>
            <p class="text-xs font-bold text-white mt-0.5">${product.servings} / pack</p>
          </div>
          <div class="rounded-xl bg-steel border border-white/10 p-3">
            <p class="text-[10px] font-mono uppercase text-smoke">Serving Size</p>
            <p class="text-xs font-bold text-white mt-0.5">${escapeHtml(product.serving_size)}</p>
          </div>
        </div>
      </div>

      <!-- Details Panel -->
      <div class="lg:col-span-7 space-y-6 reveal reveal-right">
        <div>
          <span class="section-kicker">${escapeHtml(product.category)} • Lab Certified</span>
          <h1 class="font-display text-4xl sm:text-6xl font-extrabold uppercase text-white mt-2 leading-none">${escapeHtml(product.name)}</h1>
          <p class="text-base sm:text-lg text-ash mt-2">${escapeHtml(product.tagline)}</p>
          <div class="flex items-center gap-3 mt-3 text-xs font-mono">
            <span class="text-amber-400 font-bold">★★★★★ ${Number(product.rating || 4.8).toFixed(1)}</span>
            <span class="text-smoke">(${product.reviews_count || 0} verified reviews)</span>
            <span class="text-smoke">•</span>
            <span class="${product.stock > 0 ? 'text-emerald-400' : 'text-red-400'} font-bold">${product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}</span>
          </div>
        </div>

        <!-- Price Box -->
        <div class="rounded-2xl bg-steel/80 border border-white/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex items-baseline gap-3">
              <span class="text-4xl font-extrabold font-mono text-white">${formatINR(product.price)}</span>
              ${product.mrp > product.price ? `<span class="text-lg font-mono text-smoke line-through">MRP ${formatINR(product.mrp)}</span>` : ''}
            </div>
            <p class="text-xs text-ash mt-1">Inclusive of all taxes • Cost per serving: <strong class="text-ember-glow font-mono">${formatINR(product.price / Math.max(1, product.servings))}</strong></p>
          </div>
          ${off > 0 ? `<div class="text-right"><p class="text-xs text-smoke uppercase font-mono">You Save</p><p class="text-xl font-extrabold font-mono text-emerald-400">${formatINR(product.mrp - product.price)}</p></div>` : ''}
        </div>

        <p class="text-gray-300 leading-relaxed">${escapeHtml(product.full_desc)}</p>

        <!-- Flavor Selector -->
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-ash mb-2">Select Flavor / Variant</label>
          <div class="flex flex-wrap gap-2" id="pdp-flavors">
            ${flavors.map((fl, i) => `
              <button type="button" data-flavor="${escapeHtml(fl)}" class="flavor-pill px-4 py-2 rounded-lg text-xs font-semibold border transition ${i === 0 ? 'bg-ember border-ember text-white' : 'bg-steel border-white/10 text-ash hover:border-ember/50 hover:text-white'}">${escapeHtml(fl)}</button>
            `).join('')}
          </div>
        </div>

        <!-- Add to Cart Actions -->
        <div class="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            id="pdp-add-btn"
            class="btn-ember text-sm px-10 py-4 flex-1 sm:flex-none"
            data-id="${product.id}"
            data-slug="${escapeHtml(product.slug)}"
            data-name="${escapeHtml(product.name)}"
            data-price="${product.price}"
            data-mrp="${product.mrp}"
            data-flavor="${escapeHtml(flavors[0] || 'Standard')}"
            data-image="${escapeHtml(product.image)}"
            ${product.stock <= 0 ? 'disabled' : ''}>
            ${product.stock > 0 ? 'Add to Lift Bag' : 'Currently Sold Out'}
          </button>
          <a href="/supplements" class="btn-ghost text-xs py-4 px-6">All Products</a>
        </div>

        <!-- Key Benefits -->
        ${benefits.length ? `
          <div class="pt-6 border-t border-white/10">
            <h2 class="font-display text-2xl font-extrabold uppercase text-white mb-3">Key Performance Benefits</h2>
            <ul class="space-y-2.5">
              ${benefits.map(b => `<li class="flex items-start gap-2.5 text-sm text-gray-300"><span class="text-ember font-bold mt-0.5">◆</span><span>${escapeHtml(b)}</span></li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </div>
    </div>

    <!-- Detailed Specs & Nutrition Facts -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-16">
      <div class="lg:col-span-6 forge-card rounded-2xl p-6 sm:p-8 reveal">
        <h2 class="font-display text-3xl font-extrabold uppercase text-white mb-1">Supplement Facts</h2>
        <p class="text-xs font-mono text-smoke mb-5">Serving Size: ${escapeHtml(product.serving_size)} • Servings Per Container: ${product.servings}</p>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b-2 border-ember/50 text-left text-[11px] font-mono uppercase text-ash">
                <th class="py-2.5">Nutrient / Active</th>
                <th class="py-2.5 text-right">Per Serving</th>
                <th class="py-2.5 text-right">% Daily Value</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06]">
              ${facts.map(f => `
                <tr>
                  <td class="py-2.5 text-gray-200 font-medium">${escapeHtml(f.nutrient)}</td>
                  <td class="py-2.5 text-right font-mono text-white font-semibold">${escapeHtml(f.perServing)}</td>
                  <td class="py-2.5 text-right font-mono text-smoke">${escapeHtml(f.dv || '*')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <p class="text-[11px] text-smoke mt-4">* Daily Value not established. Values may vary slightly by flavor.</p>
      </div>

      <div class="lg:col-span-6 space-y-6 reveal" style="transition-delay:90ms">
        <div class="forge-card rounded-2xl p-6 sm:p-7">
          <h2 class="font-display text-2xl font-extrabold uppercase text-white mb-2">Ingredients</h2>
          <p class="text-sm text-ash leading-relaxed">${escapeHtml(product.ingredients)}</p>
        </div>
        <div class="forge-card rounded-2xl p-6 sm:p-7">
          <h2 class="font-display text-2xl font-extrabold uppercase text-white mb-2">How To Use</h2>
          <p class="text-sm text-ash leading-relaxed">${escapeHtml(product.usage_instructions)}</p>
        </div>
        <div class="rounded-2xl bg-amber-500/5 border border-amber-500/25 p-6">
          <h2 class="font-display text-xl font-extrabold uppercase text-amber-400 mb-1.5">Safety &amp; Allergen Warning</h2>
          <p class="text-xs text-gray-300 leading-relaxed">${escapeHtml(product.warnings)}</p>
        </div>
      </div>
    </div>

    <!-- Related Products -->
    ${related.length ? `
      <div class="mt-20">
        <h2 class="font-display text-4xl font-extrabold uppercase text-white mb-8 reveal">Stack With These</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${related.map((p, i) => renderProductCard(p, i)).join('')}
        </div>
      </div>
    ` : ''}
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: product.meta_title || `${product.name} — MRP ${formatINR(product.mrp)} | Harshit Lifts`,
    description: product.meta_description || product.short_desc,
    keywords: product.meta_keywords || `${product.name}, ${product.category}, Harshit Lifts`,
    canonicalPath: `/supplements/${product.slug}`,
    ogImage: product.image,
    ogType: 'product',
    schemas: [
      buildProductSchema(baseUrl, product),
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', url: '/' },
        { name: 'Supplements', url: '/supplements' },
        { name: product.name, url: `/supplements/${product.slug}` }
      ])
    ],
    bodyHtml
  });
}

function renderBlogListPage({ baseUrl, user, blogs }) {
  const bodyHtml = `
  <section class="border-b border-white/[0.07] bg-forge bg-forge-grid">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <nav aria-label="Breadcrumb" class="text-xs font-mono text-smoke mb-4">
        <a href="/" class="hover:text-white">Home</a> <span class="mx-2">/</span> <span class="text-ember-glow">Training Blog</span>
      </nav>
      <span class="section-kicker">Evidence-Based Knowledge Hub</span>
      <h1 class="font-display text-5xl sm:text-6xl font-extrabold uppercase text-white mt-2">The Iron Journal</h1>
      <p class="text-ash mt-2 max-w-2xl">Deep-dive sports nutrition research, clinical supplement dosages, strength programming guides, and myth-busting articles engineered to rank #1 and build real muscle.</p>
    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      ${blogs.map((blog, idx) => `
        <article class="forge-card rounded-2xl overflow-hidden flex flex-col reveal" style="transition-delay:${(idx % 3) * 70}ms">
          <a href="/blog/${escapeHtml(blog.slug)}" class="block relative aspect-[16/10] overflow-hidden group">
            <img src="${escapeHtml(blog.image)}" alt="${escapeHtml(blog.title)}" loading="lazy" width="600" height="375" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
            <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"></div>
            <span class="badge-ember absolute top-3 left-3 !text-[10px]">${escapeHtml(blog.category)}</span>
          </a>
          <div class="p-6 flex-1 flex flex-col">
            <div class="flex items-center gap-2 text-[11px] font-mono text-smoke mb-2">
              <span>${formatDateReadable(blog.published_at)}</span>
              <span>•</span>
              <span>${escapeHtml(blog.read_time)}</span>
            </div>
            <a href="/blog/${escapeHtml(blog.slug)}" class="group">
              <h2 class="font-display text-2xl font-extrabold uppercase text-white leading-tight group-hover:text-ember-glow transition">${escapeHtml(blog.title)}</h2>
            </a>
            <p class="text-sm text-ash mt-2.5 line-clamp-3 leading-relaxed">${escapeHtml(blog.excerpt)}</p>
            <div class="mt-auto pt-5 flex items-center justify-between border-t border-white/[0.06] mt-4">
              <span class="text-xs text-smoke">${escapeHtml(blog.author)}</span>
              <a href="/blog/${escapeHtml(blog.slug)}" class="text-xs font-bold uppercase tracking-wider text-ember-glow hover:text-white transition">Read Guide →</a>
            </div>
          </div>
        </article>
      `).join('')}
    </div>
  </section>`;

  return renderPage({
    baseUrl,
    user,
    title: 'Harshit Lifts Training & Supplement Blog | Science-Backed Fitness Guides',
    description: 'Read 6+ in-depth SEO guides on whey protein isolate vs concentrate, creatine monohydrate dosage, pre-workout ingredients, lean bulking, EAAs vs BCAAs, ZMA & sleep recovery.',
    keywords: 'fitness blog india, supplement guide, whey protein guide, creatine dosage guide, pre workout ingredients, lean bulk diet, muscle recovery blog, harshit lifts blog',
    canonicalPath: '/blog',
    schemas: [
      buildOrganizationSchema(baseUrl),
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' }
      ])
    ],
    bodyHtml
  });
}

function renderBlogDetailPage({ baseUrl, user, blog, moreBlogs }) {
  const faqs = parseJsonSafe(blog.faqs_json, []);
  const tags = (blog.tags || '').split(',').map(t => t.trim()).filter(Boolean);

  const bodyHtml = `
  <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
    <nav aria-label="Breadcrumb" class="text-xs font-mono text-smoke mb-6">
      <a href="/" class="hover:text-white">Home</a> <span class="mx-2">/</span>
      <a href="/blog" class="hover:text-white">Blog</a> <span class="mx-2">/</span>
      <span class="text-ember-glow">${escapeHtml(blog.category)}</span>
    </nav>

    <header class="space-y-4 mb-8">
      <span class="badge-ember">${escapeHtml(blog.category)}</span>
      <h1 class="font-display text-4xl sm:text-6xl font-extrabold uppercase text-white leading-[0.98]">${escapeHtml(blog.title)}</h1>
      <p class="text-lg text-ash leading-relaxed">${escapeHtml(blog.excerpt)}</p>
      <div class="flex flex-wrap items-center gap-4 text-xs font-mono text-smoke pt-3 border-t border-white/10">
        <span>By <strong class="text-white">${escapeHtml(blog.author)}</strong></span>
        <span>•</span>
        <time datetime="${escapeHtml(blog.published_at)}">Published ${formatDateReadable(blog.published_at)}</time>
        <span>•</span>
        <span>${escapeHtml(blog.read_time)}</span>
      </div>
    </header>

    <div class="rounded-2xl overflow-hidden border border-white/10 mb-10">
      <img src="${escapeHtml(blog.image)}" alt="${escapeHtml(blog.title)}" width="1200" height="675" class="w-full max-h-[460px] object-cover">
    </div>

    <div class="prose-forge">
      ${blog.content}
    </div>

    ${faqs.length ? `
      <section class="mt-14 pt-10 border-t border-white/10">
        <h2 class="font-display text-3xl font-extrabold uppercase text-white mb-6">Frequently Asked Questions</h2>
        <div class="space-y-3">
          ${faqs.map(f => `
            <details class="forge-card rounded-xl p-5 group">
              <summary class="font-bold text-white cursor-pointer flex items-center justify-between gap-4 list-none">
                <span>${escapeHtml(f.q)}</span>
                <span class="text-ember text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p class="text-sm text-ash mt-3 leading-relaxed">${escapeHtml(f.a)}</p>
            </details>
          `).join('')}
        </div>
      </section>
    ` : ''}

    ${tags.length ? `
      <div class="flex flex-wrap gap-2 mt-10 pt-6 border-t border-white/10">
        ${tags.map(t => `<span class="px-3 py-1 rounded-full text-[11px] font-mono bg-steel border border-white/10 text-ash">#${escapeHtml(t)}</span>`).join('')}
      </div>
    ` : ''}

    <!-- CTA -->
    <div class="mt-12 rounded-2xl bg-gradient-to-r from-ember/20 to-steel border border-ember/35 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div>
        <h3 class="font-display text-2xl font-extrabold uppercase text-white">Ready to Upgrade Your Stack?</h3>
        <p class="text-sm text-ash">Lab-tested Harshit Lifts formulas ship pan-India with code <strong class="font-mono text-white">LIFTS10</strong>.</p>
      </div>
      <a href="/supplements" class="btn-ember text-xs shrink-0">Shop Supplements</a>
    </div>
  </article>

  ${moreBlogs.length ? `
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
      <h2 class="font-display text-3xl font-extrabold uppercase text-white mb-6">Keep Reading</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        ${moreBlogs.map(b => `
          <a href="/blog/${escapeHtml(b.slug)}" class="forge-card rounded-2xl p-6 group block">
            <span class="text-[10px] font-mono uppercase tracking-widest text-ember-glow">${escapeHtml(b.category)}</span>
            <h3 class="font-display text-2xl font-extrabold uppercase text-white mt-1.5 group-hover:text-ember-glow transition">${escapeHtml(b.title)}</h3>
            <p class="text-xs text-ash mt-2 line-clamp-2">${escapeHtml(b.excerpt)}</p>
          </a>
        `).join('')}
      </div>
    </section>
  ` : ''}`;

  return renderPage({
    baseUrl,
    user,
    title: blog.meta_title || `${blog.title} | Harshit Lifts`,
    description: blog.meta_description || blog.excerpt,
    keywords: blog.meta_keywords || blog.tags,
    canonicalPath: `/blog/${blog.slug}`,
    ogImage: blog.image,
    ogType: 'article',
    schemas: [
      buildBlogSchema(baseUrl, blog),
      buildFaqSchema(faqs),
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: blog.title, url: `/blog/${blog.slug}` }
      ])
    ],
    bodyHtml
  });
}

module.exports = {
  renderHomePage,
  renderCatalogPage,
  renderProductDetailPage,
  renderBlogListPage,
  renderBlogDetailPage
};
