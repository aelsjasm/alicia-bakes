export type Lang = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}

export const UI_COPY = {
  docTitle: {
    en: 'Alicia Bakes — Artisan Home Bakery',
    id: 'Alicia Bakes — Portofolio Kue & Roti Rumahan',
  },
  nav: {
    celebration: { en: 'A little celebration.', id: 'Sedikit perayaan.' },
    kitchen: { en: 'From the kitchen', id: 'Dari dapur' },
    story: { en: 'Hello, I’m Alicia.', id: 'Halo, aku Alicia.' },
    cta: { en: 'Browse collection', id: 'Lihat koleksi' },
  },
  hero: {
    eyebrow: {
      en: 'HOME BAKERY PORTFOLIO · BY ALICIA',
      id: 'PORTOFOLIO DAPUR KUE RUMAHAN · OLEH ALICIA',
    },
    subtitle: {
      en: 'For the moments worth a second slice.',
      id: 'Untuk momen yang layak dinikmati sepotong lagi.',
    },
    meta: {
      en: 'Small-batch breads, cakes, nastar & kastengel, pies & savoury trays',
      id: 'Roti, kue ulang tahun, nastar & kastengel, pai & sajian gurih dalam batch kecil',
    },
    primaryBtn: { en: 'Explore the bakes', id: 'Jelajahi sajian' },
    secondaryBtn: { en: 'Meet Alicia', id: 'Kenali Alicia' },
    leadNote: {
      en: 'A curated showcase of recipes, crumbs, and kitchen experiments.',
      id: 'Etalase pilihan resep, remah hangat, dan eksperimen dari dapur.',
    },
    stickyLine1: { en: 'A little butter.', id: 'Sedikit mentega.' },
    stickyLine2: { en: 'A lot of love.', id: 'Penuh cinta.' },
    slides: {
      breads: { en: 'Breads', id: 'Roti' },
      cookies: { en: 'Cookies', id: 'Kue Kering' },
      cake: { en: 'Cake', id: 'Kue' },
      pie: { en: 'Pie', id: 'Pai' },
    },
  },
  marquee: {
    en: [
      'HANDMADE IN SMALL BATCHES',
      'BREADS & BUNS',
      'CELEBRATION CAKES',
      'NASTAR & KASTENGEL',
      'VELVET MANGO PIE',
      'SAVOURY TRAYS',
      'FROM ALICIA’S KITCHEN',
    ],
    id: [
      'DIBUAT DALAM BATCH KECIL',
      'ROTI & BUN LEMBUT',
      'KUE PERAYAAN',
      'NASTAR & KASTENGEL',
      'PAI VLA MANGGA',
      'SAJIAN GURIH',
      'DARI DAPUR ALICIA',
    ],
  },
  sections: {
    s01Title: { en: 'Fresh from the oven.', id: 'Hangat dari oven.' },
    s02Title: { en: 'From the kitchen', id: 'Dari dapur' },
    s02Subtitle: {
      en: 'Warm trays, halved cookies, and Sunday afternoon slices straight from our counter.',
      id: 'Loyang hangat, belahan nastar, dan potongan sore hari langsung dari meja dapur.',
    },
    s03Title: { en: 'Hello, I’m Alicia.', id: 'Halo, aku Alicia.' },
    s03P1: {
      en: 'Every loaf, tart, and cookie jar starts in my home kitchen with real butter, slow-cooked pineapple filling, and unhurried proofing. Whether it’s a strawberry birthday cake with piped lettering or a shared pan of warm herb rolls, each piece here is a snapshot of what came out of the oven.',
      id: 'Setiap roti, pai, dan stoples kue kering berawal dari dapur rumah dengan mentega asli, selai nanas yang dimasak perlahan, dan fermentasi tanpa terburu-buru. Mulai dari kue stroberi ulang tahun hingga loyang roti herba hangat, semua yang ada di sini adalah potret hasil panggangan kami.',
    },
    s03P2: {
      en: 'Browse all five collections above: Breads, Cake, Cookies (Nastar & Kastengel), Pie, and Savoury. Tap any bake to inspect its full gallery and tasting notes.',
      id: 'Telusuri kelima kategori di atas: Roti, Kue, Kue Kering Nastar dan Kastengel, Pai, dan Gurih. Klik sajian mana saja untuk melihat galeri foto dan catatan rasanya.',
    },
    pillars: [
      {
        title: { en: 'Small batches', id: 'Batch kecil' },
        copy: {
          en: 'Every bake is mixed, proofed, and finished by hand in small home batches.',
          id: 'Setiap adonan diuleni, dikembangkan, dan dihias langsung dalam skala rumahan.',
        },
      },
      {
        title: { en: 'Honest butter', id: 'Mentega pilihan' },
        copy: {
          en: 'From flaky mango pie crust to melt-away nastar, flavour comes first.',
          id: 'Dari kulit pai yang renyah hingga nastar yang lumer, rasa selalu jadi prioritas.',
        },
      },
      {
        title: { en: 'Sweet & savoury', id: 'Manis & gurih' },
        copy: {
          en: 'Celebration cakes and festive cookies alongside homemade pan pizza and schotel.',
          id: 'Kue perayaan dan kue kering klasik berdampingan dengan pan pizza dan makaroni panggang.',
        },
      },
    ],
  },
  card: {
    photoSingular: { en: 'photo', id: 'foto' },
    photoPlural: { en: 'photos', id: 'foto' },
    viewNotes: { en: 'View bake notes', id: 'Lihat detail sajian' },
  },
  modal: {
    presentation: { en: 'Presentation', id: 'Sajian' },
    category: { en: 'Category', id: 'Kategori' },
    closeAria: { en: 'Close product details', id: 'Tutup detail produk' },
  },
  cookieSubfilters: {
    label: { en: 'Jar & cookie style:', id: 'Varian kue kering:' },
    all: { en: 'All Cookies', id: 'Semua Kue Kering' },
    nastar: { en: 'Nastar', id: 'Nastar' },
    kastengel: { en: 'Kastengel', id: 'Kastengel' },
    mixNk: { en: 'Mix NK', id: 'Paket NK' },
    softBaked: { en: 'Soft-Baked', id: 'Soft-Baked' },
  },
  footer: {
    heading: { en: 'Let’s make someone’s day.', id: 'Mari buat hari seseorang istimewa.' },
    title: {
      en: 'Alicia Bakes · Kitchen Portfolio & Archive',
      id: 'Alicia Bakes · Portofolio & Arsip Dapur',
    },
    subtitle: {
      en: 'Breads, Cakes, Cookies, Pies & Savoury bakes photographed straight from the counter.',
      id: 'Roti, Kue, Kue Kering, Pai & Sajian Gurih yang difoto langsung dari meja dapur.',
    },
    contact: {
      en: 'Get in touch via WhatsApp',
      id: 'Hubungi via WhatsApp',
    },
    backToTop: { en: 'Back to top', id: 'Kembali ke atas' },
    bottomTag: {
      en: 'Breads, Cake, Cookies, Pie & Savoury',
      id: 'Roti, Kue, Kue Kering, Pai & Gurih',
    },
  },
} as const;
