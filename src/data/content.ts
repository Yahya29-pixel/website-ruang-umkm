export const BRAND = {
  name: 'Ruang UMKM',
  positioning: 'Your Digital Partner to Grow Business.',
  tagline: 'Temukan Solusi Digital, Kembangkan Bisnismu.',
  instagramHandle: '@ruangumkm.idn',
  instagramUrl: 'https://www.instagram.com/ruangumkm.idn/',
  whatsappDisplay: '0851-1988-3980',
  whatsappNumber: '6285119883980',
  /**
   * Jika file logo resmi PNG/SVG transparan sudah ditempatkan di folder /public,
   * isi path berikut (contoh: '/logo-ruang-umkm.png').
   * Jika kosong, website menampilkan emblem vektor sementara dengan warna resmi Ruang UMKM.
   */
  officialLogoUrl: '/assets/aistudio/logo-ruang-umkm-transparent.png',
};

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Halo Ruang UMKM, saya ingin berkonsultasi mengenai layanan digital untuk bisnis saya.',
  website:
    'Halo Ruang UMKM, saya tertarik dengan Jasa Pembuatan Website untuk bisnis saya. Boleh info lebih lanjut?',
  aiVideo:
    'Halo Ruang UMKM, saya ingin mendapatkan informasi mengenai Kelas Video AI untuk iklan produk.',
  metaAds:
    'Halo Ruang UMKM, saya ingin mendapatkan informasi mengenai Kelas Meta Ads untuk bisnis saya.',
  cuanTracker:
    'Halo Ruang UMKM, saya ingin mengenal lebih lanjut mengenai aplikasi Cuan Tracker untuk pencatatan keuangan bisnis.',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_digital_ecosystem_1798017584062.jpg',
  websiteDev: '/src/assets/images/service_web_dev_1798017584326.jpg',
  aiVideo: '/src/assets/images/service_ai_video_1798017583078.jpg',
  metaAds: '/src/assets/images/service_meta_ads_1798017585691.jpg',
  cuanTracker: '/src/assets/images/product_cuan_tracker_1798017581372.jpg',
  learningDesk: '/src/assets/images/learning_creative_desk_1798017585323.jpg',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Produk', href: '#produk' },
  { label: 'Kelas', href: '#kelas' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
];

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Innovation',
    description: 'Menghadirkan teknologi dan solusi digital yang relevan.',
  },
  {
    number: '02',
    title: 'Education',
    description: 'Membantu meningkatkan kemampuan dan pengetahuan digital.',
  },
  {
    number: '03',
    title: 'Growth',
    description: 'Mendukung pertumbuhan bisnis melalui strategi dan teknologi.',
  },
];

export type ServiceItem = {
  id: string;
  number: string;
  category: string;
  title: string;
  shortDesc: string;
  listTitle: string;
  items: string[];
  ctaLabel: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  accentSoft: string;
  tagline?: string;
  targetSection?: string;
  summaryNote: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    category: 'Website Development',
    title: 'Jasa Pembuatan Website',
    shortDesc:
      'Wujudkan identitas digital bisnis yang profesional melalui website modern, responsif, cepat, dan dirancang untuk meningkatkan kepercayaan pelanggan.',
    listTitle: 'Pilihan Layanan',
    items: [
      'Company Profile Website',
      'Landing Page',
      'Website UMKM',
      'Website Katalog Produk',
      'Website Organisasi',
      'Custom Web Application',
    ],
    ctaLabel: 'Buat Website Sekarang',
    whatsappMessage: WHATSAPP_MESSAGES.website,
    image: IMAGES.websiteDev,
    imageAlt: 'Laptop modern menampilkan desain website bisnis profesional',
    accentColor: '#075B43',
    accentSoft: '#E9F2EE',
    summaryNote:
      'Setiap website dirancang responsif untuk desktop, tablet, dan smartphone dengan struktur yang rapi dan mudah dikelola.',
  },
  {
    id: 'ai-video-class',
    number: '02',
    category: 'AI Video Class',
    title: 'Kelas Video AI',
    shortDesc:
      'Pelajari cara membuat konten foto dan video iklan menggunakan teknologi Artificial Intelligence untuk mempromosikan produk secara kreatif dan efisien.',
    listTitle: 'Cakupan Materi',
    items: [
      'AI Image Generation',
      'AI Video Generation',
      'Prompt Engineering',
      'Storyboard Iklan',
      'Google Flow',
      'CapCut Editing',
    ],
    ctaLabel: 'Jelajahi Kelas AI',
    whatsappMessage: WHATSAPP_MESSAGES.aiVideo,
    image: IMAGES.aiVideo,
    imageAlt: 'Studio produksi kreatif dan storyboard video iklan produk berbasis AI',
    accentColor: '#F4770B',
    accentSoft: '#FFF2E6',
    summaryNote:
      'Panduan praktis dari menyusun prompt, membuat aset visual, hingga mengedit video iklan siap tayang di media sosial.',
  },
  {
    id: 'meta-ads-class',
    number: '03',
    category: 'Meta Ads Class',
    title: 'Kelas Meta Ads',
    shortDesc:
      'Pelajari strategi pemasaran melalui Facebook dan Instagram Ads untuk menjangkau target audiens yang tepat dan meningkatkan peluang penjualan.',
    listTitle: 'Cakupan Materi',
    items: [
      'Fundamental Meta Ads',
      'Meta Business Manager',
      'Campaign Objective',
      'Audience Targeting',
      'Creative Ads',
      'Budget Optimization',
      'Ads Performance Analysis',
    ],
    ctaLabel: 'Jelajahi Kelas Meta Ads',
    whatsappMessage: WHATSAPP_MESSAGES.metaAds,
    image: IMAGES.metaAds,
    imageAlt: 'Tablet menampilkan analisis kampanye iklan digital di meja kerja minimalis',
    accentColor: '#075B43',
    accentSoft: '#E9F2EE',
    summaryNote:
      'Membahas alur beriklan yang terarah dan terukur, mulai dari pengaturan akun hingga membaca data performa kampanye.',
  },
  {
    id: 'cuan-tracker',
    number: '04',
    category: 'Cuan Tracker',
    title: 'Aplikasi Cuan Tracker',
    shortDesc:
      'Aplikasi pencatat keuangan digital yang membantu mengelola pemasukan, pengeluaran, anggaran, dan perkembangan keuangan bisnis.',
    listTitle: 'Fitur Utama',
    items: [
      'Pencatatan pemasukan',
      'Pencatatan pengeluaran',
      'Anggaran bulanan',
      'Target tabungan',
      'Dashboard keuangan',
      'Analisis laporan',
      'Riwayat transaksi',
      'Sinkronisasi multi-device',
      'Export PDF dan Excel',
    ],
    ctaLabel: 'Kenali Cuan Tracker',
    whatsappMessage: WHATSAPP_MESSAGES.cuanTracker,
    image: IMAGES.cuanTracker,
    imageAlt: 'Ilustrasi konsep tampilan aplikasi Cuan Tracker pada laptop dan smartphone',
    accentColor: '#D99B00',
    accentSoft: '#FFF8E1',
    tagline: 'Catat Cuan, Atur Masa Depan.',
    targetSection: '#produk',
    summaryNote:
      'Membantu pelaku usaha memantau arus kas harian secara tertib dan menyusun laporan keuangan dengan lebih rapi.',
  },
];

export const CUAN_TRACKER_FEATURES = [
  'Daily Income & Expenses',
  'Monthly Budget',
  'Savings Target',
  'Financial Analytics',
  'Transaction History',
  'Multi-device Sync',
  'PDF & Excel Reports',
];

export type CourseItem = {
  id: string;
  label: string;
  title: string;
  description: string;
  modules: string[];
  ctaLabel: string;
  whatsappMessage: string;
  accent: string;
  accentSoft: string;
  image: string;
  imageAlt: string;
};

export const COURSES: CourseItem[] = [
  {
    id: 'course-video-ai',
    label: 'Program Pelatihan 01',
    title: 'Belajar Bikin Video AI untuk Iklan Produk.',
    description:
      'Pelajari proses membuat foto dan video iklan menggunakan AI, mulai dari prompt hingga konten siap dipublikasikan.',
    modules: ['AI Image', 'AI Video', 'Prompt', 'Storyboard', 'Google Flow', 'CapCut'],
    ctaLabel: 'Info Kelas Video AI',
    whatsappMessage: WHATSAPP_MESSAGES.aiVideo,
    accent: '#F4770B',
    accentSoft: '#FFF2E6',
    image: IMAGES.aiVideo,
    imageAlt: 'Pelatihan pembuatan konten foto dan video iklan menggunakan teknologi AI',
  },
  {
    id: 'course-meta-ads',
    label: 'Program Pelatihan 02',
    title: 'Belajar Meta Ads untuk Bisnis.',
    description:
      'Pelajari strategi menjalankan iklan Facebook dan Instagram secara lebih terarah dan terukur.',
    modules: [
      'Campaign Setup',
      'Audience Research',
      'Creative Strategy',
      'Budget Management',
      'Ads Optimization',
    ],
    ctaLabel: 'Info Kelas Meta Ads',
    whatsappMessage: WHATSAPP_MESSAGES.metaAds,
    accent: '#075B43',
    accentSoft: '#E9F2EE',
    image: IMAGES.metaAds,
    imageAlt: 'Pelatihan strategi iklan Facebook dan Instagram Ads untuk bisnis',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Practical Solutions',
    description: 'Solusi digital yang praktis dan relevan untuk kebutuhan bisnis.',
  },
  {
    number: '02',
    title: 'Modern Technology',
    description: 'Memanfaatkan perkembangan teknologi digital dan AI.',
  },
  {
    number: '03',
    title: 'Easy to Understand',
    description: 'Solusi dan pembelajaran yang mudah dipahami.',
  },
  {
    number: '04',
    title: 'Business Growth',
    description: 'Membantu bisnis mengembangkan potensi secara berkelanjutan.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Kenali kebutuhan dan tantangan bisnis Anda.',
  },
  {
    number: '02',
    title: 'Consult',
    description: 'Diskusikan solusi bersama Ruang UMKM.',
  },
  {
    number: '03',
    title: 'Implement',
    description: 'Mulai menggunakan layanan atau produk yang sesuai.',
  },
  {
    number: '04',
    title: 'Grow',
    description: 'Kembangkan bisnis dengan strategi dan teknologi.',
  },
];

export const INSTAGRAM_PREVIEW_TOPICS = [
  {
    id: 'tips-bisnis',
    category: 'Tips Bisnis',
    title: 'Langkah Praktis Membangun Identitas Digital UMKM',
    format: 'Edukasi Carousel',
    surface: 'bg-[#075B43] text-white',
    accent: 'text-[#FFBE18]',
  },
  {
    id: 'teknologi-ai',
    category: 'Teknologi AI',
    title: 'Cara Memanfaatkan AI untuk Produksi Konten Produk',
    format: 'Tutorial Singkat',
    surface: 'bg-[#F4770B] text-white',
    accent: 'text-[#FFF6D6]',
  },
  {
    id: 'digital-marketing',
    category: 'Meta Ads',
    title: 'Menyiapkan Strategi Iklan yang Terarah untuk Pemula',
    format: 'Panduan Praktis',
    surface: 'bg-[#EFECE0] text-[#172B24]',
    accent: 'text-[#075B43]',
  },
  {
    id: 'keuangan-umkm',
    category: 'Keuangan Bisnis',
    title: 'Kebiasaan Mencatat Arus Kas Harian Agar Bisnis Sehat',
    format: 'Insight Keuangan',
    surface: 'bg-[#172B24] text-white',
    accent: 'text-[#FFBE18]',
  },
];

export type PortfolioCategory =
  | 'Semua'
  | 'Company & NGO'
  | 'Personal Brand'
  | 'Travel & Produk';

export type PortfolioItem = {
  id: string;
  number: string;
  name: string;
  type: string;
  category: Exclude<PortfolioCategory, 'Semua'>;
  displayUrl: string;
  url: string | null;
  description: string;
  accentBg: string;
  accentText: string;
  monogram: string;
  coverImage?: string;
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Semua',
  'Company & NGO',
  'Personal Brand',
  'Travel & Produk',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'nueder',
    number: '01',
    name: 'Nueder',
    type: 'Company Profile',
    category: 'Company & NGO',
    displayUrl: 'www.nueder.com',
    url: 'https://www.nueder.com',
    description:
      'Website profil perusahaan dengan struktur informasi bisnis yang rapi, modern, dan responsif di berbagai perangkat.',
    accentBg: 'bg-[#075B43]',
    accentText: 'text-[#FFBE18]',
    monogram: 'ND',
    coverImage: '/assets/aistudio/image_763d078c.png',
  },
  {
    id: 'kpa-kota-tangerang',
    number: '02',
    name: 'KPA Kota Tangerang',
    type: 'Blog NGO',
    category: 'Company & NGO',
    displayUrl: 'www.kpakotatangerang.com',
    url: 'https://www.kpakotatangerang.com',
    description:
      'Portal informasi dan publikasi artikel untuk kebutuhan komunikasi dan edukasi organisasi non-pemerintah.',
    accentBg: 'bg-[#172B24]',
    accentText: 'text-[#F9F8F1]',
    monogram: 'KPA',
    coverImage: '/assets/aistudio/image_d8aef74f.png',
  },
  {
    id: 'coach-dhoil',
    number: '03',
    name: 'Wildshark Muaythai',
    type: 'Personal Website Coach Muaythai',
    category: 'Personal Brand',
    displayUrl: 'personalwebsite-caoch-dhoil.vercel.app',
    url: 'https://personalwebsite-caoch-dhoil.vercel.app/',
    description:
      'Website personal branding untuk pelatih Muaythai guna menampilkan profil, program latihan, dan akses kontak.',
    accentBg: 'bg-[#F4770B]',
    accentText: 'text-white',
    monogram: 'WM',
    coverImage: '/assets/aistudio/image_11873d44.png',
  },
  {
    id: 'fatrian',
    number: '04',
    name: 'CEO, NIRA (PT Energi Jaya Inovasi)',
    type: 'Personal Website Konsultan',
    category: 'Personal Brand',
    displayUrl: 'website-fatrian-316x.vercel.app',
    url: 'https://website-fatrian-316x.vercel.app/',
    description:
      'Website personal profesional untuk konsultan guna memperkuat kredibilitas dan memudahkan calon klien terhubung.',
    accentBg: 'bg-[#054432]',
    accentText: 'text-[#F9F8F1]',
    monogram: 'NR',
    coverImage: '/assets/aistudio/image_2c321322.png',
  },
  {
    id: 'samara-travel',
    number: '05',
    name: 'Samara Travel',
    type: 'Travel Umroh',
    category: 'Travel & Produk',
    displayUrl: 'website-samara-travel.vercel.app',
    url: 'https://website-samara-travel.vercel.app/',
    description:
      'Website layanan travel umroh yang menyajikan informasi paket perjalanan dan alur konsultasi calon jamaah.',
    accentBg: 'bg-[#EFECE0]',
    accentText: 'text-[#075B43]',
    monogram: 'ST',
    coverImage: '/assets/aistudio/image_0dc25d95.png',
  },
  {
    id: 'life-at-kangen-water',
    number: '06',
    name: 'Life At Kangen Water',
    type: 'Produk Distribusi Medical Device',
    category: 'Travel & Produk',
    displayUrl: 'lifeatkangenwater.ai.studio',
    url: 'https://lifeatkangenwater.ai.studio/',
    description:
      'Website katalog dan informasi produk untuk distribusi perangkat medis dengan tampilan terstruktur.',
    accentBg: 'bg-[#E9F2EE]',
    accentText: 'text-[#075B43]',
    monogram: 'KW',
    coverImage: '/assets/aistudio/image_76a7b016.png',
  },
  {
    id: 'asjad-water',
    number: '07',
    name: 'Asjad Water',
    type: 'Produk UMKM Skincare',
    category: 'Travel & Produk',
    displayUrl: 'asjad-water-pi.vercel.app',
    url: 'https://asjad-water-pi.vercel.app/',
    description:
      'Website etalase produk skincare UMKM untuk memperkenalkan keunggulan brand dan menjangkau pelanggan secara online.',
    accentBg: 'bg-[#FFF2E6]',
    accentText: 'text-[#F4770B]',
    monogram: 'AW',
    coverImage: '/assets/aistudio/image_f9ddd45b.png',
  },
];
