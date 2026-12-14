import { useEffect, useMemo, useState } from 'react';
import {
  CATEGORIES,
  KITCHEN_NOTES,
  PRODUCTS,
  type CategoryId,
  type CookieSubKey,
  type Product,
} from './data/catalog';
import { UI_COPY, type Lang } from './data/i18n';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';

const HERO_SLIDES = [
  {
    key: 'breads' as const,
    src: '/images/breads/IMG_20261114_072700.jpg',
    alt: {
      en: 'Warm toasted oat milk loaves in a woven basket',
      id: 'Roti susu oat panggang hangat di dalam keranjang anyaman',
    },
  },
  {
    key: 'cookies' as const,
    src: '/images/cookies/mix-nk/IMG_20261107_173347.jpg',
    alt: {
      en: 'Assorted jars of golden nastar and cheddar kastengel cookies',
      id: 'Stoples nastar nanas dan kastengel keju cheddar buatan Alicia Bakes',
    },
  },
  {
    key: 'cake' as const,
    src: '/images/cake/IMG-20261214-WA0006.jpg',
    alt: {
      en: 'Fresh strawberry cream celebration cake by Alicia Bakes',
      id: 'Kue krim stroberi segar buatan Alicia Bakes',
    },
  },
  {
    key: 'pie' as const,
    src: '/images/pie/IMG_20261121_175146.jpg',
    alt: {
      en: 'Velvet mango custard pie slices on a ceramic plate',
      id: 'Potongan pai vla mangga lembut di atas piring keramik',
    },
  },
];

const COOKIE_SUBFILTERS: { key: CookieSubKey; labelKey: keyof typeof UI_COPY.cookieSubfilters }[] = [
  { key: 'all', labelKey: 'all' },
  { key: 'Nastar', labelKey: 'nastar' },
  { key: 'Kastengel', labelKey: 'kastengel' },
  { key: 'Mix NK', labelKey: 'mixNk' },
  { key: 'Soft-Baked', labelKey: 'softBaked' },
];

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [cookieSub, setCookieSub] = useState<CookieSubKey>('all');
  const [heroIdx, setHeroIdx] = useState(0);
  const [inspected, setInspected] = useState<{
    product: Product;
    initialIndex: number;
  } | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY.docTitle[lang];
  }, [lang]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      breads: 0,
      cake: 0,
      cookies: 0,
      pie: 0,
      savoury: 0,
    };
    PRODUCTS.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (
        activeCategory === 'cookies' &&
        cookieSub !== 'all' &&
        p.subcategoryKey !== cookieSub
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, cookieSub]);

  const handleSelectCategory = (cat: CategoryId) => {
    setActiveCategory(cat);
    if (cat !== 'cookies') {
      setCookieSub('all');
    }
  };

  const openKitchenNote = (imagePath: string) => {
    const match = PRODUCTS.find((p) => p.images.includes(imagePath));
    if (match) {
      const idx = match.images.indexOf(imagePath);
      setInspected({ product: match, initialIndex: Math.max(0, idx) });
    }
  };

  const currentHero = HERO_SLIDES[heroIdx];

  return (
    <>
      <div className="top-stripe" aria-hidden="true" />

      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            Alicia Bakes
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#menu" className="nav-link nav-hide-mobile">
              {UI_COPY.nav.celebration[lang]}
            </a>
            <a href="#kitchen" className="nav-link nav-hide-mobile">
              {UI_COPY.nav.kitchen[lang]}
            </a>
            <a href="#story" className="nav-link nav-hide-mobile">
              {UI_COPY.nav.story[lang]}
            </a>
            <a href="#menu" className="nav-link-cta nav-hide-mobile">
              {UI_COPY.nav.cta[lang]} <span aria-hidden="true">↗</span>
            </a>

            <div className="lang-switcher" role="group" aria-label="Language">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'id' ? 'active' : ''}`}
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
              >
                ID
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{UI_COPY.hero.eyebrow[lang]}</p>
              <h1 className="hero-title">
                Alicia <em>Bakes</em>
              </h1>
              <p className="hero-subtitle">{UI_COPY.hero.subtitle[lang]}</p>
              <p className="hero-meta">{UI_COPY.hero.meta[lang]}</p>

              <div className="hero-actions">
                <a href="#menu" className="btn-primary">
                  <span>{UI_COPY.hero.primaryBtn[lang]}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a href="#story" className="btn-ghost">
                  {UI_COPY.hero.secondaryBtn[lang]}
                </a>
              </div>

              <p className="hero-lead-note">{UI_COPY.hero.leadNote[lang]}</p>
            </div>

            <div className="hero-visual">
              <div className="arch-frame">
                <img src={currentHero.src} alt={currentHero.alt[lang]} />

                <div className="arch-caption-bar" role="group" aria-label="Featured bakes">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.key}
                      type="button"
                      className={`arch-dot-btn ${idx === heroIdx ? 'active' : ''}`}
                      onClick={() => setHeroIdx(idx)}
                    >
                      {UI_COPY.hero.slides[slide.key][lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sticky-note" aria-hidden="true">
                {UI_COPY.hero.stickyLine1[lang]}
                <br />
                {UI_COPY.hero.stickyLine2[lang]}
              </div>
            </div>
          </div>
        </section>

        {/* Marquee Ticker */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-group">
                {UI_COPY.marquee[lang].map((label) => (
                  <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: '28px' }}>
                    <span>{label}</span>
                    <span className="marquee-dot" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Section 01 — Categorized Showcase */}
        <section id="menu" className="section-cream">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <div className="section-title-wrap">
                  <span className="section-index">01</span>
                  <h2 className="section-title">{UI_COPY.sections.s01Title[lang]}</h2>
                </div>
              </div>
              <p className="section-subtitle">
                {CATEGORIES.find((c) => c.id === activeCategory)?.note[lang]}
              </p>
            </div>

            <div className="filter-bar">
              <div className="category-tabs" role="tablist" aria-label="Product categories">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat.id}
                    className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                    onClick={() => handleSelectCategory(cat.id)}
                  >
                    <span>{cat.label[lang]}</span>
                    <span className="category-count">{categoryCounts[cat.id]}</span>
                  </button>
                ))}
              </div>

              {activeCategory === 'cookies' && (
                <div className="subfilter-row" role="group" aria-label="Cookie collections">
                  <span className="subfilter-label">{UI_COPY.cookieSubfilters.label[lang]}</span>
                  {COOKIE_SUBFILTERS.map((sub) => (
                    <button
                      key={sub.key}
                      type="button"
                      className={`subfilter-chip ${cookieSub === sub.key ? 'active' : ''}`}
                      onClick={() => setCookieSub(sub.key)}
                    >
                      {UI_COPY.cookieSubfilters[sub.labelKey][lang]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  onInspect={(p, idx) => setInspected({ product: p, initialIndex: idx })}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 02 — From the Kitchen (Blush Band) */}
        <section id="kitchen" className="section-blush">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <div className="section-title-wrap">
                  <span className="section-index">02</span>
                  <h2 className="section-title">{UI_COPY.sections.s02Title[lang]}</h2>
                </div>
              </div>
              <p className="section-subtitle">{UI_COPY.sections.s02Subtitle[lang]}</p>
            </div>

            <div className="kitchen-grid">
              {KITCHEN_NOTES.map((note) => (
                <figure key={note.id} className="kitchen-card">
                  <button
                    type="button"
                    className="kitchen-photo-wrap"
                    onClick={() => openKitchenNote(note.image)}
                    aria-label={note.caption[lang]}
                  >
                    <img src={note.image} alt={note.caption[lang]} loading="lazy" />
                  </button>
                  <figcaption className="kitchen-caption">{note.caption[lang]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03 — Hello, I'm Alicia */}
        <section id="story" className="section-cream">
          <div className="container story-grid">
            <div className="story-photo">
              <img
                src="/images/me/alicia.png"
                alt={
                  lang === 'id'
                    ? 'Alicia memegang kue krim stroberi segar buatannya'
                    : 'Alicia holding her homemade fresh strawberry cream cake'
                }
                style={{ objectPosition: 'center 25%' }}
                loading="lazy"
              />
            </div>

            <div>
              <div className="section-title-wrap" style={{ marginBottom: '20px' }}>
                <span className="section-index">03</span>
                <h2 className="section-title">{UI_COPY.sections.s03Title[lang]}</h2>
              </div>

              <p
                style={{
                  fontSize: '1.125rem',
                  color: 'var(--cocoa-soft)',
                  margin: '0 0 16px',
                  maxWidth: '52ch',
                }}
              >
                {UI_COPY.sections.s03P1[lang]}
              </p>
              <p
                style={{
                  fontSize: '1rem',
                  color: 'var(--cocoa-muted)',
                  margin: 0,
                  maxWidth: '52ch',
                }}
              >
                {UI_COPY.sections.s03P2[lang]}
              </p>

              <div className="story-pillars">
                {UI_COPY.sections.pillars.map((pillar) => (
                  <div key={pillar.title.en}>
                    <h3 className="pillar-title">{pillar.title[lang]}</h3>
                    <p className="pillar-copy">{pillar.copy[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <h2 className="footer-heading">{UI_COPY.footer.heading[lang]}</h2>

          <div className="footer-grid">
            <div>
              <p style={{ margin: '0 0 6px', fontWeight: 500 }}>
                {UI_COPY.footer.title[lang]}
              </p>
              <p style={{ margin: 0, color: 'var(--cocoa-soft)', fontSize: '0.9375rem' }}>
                {UI_COPY.footer.subtitle[lang]}
              </p>
            </div>

            <div className="footer-links">
              <a
                href="https://wa.me/6281335353781"
                className="nav-link"
                style={{ fontWeight: 500, color: 'var(--cocoa)' }}
              >
                {UI_COPY.footer.contact[lang]} <span aria-hidden="true">↗</span>
              </a>
              <a href="#top" className="nav-link">
                {UI_COPY.footer.backToTop[lang]} <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              <em>Alicia Bakes</em> · {UI_COPY.footer.bottomTag[lang]}
            </span>
          </div>
        </div>
      </footer>

      <ProductModal
        product={inspected?.product ?? null}
        initialIndex={inspected?.initialIndex ?? 0}
        lang={lang}
        onClose={() => setInspected(null)}
      />
    </>
  );
}

export default App;
