const ADMIN_PASSWORD = "750613";
const STORAGE_KEY_PRODUCTS = "psm_products";
const STORAGE_KEY_PRICES = "psm_prices";
const STORAGE_KEY_ADMIN = "psm_admin";
const STORAGE_KEY_HERO = "psm_hero";
const STORAGE_KEY_SETTINGS = "psm_settings";
const STORAGE_KEY_ABOUT = "psm_about";

const DEFAULT_ABOUT = (window.SITE_DATA && window.SITE_DATA.DEFAULT_ABOUT) || {
  title: "About PS Mutiara",
  intro: "PS Mutiara supplies printers, copiers, barcode scanners, and office solutions for businesses in Penang and beyond.",
  content: "We help businesses choose the right equipment for their daily work. From printers and copiers to barcode scanners and genuine supplies, our focus is simple: reliable products, practical advice, and service you can trust.\n\nWhether you are setting up a new office, replacing old equipment, or looking for the right supplies, we are here to help you work faster and smarter.",
  mission: "To provide reliable office equipment and honest support that helps businesses work more efficiently.",
  why: "Trusted products, practical recommendations, genuine supplies, and friendly support before and after sales."
};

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

const DEFAULT_HERO_IMAGES = (window.SITE_DATA && window.SITE_DATA.DEFAULT_HERO_IMAGES) || [
  "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1200&auto=format&fit=crop"
];

const DEFAULT_PRODUCTS = (window.SITE_DATA && window.SITE_DATA.DEFAULT_PRODUCTS) || [
  { id:"p1", name:"Office Colour Printer", category:"printers", categoryLabel:"Printers", description:"Fast, vibrant colour printing for busy offices. Reliable performance with sharp output for documents and marketing materials.", details:"Ideal for offices that need consistent colour quality and dependable daily performance.", specs:["Colour printing","Fast output","Network ready","Business use"], image:"https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop", media:[{type:"image",src:"https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1400&auto=format&fit=crop",label:"Front view"}], tag:"Popular", price:"" },
  { id:"p2", name:"Multifunction Printer", category:"printers", categoryLabel:"Printers", description:"Print, scan, and copy in one dependable machine. A smart choice for teams that value efficiency.", details:"A practical all-in-one solution designed to save space and simplify daily tasks.", specs:["Print / Scan / Copy","Space-saving","Easy to use","Office ready"], image:"https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1200&auto=format&fit=crop", media:[{type:"image",src:"https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1400&auto=format&fit=crop",label:"Product view"}], tag:"Best value", price:"" },
  { id:"p3", name:"Document Scanner", category:"scanners", categoryLabel:"Scanners", description:"Clear, fast scanning for documents and records. Keep your workflow organised and moving.", details:"Designed for clean digital records and smoother document handling.", specs:["Fast scanning","Clear output","Compact design","Document workflow"], image:"https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop", media:[{type:"image",src:"https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1400&auto=format&fit=crop",label:"Scanner"}], tag:"Essential", price:"" },
  { id:"p4", name:"Original Ink & Toner", category:"supplies", categoryLabel:"Supplies", description:"Genuine supplies for consistent print quality and longer machine life.", details:"Using the right supplies helps protect your machine and maintain print quality.", specs:["Genuine supplies","Consistent quality","Reliable performance","Printer-friendly"], image:"https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1200&auto=format&fit=crop", media:[{type:"image",src:"https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1400&auto=format&fit=crop",label:"Supplies"}], tag:"Genuine", price:"" },
  { id:"p5", name:"Photocopier Machine", category:"copiers", categoryLabel:"Copiers", description:"Reliable copying and document handling for busy offices.", details:"A practical copier solution for offices that need consistent output.", specs:["Fast copying","Clear output","Office use","Reliable performance"], image:"https://images.unsplash.com/photo-1562564055-71e051d33c19?q=80&w=1200&auto=format&fit=crop", media:[{type:"image",src:"https://images.unsplash.com/photo-1562564055-71e051d33c19?q=80&w=1400&auto=format&fit=crop",label:"Copier"}], tag:"Office", price:"" },
  { id:"p6", name:"Barcode Scanner", category:"scanners", categoryLabel:"Barcode & Scanners", description:"Fast and accurate barcode scanning for retail, warehouse, and counter operations.", details:"Improve speed and reduce mistakes with a reliable barcode scanner.", specs:["Fast scanning","Accurate reading","Retail / warehouse","Easy to use"], image:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop", media:[{type:"image",src:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop",label:"Barcode scanner"}], tag:"Business", price:"" }
];

function loadJSON(key, fallback) {
  try { const raw = localStorage.getItem(key); if (!raw) return fallback; return JSON.parse(raw); } catch { return fallback; }
}
function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function loadProducts() {
  const arr = loadJSON(STORAGE_KEY_PRODUCTS, null);
  if (Array.isArray(arr) && arr.length) return arr;
  return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
}
function saveProducts(arr) { saveJSON(STORAGE_KEY_PRODUCTS, arr); }

function loadPrices() { const obj = loadJSON(STORAGE_KEY_PRICES, {}); return obj && typeof obj === 'object' ? obj : {}; }
function savePrices(obj) { saveJSON(STORAGE_KEY_PRICES, obj); }

function loadSettings() { return { ...DEFAULT_SETTINGS, ...(loadJSON(STORAGE_KEY_SETTINGS, {}) || {}) }; }
function saveSettings(s) { saveJSON(STORAGE_KEY_SETTINGS, s); }

function loadAbout() { return { ...DEFAULT_ABOUT, ...(loadJSON(STORAGE_KEY_ABOUT, {}) || {}) }; }
function saveAbout(a) { saveJSON(STORAGE_KEY_ABOUT, a); }

function loadHeroImages() {
  const arr = loadJSON(STORAGE_KEY_HERO, null);
  if (Array.isArray(arr) && arr.length === 4) return arr;
  return [...DEFAULT_HERO_IMAGES];
}
function saveHeroImages(arr) { saveJSON(STORAGE_KEY_HERO, arr); }

function escapeHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}
function uid() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

function isLoggedIn() { return localStorage.getItem(STORAGE_KEY_ADMIN) === '1' || sessionStorage.getItem(STORAGE_KEY_ADMIN) === '1'; }
function setLoggedIn(v, remember = true) {
  if (v) {
    if (remember) {
      localStorage.setItem(STORAGE_KEY_ADMIN, '1');
      sessionStorage.removeItem(STORAGE_KEY_ADMIN);
    } else {
      sessionStorage.setItem(STORAGE_KEY_ADMIN, '1');
      localStorage.removeItem(STORAGE_KEY_ADMIN);
    }
  } else {
    localStorage.removeItem(STORAGE_KEY_ADMIN);
    sessionStorage.removeItem(STORAGE_KEY_ADMIN);
  }
}

const badge = document.getElementById('admin-badge');
const logoutBtn = document.getElementById('admin-logout-btn');

function showDashboard() {
  badge.textContent = 'Logged in';
  logoutBtn.classList.remove('admin-hidden');
  renderAll();
}

function renderStats() {
  const products = loadProducts();
  const prices = loadPrices();
  document.getElementById('stat-products').textContent = String(products.length);
  const withPrice = products.filter(p => (prices[p.id] || p.price || '').trim()).length;
  document.getElementById('stat-prices').textContent = String(withPrice);
}

function renderProducts() {
  const wrap = document.getElementById('admin-products-list');
  const products = loadProducts();
  wrap.innerHTML = products.map((p) => {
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
            <label class="field"><span class="field-label">Tag</span><input class="field-input" data-pf="tag" value="${escapeHtml(p.tag || '')}"></label>
            <label class="field field-full"><span class="field-label">Description</span><textarea class="field-input field-textarea" rows="3" data-pf="description">${escapeHtml(p.description || '')}</textarea></label>
            <label class="field field-full"><span class="field-label">Specs (comma separated)</span><input class="field-input" data-pf="specs" value="${escapeHtml(specs)}"></label>
            <label class="field field-full"><span class="field-label">Upload Photo</span><input class="field-input" type="file" accept="image/*" data-pf-image="${escapeHtml(p.id)}"></label>
          </div>
        </div>
        <div class="admin-product-actions">
          <button class="btn btn-primary btn-small" type="button" data-save-product="${escapeHtml(p.id)}">Save Product</button>
          <button class="btn btn-ghost-dark btn-small" type="button" data-delete-product="${escapeHtml(p.id)}">Delete</button>
        </div>
      </div>`;
  }).join('');

  wrap.querySelectorAll('[data-save-product]').forEach(btn => btn.addEventListener('click', () => saveProduct(btn.getAttribute('data-save-product'))));
  wrap.querySelectorAll('[data-delete-product]').forEach(btn => btn.addEventListener('click', () => deleteProduct(btn.getAttribute('data-delete-product'))));
  wrap.querySelectorAll('[data-pf-image]').forEach(input => input.addEventListener('change', async (e) => {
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
      const imgIndex = p.media.findIndex(m => m.type === 'image');
      if (imgIndex >= 0) p.media[imgIndex].src = dataUrl;
      else p.media.unshift({ type:'image', src:dataUrl, label:p.name || 'Product image' });
      saveProducts(products);
      renderProducts();
      showMsg('admin-products-feedback', 'Photo updated.');
    } catch {
      showMsg('admin-products-feedback', 'Could not upload image. Try a smaller image.', true);
    }
  }));
}

function saveProduct(id) {
  const card = document.querySelector(`[data-admin-product="${CSS.escape(id)}"]`);
  if (!card) return;
  const products = loadProducts();
  const p = products.find(x => x.id === id);
  if (!p) return;
  const get = (name) => card.querySelector(`[data-pf="${name}"]`)?.value?.trim() || '';
  p.name = get('name');
  p.category = get('category') || 'printers';
  p.categoryLabel = get('categoryLabel') || p.category;
  p.tag = get('tag');
  p.description = get('description');
  p.details = p.details || p.description;
  p.specs = get('specs').split(',').map(s => s.trim()).filter(Boolean);
  if (!Array.isArray(p.media) || !p.media.length) p.media = [{ type:'image', src:p.image || '', label:p.name || 'Product' }];
  saveProducts(products);
  renderAll();
  showMsg('admin-products-feedback', 'Product saved.');
}

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  const products = loadProducts().filter(p => p.id !== id);
  saveProducts(products);
  renderAll();
  showMsg('admin-products-feedback', 'Product deleted.');
}

function addProduct() {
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
    media: [{ type:"image", src:"https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop", label:"Product image" }],
    tag: "New",
    price: ""
  });
  saveProducts(products);
  renderAll();
  showMsg('admin-products-feedback', 'New product added.');
}

function resetProducts() {
  if (!confirm('Reset all products to default?')) return;
  localStorage.removeItem(STORAGE_KEY_PRODUCTS);
  renderAll();
  showMsg('admin-products-feedback', 'Products reset to default.');
}

function renderPrices() {
  const wrap = document.getElementById('admin-price-list');
  const products = loadProducts();
  const prices = loadPrices();
  wrap.innerHTML = products.map(p => {
    const value = (prices[p.id] !== undefined && prices[p.id] !== '') ? prices[p.id] : (p.price || '');
    return `
      <div class="admin-price-row">
        <label class="admin-price-name" for="price-${escapeHtml(p.id)}">${escapeHtml(p.name)}<span class="admin-price-cat">${escapeHtml(p.categoryLabel || p.category || '')}</span></label>
        <input class="admin-price-input" id="price-${escapeHtml(p.id)}" data-price-id="${escapeHtml(p.id)}" type="text" placeholder="e.g. RM 1200" value="${escapeHtml(value)}">
      </div>`;
  }).join('');
}

function savePricesFromForm() {
  const inputs = document.querySelectorAll('[data-price-id]');
  const prices = loadPrices();
  inputs.forEach(input => { prices[input.getAttribute('data-price-id')] = input.value.trim(); });
  savePrices(prices);
  renderStats();
  showMsg('admin-prices-feedback', 'Prices saved.');
}

function renderSettings() {
  const s = loadSettings();
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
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

function saveSettingsFromForm() {
  const g = (id) => (document.getElementById(id)?.value || '').trim();
  let wa = g('set-whatsapp').replace(/[^0-9]/g,'');
  if (wa.startsWith('0')) wa = '60' + wa.slice(1);
  const s = {
    whatsapp: wa || DEFAULT_SETTINGS.whatsapp,
    phoneOffice: g('set-office'),
    phoneOther: g('set-other'),
    email: g('set-email'),
    website: g('set-website'),
    facebook: g('set-facebook'),
    address: g('set-address'),
    hours: g('set-hours'),
    hoursNote: g('set-hours-note')
  };
  saveSettings(s);
  showMsg('admin-settings-feedback', 'Business info saved.');
}

let cropState = { idx: 0, img: null, zoom: 1, x: 0, y: 0, dragging: false, startX: 0, startY: 0, baseX: 0, baseY: 0, baseW: 0, baseH: 0 };

function openCropModal(file, idx) {
  const modal = document.getElementById('crop-modal');
  const imgEl = document.getElementById('crop-image');
  const zoom = document.getElementById('crop-zoom');
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      cropState.idx = idx;
      cropState.img = img;
      cropState.zoom = 1;
      cropState.x = 0;
      cropState.y = 0;
      zoom.value = '1';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      layoutCropImage();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function closeCropModal() {
  const modal = document.getElementById('crop-modal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  cropState.img = null;
}

function layoutCropImage() {
  const stage = document.getElementById('crop-stage');
  const imgEl = document.getElementById('crop-image');
  const img = cropState.img;
  if (!stage || !imgEl || !img) return;
  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  // cover
  const scale = Math.max(sw / img.width, sh / img.height);
  cropState.baseW = img.width * scale;
  cropState.baseH = img.height * scale;
  cropState.x = 0;
  cropState.y = 0;
  applyCropTransform();
  imgEl.src = img.src;
}

function applyCropTransform() {
  const imgEl = document.getElementById('crop-image');
  const stage = document.getElementById('crop-stage');
  if (!imgEl || !stage) return;
  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  const w = cropState.baseW * cropState.zoom;
  const h = cropState.baseH * cropState.zoom;
  // clamp
  const maxX = Math.max(0, (w - sw) / 2);
  const maxY = Math.max(0, (h - sh) / 2);
  cropState.x = Math.min(maxX, Math.max(-maxX, cropState.x));
  cropState.y = Math.min(maxY, Math.max(-maxY, cropState.y));
  imgEl.style.width = w + 'px';
  imgEl.style.height = h + 'px';
  imgEl.style.left = (sw / 2 - w / 2 + cropState.x) + 'px';
  imgEl.style.top = (sh / 2 - h / 2 + cropState.y) + 'px';
  imgEl.style.transform = 'none';
}

function bindCrop() {
  const stage = document.getElementById('crop-stage');
  const zoom = document.getElementById('crop-zoom');
  const closeBtn = document.getElementById('crop-close');
  const cancelBtn = document.getElementById('crop-cancel');
  const backdrop = document.getElementById('crop-backdrop');
  const saveBtn = document.getElementById('crop-save');

  stage.addEventListener('pointerdown', (e) => {
    cropState.dragging = true;
    cropState.startX = e.clientX;
    cropState.startY = e.clientY;
    cropState.baseX = cropState.x;
    cropState.baseY = cropState.y;
    stage.setPointerCapture(e.pointerId);
    stage.style.cursor = 'grabbing';
  });
  stage.addEventListener('pointermove', (e) => {
    if (!cropState.dragging) return;
    cropState.x = cropState.baseX + (e.clientX - cropState.startX);
    cropState.y = cropState.baseY + (e.clientY - cropState.startY);
    applyCropTransform();
  });
  stage.addEventListener('pointerup', () => { cropState.dragging = false; stage.style.cursor = 'grab'; });
  stage.addEventListener('pointerleave', () => { cropState.dragging = false; stage.style.cursor = 'grab'; });

  zoom.addEventListener('input', (e) => { cropState.zoom = Number(e.target.value); applyCropTransform(); });
  closeBtn.addEventListener('click', closeCropModal);
  cancelBtn.addEventListener('click', closeCropModal);
  backdrop.addEventListener('click', closeCropModal);
  saveBtn.addEventListener('click', saveCroppedHero);
  window.addEventListener('resize', () => { if (cropState.img) { const oldZoom = cropState.zoom; layoutCropImage(); cropState.zoom = oldZoom; applyCropTransform(); } });
}

function saveCroppedHero() {
  const stage = document.getElementById('crop-stage');
  const img = cropState.img;
  if (!stage || !img) return;
  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  const w = cropState.baseW * cropState.zoom;
  const h = cropState.baseH * cropState.zoom;
  const left = (sw / 2 - w / 2 + cropState.x);
  const top = (sh / 2 - h / 2 + cropState.y);

  // output canvas (hero wide)
  const outW = 1600;
  const outH = Math.round(outW * (sh / sw));
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  const ratio = outW / sw;
  ctx.fillStyle = '#111';
  ctx.fillRect(0,0,outW,outH);
  ctx.drawImage(img, left * ratio, top * ratio, w * ratio, h * ratio);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
  const imgs = loadHeroImages();
  imgs[cropState.idx] = dataUrl;
  saveHeroImages(imgs);
  closeCropModal();
  showMsg('admin-hero-feedback', `Hero ${cropState.idx + 1} cropped and saved.`);
}

function bindHeroUploads() {
  document.querySelectorAll('[data-hero-upload]').forEach((input) => {
    input.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const idx = Number(input.getAttribute('data-hero-upload'));
      openCropModal(file, idx);
      input.value = '';
    });
  });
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

function showMsg(id, msg, isError) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.className = 'form-feedback ' + (isError ? 'error' : 'success');
  setTimeout(() => { el.textContent = ''; el.className = 'form-feedback'; }, 2400);
}

function renderAbout() {
  const a = loadAbout();
  const set = (id,val)=>{ const el=document.getElementById(id); if(el) el.value = val || ''; };
  set('about-title', a.title);
  set('about-intro', a.intro);
  set('about-content', a.content);
  set('about-mission', a.mission);
  set('about-why', a.why);
}

function saveAboutFromForm() {
  const g = (id)=> (document.getElementById(id)?.value || '').trim();
  const a = {
    title: g('about-title') || DEFAULT_ABOUT.title,
    intro: g('about-intro'),
    content: g('about-content'),
    mission: g('about-mission'),
    why: g('about-why')
  };
  saveAbout(a);
  showMsg('admin-about-feedback', 'About Us page saved.');
}

function renderAll() {
  renderStats();
  renderProducts();
  renderPrices();
  renderSettings();
  renderAbout();
}

function bindTabs() {
  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-admin-tab');
      document.querySelectorAll('[data-admin-tab]').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.admin-tab').forEach(el => el.classList.toggle('admin-hidden', el.id !== `tab-${tab}`));
    });
  });
}

logoutBtn.addEventListener('click', () => {
  setLoggedIn(false);
  window.location.replace('admin-login.html');
});
document.getElementById('admin-add-product').addEventListener('click', addProduct);
document.getElementById('admin-reset-products').addEventListener('click', resetProducts);
document.getElementById('admin-save-prices').addEventListener('click', savePricesFromForm);
document.getElementById('admin-save-settings').addEventListener('click', saveSettingsFromForm);
document.getElementById('admin-save-about').addEventListener('click', saveAboutFromForm);

bindTabs();
bindHeroUploads();
bindCrop();

if (!isLoggedIn()) {
  window.location.replace('admin-login.html');
} else {
  showDashboard();
}
