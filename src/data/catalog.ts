import type { LocalizedText } from './i18n';

export type CategoryId = 'all' | 'breads' | 'cake' | 'cookies' | 'pie' | 'savoury';

export type CookieSubKey = 'all' | 'Nastar' | 'Kastengel' | 'Mix NK' | 'Soft-Baked';

export interface Product {
  id: string;
  name: LocalizedText;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: LocalizedText;
  subcategoryKey?: Exclude<CookieSubKey, 'all'>;
  subcategory?: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  batchInfo: LocalizedText;
  badge?: LocalizedText;
  images: string[];
  featured?: boolean;
}

export interface CategoryMeta {
  id: CategoryId;
  label: LocalizedText;
  note: LocalizedText;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'all',
    label: { en: 'All Bakes', id: 'Semua' },
    note: {
      en: 'Everything baked in small batches from our kitchen.',
      id: 'Seluruh hasil panggangan batch kecil dari dapur kami.',
    },
  },
  {
    id: 'cake',
    label: { en: 'Cake', id: 'Kue' },
    note: {
      en: 'Fresh whipped cream cakes and warm golden mini cakes.',
      id: 'Kue krim segar lembut dan martabak mini panggang keemasan.',
    },
  },
  {
    id: 'cookies',
    label: { en: 'Cookies', id: 'Kue Kering' },
    note: {
      en: 'Classic Nastar, aged-cheddar Kastengel, mixed hampers, and chunky cookies.',
      id: 'Nastar nanas klasik, kastengel keju cheddar, paket campuran, dan cookies lembut.',
    },
  },
  {
    id: 'breads',
    label: { en: 'Breads', id: 'Roti' },
    note: {
      en: 'Oat milk loaves, coffee buns, herb rolls, and sugar doughnuts.',
      id: 'Roti susu oat, roti kopi renyah, roti sobek herba, dan donat kentang gula salju.',
    },
  },
  {
    id: 'pie',
    label: { en: 'Pie', id: 'Pai' },
    note: {
      en: 'Flaky all-butter shortcrust filled with silky seasonal custard.',
      id: 'Kulit pai mentega renyah berisi vla lembut dengan potongan mangga segar.',
    },
  },
  {
    id: 'savoury',
    label: { en: 'Savoury', id: 'Gurih' },
    note: {
      en: 'Sharing-size pan pizzas and creamy cheesy macaroni schotel.',
      id: 'Pan pizza rumahan dan makaroni skotel panggang keju yang gurih.',
    },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'strawberry-cream-cake',
    name: {
      en: 'Fresh Strawberry Cream Cake',
      id: 'Kue Krim Stroberi Segar',
    },
    category: 'cake',
    categoryLabel: { en: 'Cake', id: 'Kue' },
    subcategory: { en: 'Celebration Cake', id: 'Kue Perayaan' },
    tagline: {
      en: 'Light vanilla sponge, berry compote, whipped chantilly & custom piping.',
      id: 'Bolu vanila lembut, selai stroberi rumahan, krim kocok & tulisan tangan.',
    },
    description: {
      en: 'Layered with homemade strawberry glaze and fresh sliced strawberries tucked along every edge. Finished with hand-piped chantilly borders and custom celebration lettering.',
      id: 'Dilapisi selai stroberi buatan sendiri dengan irisan stroberi segar di setiap sisi. Disempurnakan hiasan krim chantilly dan tulisan ucapan khusus.',
    },
    batchInfo: {
      en: 'Whole 16 cm or 20 cm round',
      id: 'Loyang bulat 16 cm atau 20 cm',
    },
    badge: { en: 'Signature', id: 'Andalan' },
    featured: true,
    images: ['/images/cake/IMG-20261214-WA0006.jpg'],
  },
  {
    id: 'mini-cheddar-martabak-cakes',
    name: {
      en: 'Mini Cheddar Martabak Cakes',
      id: 'Martabak Mini Keju Cheddar',
    },
    category: 'cake',
    categoryLabel: { en: 'Cake', id: 'Kue' },
    subcategory: { en: 'Mini Cakes', id: 'Kue Mini' },
    tagline: {
      en: 'Honeycomb-tender golden mini cakes crowned with savoury cheddar.',
      id: 'Kue mini berserat lembut keemasan dengan topping keju cheddar gurih.',
    },
    description: {
      en: 'Griddled to order for a delicate honeycomb crumb and crisp caramelised rim, finished warm with slices of cheddar cheese.',
      id: 'Dipanggang di wajan kecil hingga bersarang lembut dengan pinggiran renyah, lalu disajikan hangat dengan potongan keju cheddar.',
    },
    batchInfo: {
      en: 'Box of 6 or 12 pieces',
      id: 'Isi 6 atau 12 potong',
    },
    images: ['/images/cake/IMG-20261022-WA0005.jpg'],
  },
  {
    id: 'bolu-sarang-semut',
    name: {
      en: 'Sarang Semut Caramel Cake',
      id: 'Bolu Sarang Semut Karamel',
    },
    category: 'cake',
    categoryLabel: { en: 'Cake', id: 'Kue' },
    subcategory: { en: 'Traditional Cake', id: 'Kue Klasik' },
    tagline: {
      en: 'Deep burnt-sugar caramel cake with signature springy honeycomb tunnels.',
      id: 'Kue karamel gula gosong dengan rongga sarang lebah yang lembut dan kenyal.',
    },
    description: {
      en: 'Baked slow with hand-caramelized sugar and butter for a rich toffee-amber aroma and moist, springy honeycomb crumb in every slice.',
      id: 'Dipanggang perlahan dengan karamel gula buatan tangan dan mentega, menghasilkan aroma karamel pekat serta tekstur bersarang yang lembap dan kenyal di tiap potongan.',
    },
    batchInfo: {
      en: 'Sliced loaf or whole 20 cm ring',
      id: 'Potongan loyang atau utuh 20 cm',
    },
    badge: { en: 'Classic', id: 'Klasik' },
    images: ['/images/cake/IMG-20261214-WA0000.jpg'],
  },
  {
    id: 'classic-pineapple-nastar',
    name: {
      en: 'Classic Pineapple Nastar',
      id: 'Nastar Nanas Klasik',
    },
    category: 'cookies',
    categoryLabel: { en: 'Cookies', id: 'Kue Kering' },
    subcategoryKey: 'Nastar',
    subcategory: { en: 'Nastar', id: 'Nastar' },
    tagline: {
      en: 'Melt-in-the-mouth butter pastry around slow-cooked caramelized pineapple jam.',
      id: 'Kulit mentega lumer berisi selai nanas karamel yang dimasak perlahan.',
    },
    description: {
      en: 'Hand-rolled golden spheres brushed twice with egg yolk for a satin sheen. Made with freshly grated ripe pineapples cooked down slowly with warm spice.',
      id: 'Bulatan keemasan yang dipulung tangan dan dioles kuning telur dua kali agar mengilap cantik. Menggunakan parutan nanas matang dengan aroma rempah hangat.',
    },
    batchInfo: {
      en: '350g or 500g airtight jar',
      id: 'Stoples kedap udara 350g / 500g',
    },
    badge: { en: 'Best Seller', id: 'Favorit' },
    featured: true,
    images: [
      '/images/cookies/nastar/IMG-20261214-WA0005.jpg',
      '/images/cookies/nastar/IMG-20261214-WA0003.jpg',
      '/images/cookies/nastar/IMG_20261107_165708.jpg',
    ],
  },
  {
    id: 'aged-cheddar-kastengel',
    name: {
      en: 'Aged Cheddar Kastengel',
      id: 'Kastengel Keju Cheddar',
    },
    category: 'cookies',
    categoryLabel: { en: 'Cookies', id: 'Kue Kering' },
    subcategoryKey: 'Kastengel',
    subcategory: { en: 'Kastengel', id: 'Kastengel' },
    tagline: {
      en: 'Crisp, crumbly butter-cheese sticks and blossoms baked with grated cheddar.',
      id: 'Stik keju dan bentuk bunga renyah gurih berlimpah parutan keju cheddar.',
    },
    description: {
      en: 'Rich butter dough folded generously with cheddar cheese, egg-washed, and showered with toasted cheese shreds for an unmistakable savoury crunch.',
      id: 'Adonan mentega kaya rasa yang dipadu keju cheddar melimpah, dioles kuning telur, dan ditaburi parutan keju panggang yang renyah.',
    },
    batchInfo: {
      en: '350g jar · Classic sticks or blossom cut',
      id: 'Stoples 350g · Stik klasik atau bentuk bunga',
    },
    badge: { en: 'Savoury Crunch', id: 'Gurih Renyah' },
    images: [
      '/images/cookies/kastengel/IMG-20261214-WA0004.jpg',
      '/images/cookies/kastengel/IMG_20261107_173425.jpg',
      '/images/cookies/kastengel/IMG_20261107_173421.jpg',
      '/images/cookies/kastengel/IMG_20261107_173247.jpg',
      '/images/cookies/kastengel/IMG_20261107_173301.jpg',
      '/images/cookies/nastar/IMG_20261107_173300.jpg',
    ],
  },
  // {
  //   id: 'nastar-kastengel-mix',
  //   name: {
  //     en: 'Nastar & Kastengel Gift Set',
  //     id: 'Paket Duet Nastar & Kastengel',
  //   },
  //   category: 'cookies',
  //   categoryLabel: { en: 'Cookies', id: 'Kue Kering' },
  //   subcategoryKey: 'Mix NK',
  //   subcategory: { en: 'Mix NK', id: 'Paket NK' },
  //   tagline: {
  //     en: 'Sweet pineapple Nastar paired beside savoury cheddar Kastengel.',
  //     id: 'Perpaduan manis selai nanas Nastar dan gurih renyah Kastengel keju.',
  //   },
  //   description: {
  //     en: 'Built for gifting and family tables—combine two or three jars mixing classic Nastar, finger Kastengel, and blossom-cut cheese cookies.',
  //     id: 'Cocok untuk hantaran maupun suguhan keluarga—menggabungkan stoples Nastar klasik, Kastengel stik, dan kue keju bentuk bunga.',
  //   },
  //   batchInfo: {
  //     en: 'Duo or Trio jar bundle',
  //     id: 'Paket 2 atau 3 stoples',
  //   },
  //   badge: { en: 'Gift Box', id: 'Hantaran' },
  //   featured: true,
  //   images: [
  //     '/images/cookies/mix-nk/IMG_20261107_173335.jpg',
  //     '/images/cookies/mix-nk/IMG_20261107_173347.jpg',
  //     '/images/cookies/mix-nk/IMG_20261104_180604.jpg',
  //   ],
  // },
  {
    id: 'chunky-soft-baked-cookies',
    name: {
      en: 'Chunky Soft-Baked Cookies',
      id: 'Soft-Baked Cookies Cokelat Tebal',
    },
    category: 'cookies',
    categoryLabel: { en: 'Cookies', id: 'Kue Kering' },
    subcategoryKey: 'Soft-Baked',
    subcategory: { en: 'Soft-Baked', id: 'Soft-Baked' },
    tagline: {
      en: 'Thick brown-butter & double-cocoa cookies loaded with dark chocolate chunks.',
      id: 'Cookies tebal rasa brown-butter & cokelat pekat bertabur potongan cokelat hitam.',
    },
    description: {
      en: 'Crisp caramelized edges with a soft, fudgy center—baked as a half-and-half batch of classic brown-butter choc-chip and deep Dutch cocoa.',
      id: 'Renyah terkaramelisasi di tepi dan lembut pekat di tengah—dipanggang dalam varian klasik choc-chip dan cokelat ganda.',
    },
    batchInfo: {
      en: 'Box of 5 or 10 chunky cookies',
      id: 'Kotak isi 5 atau 10 keping',
    },
    images: [
      '/images/cookies/choco-cookies/IMG_20250327_125412.jpg',
      '/images/cookies/choco-cookies/IMG_20250327_125450.jpg',
      '/images/cookies/choco-cookies/IMG_20250327_125522.jpg',
      '/images/cookies/choco-cookies/IMG_20261204_183447.jpg'
    ],
  },
  {
    id: 'toasted-oat-milk-loaves',
    name: {
      en: 'Toasted Oat Milk Loaves',
      id: 'Roti Susu Oat Panggang',
    },
    category: 'breads',
    categoryLabel: { en: 'Breads', id: 'Roti' },
    subcategory: { en: 'Milk Bread', id: 'Roti Susu' },
    tagline: {
      en: 'Pillowy soft mini loaves with a golden egg-washed crown and rolled oats.',
      id: 'Roti tawar mini super empuk dengan olesan keemasan dan taburan oat panggang.',
    },
    description: {
      en: 'Tender, subtly sweet milk bread dough baked in pull-apart trios and finished with toasted rolled oats for gentle warmth and texture.',
      id: 'Adonan roti susu lembut dengan rasa manis ringan, dipanggang tiga serangkai dan diberi taburan rolled oat panggang.',
    },
    batchInfo: {
      en: 'Basket of 3 mini loaves',
      id: 'Keranjang isi 3 roti mini',
    },
    badge: { en: 'Morning Bake', id: 'Roti Pagi' },
    images: [
      '/images/breads/IMG_20261114_072700.jpg',
      '/images/breads/IMG_20261114_072653.jpg',
      '/images/breads/IMG_20261114_072648.jpg',
    ],
  },
  {
    id: 'coffee-crust-mexican-buns',
    name: {
      en: 'Coffee Crust Mexican Buns',
      id: 'Roti Kopi Lapis Renyah',
    },
    category: 'breads',
    categoryLabel: { en: 'Breads', id: 'Roti' },
    subcategory: { en: 'Sweet Buns', id: 'Roti Manis' },
    tagline: {
      en: 'Crisp espresso-butter shell baked over cloud-soft sweet buns.',
      id: 'Lapisan kopi mentega renyah di atas roti manis selembut awan.',
    },
    description: {
      en: 'Fragrant roasted coffee icing piped in a spiral before baking so it melts into a crackly, aromatic crust over a butter-filled centre.',
      id: 'Krim kopi harum yang disemprot melingkar sebelum dipanggang hingga membentuk kulit renyah beraroma di atas isian mentega gurih.',
    },
    batchInfo: {
      en: 'Box of 4 warm buns',
      id: 'Kotak isi 4 roti hangat',
    },
    images: ['/images/breads/IMG-20261214-WA0002.jpg'],
  },
  {
    id: 'herb-butter-pull-apart-rolls',
    name: {
      en: 'Herb & Butter Pull-Apart Rolls',
      id: 'Roti Sobek Mentega & Herba',
    },
    category: 'breads',
    categoryLabel: { en: 'Breads', id: 'Roti' },
    subcategory: { en: 'Dinner Rolls', id: 'Roti Sobek' },
    tagline: {
      en: 'Fluffy pan rolls brushed with salted butter and dried oregano.',
      id: 'Roti sobek empuk dalam loyang dengan olesan mentega asin dan oregano.',
    },
    description: {
      en: 'Baked snugly in a glass tray so every side stays feather-soft, topped with golden melted butter and aromatic Italian herbs.',
      id: 'Dipanggang rapat dalam loyang kaca agar tiap sisinya tetap empuk, disiram mentega leleh keemasan dan taburan herba aromatik.',
    },
    batchInfo: {
      en: 'Tray of 4 or 9 rolls',
      id: 'Loyang isi 4 atau 9 potong',
    },
    images: ['/images/breads/IMG-20261027-WA0006.jpg'],
  },
  {
    id: 'snow-dusted-potato-doughnuts',
    name: {
      en: 'Snow-Dusted Potato Doughnuts',
      id: 'Donat Kentang Gula Halus',
    },
    category: 'breads',
    categoryLabel: { en: 'Breads', id: 'Roti' },
    subcategory: { en: 'Doughnuts', id: 'Donat' },
    tagline: {
      en: 'Tender homemade ring doughnuts tumbled in fine icing sugar.',
      id: 'Donat kentang rumahan yang empuk dengan balutan gula halus melimpah.',
    },
    description: {
      en: 'Light, bouncy dough made with mashed potato for lasting softness, fried golden and coated generously in snowy powdered sugar.',
      id: 'Adonan ringan dan kenyal dari kentang kukus agar tetap lembut lebih lama, digoreng keemasan lalu dibalur gula halus.',
    },
    batchInfo: {
      en: 'Box of 6 doughnuts',
      id: 'Kotak isi 6 donat',
    },
    images: ['/images/breads/IMG_20261129_132743.jpg'],
  },
  {
    id: 'velvet-mango-custard-pie',
    name: {
      en: 'Velvet Mango Custard Pie',
      id: 'Pai Vla Mangga Lembut',
    },
    category: 'pie',
    categoryLabel: { en: 'Pie', id: 'Pai' },
    subcategory: { en: 'Custard Pie', id: 'Pai Vla' },
    tagline: {
      en: 'Hand-crimped butter shortcrust filled with silky vanilla-mango custard.',
      id: 'Kulit pai mentega renyah berisi vla vanila lembut dengan potongan mangga manis.',
    },
    description: {
      en: 'Baked in a deep glass pie dish until the crust turns flaky and golden, poured with smooth glossy custard and topped with ripe sweet mango cubes.',
      id: 'Dipanggang dalam piring pai hingga pinggirannya renyah keemasan, diisi vla susu lembut mengilap dan potongan dadu mangga matang.',
    },
    batchInfo: {
      en: 'Whole 22 cm pie (8 slices)',
      id: 'Loyang utuh 22 cm (8 potong)',
    },
    badge: { en: 'Seasonal', id: 'Musiman' },
    featured: true,
    images: [
      '/images/pie/IMG_20261121_175146.jpg',
      '/images/pie/IMG_20261121_175159.jpg',
      '/images/pie/IMG_20261121_174130.jpg',
    ],
  },
  {
    id: 'homemade-pan-pizza',
    name: {
      en: 'Homemade Smoked-Beef Pan Pizza',
      id: 'Pan Pizza Daging Asap Rumahan',
    },
    category: 'savoury',
    categoryLabel: { en: 'Savoury', id: 'Gurih' },
    subcategory: { en: 'Pan Pizza', id: 'Pan Pizza' },
    tagline: {
      en: 'Airy hand-stretched crust with tomato sauce, smoked beef, olives & cheddar.',
      id: 'Adonan roti empuk dengan saus tomat, daging asap, zaitun hitam & keju parut.',
    },
    description: {
      en: 'Thick, chewy homemade crust topped generously with savoury tomato passata, diced smoked beef, black olives, and shredded cheese, sliced into eight.',
      id: 'Pinggiran roti tebal nan kenyal yang diberi saus tomat gurih, potongan daging asap, buah zaitun hitam, dan taburan keju leleh.',
    },
    batchInfo: {
      en: 'Whole 8-slice sharing pan',
      id: 'Loyang utuh 8 potong',
    },
    images: ['/images/savoury/IMG-20261110-WA0028.jpg'],
  },
  {
    id: 'baked-macaroni-schotel',
    name: {
      en: 'Baked Cheesy Macaroni Schotel',
      id: 'Makaroni Skotel Panggang Keju',
    },
    category: 'savoury',
    categoryLabel: { en: 'Savoury', id: 'Gurih' },
    subcategory: { en: 'Baked Pasta', id: 'Pasta Panggang' },
    tagline: {
      en: 'Creamy oven-baked macaroni gratin finished with melted cheddar & herbs.',
      id: 'Makaroni panggang lembut berkuah susu keju dengan topping cheddar & oregano.',
    },
    description: {
      en: 'Comforting baked pasta layered in rich milk-and-egg custard, topped with grated cheddar cheese and oregano until bubbly and golden.',
      id: 'Sajian pasta panggang hangat yang dipadu saus susu telur gurih, lalu dipanggang dengan parutan keju cheddar dan oregano kering.',
    },
    batchInfo: {
      en: 'Individual foil cup or family tray',
      id: 'Cup aluminium satuan atau loyang keluarga',
    },
    images: ['/images/savoury/IMG-20261214-WA0001.jpg'],
  },
];

export const KITCHEN_NOTES = [
  {
    id: 'kitchen-1',
    image: '/images/cookies/nastar/IMG_20261107_165708.jpg',
    caption: {
      en: 'Freshly glazed golden nastar resting beside ripe pineapples.',
      id: 'Nastar keemasan yang baru dioles kuning telur bersama nanas segar.',
    },
  },
  {
    id: 'kitchen-2',
    image: '/images/breads/IMG_20261114_072700.jpg',
    caption: {
      en: 'Warm oat milk loaves resting in the basket.',
      id: 'Roti susu oat hangat yang baru diangkat ke keranjang.',
    },
  },
  {
    id: 'kitchen-3',
    image: '/images/pie/IMG_20261121_175146.jpg',
    caption: {
      en: 'Two slices of mango custard pie for Sunday.',
      id: 'Dua potong pai vla mangga untuk santai hari Minggu.',
    },
  },
];
