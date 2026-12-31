/**
 * PS MUTIARA - Website Script
 * ----------------------------------------------------
 * EASY SETTINGS (edit these):
 * 1. ADMIN_PASSWORD: change the admin password here.
 * 2. WHATSAPP_NUMBER: your WhatsApp number in international format (no +, no spaces).
 *    Example: Malaysia 012-345 6789 => "60123456789"
 * 3. PRODUCTS: edit product names, categories, descriptions, images, and default prices.
 * ----------------------------------------------------
 */

const ADMIN_PASSWORD = "750613";
const WHATSAPP_NUMBER = "60124989298"; // WhatsApp number (international format, no +)

const DEFAULT_PRODUCTS = (window.SITE_DATA && window.SITE_DATA.DEFAULT_PRODUCTS) || [
  {
    id: "p1",
    name: "Office Colour Printer",
    category: "printers",
    categoryLabel: "Printers",
    description: "Fast, vibrant colour printing for busy offices. Reliable performance with sharp output for documents and marketing materials.",
    details: "Ideal for offices that need consistent colour quality and dependable daily performance. Built for smooth workflow, easy operation, and professional results.",
    specs: ["Colour printing", "Fast output", "Network ready", "Business use"],
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop",
    media: [
      { type: "video", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", poster: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop", label: "Product video" },
      { type: "image", src: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1400&auto=format&fit=crop", label: "Front view" },
      { type: "image", src: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1400&auto=format&fit=crop", label: "Office setup" }
    ],
    tag: "Popular",
    price: ""
  },
  {
    id: "p2",
    name: "Multifunction Printer",
    category: "printers",
    categoryLabel: "Printers",
    description: "Print, scan, and copy in one dependable machine. A smart choice for teams that value efficiency.",
    details: "A practical all-in-one solution designed to save space and simplify daily tasks. Great for offices that need printing, scanning, and copying in one device.",
    specs: ["Print / Scan / Copy", "Space-saving", "Easy to use", "Office ready"],
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1200&auto=format&fit=crop",
    media: [
      { type: "video", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", poster: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1200&auto=format&fit=crop", label: "Demo video" },
      { type: "image", src: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1400&auto=format&fit=crop", label: "Product view" },
      { type: "image", src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1400&auto=format&fit=crop", label: "In the workplace" }
    ],
    tag: "Best value",
    price: ""
  },
  {
    id: "p3",
    name: "Document Scanner",
    category: "scanners",
    categoryLabel: "Scanners",
    description: "Clear, fast scanning for documents and records. Keep your workflow organised and moving.",
    details: "Designed for clean digital records and smoother document handling. A reliable choice for counters, offices, and admin teams.",
    specs: ["Fast scanning", "Clear output", "Compact design", "Document workflow"],
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop",
    media: [
      { type: "image", src: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1400&auto=format&fit=crop", label: "Scanner" },
      { type: "image", src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1400&auto=format&fit=crop", label: "Document workflow" }
    ],
    tag: "Essential",
    price: ""
  },
  {
    id: "p4",
    name: "Original Ink & Toner",
    category: "supplies",
    categoryLabel: "Supplies",
    description: "Genuine supplies for consistent print quality and longer machine life. The right match for your printer.",
    details: "Using the right supplies helps protect your machine and maintain print quality. We provide genuine options for dependable results.",
    specs: ["Genuine supplies", "Consistent quality", "Reliable performance", "Printer-friendly"],
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1200&auto=format&fit=crop",
    media: [
      { type: "image", src: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1400&auto=format&fit=crop", label: "Supplies" },
      { type: "image", src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1400&auto=format&fit=crop", label: "Work ready" }
    ],
    tag: "Genuine",
    price: ""
  },
  {
    id: "p5",
    name: "Photocopier Machine",
    category: "copiers",
    categoryLabel: "Copiers",
    description: "Reliable copying and document handling for busy offices. Built for speed, clarity, and daily business use.",
    details: "A practical copier solution for offices that need consistent output and smooth document workflow. Suitable for business and office environments.",
    specs: ["Fast copying", "Clear output", "Office use", "Reliable performance"],
    image: "https://images.unsplash.com/photo-1562564055-71e051d33c19?q=80&w=1200&auto=format&fit=crop",
    media: [
      { type: "image", src: "https://images.unsplash.com/photo-1562564055-71e051d33c19?q=80&w=1400&auto=format&fit=crop", label: "Copier" },
      { type: "image", src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1400&auto=format&fit=crop", label: "Office use" }
    ],
    tag: "Office",
    price: ""
  },
  {
    id: "p6",
    name: "Barcode Scanner",
    category: "scanners",
    categoryLabel: "Barcode & Scanners",
    description: "Fast and accurate barcode scanning for retail, warehouse, and counter operations.",
    details: "Improve speed and reduce mistakes with a reliable barcode scanner. Suitable for retail, inventory, and daily business operations.",
    specs: ["Fast scanning", "Accurate reading", "Retail / warehouse", "Easy to use"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    media: [
      { type: "image", src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop", label: "Barcode scanner" },
      { type: "image", src: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1400&auto=format&fit=crop", label: "Warehouse use" }
    ],
    tag: "Business",
    price: ""
  }
];

function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
    const arr = JSON.parse(raw);
    if (Array.isArray(arr) && arr.length) return arr;
    return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  }
}
function saveProductsData(arr) {
  localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(arr));
  PRODUCTS = Array.isArray(arr) ? arr : loadProducts();
}
let PRODUCTS = loadProducts();

/* ----------------------------------------------------
   i18n
---------------------------------------------------- */
const LANG_KEY = "psm_lang";
const SUPPORTED_LANGS = ["en", "zh", "ms"];

const I18N = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_products: "Products",
    nav_contact: "Contact",
    admin: "Admin",
    admin_on: "Admin (On)",
    hero_eyebrow: "Printers & office solutions",
    hero_title_1: "Work faster.",
    hero_title_2: "Print smarter.",
    hero_lead: "Get the right printer, scanner, and supplies for your business. PS Mutiara helps you choose reliable equipment that keeps your work moving.",
    hero_cta: "View Products",
    hero_contact: "Get a Quote",
    trust_1_num: "Efficient",
    trust_1_label: "Built for daily business use",
    trust_2_num: "Reliable",
    trust_2_label: "Trusted products & genuine supplies",
    trust_3_num: "Supported",
    trust_3_label: "Advice before & after sales",
    float_title: "Trusted by businesses",
    float_sub: "Professional & reliable",
    scroll: "Scroll",
    about_eyebrow: "About us",
    about_title_1: "A partner you can ",
    about_title_2: "rely on.",
    about_lead: "PS Mutiara provides printers, office equipment, and genuine supplies with honest service. We help businesses choose the right solution — with confidence and peace of mind.",
    value_1_title: "Trusted Quality",
    value_1_text: "We offer reliable products and genuine supplies chosen for performance and long-term value.",
    value_2_title: "Professional Service",
    value_2_text: "Clear advice and dependable support, from product selection to after-sales assistance.",
    value_3_title: "Complete Solutions",
    value_3_text: "From printers to supplies and office needs, we make it easy to get what works for you.",
    products_eyebrow: "Our products",
    products_title_1: "The right solution for ",
    products_title_2: "your office.",
    products_lead: "Browse our printers, equipment, and supplies. Click a product to view photos, videos, and details.",
    prices_hidden: "Prices hidden",
    prices_visible: "Admin mode: prices visible",
    filter_all: "All",
    filter_printers: "Printers",
    filter_copiers: "Copiers",
    filter_scanners: "Barcode & Scanners",
    filter_supplies: "Ink & Toner",
    products_note: "Looking for something specific? ",
    products_note_link: "Contact us",
    products_note_tail: " and we’ll be happy to assist.",
    banner_eyebrow: "Our promise",
    banner_title_1: "The right choice,",
    banner_title_2: "every time.",
    banner_text: "We take pride in offering products that meet high standards — so you can build with confidence.",
    banner_cta: "Speak with us",
    banner_stat_1_num: "Quality",
    banner_stat_1_label: "First, always",
    banner_stat_2_num: "Service",
    banner_stat_2_label: "You can rely on",
    banner_stat_3_num: "Value",
    banner_stat_3_label: "That lasts",
    contact_eyebrow: "Get in touch",
    contact_title_1: "Let's find what ",
    contact_title_2: "you need.",
    contact_lead: "Have a question or looking for a product? Send us a message or reach out directly. We're here to help.",
    contact_phone_label: "Phone / WhatsApp",
    contact_phone_hint: "Tap to call or message us",
    contact_location_label: "Location",
    contact_location_value: "Unit 1.01, Ground Floor, Menara Boustead, 39, Jalan Sultan Ahmad Shah, 10050 Georgetown, Penang, Malaysia",
    contact_location_hint: "Open in Google Maps",
    contact_hours_label: "Business hours",
    contact_hours_value: "7:45 AM – 5:30 PM",
    contact_hours_hint: "Monday to Saturday",
    form_name: "Your name",
    form_name_ph: "Full name",
    form_phone: "Phone number",
    form_phone_ph: "e.g. 012-345 6789",
    form_subject: "Product / enquiry",
    form_subject_ph: "What are you looking for?",
    form_message: "Message",
    form_message_ph: "Tell us more about what you need...",
    form_note: "This will open your WhatsApp with the message ready to send.",
    form_send: "Send enquiry",
    footer_tagline: "Quality products. Trusted service.<br>Built for what matters.",
    footer_nav: "Navigation",
    footer_contact: "Contact",
    footer_promise_title: "Our promise",
    footer_promise: "Carefully selected products, honest service, and quality you can count on.",
    footer_hours: "7:45 AM – 5:30 PM",
    footer_location: "Unit 1.01, Ground Floor, Menara Boustead, 39, Jalan Sultan Ahmad Shah, 10050 Georgetown, Penang, Malaysia",
    footer_rights: "All rights reserved.",
    footer_admin: "Admin login",
    price_label: "Price",
    price_login: "Login to view",
    enquire: "Enquire",
    view_details: "View details",
    details: "Details",
    specifications: "Specifications",
    gallery: "Photos & Video",
    media_video: "Video",
    media_photo: "Photo",
    admin_media_hint: "Admin: use arrows to reorder media. Videos are shown first by default.",
    close: "Close",
    contact_for_price: "Contact us for pricing",
    lang_title: "Choose your language",
    lang_sub: "Select the language you prefer.",
    lang_auto: "Auto-selected based on your browser language.",
    lang_countdown: "Closing in",
    lang_changed: "Language updated."
  },
  zh: {
    nav_home: "首页",
    nav_about: "关于我们",
    nav_products: "产品",
    nav_contact: "联系",
    admin: "管理员",
    admin_on: "管理员（已登录）",
    hero_eyebrow: "打印机与办公方案",
    hero_title_1: "更快完成工作。",
    hero_title_2: "更聪明地打印。",
    hero_lead: "为您的生意选对打印机、扫描仪与耗材。PS Mutiara 提供可靠设备与专业建议，让您的工作更高效、更顺畅。",
    hero_cta: "查看产品",
    hero_contact: "获取报价",
    trust_1_num: "高效率",
    trust_1_label: "适合日常业务使用",
    trust_2_num: "可靠",
    trust_2_label: "值得信赖的产品与原装耗材",
    trust_3_num: "有支持",
    trust_3_label: "售前售后专业建议",
    float_title: "深受商家信赖",
    float_sub: "专业且可靠",
    scroll: "下滑",
    about_eyebrow: "关于我们",
    about_title_1: "值得您信赖的",
    about_title_2: "合作伙伴。",
    about_lead: "PS Mutiara 提供打印机、办公设备与原装耗材，并以真诚服务为本。我们帮助客户选择合适的方案，让您安心、放心。",
    value_1_title: "可信品质",
    value_1_text: "我们提供可靠的产品与原装耗材，注重性能与长期价值。",
    value_2_title: "专业服务",
    value_2_text: "从选购建议到售后协助，我们提供清晰、可靠的支持。",
    value_3_title: "完整方案",
    value_3_text: "从打印机到耗材与办公需求，一站式为您提供合适选择。",
    products_eyebrow: "我们的产品",
    products_title_1: "为您的办公室找到",
    products_title_2: "合适方案。",
    products_lead: "浏览我们的打印机、设备与耗材。点击产品可查看照片、视频与详细资料。",
    prices_hidden: "价格已隐藏",
    prices_visible: "管理员模式：价格可见",
    filter_all: "全部",
    filter_printers: "打印机",
    filter_copiers: "复印机",
    filter_scanners: "条码/扫描仪",
    filter_supplies: "墨水/碳粉",
    products_note: "找不到您需要的产品？",
    products_note_link: "联系我们",
    products_note_tail: "，我们乐意为您协助。",
    banner_eyebrow: "我们的承诺",
    banner_title_1: "每一次，",
    banner_title_2: "都是正确选择。",
    banner_text: "我们以提供高标准产品为荣，让您每一次选择都更安心、更有把握。",
    banner_cta: "与我们沟通",
    banner_stat_1_num: "品质",
    banner_stat_1_label: "始终优先",
    banner_stat_2_num: "服务",
    banner_stat_2_label: "值得依靠",
    banner_stat_3_num: "价值",
    banner_stat_3_label: "经久耐用",
    contact_eyebrow: "联系我们",
    contact_title_1: "一起找到",
    contact_title_2: "您需要的。",
    contact_lead: "有问题或想找产品？欢迎留言或直接联系我们，我们很乐意为您服务。",
    contact_phone_label: "电话 / WhatsApp",
    contact_phone_hint: "点击即可拨打或发送信息",
    contact_location_label: "地点",
    contact_location_value: "Unit 1.01, Ground Floor, Menara Boustead, 39, Jalan Sultan Ahmad Shah, 10050 Georgetown, Penang, Malaysia",
    contact_location_hint: "在 Google Maps 打开",
    contact_hours_label: "营业时间",
    contact_hours_value: "7:45 AM – 5:30 PM",
    contact_hours_hint: "星期一至星期六",
    form_name: "您的姓名",
    form_name_ph: "请输入姓名",
    form_phone: "电话号码",
    form_phone_ph: "例如 012-345 6789",
    form_subject: "产品 / 询问内容",
    form_subject_ph: "您想找什么产品？",
    form_message: "留言",
    form_message_ph: "请告诉我们您的需求...",
    form_note: "提交后将打开 WhatsApp，并自动填好您的信息。",
    form_send: "发送询问",
    footer_tagline: "优质产品。值得信赖的服务。<br>为重要的事情而打造。",
    footer_nav: "导航",
    footer_contact: "联系",
    footer_promise_title: "我们的承诺",
    footer_promise: "精心挑选的产品、真诚的服务，以及值得信赖的品质。",
    footer_hours: "7:45 AM – 5:30 PM",
    footer_location: "Unit 1.01, Ground Floor, Menara Boustead, 39, Jalan Sultan Ahmad Shah, 10050 Georgetown, Penang, Malaysia",
    footer_rights: "版权所有。",
    footer_admin: "管理员登录",
    price_label: "价格",
    price_login: "登录后查看",
    enquire: "询问",
    lang_title: "选择您的语言",
    lang_sub: "请选择您偏好的语言。",
    lang_auto: "已根据您的浏览器语言自动选择。",
    lang_countdown: "即将关闭",
    lang_changed: "语言已更新。"
  },
  ms: {
    nav_home: "Utama",
    nav_about: "Tentang Kami",
    nav_products: "Produk",
    nav_contact: "Hubungi",
    admin: "Admin",
    admin_on: "Admin (Aktif)",
    hero_eyebrow: "Pencetak & penyelesaian pejabat",
    hero_title_1: "Kerja lebih pantas.",
    hero_title_2: "Cetak lebih bijak.",
    hero_lead: "Dapatkan pencetak, pengimbas, dan bekalan yang sesuai untuk perniagaan anda. PS Mutiara membantu anda memilih peralatan yang boleh diharap supaya kerja berjalan lancar.",
    hero_cta: "Lihat Produk",
    hero_contact: "Minta Sebut Harga",
    trust_1_num: "Efisien",
    trust_1_label: "Dibina untuk kegunaan harian",
    trust_2_num: "Boleh diharap",
    trust_2_label: "Produk dipercayai & bekalan asli",
    trust_3_num: "Disokong",
    trust_3_label: "Nasihat sebelum & selepas jualan",
    float_title: "Dipercayai perniagaan",
    float_sub: "Profesional & boleh diharap",
    scroll: "Skrol",
    about_eyebrow: "Tentang kami",
    about_title_1: "Rakan yang boleh anda ",
    about_title_2: "percayai.",
    about_lead: "PS Mutiara menyediakan pencetak, peralatan pejabat, dan bekalan asli dengan perkhidmatan yang jujur. Kami membantu perniagaan memilih penyelesaian yang tepat — dengan yakin dan tenang.",
    value_1_title: "Kualiti Dipercayai",
    value_1_text: "Kami menawarkan produk yang boleh diharap dan bekalan asli untuk prestasi serta nilai jangka panjang.",
    value_2_title: "Servis Profesional",
    value_2_text: "Nasihat yang jelas dan sokongan yang boleh diharap, dari pemilihan produk hingga selepas jualan.",
    value_3_title: "Penyelesaian Lengkap",
    value_3_text: "Dari pencetak hingga bekalan dan keperluan pejabat, kami memudahkan anda mendapatkan yang sesuai.",
    products_eyebrow: "Produk kami",
    products_title_1: "Penyelesaian tepat untuk ",
    products_title_2: "pejabat anda.",
    products_lead: "Lihat pencetak, peralatan, dan bekalan kami. Klik produk untuk lihat foto, video, dan butiran.",
    prices_hidden: "Harga disembunyikan",
    prices_visible: "Mod admin: harga dipaparkan",
    filter_all: "Semua",
    filter_printers: "Pencetak",
    filter_copiers: "Mesin Penyalin",
    filter_scanners: "Barcode & Pengimbas",
    filter_supplies: "Dakwat & Toner",
    products_note: "Mencari sesuatu yang khusus? ",
    products_note_link: "Hubungi kami",
    products_note_tail: " dan kami sedia membantu.",
    banner_eyebrow: "Janji kami",
    banner_title_1: "Pilihan yang tepat,",
    banner_title_2: "setiap masa.",
    banner_text: "Kami berbangga menawarkan produk yang memenuhi standard tinggi — supaya anda boleh membina dengan yakin.",
    banner_cta: "Bercakap dengan kami",
    banner_stat_1_num: "Kualiti",
    banner_stat_1_label: "Sentiasa diutamakan",
    banner_stat_2_num: "Servis",
    banner_stat_2_label: "Boleh diharap",
    banner_stat_3_num: "Nilai",
    banner_stat_3_label: "Tahan lama",
    contact_eyebrow: "Hubungi kami",
    contact_title_1: "Mari cari apa yang ",
    contact_title_2: "anda perlukan.",
    contact_lead: "Ada soalan atau sedang mencari produk? Hantar mesej atau hubungi kami terus. Kami sedia membantu.",
    contact_phone_label: "Telefon / WhatsApp",
    contact_phone_hint: "Tekan untuk hubungi atau mesej kami",
    contact_location_label: "Lokasi",
    contact_location_value: "Unit 1.01, Ground Floor, Menara Boustead, 39, Jalan Sultan Ahmad Shah, 10050 Georgetown, Penang, Malaysia",
    contact_location_hint: "Buka di Google Maps",
    contact_hours_label: "Waktu perniagaan",
    contact_hours_value: "7:45 AM – 5:30 PM",
    contact_hours_hint: "Isnin hingga Sabtu",
    form_name: "Nama anda",
    form_name_ph: "Nama penuh",
    form_phone: "Nombor telefon",
    form_phone_ph: "cth. 012-345 6789",
    form_subject: "Produk / pertanyaan",
    form_subject_ph: "Apa yang anda cari?",
    form_message: "Mesej",
    form_message_ph: "Beritahu kami apa yang anda perlukan...",
    form_note: "Ini akan membuka WhatsApp dengan mesej anda sedia untuk dihantar.",
    form_send: "Hantar pertanyaan",
    footer_tagline: "Produk berkualiti. Servis dipercayai.<br>Dibina untuk yang penting.",
    footer_nav: "Navigasi",
    footer_contact: "Hubungi",
    footer_promise_title: "Janji kami",
    footer_promise: "Produk terpilih dengan teliti, servis jujur, dan kualiti yang boleh anda harapkan.",
    footer_hours: "7:45 AM – 5:30 PM",
    footer_location: "Unit 1.01, Ground Floor, Menara Boustead, 39, Jalan Sultan Ahmad Shah, 10050 Georgetown, Penang, Malaysia",
    footer_rights: "Hak cipta terpelihara.",
    footer_admin: "Log masuk admin",
    price_label: "Harga",
    price_login: "Log masuk untuk lihat",
    enquire: "Tanya",
    lang_title: "Pilih bahasa anda",
    lang_sub: "Pilih bahasa yang anda inginkan.",
    lang_auto: "Dipilih secara automatik berdasarkan bahasa pelayar anda.",
    lang_countdown: "Tutup dalam",
    lang_changed: "Bahasa telah dikemas kini."
  }
};

let currentLang = "en";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

function detectBrowserLang() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || "en"];
  for (const raw of candidates) {
    const code = String(raw).toLowerCase();
    if (code.startsWith("zh")) return "zh";
    if (code.startsWith("ms") || code.startsWith("id")) return "ms"; // id (Indonesian) close; prefer ms support
    if (code.startsWith("en")) return "en";
  }
  return "en";
}

function applyLanguage(lang) {
  currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : currentLang === "ms" ? "ms" : "en";

  // Nav
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const navKeys = ["nav_home", "nav_products", "nav_about", "nav_contact"];
  navLinks.forEach((a, i) => { if (navKeys[i]) a.textContent = t(navKeys[i]); });

  // Hero
  setText('.hero-eyebrow', t('hero_eyebrow'), true); // has line span
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) heroTitle.innerHTML = `${escapeHtml(t('hero_title_1'))}<span class="hero-title-soft">${escapeHtml(t('hero_title_2'))}</span>`;
  setText('.hero-lead', t('hero_lead'));
  const heroCta = document.querySelector('.hero-actions .btn-primary');
  if (heroCta) heroCta.innerHTML = `${escapeHtml(t('hero_cta'))} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const heroGhost = document.querySelector('.hero-actions .btn-ghost');
  if (heroGhost) heroGhost.textContent = t('hero_contact');

  const trustNums = document.querySelectorAll('.trust-num');
  const trustLabels = document.querySelectorAll('.trust-label');
  if (trustNums[0]) trustNums[0].textContent = t('trust_1_num');
  if (trustNums[1]) trustNums[1].textContent = t('trust_2_num');
  if (trustNums[2]) trustNums[2].textContent = t('trust_3_num');
  if (trustLabels[0]) trustLabels[0].textContent = t('trust_1_label');
  if (trustLabels[1]) trustLabels[1].textContent = t('trust_2_label');
  if (trustLabels[2]) trustLabels[2].textContent = t('trust_3_label');
  setText('.float-title', t('float_title'));
  setText('.float-sub', t('float_sub'));
  const scrollHint = document.querySelector('.scroll-hint span:last-child');
  if (scrollHint) scrollHint.textContent = t('scroll');

  // About
  const aboutEyebrow = document.querySelector('#about .eyebrow');
  if (aboutEyebrow) aboutEyebrow.innerHTML = `<span class="eyebrow-line" aria-hidden="true"></span>${escapeHtml(t('about_eyebrow'))}`;
  const aboutTitle = document.querySelector('#about .section-title');
  if (aboutTitle) aboutTitle.innerHTML = `${escapeHtml(t('about_title_1'))}<span class="text-accent">${escapeHtml(t('about_title_2'))}</span>`;
  setText('#about .section-lead', t('about_lead'));
  const valueTitles = document.querySelectorAll('.value-title');
  const valueTexts = document.querySelectorAll('.value-text');
  if (valueTitles[0]) valueTitles[0].textContent = t('value_1_title');
  if (valueTitles[1]) valueTitles[1].textContent = t('value_2_title');
  if (valueTitles[2]) valueTitles[2].textContent = t('value_3_title');
  if (valueTexts[0]) valueTexts[0].textContent = t('value_1_text');
  if (valueTexts[1]) valueTexts[1].textContent = t('value_2_text');
  if (valueTexts[2]) valueTexts[2].textContent = t('value_3_text');

  // Products
  const prodEyebrow = document.querySelector('#products .eyebrow');
  if (prodEyebrow) prodEyebrow.innerHTML = `<span class="eyebrow-line" aria-hidden="true"></span>${escapeHtml(t('products_eyebrow'))}`;
  const prodTitle = document.querySelector('#products .section-title');
  if (prodTitle) prodTitle.innerHTML = `${escapeHtml(t('products_title_1'))}<span class="text-accent">${escapeHtml(t('products_title_2'))}</span>`;
  setText('#products .section-lead', t('products_lead'));
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterKeys = ['filter_all','filter_printers','filter_copiers','filter_scanners','filter_supplies'];
  filterBtns.forEach((btn, i) => { if (filterKeys[i]) btn.textContent = t(filterKeys[i]); });
  const note = document.getElementById('products-note');
  if (note) note.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" style="vertical-align:-2px; flex-shrink:0;"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg><span>${escapeHtml(t('products_note'))}<a class="inline-link" href="#contact">${escapeHtml(t('products_note_link'))}</a>${escapeHtml(t('products_note_tail'))}</span>`;

  // Banner
  const bannerEyebrow = document.querySelector('.banner .eyebrow');
  if (bannerEyebrow) bannerEyebrow.innerHTML = `<span class="eyebrow-line" aria-hidden="true"></span>${escapeHtml(t('banner_eyebrow'))}`;
  const bannerTitle = document.querySelector('.banner-title');
  if (bannerTitle) bannerTitle.innerHTML = `${escapeHtml(t('banner_title_1'))}<br>${escapeHtml(t('banner_title_2'))}`;
  setText('.banner-text', t('banner_text'));
  const bannerCta = document.querySelector('.banner .btn-primary');
  if (bannerCta) bannerCta.textContent = t('banner_cta');
  const bNums = document.querySelectorAll('.banner-stat-num');
  const bLabels = document.querySelectorAll('.banner-stat-label');
  if (bNums[0]) bNums[0].textContent = t('banner_stat_1_num');
  if (bNums[1]) bNums[1].textContent = t('banner_stat_2_num');
  if (bNums[2]) bNums[2].textContent = t('banner_stat_3_num');
  if (bLabels[0]) bLabels[0].textContent = t('banner_stat_1_label');
  if (bLabels[1]) bLabels[1].textContent = t('banner_stat_2_label');
  if (bLabels[2]) bLabels[2].textContent = t('banner_stat_3_label');

  // Contact
  const contactEyebrow = document.querySelector('#contact .eyebrow');
  if (contactEyebrow) contactEyebrow.innerHTML = `<span class="eyebrow-line" aria-hidden="true"></span>${escapeHtml(t('contact_eyebrow'))}`;
  const contactTitle = document.querySelector('#contact .section-title');
  if (contactTitle) contactTitle.innerHTML = `${escapeHtml(t('contact_title_1'))}<span class="text-accent">${escapeHtml(t('contact_title_2'))}</span>`;
  setText('#contact .section-lead', t('contact_lead'));
  const detailLabels = document.querySelectorAll('.contact-detail-label');
  const detailHints = document.querySelectorAll('.contact-detail-hint');
  if (detailLabels[0]) detailLabels[0].textContent = t('contact_phone_label');
  if (detailLabels[1]) detailLabels[1].textContent = (currentLang === 'zh' ? '邮箱 / 网站' : currentLang === 'ms' ? 'Emel / Laman web' : 'Email / Website');
  if (detailLabels[2]) detailLabels[2].textContent = t('contact_hours_label');
  if (detailLabels[3]) detailLabels[3].textContent = t('contact_location_label');
  const addr = document.getElementById('contact-address');
  if (addr) addr.textContent = t('contact_location_value');
  const hours = document.getElementById('contact-hours');
  if (hours) hours.textContent = t('contact_hours_value');
  if (detailHints[0]) detailHints[0].textContent = t('contact_phone_hint');
  if (detailHints[2]) detailHints[2].textContent = t('contact_hours_hint');
  if (detailHints[3]) {
    const mapLink = detailHints[3].querySelector('a');
    if (mapLink) mapLink.textContent = t('contact_location_hint');
    else detailHints[3].textContent = t('contact_location_hint');
  }

  // Form
  setLabel('f-name', t('form_name'));
  setPlaceholder('f-name', t('form_name_ph'));
  setLabel('f-phone', t('form_phone'));
  setPlaceholder('f-phone', t('form_phone_ph'));
  setLabel('f-subject', t('form_subject'));
  setPlaceholder('f-subject', t('form_subject_ph'));
  setLabel('f-message', t('form_message'));
  setPlaceholder('f-message', t('form_message_ph'));
  setText('.form-note', t('form_note'));
  const sendBtn = document.querySelector('#enquiry-form button[type="submit"]');
  if (sendBtn) sendBtn.innerHTML = `${escapeHtml(t('form_send'))} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>`;

  // Footer
  const footerTagline = document.querySelector('.footer-tagline');
  if (footerTagline) footerTagline.innerHTML = t('footer_tagline');
  const footerHeads = document.querySelectorAll('.footer-heading');
  if (footerHeads[0]) footerHeads[0].textContent = t('footer_nav');
  if (footerHeads[1]) footerHeads[1].textContent = t('footer_contact');
  if (footerHeads[2]) footerHeads[2].textContent = (currentLang === 'zh' ? '欢迎到访' : currentLang === 'ms' ? 'Lawati kami' : 'Visit us');
  const footerLinks = document.querySelectorAll('.footer-links a[href^="#"]');
  const footerNavKeys = ['nav_home','nav_products','nav_about','nav_contact'];
  footerLinks.forEach((a, i) => { if (footerNavKeys[i]) a.textContent = t(footerNavKeys[i]); });
  const footerAddr = document.getElementById('footer-address');
  if (footerAddr) footerAddr.textContent = t('footer_location');
  const footerHours = document.getElementById('footer-hours');
  if (footerHours) footerHours.textContent = t('footer_hours');
  const footerAdminBtn = document.getElementById('footer-admin');
  if (footerAdminBtn) footerAdminBtn.textContent = t('footer_admin');

  // Lang modal
  setText('#lang-modal-title', t('lang_title'));
  setText('#lang-modal-sub', t('lang_sub'));
  setText('#lang-auto-note', t('lang_auto'));
  setText('#lang-countdown-label', t('lang_countdown'));

  // Lang trigger label
  const langLabel = document.getElementById('lang-trigger-label');
  if (langLabel) langLabel.textContent = currentLang === 'zh' ? '中文' : currentLang === 'ms' ? 'BM' : 'EN';

  // Active state on language buttons
  document.querySelectorAll('.lang-circle[data-lang]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang') === currentLang);
  });

  // Update admin trigger label
  const adminLabel = document.getElementById('admin-trigger-label');
  if (adminLabel) adminLabel.textContent = isAdmin ? t('admin_on') : t('admin');

  // Shop toolbar
  const search = document.getElementById('product-search');
  if (search) search.placeholder = currentLang === 'zh' ? '搜索产品...' : currentLang === 'ms' ? 'Cari produk...' : 'Search products...';
  const sort = document.getElementById('product-sort');
  if (sort && sort.options.length >= 4) {
    sort.options[0].text = currentLang === 'zh' ? '排序：推荐' : currentLang === 'ms' ? 'Susun: Pilihan' : 'Sort: Featured';
    sort.options[1].text = currentLang === 'zh' ? '价格：从低到高' : currentLang === 'ms' ? 'Harga: Rendah ke Tinggi' : 'Price: Low to High';
    sort.options[2].text = currentLang === 'zh' ? '价格：从高到低' : currentLang === 'ms' ? 'Harga: Tinggi ke Rendah' : 'Price: High to Low';
    sort.options[3].text = currentLang === 'zh' ? '名称：A-Z' : currentLang === 'ms' ? 'Nama: A-Z' : 'Name: A-Z';
  }

  // Update admin status
  syncAdminUI();
  // Re-render products so price/login labels update
  renderProducts();
  // Apply saved business settings (overrides i18n defaults for address/hours etc.)
  if (typeof applySettings === 'function') applySettings();
}

function setText(selector, value, keepLineSpan) {
  const el = document.querySelector(selector);
  if (!el) return;
  if (keepLineSpan) {
    const span = el.querySelector('.eyebrow-line');
    el.innerHTML = '';
    if (span) el.appendChild(span);
    el.appendChild(document.createTextNode(' ' + value));
  } else {
    el.textContent = value;
  }
}

function setLabel(inputId, value) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const label = input.closest('.field');
  if (!label) return;
  const span = label.querySelector('.field-label');
  if (span) span.textContent = value;
}

function setPlaceholder(inputId, value) {
  const el = document.getElementById(inputId);
  if (el) el.setAttribute('placeholder', value);
}

/* ----------------------------------------------------
   State
---------------------------------------------------- */
const STORAGE_KEY_PRICES = "psm_prices";
const STORAGE_KEY_ADMIN = "psm_admin";
const STORAGE_KEY_MEDIA_ORDER = "psm_media_order";
const STORAGE_KEY_SETTINGS = "psm_settings";
const STORAGE_KEY_HERO = "psm_hero";
const STORAGE_KEY_PRODUCTS = "psm_products";

const DEFAULT_HERO_IMAGES = (window.SITE_DATA && window.SITE_DATA.DEFAULT_HERO_IMAGES) || [
  "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1200&auto=format&fit=crop"
];

function loadHeroImages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_HERO);
    if (!raw) return [...DEFAULT_HERO_IMAGES];
    const arr = JSON.parse(raw);
    if (Array.isArray(arr) && arr.length === 4) return arr;
    return [...DEFAULT_HERO_IMAGES];
  } catch {
    return [...DEFAULT_HERO_IMAGES];
  }
}

function saveHeroImages(arr) {
  localStorage.setItem(STORAGE_KEY_HERO, JSON.stringify(arr));
}

const DEFAULT_SETTINGS = (window.SITE_DATA && window.SITE_DATA.DEFAULT_SETTINGS) || {
  whatsapp: "60124989298",
  phoneOffice: "04-222 6886",
  phoneOther: "04-256 1237",
  email: "info@psmutiara.com.my",
  website: "www.psmutiara.com.my",
  facebook: "https://www.facebook.com/ps.mutiara",
  address: "Unit 1.01, Ground Floor, Menara Boustead, 39, Jalan Sultan Ahmad Shah, 10050 Georgetown, Penang, Malaysia",
  hours: "7:45 AM – 5:30 PM",
  hoursNote: "Monday to Saturday"
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) || {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(s) {
  localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(s));
}

function getSettings() {
  return loadSettings();
}

let isAdmin = localStorage.getItem(STORAGE_KEY_ADMIN) === "1";
let activeFilter = "all";
let searchQuery = "";
let sortMode = "featured";

function loadPrices() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PRICES);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function savePrices(priceMap) {
  localStorage.setItem(STORAGE_KEY_PRICES, JSON.stringify(priceMap));
}

function getProductPrice(product) {
  const stored = loadPrices();
  if (stored[product.id] !== undefined && stored[product.id] !== "") {
    return stored[product.id];
  }
  return product.price || "";
}

function loadMediaOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MEDIA_ORDER);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveMediaOrders(map) {
  localStorage.setItem(STORAGE_KEY_MEDIA_ORDER, JSON.stringify(map));
}

function getProductMedia(product) {
  const base = Array.isArray(product.media) && product.media.length
    ? product.media.map((m, i) => ({ ...m, _id: `${product.id}_m${i}` }))
    : [{ type: "image", src: product.image, label: product.name, _id: `${product.id}_m0` }];

  // Default sort: videos first, keep original order within type
  const sortedDefault = base
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const av = a.item.type === "video" ? 0 : 1;
      const bv = b.item.type === "video" ? 0 : 1;
      if (av !== bv) return av - bv;
      return a.index - b.index;
    })
    .map((x) => x.item);

  const orders = loadMediaOrders();
  const saved = orders[product.id];
  if (Array.isArray(saved) && saved.length) {
    const byId = new Map(sortedDefault.map((m) => [m._id, m]));
    const ordered = [];
    saved.forEach((id) => {
      if (byId.has(id)) { ordered.push(byId.get(id)); byId.delete(id); }
    });
    // append any new items not in saved order (videos still first among them)
    const remaining = Array.from(byId.values()).sort((a, b) => (a.type === "video" ? 0 : 1) - (b.type === "video" ? 0 : 1));
    return ordered.concat(remaining);
  }
  return sortedDefault;
}

function isYouTube(url) {
  return /youtube\.com|youtu\.be/.test(String(url));
}

function toYouTubeEmbed(url) {
  const s = String(url);
  let id = "";
  const m1 = s.match(/[?&]v=([^&]+)/);
  const m2 = s.match(/youtu\.be\/([^?&]+)/);
  const m3 = s.match(/youtube\.com\/embed\/([^?&]+)/);
  if (m1) id = m1[1];
  else if (m2) id = m2[1];
  else if (m3) id = m3[1];
  return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1` : s;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ----------------------------------------------------
   Header
---------------------------------------------------- */
const header = document.getElementById("site-header");
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

function handleScroll() {
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu when a nav link is clicked
mainNav.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* ----------------------------------------------------
   Products
---------------------------------------------------- */
const productsGrid = document.getElementById("products-grid");
const filterBar = document.getElementById("filter-bar");

function parsePrice(value) {
  if (value === null || value === undefined) return null;
  const s = String(value).replace(/[^0-9.]/g, "");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function renderProducts() {
  let visible = activeFilter === "all"
    ? [...PRODUCTS]
    : PRODUCTS.filter((p) => p.category === activeFilter);

  const q = searchQuery.trim().toLowerCase();
  if (q) {
    visible = visible.filter((p) => {
      const hay = [p.name, p.description, p.details, p.categoryLabel, ...(p.specs || []), p.tag].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }

  if (sortMode === "price-low" || sortMode === "price-high") {
    visible.sort((a, b) => {
      const pa = parsePrice(getProductPrice(a));
      const pb = parsePrice(getProductPrice(b));
      if (pa === null && pb === null) return 0;
      if (pa === null) return 1;
      if (pb === null) return -1;
      return sortMode === "price-low" ? pa - pb : pb - pa;
    });
  } else if (sortMode === "name") {
    visible.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }

  const countEl = document.getElementById("product-count");
  if (countEl) countEl.textContent = `${visible.length} product${visible.length === 1 ? "" : "s"}`;

  productsGrid.innerHTML = visible.map((product) => {
    const price = getProductPrice(product);
    const hasPrice = price && String(price).trim() !== "";
    const notSetLabel = currentLang === "zh" ? "未设置" : currentLang === "ms" ? "Belum ditetapkan" : "Not set";
    let priceBlockHtml = '';
    if (isAdmin) {
      priceBlockHtml = `
            <div class="price-block">
              <span class="price-label">${escapeHtml(t("price_label"))}</span>
              <span class="price-value">${hasPrice ? escapeHtml(price) : `<span style="color:#a0a0a3;font-weight:500;">${notSetLabel}</span>`}</span>
            </div>`;
    } else if (hasPrice) {
      priceBlockHtml = `
            <div class="price-block">
              <span class="price-label">${escapeHtml(t("price_label"))}</span>
              <span class="price-value is-locked" aria-label="${escapeHtml(t("price_login"))}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="10" rx="2"/>
                  <path d="M8 11V7a4 4 0 1 1 8 0v4"/>
                </svg>
                ${escapeHtml(t("price_login"))}
              </span>
            </div>`;
    } else {
      priceBlockHtml = `<div class="price-block"></div>`;
    }

    const safeName = escapeHtml(product.name);
    const safeDesc = escapeHtml(product.description);
    const safeCat = escapeHtml(product.categoryLabel);
    const safeTag = escapeHtml(product.tag || "");
    const safeImg = escapeHtml(product.image);

    const viewLabel = currentLang === "zh" ? "查看详情" : currentLang === "ms" ? "Lihat butiran" : "View details";
    return `
      <article class="product-card" data-category="${escapeHtml(product.category)}">
        <button class="product-media product-media-btn" type="button" data-view-product="${escapeHtml(product.id)}" aria-label="${escapeHtml(viewLabel)}: ${safeName}">
          <img src="${safeImg}" alt="${safeName}" loading="lazy">
          ${safeTag ? `<span class="product-tag">${safeTag}</span>` : ""}
          <span class="product-media-overlay"><span>${escapeHtml(viewLabel)}</span></span>
        </button>
        <div class="product-body">
          <p class="product-category">${safeCat}</p>
          <h3 class="product-name"><button class="product-name-btn" type="button" data-view-product="${escapeHtml(product.id)}">${safeName}</button></h3>
          <p class="product-desc">${safeDesc}</p>
          <div class="product-footer">
            ${priceBlockHtml}
            <div class="product-actions">
              <button class="product-enquire" type="button" data-view-product="${escapeHtml(product.id)}">${escapeHtml(viewLabel)}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  if (!visible.length) {
    const msg = currentLang === 'zh' ? '没有找到产品，请尝试其他搜索或分类。' : currentLang === 'ms' ? 'Tiada produk ditemui. Cuba carian atau penapis lain.' : 'No products found. Try another search or filter.';
    productsGrid.innerHTML = `<div style="grid-column:1/-1; padding:28px; border:1px solid rgba(29,29,31,0.08); border-radius:16px; background:#fff; color:#6e6e73;">${msg}</div>`;
  }

  // Wire enquire buttons (legacy/direct)
  productsGrid.querySelectorAll(".product-enquire[data-product]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-product") || "";
      prefillEnquiry(name);
      document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Wire view details
  productsGrid.querySelectorAll("[data-view-product]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-view-product");
      if (id) openProductModal(id);
    });
  });
}

function prefillEnquiry(productName) {
  const subject = document.getElementById("f-subject");
  const message = document.getElementById("f-message");
  if (subject) subject.value = productName;
  if (message && !message.value.trim()) {
    if (currentLang === "zh") {
      message.value = `你好 PS Mutiara，我想询问「${productName}」。请提供更多详情，谢谢。`;
    } else if (currentLang === "ms") {
      message.value = `Hai PS Mutiara, saya ingin bertanya tentang "${productName}". Sila kongsikan maklumat lanjut. Terima kasih.`;
    } else {
      message.value = `Hi PS Mutiara, I would like to enquire about "${productName}". Please share more details. Thank you.`;
    }
  }
  const nameField = document.getElementById("f-name");
  if (nameField) {
    setTimeout(() => nameField.focus({ preventScroll: true }), 350);
  }
}

/* Filter */
filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activeFilter = btn.getAttribute("data-filter") || "all";
  filterBar.querySelectorAll(".filter-btn").forEach((b) => {
    b.classList.toggle("active", b === btn);
  });
  renderProducts();
});

/* ----------------------------------------------------
   Admin
---------------------------------------------------- */
const adminTrigger = document.getElementById("admin-trigger");
const footerAdmin = document.getElementById("footer-admin");
const adminModal = document.getElementById("admin-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const adminLoginView = document.getElementById("admin-login-view");
const adminPanelView = document.getElementById("admin-panel-view");
const adminPasswordInput = document.getElementById("admin-password");
const adminLoginBtn = document.getElementById("admin-login-btn");
const adminFeedback = document.getElementById("admin-feedback");
const adminSaveFeedback = document.getElementById("admin-save-feedback");
const adminPriceList = document.getElementById("admin-price-list");
const adminSaveBtn = document.getElementById("admin-save-btn");
const adminLogoutBtn = document.getElementById("admin-logout-btn");
const adminStatus = document.getElementById("admin-status");
const adminTriggerLabel = document.getElementById("admin-trigger-label");
const passwordToggle = document.getElementById("password-toggle");

function openAdminModal() {
  syncAdminUI();
  adminModal.classList.add("open");
  adminModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  adminFeedback.textContent = "";
  adminFeedback.className = "form-feedback";
  adminSaveFeedback.textContent = "";
  adminSaveFeedback.className = "form-feedback";
  if (!isAdmin) {
    adminPasswordInput.value = "";
    setTimeout(() => adminPasswordInput.focus(), 100);
  }
}

function closeAdminModal() {
  adminModal.classList.remove("open");
  adminModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function syncAdminUI() {
  // Header trigger
  if (adminTrigger) adminTrigger.classList.toggle("is-logged-in", isAdmin);
  if (adminTriggerLabel) adminTriggerLabel.textContent = isAdmin ? t("admin_on") : t("admin");

  // Status pill (optional)
  if (adminStatus) {
    adminStatus.classList.toggle("is-admin", isAdmin);
    const statusText = adminStatus.querySelector(".admin-status-text");
    if (statusText) statusText.textContent = isAdmin ? t("prices_visible") : t("prices_hidden");
  }

  // Modal views (legacy)
  if (adminLoginView) adminLoginView.style.display = isAdmin ? "none" : "block";
  if (adminPanelView) adminPanelView.hidden = !isAdmin;

  const modalSub = document.getElementById("admin-modal-sub");
  if (modalSub) {
    if (isAdmin) {
      modalSub.textContent = currentLang === "zh" ? "管理产品、价格与商家资料。更改会保存在此设备上。" : currentLang === "ms" ? "Urus produk, harga dan maklumat perniagaan. Perubahan disimpan pada peranti ini." : "Manage products, prices, and business info. Changes are saved on this device.";
      if (typeof renderAdminPriceList === 'function') renderAdminPriceList();
      if (typeof renderAdminSettings === 'function') renderAdminSettings();
      if (typeof renderAdminProducts === 'function') renderAdminProducts();
    } else {
      modalSub.textContent = currentLang === "zh" ? "登录以查看和管理产品价格。" : currentLang === "ms" ? "Log masuk untuk lihat dan urus harga produk." : "Log in to view and manage product prices.";
    }
  }
}

function renderAdminPriceList() {
  const prices = loadPrices();
  adminPriceList.innerHTML = PRODUCTS.map((p) => {
    const value = (prices[p.id] !== undefined && prices[p.id] !== "") ? prices[p.id] : (p.price || "");
    return `
      <div class="admin-price-row">
        <label class="admin-price-name" for="price-${escapeHtml(p.id)}">
          ${escapeHtml(p.name)}
          <span class="admin-price-cat">${escapeHtml(p.categoryLabel)}</span>
        </label>
        <input
          class="admin-price-input"
          id="price-${escapeHtml(p.id)}"
          data-price-id="${escapeHtml(p.id)}"
          type="text"
          inputmode="text"
          placeholder="e.g. RM 120"
          value="${escapeHtml(value)}"
        >
      </div>
    `;
  }).join("");
}

function handleLogin() {
  const entered = adminPasswordInput.value;
  if (!entered) {
    adminFeedback.textContent = "Please enter the password.";
    adminFeedback.className = "form-feedback error";
    return;
  }
  if (entered === ADMIN_PASSWORD) {
    isAdmin = true;
    localStorage.setItem(STORAGE_KEY_ADMIN, "1");
    adminFeedback.textContent = "";
    adminFeedback.className = "form-feedback";
    syncAdminUI();
    renderProducts();
  } else {
    adminFeedback.textContent = "Incorrect password. Please try again.";
    adminFeedback.className = "form-feedback error";
  }
}

function handleLogout() {
  isAdmin = false;
  localStorage.removeItem(STORAGE_KEY_ADMIN);
  syncAdminUI();
  renderProducts();
  adminSaveFeedback.textContent = "";
  adminSaveFeedback.className = "form-feedback";
}

function handleSavePrices() {
  const inputs = adminPriceList.querySelectorAll("[data-price-id]");
  const priceMap = loadPrices();
  inputs.forEach((input) => {
    const id = input.getAttribute("data-price-id");
    priceMap[id] = input.value.trim();
  });
  savePrices(priceMap);
  renderProducts();
  adminSaveFeedback.textContent = "Prices saved successfully.";
  adminSaveFeedback.className = "form-feedback success";
  setTimeout(() => {
    adminSaveFeedback.textContent = "";
    adminSaveFeedback.className = "form-feedback";
  }, 2600);
}

function uid() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

function renderAdminProducts() {
  const wrap = document.getElementById('admin-products-list');
  if (!wrap) return;
  const products = loadProducts();
  wrap.innerHTML = products.map((p, index) => {
    const img = (p.media && p.media.find(m => m.type === 'image')?.src) || p.image || '';
    const specs = Array.isArray(p.specs) ? p.specs.join(', ') : '';
    return `
      <div class="admin-product-card" data-admin-product="${escapeHtml(p.id)}">
        <div class="admin-product-top">
          <img class="admin-product-preview" src="${escapeHtml(img)}" alt="${escapeHtml(p.name || 'Product')}">
          <div class="admin-product-grid">
            <label class="field"><span class="field-label">Name</span><input class="field-input" data-pf="name" value="${escapeHtml(p.name || '')}"></label>
            <label class="field"><span class="field-label">Category (printers/copiers/scanners/supplies)</span><input class="field-input" data-pf="category" value="${escapeHtml(p.category || '')}"></label>
            <label class="field"><span class="field-label">Category Label</span><input class="field-input" data-pf="categoryLabel" value="${escapeHtml(p.categoryLabel || '')}"></label>
            <label class="field"><span class="field-label">Price (e.g. RM 1200)</span><input class="field-input" data-pf="price" value="${escapeHtml(p.price || '')}"></label>
            <label class="field field-full"><span class="field-label">Description</span><textarea class="field-input field-textarea" rows="3" data-pf="description">${escapeHtml(p.description || '')}</textarea></label>
            <label class="field field-full"><span class="field-label">Specs (comma separated)</span><input class="field-input" data-pf="specs" value="${escapeHtml(specs)}"></label>
            <label class="field field-full"><span class="field-label">Upload Photo</span><input class="field-input" type="file" accept="image/*" data-pf-image="${escapeHtml(p.id)}"></label>
          </div>
        </div>
        <div class="admin-product-actions">
          <button class="btn btn-primary btn-small" type="button" data-save-product="${escapeHtml(p.id)}">Save</button>
          <button class="btn btn-ghost-dark btn-small" type="button" data-delete-product="${escapeHtml(p.id)}">Delete</button>
        </div>
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('[data-save-product]').forEach(btn => {
    btn.addEventListener('click', () => saveAdminProduct(btn.getAttribute('data-save-product')));
  });
  wrap.querySelectorAll('[data-delete-product]').forEach(btn => {
    btn.addEventListener('click', () => deleteAdminProduct(btn.getAttribute('data-delete-product')));
  });
  wrap.querySelectorAll('[data-pf-image]').forEach(input => {
    input.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const id = input.getAttribute('data-pf-image');
      try {
        const dataUrl = await fileToCompressedDataUrl(file, 1400, 0.82);
        const products = loadProducts();
        const p = products.find(x => x.id === id);
        if (!p) return;
        p.image = dataUrl;
        p.media = Array.isArray(p.media) ? p.media : [];
        // replace first image or add
        const imgIndex = p.media.findIndex(m => m.type === 'image');
        if (imgIndex >= 0) p.media[imgIndex].src = dataUrl;
        else p.media.unshift({ type: 'image', src: dataUrl, label: p.name || 'Product image' });
        saveProductsData(products);
        PRODUCTS = loadProducts();
        renderAdminProducts();
        renderProducts();
        showAdminProductsFeedback('Product photo updated.');
      } catch (err) {
        showAdminProductsFeedback('Could not upload image. Try a smaller image.', true);
      }
    });
  });
}

function saveAdminProduct(id) {
  const card = document.querySelector(`[data-admin-product="${CSS.escape(id)}"]`);
  if (!card) return;
  const products = loadProducts();
  const p = products.find(x => x.id === id);
  if (!p) return;
  const get = (name) => card.querySelector(`[data-pf="${name}"]`)?.value?.trim() || '';
  p.name = get('name');
  p.category = get('category') || 'printers';
  p.categoryLabel = get('categoryLabel') || p.category;
  p.price = get('price');
  p.description = get('description');
  p.details = p.details || p.description;
  p.specs = get('specs').split(',').map(s => s.trim()).filter(Boolean);
  if (!Array.isArray(p.media) || !p.media.length) {
    p.media = [{ type: 'image', src: p.image || '', label: p.name || 'Product' }];
  }
  saveProductsData(products);
  PRODUCTS = loadProducts();
  renderProducts();
  renderAdminProducts();
  renderAdminPriceList();
  showAdminProductsFeedback('Product saved.');
}

function deleteAdminProduct(id) {
  if (!confirm('Delete this product?')) return;
  let products = loadProducts();
  products = products.filter(p => p.id !== id);
  saveProductsData(products);
  PRODUCTS = loadProducts();
  renderProducts();
  renderAdminProducts();
  renderAdminPriceList();
  showAdminProductsFeedback('Product deleted.');
}

function addAdminProduct() {
  const products = loadProducts();
  products.unshift({
    id: uid(),
    name: "New Product",
    category: "printers",
    categoryLabel: "Printers",
    description: "Product description.",
    details: "Product details.",
    specs: ["Reliable", "Business use"],
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop",
    media: [{ type: "image", src: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop", label: "Product image" }],
    tag: "New",
    price: ""
  });
  saveProductsData(products);
  PRODUCTS = loadProducts();
  renderProducts();
  renderAdminProducts();
  renderAdminPriceList();
  showAdminProductsFeedback('New product added.');
}

function resetAdminProducts() {
  if (!confirm('Reset all products to default?')) return;
  localStorage.removeItem(STORAGE_KEY_PRODUCTS);
  PRODUCTS = loadProducts();
  renderProducts();
  renderAdminProducts();
  renderAdminPriceList();
  showAdminProductsFeedback('Products reset to default.');
}

function showAdminProductsFeedback(msg, isError) {
  const fb = document.getElementById('admin-products-feedback');
  if (!fb) return;
  fb.textContent = msg;
  fb.className = 'form-feedback ' + (isError ? 'error' : 'success');
  setTimeout(() => { fb.textContent = ''; fb.className = 'form-feedback'; }, 2400);
}

function renderAdminSettings() {
  const s = getSettings();
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ""; };
  set('set-whatsapp', s.whatsapp);
  set('set-office', s.phoneOffice);
  set('set-other', s.phoneOther);
  set('set-email', s.email);
  set('set-website', s.website);
  set('set-facebook', s.facebook);
  set('set-address', s.address);
  set('set-hours', s.hours);
  set('set-hours-note', s.hoursNote);
}

function handleSaveSettings() {
  const g = (id) => (document.getElementById(id)?.value || "").trim();
  const s = getSettings();
  s.whatsapp = g('set-whatsapp') || s.whatsapp;
  s.phoneOffice = g('set-office');
  s.phoneOther = g('set-other');
  s.email = g('set-email');
  s.website = g('set-website');
  s.facebook = g('set-facebook');
  s.address = g('set-address');
  s.hours = g('set-hours');
  s.hoursNote = g('set-hours-note');
  saveSettings(s);
  applySettings();
  const fb = document.getElementById('admin-settings-feedback');
  if (fb) {
    fb.textContent = 'Business info saved.';
    fb.className = 'form-feedback success';
    setTimeout(()=>{ fb.textContent=''; fb.className='form-feedback'; }, 2600);
  }
}

if (adminTrigger) adminTrigger.addEventListener("click", openAdminModal);
if (footerAdmin) footerAdmin.addEventListener("click", openAdminModal);
modalClose.addEventListener("click", closeAdminModal);
modalBackdrop.addEventListener("click", closeAdminModal);
adminLoginBtn.addEventListener("click", handleLogin);
adminLogoutBtn.addEventListener("click", handleLogout);
adminSaveBtn.addEventListener("click", handleSavePrices);
const adminSaveSettingsBtn = document.getElementById("admin-save-settings-btn");
if (adminSaveSettingsBtn) adminSaveSettingsBtn.addEventListener("click", handleSaveSettings);
const adminAddProductBtn = document.getElementById('admin-add-product');
const adminResetProductsBtn = document.getElementById('admin-reset-products');
if (adminAddProductBtn) adminAddProductBtn.addEventListener('click', addAdminProduct);
if (adminResetProductsBtn) adminResetProductsBtn.addEventListener('click', resetAdminProducts);

adminPasswordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    handleLogin();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && adminModal.classList.contains("open")) {
    closeAdminModal();
  }
});

passwordToggle.addEventListener("click", () => {
  const isHidden = adminPasswordInput.type === "password";
  adminPasswordInput.type = isHidden ? "text" : "password";
  passwordToggle.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

/* ----------------------------------------------------
   Enquiry form -> WhatsApp
---------------------------------------------------- */
const enquiryForm = document.getElementById("enquiry-form");
const formFeedback = document.getElementById("form-feedback");

enquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formFeedback.textContent = "";
  formFeedback.className = "form-feedback";

  const name = document.getElementById("f-name").value.trim();
  const phone = document.getElementById("f-phone").value.trim();
  const subject = document.getElementById("f-subject").value.trim();
  const message = document.getElementById("f-message").value.trim();

  // Secret admin access: only when all others empty and Product/Enquiry is exactly "tesla"
  if (subject.toLowerCase() === "tesla" && !name && !phone && !message) {
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";
    enquiryForm.reset();
    window.location.href = "admin-login.html";
    return;
  }

  if (!name) {
    formFeedback.textContent = currentLang === "zh" ? "请输入您的姓名。" : currentLang === "ms" ? "Sila masukkan nama anda." : "Please enter your name.";
    formFeedback.className = "form-feedback error";
    document.getElementById("f-name").focus();
    return;
  }
  if (!message) {
    formFeedback.textContent = currentLang === "zh" ? "请输入留言内容，我们才能更好为您服务。" : currentLang === "ms" ? "Sila tulis mesej supaya kami tahu cara membantu anda." : "Please write a message so we know how to help.";
    formFeedback.className = "form-feedback error";
    document.getElementById("f-message").focus();
    return;
  }

  const greeting = currentLang === "zh" ? "你好 PS Mutiara，我想咨询。" : currentLang === "ms" ? "Hai PS Mutiara, saya ingin membuat pertanyaan." : "Hi PS Mutiara, I would like to make an enquiry.";
  const nameLabel = currentLang === "zh" ? "姓名" : currentLang === "ms" ? "Nama" : "Name";
  const phoneLabel = currentLang === "zh" ? "电话" : currentLang === "ms" ? "Telefon" : "Phone";
  const subjectLabel = currentLang === "zh" ? "产品/询问" : currentLang === "ms" ? "Produk/Pertanyaan" : "Product/Enquiry";
  const messageLabel = currentLang === "zh" ? "留言" : currentLang === "ms" ? "Mesej" : "Message";

  const lines = [
    greeting,
    "",
    `${nameLabel}: ${name}`,
    phone ? `${phoneLabel}: ${phone}` : null,
    subject ? `${subjectLabel}: ${subject}` : null,
    "",
    `${messageLabel}: ${message}`
  ].filter(Boolean);

  const text = lines.join("\n");
  const waNum = (getSettings().whatsapp || WHATSAPP_NUMBER).replace(/[^0-9]/g, "");
  const url = `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank", "noopener");
  formFeedback.textContent = currentLang === "zh" ? "已打开 WhatsApp，信息已帮您填好。" : currentLang === "ms" ? "WhatsApp telah dibuka dengan mesej anda sedia untuk dihantar." : "WhatsApp opened with your message ready to send.";
  formFeedback.className = "form-feedback success";
});

/* ----------------------------------------------------
   Footer year
---------------------------------------------------- */
document.getElementById("footer-year").textContent = new Date().getFullYear();

/* ----------------------------------------------------
   Contact details sync (so you only change WHATSAPP_NUMBER once)
---------------------------------------------------- */
function syncContactNumber() {
  const s = getSettings();
  const wa = (s.whatsapp || WHATSAPP_NUMBER).replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${wa}`;
  const local = wa.startsWith("60") ? "0" + wa.slice(2) : wa;
  const display = `${local.replace(/(\d{3})(\d{3})(\d+)/, "$1-$2 $3")} (WhatsApp)`;
  const phoneEl = document.getElementById("contact-phone");
  const footerPhoneEl = document.getElementById("footer-phone");
  if (phoneEl) { phoneEl.textContent = display; phoneEl.href = waHref; phoneEl.target = "_blank"; phoneEl.rel = "noopener"; }
  if (footerPhoneEl) { footerPhoneEl.textContent = display; footerPhoneEl.href = waHref; footerPhoneEl.target = "_blank"; footerPhoneEl.rel = "noopener"; }
}

/* ----------------------------------------------------
   Product detail modal
---------------------------------------------------- */
const productModal = document.getElementById("product-modal");
const productBackdrop = document.getElementById("product-backdrop");
const productClose = document.getElementById("product-close");
const galleryMain = document.getElementById("gallery-main");
const galleryThumbs = document.getElementById("gallery-thumbs");
const galleryCounter = document.getElementById("gallery-counter");
const galleryLabel = document.getElementById("gallery-label");
const galleryAdminHint = document.getElementById("gallery-admin-hint");
const productModalCategory = document.getElementById("product-modal-category");
const productModalTitle = document.getElementById("product-modal-title");
const productModalDesc = document.getElementById("product-modal-desc");
const productModalSpecs = document.getElementById("product-modal-specs");
const productModalPrice = document.getElementById("product-modal-price");
const productModalPriceLabel = document.getElementById("product-modal-price-label");
const productModalEnquire = document.getElementById("product-modal-enquire");
const productSpecsTitle = document.getElementById("product-specs-title");
const productTrustNoteText = document.getElementById("product-trust-note-text");

let activeProductId = null;
let activeMediaIndex = 0;

function openProductModal(productId) {
  activeProductId = productId;
  activeMediaIndex = 0;
  renderProductModal();
  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  if (!adminModal.classList.contains("open") && !(langModal && langModal.classList.contains("open"))) {
    document.body.classList.remove("modal-open");
  }
  // stop video playback
  galleryMain.innerHTML = "";
  activeProductId = null;
}

function renderProductModal() {
  const product = PRODUCTS.find((p) => p.id === activeProductId);
  if (!product) return;

  const media = getProductMedia(product);
  if (activeMediaIndex >= media.length) activeMediaIndex = 0;
  if (activeMediaIndex < 0) activeMediaIndex = 0;

  productModalCategory.textContent = product.categoryLabel || "Product";
  productModalTitle.textContent = product.name;
  productModalDesc.textContent = product.details || product.description || "";

  // Specs
  productSpecsTitle.textContent = currentLang === "zh" ? "规格 / 特点" : currentLang === "ms" ? "Spesifikasi" : "Specifications";
  const specs = Array.isArray(product.specs) ? product.specs : [];
  productModalSpecs.innerHTML = specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("");

  // Price
  const price = getProductPrice(product);
  const hasPrice = price && String(price).trim() !== "";
  const notSetLabel = currentLang === "zh" ? "未设置" : currentLang === "ms" ? "Belum ditetapkan" : "Not set";
  if (isAdmin) {
    productModalPriceLabel.style.display = '';
    productModalPriceLabel.textContent = t("price_label");
    productModalPrice.innerHTML = `<span class="price-value">${hasPrice ? escapeHtml(price) : `<span style="color:#a0a0a3;font-weight:500;">${notSetLabel}</span>`}</span>`;
  } else if (hasPrice) {
    productModalPriceLabel.style.display = '';
    productModalPriceLabel.textContent = t("price_label");
    productModalPrice.innerHTML = `<span class="price-value is-locked" style="font-size:16px;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>
      ${escapeHtml(t("price_login"))}
    </span>`;
  } else {
    productModalPriceLabel.style.display = 'none';
    productModalPrice.innerHTML = '';
  }

  // Trust note
  productTrustNoteText.textContent = currentLang === "zh"
    ? "PS Mutiara 提供正品与专业支持，让您选购更安心。"
    : currentLang === "ms"
      ? "Produk asli dan sokongan profesional daripada PS Mutiara."
      : "Genuine products and professional support from PS Mutiara.";

  // Enquire button
  productModalEnquire.textContent = t("enquire");
  productModalEnquire.onclick = () => {
    const name = product.name;
    closeProductModal();
    prefillEnquiry(name);
    document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Gallery
  renderGallery(product, media);
}

function renderGallery(product, media) {
  const item = media[activeMediaIndex];
  galleryAdminHint.hidden = !isAdmin;
  galleryAdminHint.textContent = currentLang === "zh"
    ? "管理员：可用左右箭头调整照片/视频顺序。默认视频会排在前面。"
    : currentLang === "ms"
      ? "Admin: gunakan anak panah untuk susun semula foto/video. Video dipaparkan dahulu secara lalai."
      : "Admin: use arrows to reorder media. Videos are shown first by default.";

  if (!item) {
    galleryMain.innerHTML = `<div class="gallery-main-empty">No media</div>`;
    galleryThumbs.innerHTML = "";
    galleryCounter.textContent = "0 / 0";
    galleryLabel.textContent = "";
    return;
  }

  const badge = item.type === "video"
    ? (currentLang === "zh" ? "视频" : currentLang === "ms" ? "Video" : "Video")
    : (currentLang === "zh" ? "照片" : currentLang === "ms" ? "Foto" : "Photo");

  if (item.type === "video") {
    if (isYouTube(item.src)) {
      const embed = toYouTubeEmbed(item.src);
      galleryMain.innerHTML = `
        <span class="gallery-badge">${escapeHtml(badge)}</span>
        <iframe src="${escapeHtml(embed)}" title="${escapeHtml(item.label || product.name)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      `;
    } else {
      galleryMain.innerHTML = `
        <span class="gallery-badge">${escapeHtml(badge)}</span>
        <video controls playsinline preload="metadata" poster="${escapeHtml(item.poster || product.image || "")}">
          <source src="${escapeHtml(item.src)}">
        </video>
      `;
    }
  } else {
    galleryMain.innerHTML = `
      <span class="gallery-badge">${escapeHtml(badge)}</span>
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.label || product.name)}">
    `;
  }

  galleryCounter.textContent = `${activeMediaIndex + 1} / ${media.length}`;
  galleryLabel.textContent = item.label || "";

  galleryThumbs.innerHTML = media.map((m, idx) => {
    const active = idx === activeMediaIndex ? "active" : "";
    const thumbImg = m.type === "video" ? (m.poster || product.image) : m.src;
    const typeLabel = m.type === "video" ? "VIDEO" : "PHOTO";
    const adminControls = isAdmin ? `
      <div class="thumb-admin-controls">
        <button class="thumb-move" type="button" data-move="up" data-idx="${idx}" aria-label="Move left">&#8592;</button>
        <button class="thumb-move" type="button" data-move="down" data-idx="${idx}" aria-label="Move right">&#8594;</button>
      </div>
    ` : "";
    return `
      <button class="gallery-thumb ${active}" type="button" data-thumb-idx="${idx}" aria-label="View media ${idx + 1}">
        <img src="${escapeHtml(thumbImg)}" alt="${escapeHtml(m.label || product.name)}">
        ${m.type === "video" ? `<span class="thumb-video-indicator" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l11 7-11 7z"/></svg></span>` : ""}
        <span class="thumb-type">${typeLabel}</span>
        ${adminControls}
      </button>
    `;
  }).join("");

  galleryThumbs.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (e.target.closest(".thumb-move")) return;
      activeMediaIndex = Number(btn.getAttribute("data-thumb-idx"));
      renderGallery(product, getProductMedia(product));
    });
  });

  galleryThumbs.querySelectorAll(".thumb-move").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const idx = Number(btn.getAttribute("data-idx"));
      const dir = btn.getAttribute("data-move");
      moveProductMedia(product.id, idx, dir === "up" ? -1 : 1);
    });
  });
}

function moveProductMedia(productId, index, delta) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const media = getProductMedia(product);
  const newIndex = index + delta;
  if (newIndex < 0 || newIndex >= media.length) return;
  const swapped = media.slice();
  const temp = swapped[index];
  swapped[index] = swapped[newIndex];
  swapped[newIndex] = temp;

  const orders = loadMediaOrders();
  orders[productId] = swapped.map((m) => m._id);
  saveMediaOrders(orders);

  // keep current selection on the same item
  const activeId = media[activeMediaIndex] ? media[activeMediaIndex]._id : null;
  const updated = getProductMedia(product);
  if (activeId) {
    const found = updated.findIndex((m) => m._id === activeId);
    activeMediaIndex = found >= 0 ? found : 0;
  }
  renderGallery(product, updated);
}

if (productBackdrop) productBackdrop.addEventListener("click", closeProductModal);
if (productClose) productClose.addEventListener("click", closeProductModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && productModal && productModal.classList.contains("open")) {
    closeProductModal();
  }
});

/* ----------------------------------------------------
   Language modal
---------------------------------------------------- */
const langModal = document.getElementById("lang-modal");
const langBackdrop = document.getElementById("lang-backdrop");
const langClose = document.getElementById("lang-close");
const langTrigger = document.getElementById("lang-trigger");
const langCountdownWrap = document.getElementById("lang-countdown-wrap");
const langCountdownNum = document.getElementById("lang-countdown-num");
const langAutoNote = document.getElementById("lang-auto-note");

let langCountdownTimer = null;
let langAutoCloseTimer = null;

function openLangModal({ auto = false } = {}) {
  if (!langModal) return;
  // don't show language modal over admin modal
  if (adminModal && adminModal.classList.contains("open")) return;
  if (langModal.classList.contains("open")) return;

  const panel = langModal.querySelector('.lang-panel');
  if (panel) {
    panel.style.transition = '';
    panel.style.transform = '';
    panel.style.opacity = '';
  }

  langModal.classList.add("open");
  langModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  clearLangTimers();

  if (auto) {
    langCountdownWrap.classList.remove("is-hidden");
    langAutoNote.style.display = "block";
    let remaining = 7;
    langCountdownNum.textContent = String(remaining);
    langCountdownTimer = setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        langCountdownNum.textContent = String(remaining);
      }
    }, 1000);
    langAutoCloseTimer = setTimeout(() => {
      closeLangModal();
    }, 7000);
  } else {
    langCountdownWrap.classList.add("is-hidden");
    langAutoNote.style.display = "none";
  }
}

function closeLangModal() {
  if (!langModal || !langModal.classList.contains("open")) return;
  const panel = langModal.querySelector('.lang-panel');
  const trigger = document.getElementById('lang-trigger');
  clearLangTimers();

  if (panel && trigger) {
    const panelRect = panel.getBoundingClientRect();
    const triggerRect = trigger.getBoundingClientRect();
    const tx = (triggerRect.left + triggerRect.width / 2) - (panelRect.left + panelRect.width / 2);
    const ty = (triggerRect.top + triggerRect.height / 2) - (panelRect.top + panelRect.height / 2);
    panel.style.transition = 'transform 0.42s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.42s ease';
    panel.style.transformOrigin = 'center center';
    panel.style.transform = `translate(${tx}px, ${ty}px) scale(0.08)`;
    panel.style.opacity = '0';
    langModal.style.transition = 'background-color 0.42s ease';
    setTimeout(() => {
      langModal.classList.remove('open');
      langModal.setAttribute('aria-hidden', 'true');
      panel.style.transition = '';
      panel.style.transform = '';
      panel.style.opacity = '';
      panel.style.transformOrigin = '';
      langModal.style.transition = '';
      if (!adminModal || !adminModal.classList.contains('open')) {
        document.body.classList.remove('modal-open');
      }
    }, 420);
    return;
  }

  langModal.classList.remove("open");
  langModal.setAttribute("aria-hidden", "true");
  if (!adminModal || !adminModal.classList.contains('open')) {
    document.body.classList.remove("modal-open");
  }
}

function clearLangTimers() {
  if (langCountdownTimer) { clearInterval(langCountdownTimer); langCountdownTimer = null; }
  if (langAutoCloseTimer) { clearTimeout(langAutoCloseTimer); langAutoCloseTimer = null; }
}

function initLanguage() {
  const saved = localStorage.getItem(LANG_KEY);
  const initial = saved && SUPPORTED_LANGS.includes(saved) ? saved : detectBrowserLang();
  // Set currentLang first so applyLanguage uses it
  currentLang = initial;
  applyLanguage(initial);

  // Wire buttons
  document.querySelectorAll(".lang-circle[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      applyLanguage(lang);
      closeLangModal();
    });
  });

  if (langTrigger) langTrigger.addEventListener("click", () => openLangModal({ auto: false }));
  if (langClose) langClose.addEventListener("click", closeLangModal);
  if (langBackdrop) langBackdrop.addEventListener("click", closeLangModal);

  // Auto popup after 3 seconds, stays 5 seconds (countdown)
  setTimeout(() => {
    // Don't interrupt if user already opened admin modal
    if (!adminModal.classList.contains("open")) {
      openLangModal({ auto: true });
    }
  }, 3000);
}

// Close language modal on Escape too
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && langModal && langModal.classList.contains("open")) {
    closeLangModal();
  }
});

/* ----------------------------------------------------
   Subtle reveal on scroll
---------------------------------------------------- */
function initReveal() {
  // Product cards are animated by renderProducts().
  const targets = document.querySelectorAll(".value-card, .contact-detail, .banner-stat");
  targets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(14px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.25, 0.1, 0.25, 1)";
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

  requestAnimationFrame(() => {
    targets.forEach((el) => observer.observe(el));
  });
}

/* ----------------------------------------------------
   Init
---------------------------------------------------- */
// Re-run reveal when products re-render (for filter)
const originalRenderProducts = renderProducts;
renderProducts = function () {
  originalRenderProducts();
  // re-bind reveal for newly rendered product cards
  const cards = productsGrid.querySelectorAll(".product-card");
  cards.forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(14px)";
    el.style.transition = `opacity 0.55s ease ${i * 0.05}s, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.05}s, box-shadow 280ms cubic-bezier(0.25, 0.1, 0.25, 1)`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    });
  });
};

function applySettings() {
  const s = getSettings();
  const addr = document.getElementById('contact-address');
  if (addr) addr.textContent = s.address;
  const footerAddr = document.getElementById('footer-address');
  if (footerAddr) footerAddr.textContent = s.address;
  const hours = document.getElementById('contact-hours');
  if (hours) hours.textContent = s.hours;
  const hoursHint = document.getElementById('contact-hours-hint');
  if (hoursHint) hoursHint.textContent = s.hoursNote;
  const footerHours = document.getElementById('footer-hours');
  if (footerHours) footerHours.textContent = s.hours;
  const email = document.getElementById('contact-email');
  if (email) { email.textContent = s.email; email.href = `mailto:${s.email}`; }
  const footerEmail = document.getElementById('footer-email');
  if (footerEmail) { footerEmail.textContent = s.email; footerEmail.href = `mailto:${s.email}`; }
  const web = document.getElementById('contact-website');
  if (web) { const href = s.website.startsWith('http') ? s.website : `https://${s.website}`; web.textContent = s.website.replace(/^https?:\/\//,''); web.href = href; }
  // office numbers
  const officeLinks = Array.from(document.querySelectorAll('a[href^="tel:+6042226886"], a[href*="2226886"]'));
  officeLinks.forEach(a => { const n = s.phoneOffice; a.textContent = `${n} (Office)`; a.href = `tel:+60${n.replace(/^0/,'').replace(/[^0-9]/g,'')}`; });
  const otherLinks = Array.from(document.querySelectorAll('a[href^="tel:+6042561237"], a[href*="2561237"]'));
  otherLinks.forEach(a => { const n = s.phoneOther; a.textContent = `${n} (Not often used)`; a.href = `tel:+60${n.replace(/^0/,'').replace(/[^0-9]/g,'')}`; });
  // map (use official embed link provided for correct red pin + place card)
  const map = document.querySelector('.map-card iframe');
  if (map) map.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.951399989482!2d100.32377190893511!3d5.424355231513873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x304ac3a238955555%3A0x5e5fddf74498bccb!2sUnit%201.01%2C%20Ground%20Floor%2C%20Menara%20Boustead%2C%2039%2C%20Jln%20Sultan%20Ahmad%20Shah%2C%20George%20Town%2C%2010050%20George%20Town%2C%20Pulau%20Pinang!5e0!3m2!1sen!2smy!4v1798256831006!5m2!1sen!2smy";
  const mapLink = document.querySelector('.contact-detail-hint a[href*="google.com/maps"]');
  if (mapLink) mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`;
  // facebook
  const fb = Array.from(document.querySelectorAll('a[href*="facebook.com"]'));
  fb.forEach(a => { a.href = s.facebook; if (a.textContent.includes('Facebook')) a.textContent = 'Facebook: ps.mutiara'; });
  syncContactNumber();
  const waFloat = document.getElementById('whatsapp-float');
  if (waFloat) waFloat.href = `https://wa.me/${(s.whatsapp||WHATSAPP_NUMBER).replace(/[^0-9]/g,'')}`;
}

let heroIndex = 0;
let heroTimer = null;

function applyHeroImages() {
  const imgs = loadHeroImages();
  const slides = document.querySelectorAll('.hero-slide img');
  slides.forEach((img, i) => { if (imgs[i]) img.src = imgs[i]; });
}

function setHeroSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  heroIndex = (index + slides.length) % slides.length;
  slides.forEach((s,i)=>s.classList.toggle('is-active', i===heroIndex));
  dots.forEach((d,i)=>d.classList.toggle('is-active', i===heroIndex));
}

function startHeroCarousel() {
  stopHeroCarousel();
  heroTimer = setInterval(()=> setHeroSlide(heroIndex + 1), 3500);
}

function stopHeroCarousel() { if (heroTimer) { clearInterval(heroTimer); heroTimer = null; } }

function initHeroCarousel() {
  applyHeroImages();
  setHeroSlide(0);
  document.querySelectorAll('.hero-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      setHeroSlide(Number(dot.dataset.slide || 0));
      startHeroCarousel();
    });
  });
  startHeroCarousel();
}

function fileToCompressedDataUrl(file, maxW, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('img'));
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function bindHeroUploads() {
  document.querySelectorAll('[data-hero-upload]').forEach((input) => {
    input.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const idx = Number(input.getAttribute('data-hero-upload'));
      const fb = document.getElementById('admin-hero-feedback');
      try {
        const dataUrl = await fileToCompressedDataUrl(file, 1600, 0.82);
        const imgs = loadHeroImages();
        imgs[idx] = dataUrl;
        saveHeroImages(imgs);
        applyHeroImages();
        if (fb) { fb.textContent = `Hero ${idx+1} updated.`; fb.className='form-feedback success'; setTimeout(()=>{fb.textContent=''; fb.className='form-feedback';}, 2200); }
      } catch (err) {
        if (fb) { fb.textContent = 'Could not save image. Try a smaller image.'; fb.className='form-feedback error'; }
      }
    });
  });
}

function init() {
  initLanguage(); // detects/applies language, renders products, syncs admin UI
  applySettings();
  initHeroCarousel();
  bindHeroUploads();
  initReveal();

  const searchForm = document.getElementById('shop-search-form');
  const sortSelect = document.getElementById('product-sort');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      const input = document.getElementById('product-search');
      const q = (input?.value || '').trim();
      if (!q) { e.preventDefault(); input?.focus(); }
      // allow normal submit to search.html?q=...
    });
  }
  if (sortSelect) sortSelect.addEventListener('change', (e) => { sortMode = e.target.value; renderProducts(); });

  const backToTop = document.getElementById('back-to-top');
  const onScrollTop = () => { if (backToTop) backToTop.classList.toggle('show', window.scrollY > 500); };
  window.addEventListener('scroll', onScrollTop, { passive: true });
  onScrollTop();
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

document.addEventListener("DOMContentLoaded", init);
