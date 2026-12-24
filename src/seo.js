const { safeJsonForScript, escapeHtml } = require('./utils');

const DEFAULT_KEYWORDS = [
  'Harshit Lifts',
  'gym supplements india',
  'best whey protein',
  'whey protein isolate',
  'micronized creatine monohydrate',
  'pre workout supplement',
  'EAA BCAA recovery',
  'clean mass gainer',
  'omega 3 fish oil',
  'sports multivitamin',
  'ZMA deep sleep recovery',
  'lab tested bodybuilding supplements'
].join(', ');

function buildOrganizationSchema(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Harshit Lifts',
    url: baseUrl,
    logo: `${baseUrl}/images/favicon.svg`,
    image: `${baseUrl}/images/hero-banner.jpg`,
    description: 'Harshit Lifts is a performance sports nutrition brand offering third-party lab-tested whey protein, micronized creatine monohydrate, pre-workouts, EAAs, and daily recovery essentials.',
    email: 'support@harshitlifts.com',
    telephone: '+91-98765-00001',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sector 18, Cyber Forge Hub',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      postalCode: '122015',
      addressCountry: 'IN'
    },
    sameAs: [
      'https://instagram.com/harshitlifts',
      'https://youtube.com/@harshitlifts',
      'https://x.com/harshitlifts'
    ]
  };
}

function buildWebSiteSchema(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Harshit Lifts',
    url: baseUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/supplements?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

function buildBreadcrumbSchema(baseUrl, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`
    }))
  };
}

function buildProductSchema(baseUrl, product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.short_desc || product.full_desc,
    image: [`${baseUrl}${product.image}`],
    sku: `HL-${String(product.id).padStart(4, '0')}`,
    mpn: `HL-${product.slug.toUpperCase().slice(0, 12)}`,
    brand: {
      '@type': 'Brand',
      name: 'Harshit Lifts'
    },
    category: product.category,
    offers: {
      '@type': 'Offer',
      url: `${baseUrl}/supplements/${product.slug}`,
      priceCurrency: 'INR',
      price: Number(product.price).toFixed(2),
      priceValidUntil: '2027-12-31',
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'Harshit Lifts'
      }
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(product.rating || 4.8),
      reviewCount: String(Math.max(1, product.reviews_count || 1))
    }
  };
}

function buildBlogSchema(baseUrl, blog) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/blog/${blog.slug}`
    },
    headline: blog.title,
    description: blog.meta_description || blog.excerpt,
    image: [`${baseUrl}${blog.image}`],
    author: {
      '@type': 'Person',
      name: blog.author || 'Harshit Verma, CSCS'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Harshit Lifts',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/images/favicon.svg`
      }
    },
    datePublished: blog.published_at,
    dateModified: blog.updated_at || blog.published_at,
    keywords: blog.meta_keywords || blog.tags
  };
}

function buildFaqSchema(faqs) {
  if (!Array.isArray(faqs) || !faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a
      }
    }))
  };
}

function renderSeoHead({
  baseUrl,
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  canonicalPath = '/',
  ogImage = '/images/hero-banner.jpg',
  ogType = 'website',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  schemas = []
}) {
  const fullCanonical = canonicalPath.startsWith('http') ? canonicalPath : `${baseUrl}${canonicalPath}`;
  const fullImage = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`;

  const schemaTags = schemas
    .filter(Boolean)
    .map(s => `<script type="application/ld+json">${safeJsonForScript(s)}</script>`)
    .join('\n  ');

  return `
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="keywords" content="${escapeHtml(keywords)}">
  <meta name="author" content="Harshit Lifts">
  <meta name="robots" content="${escapeHtml(robots)}">
  <meta name="googlebot" content="${escapeHtml(robots)}">
  <meta name="bingbot" content="${escapeHtml(robots)}">
  <meta name="theme-color" content="#FF4500">
  <meta name="format-detection" content="telephone=no">
  <!-- Search Console & Bing Webmaster Verification Placeholders -->
  <!-- <meta name="google-site-verification" content="YOUR_GOOGLE_VERIFICATION_CODE"> -->
  <!-- <meta name="msvalidate.01" content="YOUR_BING_VERIFICATION_CODE"> -->
  <link rel="canonical" href="${escapeHtml(fullCanonical)}">
  <link rel="alternate" hreflang="en-IN" href="${escapeHtml(fullCanonical)}">
  <link rel="alternate" hreflang="x-default" href="${escapeHtml(fullCanonical)}">
  <link rel="icon" type="image/svg+xml" href="/images/favicon.svg">
  <link rel="apple-touch-icon" href="/images/favicon.svg">
  <link rel="manifest" href="/site.webmanifest">

  <!-- Open Graph / Social SEO -->
  <meta property="og:site_name" content="Harshit Lifts">
  <meta property="og:type" content="${escapeHtml(ogType)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(fullCanonical)}">
  <meta property="og:image" content="${escapeHtml(fullImage)}">
  <meta property="og:locale" content="en_IN">

  <!-- Twitter Card SEO -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(fullImage)}">

  <!-- Fonts (Preconnect for Core Web Vitals) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
  ${schemaTags}`.trim();
}

module.exports = {
  DEFAULT_KEYWORDS,
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildBreadcrumbSchema,
  buildProductSchema,
  buildBlogSchema,
  buildFaqSchema,
  renderSeoHead
};
