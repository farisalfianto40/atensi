const WHATSAPP_NUMBER = "62895413909591";
const WHATSAPP_DISPLAY = "+62 895-4139-09591";

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

// ================= DATA PRICE LIST BAHAN, FURING, PENUTUP & SAKU (MODEL V-NECK REGULER) =================
const SIZE_SURCHARGE = {
  S: 0,
  M: 0,
  L: 0,
  XL: 0,
  "2XL": 10000,
  "3XL": 20000,
  "4XL": 30000,
  "5XL": 40000,
};

const ALL_AVAILABLE_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];
let sizeKeys = ["S", "M", "L", "XL", "2XL", "3XL"];

const fabricCatalog = [
  {
    id: "taslan-jn",
    name: "Parasut Taslan JN",
    shortName: "Taslan JN",
    prices: {
      reguler: 115000,
    },
  },
  {
    id: "parasut-mayer",
    name: "Parasut Mayer / Despo",
    shortName: "Mayer / Despo",
    prices: {
      reguler: 120000,
    },
  },
  {
    id: "american-drill",
    name: "American Drill / Nagata",
    shortName: "American Drill",
    prices: {
      reguler: 130000,
    },
  },
  {
    id: "kanvas-ripstop",
    name: "Kanvas Ripstop (Kotak)",
    shortName: "Kanvas Ripstop",
    prices: {
      reguler: 140000,
    },
  },
];

const liningCatalog = {
  tanpa: {
    label: "Tanpa Furing (1 Lapis)",
    shortLabel: "Tanpa Furing",
    extra: 0,
    desc: "Single layer ringan dan tidak gerah untuk event atau aktivitas harian",
  },
  jaring: {
    label: "Furing Jaring (Mesh)",
    shortLabel: "Furing Jaring",
    extra: 10000,
    desc: "Furing jaring (mesh) berpori adem untuk aktivitas lapangan",
  },
  hyget: {
    label: "Furing Hyget / Asahi",
    shortLabel: "Furing Hyget",
    extra: 10000,
    desc: "Lapisan kain dalam halus dan lembut di kulit untuk pemakaian harian",
  },
  quilting: {
    label: "Furing Quilting Dakron",
    shortLabel: "Quilting Tebal",
    extra: 25000,
    desc: "Lapisan dalam berpola kotak (padded) tebal dan hangat ala puffer vest",
  },
};

const closureCatalog = {
  zipper: {
    label: "Full Resleting (Zipper)",
    shortLabel: "Full Resleting",
    extra: 0,
  },
  snap_zip: {
    label: "Resleting + Flap Kancing Snap",
    shortLabel: "Zipper + Snap",
    extra: 8000,
  },
  velcro: {
    label: "Perekat Velcro (Praktis)",
    shortLabel: "Velcro",
    extra: 0,
  },
};

const pocketCatalog = {
  saku2: {
    label: "2 Saku Bawah Miring",
    shortLabel: "2 Saku",
    extra: 0,
  },
  saku4: {
    label: "4 Saku Lapangan (2 Dada + 2 Bawah)",
    shortLabel: "4 Saku",
    extra: 8000,
  },
  tactical6: {
    label: "Multi-Pocket 6+ Saku Cargo",
    shortLabel: "6+ Cargo",
    extra: 15000,
  },
};

// ================= SILUET TECHNICAL FLAT-SKETCH ROMPI V-NECK =================
const FRONT_SILHOUETTE_PATH =
  "M114 24 L76 38 C81 68 78 104 62 126 L62 252 Q104 260 144 259 Q149 258 149 249 L149 114 Q124 72 114 24 Z " +
  "M186 24 L224 38 C219 68 222 104 238 126 L238 252 Q196 260 156 259 Q151 258 151 249 L151 114 Q176 72 186 24 Z";

const BACK_SILHOUETTE_PATH =
  "M114 24 Q150 33 186 24 L224 38 C219 68 222 104 238 126 L238 252 Q150 267 62 252 L62 126 C78 104 81 68 76 38 Z";

const vestSpec = {
  label: "Rompi V-Neck",
  chartTitle: "Reguler • V-Neck",
  body: FRONT_SILHOUETTE_PATH,
  bodyBack: BACK_SILHOUETTE_PATH,
  shoulderL: "M114 24 L76 38",
  shoulderR: "M186 24 L224 38",
  trimL: "M79 39 C84 69 81 105 65 127",
  trimR: "M221 39 C216 69 219 105 235 127",
  hemX1: 62,
  hemX2: 238,
  hemTopY: 247,
  hemBotY: 252,
  backYoke: "M78 74 L222 74",
  sizes: [
    { size: "S", p: 64, l: 51, b: 41 },
    { size: "M", p: 66, l: 54, b: 43 },
    { size: "L", p: 68, l: 57, b: 45 },
    { size: "XL", p: 71, l: 60, b: 47 },
    { size: "2XL", p: 74, l: 63, b: 49 },
    { size: "3XL", p: 76, l: 66, b: 51 },
    { size: "4XL", p: 78, l: 69, b: 53 },
    { size: "5XL", p: 80, l: 72, b: 55 },
  ],
};

// ================= KATALOG TITIK BORDIR / SABLON (DISESUAIKAN DENGAN POSISI SAKU) =================
const printCatalog = {
  dadaKiri: [
    {
      id: "none",
      name: "Tanpa Bordir/Sablon",
      dim: "Polos",
      area: 0,
      badge: "Opsional",
      isNone: true,
      desc: "Dada kiri dibiarkan polos minimalis.",
      mini: null,
    },
    {
      id: "logo-dada-kiri",
      name: "Logo Dada Kiri",
      dim: "8 × 8 cm",
      area: 64,
      badge: "Paling Populer",
      desc: "Bordir komputer atau sablon DTF logo instansi/komunitas tepat di atas garis saku kiri.",
      mini: { x: 33, y: 15, w: 8, h: 8 },
      mainZone: { anchor: "chestLeft", w: 26, h: 26 },
    },
    {
      id: "patch-velcro-kiri",
      name: "Patch Velcro Dada Kiri",
      dim: "8 × 5 cm",
      area: 40,
      badge: "Emblem Lepas",
      desc: "Emblem bordir dengan perekat velcro lepas-pasang di dada kiri atas.",
      mini: { x: 33, y: 16, w: 9, h: 5.5 },
      mainZone: { anchor: "chestLeft", w: 28, h: 17 },
    },
    {
      id: "logo-teks-kiri",
      name: "Logo + Teks Unit",
      dim: "9 × 6 cm",
      area: 54,
      badge: "Instansi / Panitia",
      desc: "Logo disertai nama divisi atau jabatan sejajar rapi di atas saku kiri.",
      mini: { x: 32, y: 15, w: 10, h: 6.5 },
      mainZone: { anchor: "chestLeft", w: 30, h: 20 },
    },
  ],
  dadaKanan: [
    {
      id: "none",
      name: "Tanpa Bordir/Sablon",
      dim: "Polos",
      area: 0,
      badge: "Opsional",
      isNone: true,
      desc: "Dada kanan dibiarkan polos.",
      mini: null,
    },
    {
      id: "nama-dada-kanan",
      name: "Bordir Nama Personel",
      dim: "10 × 2,5 cm",
      area: 25,
      badge: "Standar Seragam",
      desc: "Bordir nama anggota/staf sejajar rapi di atas saku kanan.",
      mini: { x: 18, y: 17, w: 10, h: 3.5 },
      mainZone: { anchor: "chestRight", w: 30, h: 10 },
    },
    {
      id: "logo-dada-kanan",
      name: "Logo / Bendera Kanan",
      dim: "8 × 8 cm",
      area: 64,
      badge: "Logo Kedua",
      desc: "Logo sponsor, K3, atau bendera Merah Putih di bidang dada kanan atas.",
      mini: { x: 19, y: 15, w: 8, h: 8 },
      mainZone: { anchor: "chestRight", w: 26, h: 26 },
    },
    {
      id: "bendera-nama-kanan",
      name: "Bendera + Nama",
      dim: "10 × 6 cm",
      area: 60,
      badge: "Kombinasi",
      desc: "Emblem bendera di atas dan bordir nama di bawah, bebas tabrakan saku.",
      mini: { x: 18, y: 15, w: 10, h: 6.5 },
      mainZone: { anchor: "chestRight", w: 30, h: 20 },
    },
  ],
  belakang: [
    {
      id: "none",
      name: "Tanpa Bordir/Sablon",
      dim: "Polos",
      area: 0,
      badge: "Opsional",
      isNone: true,
      desc: "Bagian punggung rompi dibiarkan polos.",
      mini: null,
    },
    {
      id: "logo-tengkuk",
      name: "Logo Tengkuk Atas",
      dim: "7 × 7 cm",
      area: 49,
      badge: "Minimalis",
      desc: "Logo kecil di bagian tengkuk bawah kerah belakang.",
      mini: { x: 26, y: 10, w: 8, h: 8 },
      mainZone: { anchor: "backNeck", w: 22, h: 22 },
    },
    {
      id: "tulisan-punggung",
      name: "Tulisan Instansi / Crew",
      dim: "26 × 10 cm",
      area: 260,
      badge: "Paling Populer",
      desc: "Tulisan identitas organisasi, panitia, atau perusahaan melintang di punggung.",
      mini: { x: 18, y: 16, w: 24, h: 9 },
      mainZone: { anchor: "backCenter", w: 84, h: 30, cy: 104 },
    },
    {
      id: "a4-punggung",
      name: "Logo + Teks Punggung (A4)",
      dim: "21 × 29,7 cm",
      area: 624,
      badge: "Standar Besar",
      desc: "Kombinasi logo utama dan tulisan besar di tengah punggung.",
      mini: { x: 20, y: 15, w: 20, h: 24 },
      mainZone: { anchor: "backCenter", w: 68, h: 86, cy: 142 },
    },
    {
      id: "a3-punggung",
      name: "Full Punggung (A3)",
      dim: "29,7 × 42 cm",
      area: 1247,
      badge: "Full Artwork",
      desc: "Grafis atau emblem full punggung ukuran maksimal.",
      mini: { x: 18, y: 14, w: 24, h: 31 },
      mainZone: { anchor: "backCenter", w: 92, h: 118, cy: 150 },
    },
  ],
  sakuBahu: [
    {
      id: "none",
      name: "Tanpa Bordir/Sablon",
      dim: "Polos",
      area: 0,
      badge: "Opsional",
      isNone: true,
      desc: "Bagian saku dan bawah dibiarkan polos.",
      mini: null,
    },
    {
      id: "bordir-saku-kiri",
      name: "Bordir Saku Bawah Kiri",
      dim: "7 × 4 cm",
      area: 28,
      badge: "Saku Bawah Kiri",
      desc: "Logo kecil atau label unit tepat di bidang saku bawah kiri.",
      mini: { x: 33, y: 34, w: 8, h: 5 },
      mainZone: { anchor: "pocketLeft", w: 24, h: 14 },
    },
    {
      id: "bordir-saku-kanan",
      name: "Bordir Saku Bawah Kanan",
      dim: "7 × 4 cm",
      area: 28,
      badge: "Saku Bawah Kanan",
      desc: "Bordir identitas atau nomor unit tepat di bidang saku bawah kanan.",
      mini: { x: 19, y: 34, w: 8, h: 5 },
      mainZone: { anchor: "pocketRight", w: 24, h: 14 },
    },
    {
      id: "woven-hem-bawah",
      name: "Label Woven Ujung Bawah",
      dim: "5 × 3 cm",
      area: 15,
      badge: "Brand Label",
      desc: "Label woven / bordir kecil di sudut kanan bawah di bawah saku.",
      mini: { x: 19, y: 41, w: 6, h: 3.5 },
      mainZone: { anchor: "hemRight", w: 18, h: 10 },
    },
  ],
};

// ================= PALET WARNA LENGKAP (36 WARNA) =================
const palette = [
  { name: "Hitam Jet", hex: "#16171a", cat: "netral" },
  { name: "Charcoal", hex: "#2e3136", cat: "netral" },
  { name: "Dark Grey", hex: "#4b5563", cat: "netral" },
  { name: "Slate Grey", hex: "#64748b", cat: "netral" },
  { name: "Light Grey", hex: "#d4d4d8", cat: "netral" },
  { name: "Abu Misty", hex: "#cbd2d9", cat: "netral" },
  { name: "Broken White", hex: "#ece7dc", cat: "netral" },
  { name: "Putih Bersih", hex: "#f5f5f4", cat: "netral" },

  { name: "Midnight Navy", hex: "#1d2d44", cat: "biru" },
  { name: "Royal Blue", hex: "#3568c8", cat: "biru" },
  { name: "Benhur Blue", hex: "#1d4ed8", cat: "biru" },
  { name: "Indigo Denim", hex: "#415a77", cat: "biru" },
  { name: "Sky Mist", hex: "#8ecae6", cat: "biru" },
  { name: "Baby Blue", hex: "#bae6fd", cat: "biru" },

  { name: "Army Green", hex: "#3f4a36", cat: "hijau" },
  { name: "Forest Green", hex: "#2d5a46", cat: "hijau" },
  { name: "Botol Emerald", hex: "#14532d", cat: "hijau" },
  { name: "Olive Moss", hex: "#5a6842", cat: "hijau" },
  { name: "Matcha Green", hex: "#748c69", cat: "hijau" },
  { name: "Sage Leaf", hex: "#879b8e", cat: "hijau" },
  { name: "Deep Teal", hex: "#25756b", cat: "hijau" },
  { name: "Mint Pastel", hex: "#a7f3d0", cat: "hijau" },

  { name: "Warm Cream", hex: "#e6dccb", cat: "earth" },
  { name: "Sand Beige", hex: "#d6c7b2", cat: "earth" },
  { name: "Soft Khaki", hex: "#bfa98e", cat: "earth" },
  { name: "Caramel", hex: "#a97142", cat: "earth" },
  { name: "Mocca Latte", hex: "#8b6b54", cat: "earth" },
  { name: "Coffee Brown", hex: "#5c3d2e", cat: "earth" },
  { name: "Espresso", hex: "#4a3326", cat: "earth" },
  { name: "Terracotta", hex: "#9e473b", cat: "earth" },

  { name: "Maroon", hex: "#782327", cat: "cerah" },
  { name: "Merah Cabe", hex: "#dc2626", cat: "cerah" },
  { name: "Mustard Gold", hex: "#d97706", cat: "cerah" },
  { name: "Kuning Kenari", hex: "#eab308", cat: "cerah" },
  { name: "Dusty Pink", hex: "#e5989b", cat: "cerah" },
  { name: "Lilac Pastel", hex: "#c4b5fd", cat: "cerah" },
];

// ================= KONDISI AWAL =================
const DEFAULT_NAVY_COLOR =
  palette.find((p) => p.name === "Midnight Navy") || palette[8];

let selectedLining = "jaring";
let selectedClosure = "zipper";
let selectedPocket = "saku4";
let selectedFabricId = "american-drill";
let selectedColor = DEFAULT_NAVY_COLOR;
let activeFilter = "all";
let colorSearchQuery = "";
let selectedSize = null;

let activeSide = "dadaKiri";
let mockupView = "depan";

let isMobileFloatingActive = false;
let isMobileFloatingDetailExpanded = false;

const customDesigns = {
  dadaKiri: null,
  dadaKanan: null,
  belakang: null,
  sakuBahu: null,
};

const selectedPrints = {
  dadaKiri: printCatalog.dadaKiri[1],
  dadaKanan: printCatalog.dadaKanan[0],
  belakang: printCatalog.belakang[2],
  sakuBahu: printCatalog.sakuBahu[0],
};

function createEmptyQuantities() {
  return {
    S: 0,
    M: 0,
    L: 0,
    XL: 0,
    "2XL": 0,
    "3XL": 0,
    "4XL": 0,
    "5XL": 0,
  };
}

let nextVariantId = 2;
let orderVariants = [
  {
    id: 1,
    color: DEFAULT_NAVY_COLOR,
    closure: "zipper",
    quantities: createEmptyQuantities(),
  },
];
let activeVariantId = 1;
let stackDisplayMode = "combined";

const prevRenderedQuantities = createEmptyQuantities();
let generatedSpecDataUrl = "";
let generatedSpecBlob = null;

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function getSelectedFabric() {
  return (
    fabricCatalog.find((f) => f.id === selectedFabricId) ||
    fabricCatalog.find((f) => f.id === "american-drill") ||
    fabricCatalog[0]
  );
}

function getGlobalModelAddons() {
  const liningAddon = liningCatalog[selectedLining]?.extra || 0;
  const pocketAddon = pocketCatalog[selectedPocket]?.extra || 0;
  return liningAddon + pocketAddon;
}

function getVariantBaseUnitPrice(variant) {
  const fabric = getSelectedFabric();
  const basePrice = fabric.prices.reguler;
  const globalAddons = getGlobalModelAddons();
  const closureAddon = closureCatalog[variant.closure]?.extra || 0;
  return Math.max(50000, basePrice + globalAddons + closureAddon);
}

function getSizeUnitPrice(variant, sizeKey) {
  return getVariantBaseUnitPrice(variant) + (SIZE_SURCHARGE[sizeKey] || 0);
}

function calculateVariantTotalPrice(variant) {
  return sizeKeys.reduce((sum, sz) => {
    const qty = variant.quantities[sz] || 0;
    return sum + qty * getSizeUnitPrice(variant, sz);
  }, 0);
}

function getActiveVariant() {
  return (
    orderVariants.find((v) => v.id === activeVariantId) || orderVariants[0]
  );
}

function addNextJumboSize() {
  if (sizeKeys.length >= ALL_AVAILABLE_SIZES.length) return;
  const nextSize = ALL_AVAILABLE_SIZES[sizeKeys.length];
  sizeKeys.push(nextSize);

  const gridEl = document.getElementById("folded-stacks-grid");
  if (gridEl) {
    gridEl.innerHTML = "";
  }

  const btn = document.getElementById("add-jumbo-size-btn");
  if (btn) {
    if (sizeKeys.length < ALL_AVAILABLE_SIZES.length) {
      const upcoming = ALL_AVAILABLE_SIZES[sizeKeys.length];
      const extra = SIZE_SURCHARGE[upcoming] || 0;
      btn.innerHTML = `<i data-lucide="plus" class="icon-xs"></i><span>Tambah Size ${upcoming} (+${extra / 1000}rb)</span>`;
    } else {
      btn.classList.add("hidden");
    }
  }

  renderSizeChart();
  renderQtyControls();
  renderFoldedStacks(false);
  updateOrderTotalsAndWA();
  refreshIcons();
}

// ================= FLOATING LIVE PREVIEW KHUSUS SMARTPHONE =================
const MOBILE_FLOATING_BOTTOM_OFFSET = 40;

function updateMobileFloatingStage() {
  const wrapper = document.getElementById("rompi-stage-wrapper");
  const stage = document.getElementById("rompi-stage");
  const priceBadge = document.getElementById("stage-floating-price-badge");
  const detailBtn = document.getElementById("toggle-floating-detail-btn");
  if (!wrapper || !stage) return;

  const isMobile = window.innerWidth < 1024;
  if (!isMobile) {
    if (isMobileFloatingActive) {
      isMobileFloatingActive = false;
      isMobileFloatingDetailExpanded = false;
      wrapper.style.minHeight = "";
      stage.classList.remove("mobile-stage-floating", "mobile-stage-expanded");
      if (priceBadge) priceBadge.classList.add("hidden");
      if (detailBtn) {
        detailBtn.classList.add("hidden");
        detailBtn.classList.remove("inline-flex");
      }
      syncFloatingDetailButtonUI();
    }
    return;
  }

  const wrapperTop = wrapper.getBoundingClientRect().top;

  if (wrapperTop <= 8 && !isMobileFloatingActive) {
    stage.classList.add("mobile-stage-floating");
    isMobileFloatingActive = true;

    if (priceBadge) priceBadge.classList.remove("hidden");
    if (detailBtn) {
      detailBtn.classList.remove("hidden");
      detailBtn.classList.add("inline-flex");
    }

    wrapper.style.minHeight = `${stage.offsetHeight + MOBILE_FLOATING_BOTTOM_OFFSET}px`;
  } else if (wrapperTop > 24 && isMobileFloatingActive) {
    isMobileFloatingActive = false;
    isMobileFloatingDetailExpanded = false;
    wrapper.style.minHeight = "";
    stage.classList.remove("mobile-stage-floating", "mobile-stage-expanded");

    if (priceBadge) priceBadge.classList.add("hidden");
    if (detailBtn) {
      detailBtn.classList.add("hidden");
      detailBtn.classList.remove("inline-flex");
    }
    syncFloatingDetailButtonUI();
  }
}

function handleMobileFloatingResize() {
  updateMobileFloatingStage();
  if (isMobileFloatingActive && !isMobileFloatingDetailExpanded) {
    const wrapper = document.getElementById("rompi-stage-wrapper");
    const stage = document.getElementById("rompi-stage");
    if (wrapper && stage) {
      wrapper.style.minHeight = `${stage.offsetHeight + MOBILE_FLOATING_BOTTOM_OFFSET}px`;
    }
  }
}

function pulseFloatingStageFeedback() {
  if (!isMobileFloatingActive || !window.Motion || !window.Motion.animate) {
    return;
  }
  const stage = document.getElementById("rompi-stage");
  if (stage) {
    Motion.animate(
      stage,
      { scale: [0.985, 1] },
      { type: "spring", stiffness: 420, damping: 24 },
    );
  }
}

function toggleMobileFloatingDetail() {
  const stage = document.getElementById("rompi-stage");
  if (!stage) return;
  isMobileFloatingDetailExpanded = !isMobileFloatingDetailExpanded;
  stage.classList.toggle(
    "mobile-stage-expanded",
    isMobileFloatingDetailExpanded,
  );
  syncFloatingDetailButtonUI();
}

function syncFloatingDetailButtonUI() {
  const textEl = document.getElementById("floating-detail-btn-text");
  const iconEl = document.getElementById("floating-detail-btn-icon");
  if (textEl) {
    textEl.textContent = isMobileFloatingDetailExpanded ? "Tutup" : "Chart";
  }
  if (iconEl) {
    iconEl.setAttribute(
      "data-lucide",
      isMobileFloatingDetailExpanded ? "chevron-up" : "chevron-down",
    );
    refreshIcons();
  }
}

window.addEventListener("scroll", updateMobileFloatingStage, {
  passive: true,
});
window.addEventListener("resize", handleMobileFloatingResize, {
  passive: true,
});

function shadeHex(hex, amount) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, Math.max(0, (n >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((n >> 8) & 255) + amount));
  const b = Math.min(255, Math.max(0, (n & 255) + amount));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function isDark(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 115;
}

function getLuminance(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
}

// ================= RENDER TABEL PRICE LIST BAHAN (1 KOLOM HARGA SEPERTI KAOS) =================
function selectFabric(fabricId) {
  selectedFabricId = fabricId;
  renderPriceListTable();
  renderQtyControls();
  updateOrderTotalsAndWA();
}

function renderPriceListTable() {
  const tbody = document.getElementById("pricelist-table-body");
  const indicator = document.getElementById("fabric-cut-indicator");
  if (!tbody) return;

  const currentFab = getSelectedFabric();
  if (indicator) {
    indicator.textContent = `Rompi V-Neck • ${currentFab.name}`;
  }

  tbody.innerHTML = "";

  fabricCatalog.forEach((fab) => {
    const isRowSelected = fab.id === selectedFabricId;
    const formattedNumber = Number(fab.prices.reguler || 0).toLocaleString(
      "id-ID",
    );

    const tr = document.createElement("tr");
    if (isRowSelected) {
      tr.className = "row-fabric-active";
    }

    tr.innerHTML = `
      <td>
        <button
          type="button"
          onclick="selectFabric('${fab.id}')"
          class="flex items-center gap-2 text-left cursor-pointer w-full touch-manipulation"
        >
          <span
            class="w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
              isRowSelected
                ? "border-[#2563eb] bg-[#2563eb] text-white"
                : "border-zinc-300 bg-white"
            }"
          >
            ${isRowSelected ? '<i data-lucide="check" class="icon-xs"></i>' : ""}
          </span>
          <span class="leading-snug ${
            isRowSelected
              ? "font-bold text-zinc-900"
              : "font-medium text-zinc-700"
          }">
            <span class="sm:hidden">${fab.shortName}</span>
            <span class="hidden sm:inline">${fab.name}</span>
          </span>
        </button>
      </td>
      <td class="text-right">
        <button
          type="button"
          onclick="selectFabric('${fab.id}')"
          class="price-cell-btn ${isRowSelected ? "cell-price-active" : ""}"
        >
          <span>Rp ${formattedNumber}</span>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  refreshIcons();
}

// ================= SINKRONISASI GEOMETRI & WARNA SVG ROMPI V-NECK =================
function updateHeaderSpecLabel() {
  const cutLabel = document.getElementById("active-cut-label");
  if (cutLabel) {
    const linName =
      liningCatalog[selectedLining]?.shortLabel || "Furing Jaring";
    cutLabel.textContent = `V-Neck • ${linName}`;
  }
}

function updateRompiGeometry() {
  const isBack = mockupView === "belakang";

  const bodyPath = isBack ? vestSpec.bodyBack : vestSpec.body;
  ["rompi-body", "rompi-light-h"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("d", bodyPath);
  });

  const liningMeshEl = document.getElementById("neck-lining-mesh");
  if (liningMeshEl) {
    if (selectedLining === "jaring") {
      liningMeshEl.setAttribute("fill", "url(#mesh-lining-pattern)");
    } else if (selectedLining === "quilting") {
      liningMeshEl.setAttribute("fill", "url(#quilting-lining-pattern)");
    } else if (selectedLining === "hyget") {
      liningMeshEl.setAttribute("fill", "rgba(255,255,255,0.06)");
    } else {
      liningMeshEl.setAttribute("fill", "transparent");
    }
  }

  const frontNeckGroup = document.getElementById("front-neck-group");
  const frontYokeSeams = document.getElementById("front-yoke-seams");
  const frontCollarGroup = document.getElementById("front-collar-group");
  const frontClosureGroup = document.getElementById("front-closure-group");
  const pocketsGroup = document.getElementById("rompi-pockets-group");
  const backCollarGroup = document.getElementById("back-collar-group");
  const backYokeSeam = document.getElementById("back-yoke-seam");
  const backDropHem = document.getElementById("rompi-back-drop-hem");

  if (isBack) {
    if (frontNeckGroup) frontNeckGroup.style.display = "none";
    if (frontYokeSeams) frontYokeSeams.style.display = "none";
    if (frontCollarGroup) frontCollarGroup.style.display = "none";
    if (frontClosureGroup) frontClosureGroup.style.display = "none";
    if (pocketsGroup) pocketsGroup.style.display = "none";
    if (backDropHem) backDropHem.style.display = "none";
    if (backCollarGroup) backCollarGroup.style.display = "block";
    if (backYokeSeam) backYokeSeam.style.display = "block";
  } else {
    if (frontNeckGroup) frontNeckGroup.style.display = "block";
    if (frontYokeSeams) frontYokeSeams.style.display = "block";
    if (frontCollarGroup) frontCollarGroup.style.display = "block";
    if (frontClosureGroup) frontClosureGroup.style.display = "block";
    if (pocketsGroup) pocketsGroup.style.display = "block";
    if (backDropHem) backDropHem.style.display = "block";
    if (backCollarGroup) backCollarGroup.style.display = "none";
    if (backYokeSeam) backYokeSeam.style.display = "none";

    const zipGroup = document.getElementById("rompi-zipper-group");
    const snapFlapGroup = document.getElementById("rompi-snap-flap-group");
    const velcroGroup = document.getElementById("rompi-velcro-group");
    if (zipGroup) {
      zipGroup.style.display = selectedClosure === "zipper" ? "block" : "none";
    }
    if (snapFlapGroup) {
      snapFlapGroup.style.display =
        selectedClosure === "snap_zip" ? "block" : "none";
    }
    if (velcroGroup) {
      velcroGroup.style.display =
        selectedClosure === "velcro" ? "block" : "none";
    }

    const p2 = document.getElementById("pockets-2-group");
    const p4 = document.getElementById("pockets-4-group");
    const p6 = document.getElementById("pockets-6-group");
    if (p2) p2.style.display = selectedPocket === "saku2" ? "block" : "none";
    if (p4) p4.style.display = selectedPocket === "saku4" ? "block" : "none";
    if (p6) {
      p6.style.display = selectedPocket === "tactical6" ? "block" : "none";
    }
  }

  updateHeaderSpecLabel();
  updatePrintZoneOverlay();
}

function updateRompiColors(hex) {
  const dark = isDark(hex);
  const lum = getLuminance(hex);
  const outlineColor = dark && lum < 35 ? "#3f3f46" : "#0f172a";
  const accentFill = shadeHex(hex, dark ? 9 : -10);
  const innerNeckFill = shadeHex(hex, dark ? -10 : -24);
  const facingFill = shadeHex(hex, dark ? -4 : -16);
  const subtleStitch = dark ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.28)";

  const bodyEl = document.getElementById("rompi-body");
  if (bodyEl) {
    bodyEl.setAttribute("fill", hex);
    bodyEl.setAttribute("stroke", outlineColor);
  }

  const backDropHem = document.getElementById("rompi-back-drop-hem");
  if (backDropHem) {
    backDropHem.setAttribute("fill", innerNeckFill);
    backDropHem.setAttribute("stroke", outlineColor);
  }

  const neckInner = document.getElementById("rompi-neck-inner");
  if (neckInner) {
    neckInner.setAttribute("fill", innerNeckFill);
    neckInner.setAttribute("stroke", outlineColor);
  }

  const neckFacing = document.getElementById("neck-facing-top");
  if (neckFacing) {
    neckFacing.setAttribute("fill", facingFill);
    neckFacing.setAttribute("stroke", outlineColor);
  }

  ["seam-shoulder-l", "seam-shoulder-r", "back-yoke-seam"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("stroke", outlineColor);
  });

  [
    "armhole-trim-l",
    "armhole-trim-r",
    "rompi-hem-stitch",
    "vneck-trim-l",
    "vneck-trim-r",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("stroke", subtleStitch);
  });

  [
    "back-collar-band",
    "rompi-placket-box",
    "pocket2-l",
    "pocket2-r",
    "p4-bot-flap-l",
    "p4-bot-flap-r",
    "p6-chest-flap-l",
    "p6-chest-flap-r",
    "p6-bot-flap-l",
    "p6-bot-flap-r",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.setAttribute("fill", accentFill);
      el.setAttribute("stroke", outlineColor);
    }
  });

  [
    "p4-bot-body-l",
    "p4-bot-body-r",
    "p6-chest-body-l",
    "p6-chest-body-r",
    "p6-bot-body-l",
    "p6-bot-body-r",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.setAttribute("fill", hex);
      el.setAttribute("stroke", outlineColor);
    }
  });

  document.querySelectorAll('#pockets-4-group rect[rx="5"]').forEach((rect) => {
    rect.setAttribute("fill", hex);
    rect.setAttribute("stroke", outlineColor);
  });
  document.querySelectorAll('#pockets-4-group rect[rx="1"]').forEach((rect) => {
    rect.setAttribute("fill", innerNeckFill);
    rect.setAttribute("stroke", outlineColor);
  });

  const activeVar = getActiveVariant();
  const colorDot = document.getElementById("active-color-dot");
  const colorName = document.getElementById("active-color-name");
  if (colorDot) colorDot.style.backgroundColor = hex;
  if (colorName) colorName.textContent = activeVar.color.name;
}

// ================= KONTROL FITUR CUSTOM ROMPI =================
function setLining(liningKey) {
  if (!liningCatalog[liningKey]) return;
  selectedLining = liningKey;

  document.querySelectorAll(".lining-pill").forEach((el) => {
    el.classList.toggle("feature-pill-active", el.dataset.lining === liningKey);
  });

  const hintEl = document.getElementById("lining-desc-hint");
  if (hintEl) {
    hintEl.textContent = liningCatalog[liningKey].desc;
  }

  updateRompiGeometry();
  renderQtyControls();
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

function setClosure(closureKey) {
  if (!closureCatalog[closureKey]) return;
  selectedClosure = closureKey;
  const activeVar = getActiveVariant();
  activeVar.closure = closureKey;

  document.querySelectorAll(".closure-pill").forEach((el) => {
    el.classList.toggle(
      "feature-pill-active",
      el.dataset.closure === closureKey,
    );
  });

  updateRompiGeometry();
  renderVariantManager();
  renderQtyControls();
  renderFoldedStacks(false);
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

function setPocket(pocketKey) {
  if (!pocketCatalog[pocketKey]) return;
  selectedPocket = pocketKey;

  document.querySelectorAll(".pocket-pill").forEach((el) => {
    el.classList.toggle("feature-pill-active", el.dataset.pocket === pocketKey);
  });

  updateRompiGeometry();
  renderQtyControls();
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

// ================= PALET WARNA & PENCARIAN WARNA =================
function renderPalette() {
  const container = document.getElementById("swatches");
  if (!container) return;

  const activeVar = getActiveVariant();
  const q = colorSearchQuery.trim().toLowerCase();

  const filtered = palette.filter((item) => {
    const matchCat = activeFilter === "all" || item.cat === activeFilter;
    const matchQuery = !q || item.name.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-5 px-4 rounded-xl border border-dashed border-zinc-300 bg-[#fafaf8] text-center space-y-2">
        <div class="text-xs font-bold text-zinc-700">
          Warna "<span class="text-[#2563eb]">${colorSearchQuery}</span>" tidak ditemukan di daftar.
        </div>
        <button
          type="button"
          onclick="clearColorSearch()"
          class="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full bg-[#2563eb] text-white cursor-pointer"
        >
          <span>Tampilkan Semua Warna</span>
        </button>
      </div>
    `;
    return;
  }

  filtered.forEach((item) => {
    const isSelected = activeVar.color.hex === item.hex;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `swatch-card ${isSelected ? "swatch-card-active" : ""}`;
    btn.onclick = () => setColor(item);

    btn.innerHTML = `
      <span
        class="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-black/20 shrink-0 shadow-2xs flex items-center justify-center"
        style="background-color: ${item.hex}"
      >
        ${
          isSelected
            ? `<i data-lucide="check" class="icon-xs ${isDark(item.hex) ? "text-white" : "text-zinc-900"}"></i>`
            : ""
        }
      </span>
      <span class="text-xs font-bold leading-tight truncate ${
        isSelected ? "text-[#1d4ed8]" : "text-zinc-700"
      }">${item.name}</span>
    `;
    container.appendChild(btn);
  });

  refreshIcons();
}

function handleColorSearch(val) {
  colorSearchQuery = val || "";
  const clearBtn = document.getElementById("clear-color-search-btn");
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", colorSearchQuery.trim().length === 0);
  }
  renderPalette();
}

function clearColorSearch() {
  colorSearchQuery = "";
  const input = document.getElementById("color-search-input");
  const clearBtn = document.getElementById("clear-color-search-btn");
  if (input) input.value = "";
  if (clearBtn) clearBtn.classList.add("hidden");
  renderPalette();
}

function setColor(item) {
  selectedColor = item;
  const activeVar = getActiveVariant();
  activeVar.color = item;

  updateRompiColors(item.hex);
  renderPalette();
  renderVariantManager();
  renderFoldedStacks(false);
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

function setColorByHex(hex) {
  const found = palette.find((p) => p.hex === hex);
  if (found) setColor(found);
}

// ================= SWITCHER VIEW MOCKUP (DEPAN & BELAKANG) =================
function setMockupView(viewKey) {
  mockupView = viewKey;
  document.querySelectorAll(".view-pill").forEach((btn) => {
    btn.classList.toggle("view-pill-active", btn.dataset.view === viewKey);
  });

  if (
    viewKey === "belakang" &&
    (activeSide === "dadaKiri" ||
      activeSide === "dadaKanan" ||
      activeSide === "sakuBahu")
  ) {
    activeSide = "belakang";
    updateSideTabUI();
    renderPrintOptions();
  } else if (viewKey === "depan" && activeSide === "belakang") {
    activeSide = "dadaKiri";
    updateSideTabUI();
    renderPrintOptions();
  }

  updateRompiGeometry();
}

function updateSideTabUI() {
  document.querySelectorAll(".side-tab").forEach((el) => {
    el.classList.toggle("side-tab-active", el.dataset.side === activeSide);
  });
}

// ================= KALKULASI KOORDINAT ZONA SABLON / BORDIR DINAMIS MENGIKUTI SAKU =================
function getResolvedMainZone(mainZone) {
  if (!mainZone) return null;
  const w = mainZone.w;
  const h = mainZone.h;

  // 1. Dada Kiri (sisi kanan wearer / kanan gambar SVG x ≈ 187)
  // Posisi vertikal menyesuaikan saku:
  // - saku2: tidak ada saku dada -> y center 116 (x: 174..200, y: 103..129)
  // - saku4: saku dada zipper mulai y=141 -> sablon tepat di atasnya (y center 112, bottom ≤ 125)
  // - tactical6: saku dada tempel mulai y=93 -> sablon tepat di atas saku dada (y center 82, x: 174..200)
  if (mainZone.anchor === "chestLeft") {
    let cy = 112;
    let effectiveH = h;
    if (selectedPocket === "saku2") {
      cy = 116;
    } else if (selectedPocket === "tactical6") {
      effectiveH = Math.min(h, 17);
      cy = 83;
    }
    return {
      x: Math.round(187 - w / 2),
      y: Math.round(cy - effectiveH / 2),
      w,
      h: effectiveH,
    };
  }

  // 2. Dada Kanan (sisi kiri gambar SVG x ≈ 113)
  if (mainZone.anchor === "chestRight") {
    let cy = 112;
    let effectiveH = h;
    if (selectedPocket === "saku2") {
      cy = 116;
    } else if (selectedPocket === "tactical6") {
      effectiveH = Math.min(h, 17);
      cy = 83;
    }
    return {
      x: Math.round(113 - w / 2),
      y: Math.round(cy - effectiveH / 2),
      w,
      h: effectiveH,
    };
  }

  // 3. Tengkuk Belakang
  if (mainZone.anchor === "backNeck") {
    return {
      x: Math.round(150 - w / 2),
      y: 44,
      w,
      h,
    };
  }

  // 4. Punggung Tengah
  if (mainZone.anchor === "backCenter") {
    const cy = mainZone.cy || 126;
    return {
      x: Math.round(150 - w / 2),
      y: Math.round(cy - h / 2),
      w,
      h,
    };
  }

  // 5. Saku Bawah Kiri (x center ≈ 193.5)
  if (mainZone.anchor === "pocketLeft") {
    let cy = 207;
    if (selectedPocket === "saku2") cy = 206;
    else if (selectedPocket === "tactical6") cy = 202;
    return {
      x: Math.round(193.5 - w / 2),
      y: Math.round(cy - h / 2),
      w,
      h,
    };
  }

  // 6. Saku Bawah Kanan (x center ≈ 106.5)
  if (mainZone.anchor === "pocketRight") {
    let cy = 207;
    if (selectedPocket === "saku2") cy = 206;
    else if (selectedPocket === "tactical6") cy = 202;
    return {
      x: Math.round(106.5 - w / 2),
      y: Math.round(cy - h / 2),
      w,
      h,
    };
  }

  // 7. Label Woven Ujung Bawah Kanan
  if (mainZone.anchor === "hemRight") {
    return {
      x: 78,
      y: 239,
      w,
      h,
    };
  }

  return mainZone;
}

// ================= PREVIEW ZONA BORDIR / SABLON PADA MOCKUP =================
function updatePrintZoneOverlay() {
  const zoneGroup = document.getElementById("print-zone-group");
  const zoneRect = document.getElementById("print-zone-rect");
  const zoneImg = document.getElementById("print-zone-img");
  const zoneLabel = document.getElementById("print-zone-label");
  const captionEl = document.getElementById("mockup-view-caption");
  const banner = document.getElementById("stage-upload-banner");
  if (!zoneGroup || !zoneRect || !zoneLabel) return;

  const sideLabelMap = {
    dadaKiri: "Dada Kiri",
    dadaKanan: "Dada Kanan",
    belakang: "Punggung",
    sakuBahu: "Saku / Bawah",
  };

  const currentOpt = selectedPrints[activeSide];
  const uploadedUrl = customDesigns[activeSide];

  if (banner) {
    const labelName = sideLabelMap[activeSide] || "Rompi";
    if (uploadedUrl) {
      banner.innerHTML = `
        <div class="flex items-center gap-2 min-w-0 text-left">
          <span class="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <i data-lucide="check-circle-2" class="icon-xs"></i>
          </span>
          <span class="text-[11px] font-extrabold text-emerald-900 truncate">
            Desain ${labelName} Terpasang! Klik untuk ganti gambar
          </span>
        </div>
        <span class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white text-emerald-700 border border-emerald-200 shrink-0">
          Ganti
        </span>
      `;
    } else {
      banner.innerHTML = `
        <div class="flex items-center gap-2 min-w-0 text-left">
          <span class="w-6 h-6 rounded-lg bg-[#2563eb] text-white flex items-center justify-center shrink-0">
            <i data-lucide="image-plus" class="icon-xs"></i>
          </span>
          <span class="text-[11px] font-extrabold truncate">
            Upload Logo Bordir / Sablon di Sini (${labelName})!
          </span>
        </div>
        <span class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white text-[#2563eb] border border-blue-200 shrink-0 group-hover:bg-[#2563eb] group-hover:text-white transition">
          <i data-lucide="upload" class="icon-xs"></i>
          <span>Upload</span>
        </span>
      `;
    }
    refreshIcons();
  }

  const viewPrefix =
    mockupView === "belakang" ? "Tampak Belakang" : "Tampak Depan";

  if (!currentOpt || currentOpt.isNone || !currentOpt.mainZone) {
    zoneGroup.style.display = "none";
    if (zoneImg) zoneImg.style.display = "none";
    if (captionEl) {
      captionEl.textContent = `${viewPrefix} • ${sideLabelMap[activeSide]}: Polos`;
    }
    return;
  }

  const z = getResolvedMainZone(currentOpt.mainZone);

  zoneGroup.style.display = "block";
  zoneGroup.onclick = () => triggerDesignUpload(activeSide);

  zoneRect.setAttribute("x", z.x);
  zoneRect.setAttribute("y", z.y);
  zoneRect.setAttribute("width", z.w);
  zoneRect.setAttribute("height", z.h);

  if (uploadedUrl && zoneImg) {
    zoneImg.setAttribute("href", uploadedUrl);
    zoneImg.setAttribute("x", z.x + 1);
    zoneImg.setAttribute("y", z.y + 1);
    zoneImg.setAttribute("width", Math.max(4, z.w - 2));
    zoneImg.setAttribute("height", Math.max(4, z.h - 2));
    zoneImg.style.display = "block";

    zoneRect.setAttribute("fill", "rgba(37, 99, 235, 0.08)");
    zoneRect.setAttribute("stroke", "#3b82f6");
  } else {
    if (zoneImg) zoneImg.style.display = "none";
    zoneRect.setAttribute("fill", "rgba(37, 99, 235, 0.24)");
    zoneRect.setAttribute("stroke", "#60a5fa");
  }

  zoneLabel.setAttribute("x", z.x + z.w / 2);
  zoneLabel.setAttribute("y", z.y + z.h + 8 > 256 ? z.y - 3 : z.y + z.h + 8);
  zoneLabel.textContent = currentOpt.dim;

  if (captionEl) {
    captionEl.textContent = `${viewPrefix} • ${currentOpt.name} (${currentOpt.dim})`;
  }
}

function selectPrintSide(sideKey) {
  activeSide = sideKey;
  updateSideTabUI();

  if (sideKey === "belakang" && mockupView !== "belakang") {
    mockupView = "belakang";
    document.querySelectorAll(".view-pill").forEach((btn) => {
      btn.classList.toggle("view-pill-active", btn.dataset.view === "belakang");
    });
    updateRompiGeometry();
  } else if (
    (sideKey === "dadaKiri" ||
      sideKey === "dadaKanan" ||
      sideKey === "sakuBahu") &&
    mockupView !== "depan"
  ) {
    mockupView = "depan";
    document.querySelectorAll(".view-pill").forEach((btn) => {
      btn.classList.toggle("view-pill-active", btn.dataset.view === "depan");
    });
    updateRompiGeometry();
  } else {
    updatePrintZoneOverlay();
  }

  renderPrintOptions();
}

function selectPrintOption(sideKey, optionId) {
  const opt = printCatalog[sideKey].find((o) => o.id === optionId);
  if (!opt) return;
  selectedPrints[sideKey] = opt;

  updateSideTabSubtitles();
  renderPrintOptions();
  updatePrintZoneOverlay();
  updatePrintSummaryBar();
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

function updateSideTabSubtitles() {
  ["dadaKiri", "dadaKanan", "belakang", "sakuBahu"].forEach((key) => {
    const subEl = document.getElementById(`tab-sub-${key}`);
    if (!subEl) return;
    const item = selectedPrints[key];
    subEl.textContent = item.isNone
      ? "Tanpa bordir/sablon"
      : `${item.name} (${item.dim})`;
  });
}

function buildMiniVestSVG(sideKey, miniRect, isNone) {
  const isBack = sideKey === "belakang";
  const body = isBack
    ? "M20 7 Q30 10 40 7 L51 12 L51 50 Q30 54 9 50 L9 12 Z"
    : "M20 7 L9 12 L9 50 L29 50 L29 24 Z M40 7 L51 12 L51 50 L31 50 L31 24 Z";

  let zoneMarkup = "";
  if (isNone) {
    zoneMarkup = `
      <line x1="25" y1="25" x2="35" y2="35" stroke="#a1a1aa" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="35" y1="25" x2="25" y2="35" stroke="#a1a1aa" stroke-width="1.8" stroke-linecap="round"/>
    `;
  } else if (miniRect) {
    zoneMarkup = `
      <rect x="${miniRect.x}" y="${miniRect.y}" width="${miniRect.w}" height="${miniRect.h}" rx="1.2"
        fill="rgba(37, 99, 235, 0.25)" stroke="#2563eb" stroke-width="1.3"/>
    `;
  }

  return `
    <svg viewBox="0 0 60 60" class="w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-white border border-[#e4e5e0] p-1">
      <path d="${body}" fill="#f4f4f5" stroke="#52525b" stroke-width="1.2" stroke-linejoin="round"/>
      ${zoneMarkup}
    </svg>
  `;
}

function renderPrintOptions() {
  const grid = document.getElementById("print-options-grid");
  if (!grid) return;

  const list = printCatalog[activeSide];
  const currentSelected = selectedPrints[activeSide];
  grid.innerHTML = "";

  list.forEach((opt) => {
    const isSelected = currentSelected && currentSelected.id === opt.id;
    const pct = opt.isNone
      ? 0
      : Math.min(100, Math.max(8, Math.round((opt.area / 1247) * 100)));

    const card = document.createElement("button");
    card.type = "button";
    card.className = `print-card ${isSelected ? "print-card-active" : ""}`;
    card.onclick = () => selectPrintOption(activeSide, opt.id);

    card.innerHTML = `
      ${buildMiniVestSVG(activeSide, opt.mini, opt.isNone)}
      <div class="flex-1 min-w-0 w-full">
        <div class="flex items-start justify-between gap-1.5">
          <span class="print-badge ${opt.isNone ? "print-badge-none" : ""}">${opt.badge}</span>
          <span class="text-[10px] sm:text-[11px] font-extrabold ${
            opt.isNone ? "text-zinc-400" : "text-[#2563eb]"
          } shrink-0">${opt.dim}</span>
        </div>
        <div class="text-xs sm:text-sm font-extrabold text-zinc-900 leading-snug">
          ${opt.name}
        </div>
        <div class="area-bar-track">
          <div class="area-bar-fill" style="width: ${pct}%"></div>
        </div>
        <p class="text-[10.5px] sm:text-[11px] text-zinc-500 leading-snug">
          ${opt.desc}
        </p>
      </div>
    `;
    grid.appendChild(card);
  });
}

function updatePrintSummaryBar() {
  const grid = document.getElementById("summary-grid");
  const countBadge = document.getElementById("total-print-sides");
  if (!grid || !countBadge) return;

  const sides = [
    { key: "dadaKiri", label: "Dada Kiri" },
    { key: "dadaKanan", label: "Dada Kanan" },
    { key: "belakang", label: "Punggung" },
    { key: "sakuBahu", label: "Saku / Bawah" },
  ];

  let activeCount = 0;
  grid.innerHTML = "";

  sides.forEach((s) => {
    const item = selectedPrints[s.key];
    const hasFile = Boolean(customDesigns[s.key]);
    if (!item.isNone) activeCount++;

    const cell = document.createElement("div");
    cell.className = `px-2.5 py-1.5 rounded-lg border flex items-center justify-between gap-1.5 ${
      item.isNone
        ? "bg-neutral-900/60 border-neutral-800 text-neutral-500"
        : "bg-neutral-900 border-neutral-700 text-white"
    }`;

    cell.innerHTML = `
      <span class="font-semibold truncate">${s.label}${hasFile ? " • File" : ""}</span>
      <span class="font-bold shrink-0 ${item.isNone ? "text-neutral-500" : "text-[#60a5fa]"}">
        ${item.isNone ? "Polos" : item.dim}
      </span>
    `;
    grid.appendChild(cell);
  });

  countBadge.textContent = `${activeCount} Titik Aktif`;
}

// ================= UPLOAD DESAIN CUSTOM PER TITIK =================
function triggerDesignUpload(sideKey) {
  const targetSide = sideKey || activeSide;
  const input = document.getElementById(`upload-${targetSide}`);
  if (input) input.click();
}

function applyImageFileToSide(sideKey, file) {
  if (!file || !file.type.startsWith("image/")) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    customDesigns[sideKey] = e.target.result;

    if (selectedPrints[sideKey]?.isNone) {
      const defaultOpt = printCatalog[sideKey][1];
      if (defaultOpt) {
        selectedPrints[sideKey] = defaultOpt;
        updateSideTabSubtitles();
      }
    }

    selectPrintSide(sideKey);
    renderDesignSlots();
    updatePrintSummaryBar();
    updateOrderTotalsAndWA();
  };
  reader.readAsDataURL(file);
}

function handleDesignUpload(sideKey, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  applyImageFileToSide(sideKey, file);
  inputEl.value = "";
}

function removeCustomDesign(sideKey) {
  customDesigns[sideKey] = null;
  renderDesignSlots();
  updatePrintZoneOverlay();
  updatePrintSummaryBar();
}

function clearAllCustomDesigns() {
  customDesigns.dadaKiri = null;
  customDesigns.dadaKanan = null;
  customDesigns.belakang = null;
  customDesigns.sakuBahu = null;
  renderDesignSlots();
  updatePrintZoneOverlay();
  updatePrintSummaryBar();
}

function handleDropzoneDragOver(e) {
  e.preventDefault();
  const dz = document.getElementById("hero-upload-dropzone");
  if (dz) dz.classList.add("drag-over");
}

function handleDropzoneDragLeave(e) {
  e.preventDefault();
  const dz = document.getElementById("hero-upload-dropzone");
  if (dz) dz.classList.remove("drag-over");
}

function handleDropzoneDrop(e) {
  e.preventDefault();
  const dz = document.getElementById("hero-upload-dropzone");
  if (dz) dz.classList.remove("drag-over");
  const file = e.dataTransfer?.files?.[0];
  if (file) applyImageFileToSide(activeSide, file);
}

function renderDesignSlots() {
  const container = document.getElementById("design-slots-grid");
  const clearAllBtn = document.getElementById("clear-all-designs-btn");
  if (!container) return;

  const slots = [
    { key: "dadaKiri", label: "Dada Kiri" },
    { key: "dadaKanan", label: "Dada Kanan" },
    { key: "belakang", label: "Punggung" },
    { key: "sakuBahu", label: "Saku / Bawah" },
  ];

  const anyUploaded = slots.some((s) => Boolean(customDesigns[s.key]));
  if (clearAllBtn) {
    clearAllBtn.classList.toggle("hidden", !anyUploaded);
    clearAllBtn.classList.toggle("inline-flex", anyUploaded);
  }

  container.innerHTML = "";

  slots.forEach((slot) => {
    const imgData = customDesigns[slot.key];
    const currentOpt = selectedPrints[slot.key];
    const card = document.createElement("div");

    if (imgData) {
      card.className =
        "flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-white border-2 border-emerald-400 shadow-2xs";
      card.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <img
            src="${imgData}"
            alt="Preview ${slot.label}"
            class="w-11 h-11 rounded-lg object-contain bg-zinc-100 border border-zinc-200 p-0.5 shrink-0"
          />
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-zinc-900 truncate">
              ${slot.label}
            </div>
            <div class="text-[10.5px] font-bold text-emerald-700 truncate">
              Terpasang (${currentOpt.isNone ? "Aktif" : currentOpt.dim})
            </div>
          </div>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onclick="triggerDesignUpload('${slot.key}')"
            class="text-[10.5px] font-bold px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#1d4ed8] cursor-pointer"
          >
            Ganti
          </button>
          <button
            type="button"
            onclick="removeCustomDesign('${slot.key}')"
            aria-label="Hapus gambar ${slot.label}"
            class="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center cursor-pointer"
          >
            <i data-lucide="x" class="icon-xs"></i>
          </button>
        </div>
      `;
    } else {
      card.className =
        "flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-white/90 hover:bg-white border border-blue-200 hover:border-[#2563eb] transition";
      card.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-9 h-9 rounded-lg bg-blue-50 text-[#2563eb] border border-blue-200/80 flex items-center justify-center shrink-0">
            <i data-lucide="image-plus" class="icon-sm"></i>
          </span>
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-zinc-800 truncate">
              ${slot.label}
            </div>
            <div class="text-[10px] font-medium text-zinc-500 truncate">
              ${currentOpt.isNone ? "Belum ada desain" : `Area ${currentOpt.dim}`}
            </div>
          </div>
        </div>
        <button
          type="button"
          onclick="triggerDesignUpload('${slot.key}')"
          class="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white cursor-pointer shrink-0 shadow-2xs transition"
        >
          <i data-lucide="upload" class="icon-xs"></i>
          <span>Upload</span>
        </button>
      `;
    }

    container.appendChild(card);
  });

  refreshIcons();
}

// ================= SIZE CHART INTERAKTIF =================
function renderSizeChart() {
  const tbody = document.getElementById("size-chart-body");
  const titleEl = document.getElementById("chart-cut-title");
  const rangeEl = document.getElementById("chart-range-badge");
  if (!tbody) return;

  if (titleEl) {
    titleEl.textContent = vestSpec.chartTitle;
  }
  if (rangeEl) {
    const maxSz = sizeKeys[sizeKeys.length - 1] || "3XL";
    rangeEl.textContent = `S – ${maxSz} (cm)`;
  }

  tbody.innerHTML = "";
  const visibleSizes = vestSpec.sizes.filter((row) =>
    sizeKeys.includes(row.size),
  );

  visibleSizes.forEach((row) => {
    const isHighlighted = selectedSize === row.size;
    const surcharge = SIZE_SURCHARGE[row.size] || 0;
    const tr = document.createElement("tr");
    tr.className = `cursor-pointer transition-colors ${
      isHighlighted ? "bg-[#eff6ff] font-bold" : "hover:bg-[#fafaf8]"
    }`;
    tr.onclick = () => {
      selectedSize = selectedSize === row.size ? null : row.size;
      renderSizeChart();
    };

    tr.innerHTML = `
      <td class="py-1.5 px-3 font-extrabold text-zinc-900">
        <span class="inline-flex items-center gap-1.5">
          ${
            isHighlighted
              ? '<span class="w-1.5 h-1.5 rounded-full bg-[#2563eb]"></span>'
              : ""
          }
          ${row.size}
          ${
            surcharge > 0
              ? `<span class="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-blue-50 text-[#1d4ed8] border border-blue-200">+${surcharge / 1000}rb</span>`
              : ""
          }
        </span>
      </td>
      <td class="py-1.5 px-3 text-center text-zinc-700">${row.p}</td>
      <td class="py-1.5 px-3 text-center text-zinc-700">${row.l}</td>
      <td class="py-1.5 px-3 text-center text-zinc-700">${row.b}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ================= MULTI-VARIAN PESANAN =================
function getVariantQty(variant) {
  return sizeKeys.reduce((sum, sz) => sum + (variant.quantities[sz] || 0), 0);
}

function getCombinedQuantities() {
  const combined = createEmptyQuantities();
  orderVariants.forEach((v) => {
    sizeKeys.forEach((sz) => {
      combined[sz] += v.quantities[sz] || 0;
    });
  });
  return combined;
}

function getTotalAllVariantsQty() {
  return orderVariants.reduce((sum, v) => sum + getVariantQty(v), 0);
}

function selectOrderVariant(id) {
  const found = orderVariants.find((v) => v.id === id);
  if (!found) return;
  activeVariantId = id;
  selectedColor = found.color;
  selectedClosure = found.closure;

  updateRompiColors(found.color.hex);
  document.querySelectorAll(".closure-pill").forEach((el) => {
    el.classList.toggle(
      "feature-pill-active",
      el.dataset.closure === found.closure,
    );
  });
  updateRompiGeometry();

  renderPalette();
  renderVariantManager();
  renderQtyControls();
  renderFoldedStacks(false);
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

function addOrderVariant() {
  const usedHexes = new Set(orderVariants.map((v) => v.color.hex));
  const nextColor =
    palette.find((p) => !usedHexes.has(p.hex)) ||
    palette[orderVariants.length % palette.length];

  const newVar = {
    id: nextVariantId++,
    color: nextColor,
    closure: selectedClosure,
    quantities: createEmptyQuantities(),
  };
  orderVariants.push(newVar);
  selectOrderVariant(newVar.id);
}

function removeOrderVariant(id, event) {
  if (event) event.stopPropagation();
  if (orderVariants.length <= 1) return;

  orderVariants = orderVariants.filter((v) => v.id !== id);
  if (activeVariantId === id) {
    activeVariantId = orderVariants[0].id;
    const nextActive = getActiveVariant();
    selectedColor = nextActive.color;
    selectedClosure = nextActive.closure;
    updateRompiColors(nextActive.color.hex);
    updateRompiGeometry();
    renderPalette();
  }
  renderVariantManager();
  renderQtyControls();
  renderFoldedStacks(false);
  updateOrderTotalsAndWA();
}

function toggleStackDisplayMode() {
  stackDisplayMode = stackDisplayMode === "combined" ? "active" : "combined";
  renderVariantManager();
  renderFoldedStacks(false);
}

function renderVariantManager() {
  const listEl = document.getElementById("variant-pills-list");
  const countLabel = document.getElementById("variant-count-label");
  const colorSelect = document.getElementById("variant-color-select");
  const closureSelect = document.getElementById("variant-closure-select");
  const modeBtn = document.getElementById("stack-mode-toggle-btn");
  if (!listEl) return;

  const activeVar = getActiveVariant();
  if (countLabel) countLabel.textContent = String(orderVariants.length);

  if (modeBtn) {
    modeBtn.textContent =
      stackDisplayMode === "combined"
        ? "Tampilan: Gabungan"
        : `Tampilan: ${activeVar.color.name}`;
  }

  if (colorSelect) {
    colorSelect.innerHTML = palette
      .map(
        (p) =>
          `<option value="${p.hex}" ${p.hex === activeVar.color.hex ? "selected" : ""}>${p.name}</option>`,
      )
      .join("");
  }

  if (closureSelect) {
    closureSelect.value = activeVar.closure;
  }

  listEl.innerHTML = "";
  orderVariants.forEach((v) => {
    const isSelected = v.id === activeVariantId;
    const vQty = getVariantQty(v);
    const closureShort = closureCatalog[v.closure]?.shortLabel || "Resleting";

    const pill = document.createElement("div");
    pill.onclick = () => selectOrderVariant(v.id);
    pill.className = `w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-3 py-2 sm:py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition touch-manipulation ${
      isSelected
        ? "bg-[#eff6ff] text-zinc-900 border-2 border-[#2563eb] shadow-xs"
        : "bg-white hover:bg-zinc-50 text-zinc-700 border-[#e4e5e0]"
    }`;

    pill.innerHTML = `
      <div class="flex items-center gap-2 min-w-0">
        <span
          class="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
          style="background-color: ${v.color.hex}"
        ></span>
        <span class="truncate max-w-[140px] sm:max-w-[120px] font-extrabold text-zinc-900">
          ${v.color.name}
        </span>
        <span class="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 font-bold shrink-0">
          ${closureShort}
        </span>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <span class="text-[10.5px] font-extrabold px-2 py-0.5 rounded-full ${
          isSelected ? "bg-[#2563eb] text-white" : "bg-zinc-100 text-zinc-700"
        }">
          ${vQty} pcs
        </span>
        ${
          orderVariants.length > 1
            ? `<button
                type="button"
                onclick="removeOrderVariant(${v.id}, event)"
                aria-label="Hapus varian ${v.color.name}"
                class="w-6 h-6 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-xs transition cursor-pointer ${
                  isSelected
                    ? "bg-blue-200/70 hover:bg-red-500 text-zinc-700 hover:text-white"
                    : "bg-zinc-200/70 hover:bg-red-500 text-zinc-600 hover:text-white"
                }"
              >×</button>`
            : ""
        }
      </div>
    `;
    listEl.appendChild(pill);
  });
}

// ================= TUMPUKAN ROMPI LIPAT 3D PER UKURAN =================
const MAX_VISIBLE_STACK = 14;
const STACK_STEP_PX = 6;
const FOLDED_VEST_BASE_H = 54;

function buildFoldedVestSVG(hex) {
  const dark = isDark(hex);
  const lum = getLuminance(hex);
  const outline = dark && lum < 35 ? "#3f3f46" : "#18181b";
  const topShade = shadeHex(hex, dark ? 14 : 6);
  const sideShade = shadeHex(hex, dark ? -10 : -14);
  const flapShade = shadeHex(hex, dark ? 8 : -8);
  const collarInner = shadeHex(hex, dark ? -16 : -26);
  const stitch = dark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.16)";

  return `
    <svg viewBox="0 0 112 72" class="w-full h-full overflow-visible block select-none">
      <!-- Ketebalan Sisi Lipatan Bawah 3D -->
      <path d="M12 43 Q12 52 20 55 L92 55 Q100 52 100 43 L100 49 Q100 59 92 62 L20 62 Q12 59 12 49 Z"
        fill="${sideShade}" stroke="${outline}" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M16 54 Q56 58 96 54" fill="none" stroke="${stitch}" stroke-width="0.9"/>

      <!-- Badan Rompi Terlipat Rapi -->
      <path d="M26 15 L44 10 L56 26 L68 10 L86 15 L99 24 L100 45 Q100 53 92 55 L20 55 Q12 53 12 45 L13 24 Z"
        fill="${topShade}" stroke="${outline}" stroke-width="1.45" stroke-linejoin="round"/>

      <!-- Rongga V-Neck Terlipat -->
      <path d="M44 10 Q56 14 68 10 L56 27 Z"
        fill="${collarInner}" stroke="${outline}" stroke-width="1.2"/>

      <!-- Resleting Tengah Lipatan -->
      <line x1="56" y1="27" x2="56" y2="54" stroke="#9ca3af" stroke-width="2" stroke-dasharray="1.5 1"/>

      <!-- Detail Saku Cargo Terlipat -->
      <rect x="22" y="34" width="22" height="14" rx="2" fill="${hex}" stroke="${outline}" stroke-width="1.1"/>
      <rect x="21" y="33" width="24" height="5" rx="1.5" fill="${flapShade}" stroke="${outline}" stroke-width="1.1"/>
      <rect x="68" y="34" width="22" height="14" rx="2" fill="${hex}" stroke="${outline}" stroke-width="1.1"/>
      <rect x="67" y="33" width="24" height="5" rx="1.5" fill="${flapShade}" stroke="${outline}" stroke-width="1.1"/>
    </svg>
  `;
}

function buildGhostFoldedVestSVG() {
  return `
    <svg viewBox="0 0 112 72" class="w-full h-full overflow-visible block select-none opacity-45">
      <path d="M26 15 L44 10 L56 26 L68 10 L86 15 L99 24 L100 45 Q100 53 92 55 L20 55 Q12 53 12 45 L13 24 Z"
        fill="#eceae2" stroke="#a1a1aa" stroke-width="1.4" stroke-dasharray="3.5 3" stroke-linejoin="round"/>
      <path d="M44 10 Q56 14 68 10 L56 27 Z"
        fill="none" stroke="#a1a1aa" stroke-width="1.2" stroke-dasharray="2.5 2"/>
    </svg>
  `;
}

function getStackItemsForSize(sizeKey) {
  const activeVar = getActiveVariant();
  if (stackDisplayMode === "active") {
    const qty = activeVar.quantities[sizeKey] || 0;
    const count = Math.min(qty, MAX_VISIBLE_STACK);
    return Array.from({ length: count }, () => activeVar.color.hex);
  }

  const items = [];
  orderVariants.forEach((v) => {
    const qty = v.quantities[sizeKey] || 0;
    for (let i = 0; i < qty; i++) {
      items.push(v.color.hex);
    }
  });
  return items.slice(-MAX_VISIBLE_STACK);
}

function renderFoldedStacks(animateChanges = false) {
  const grid = document.getElementById("folded-stacks-grid");
  if (!grid) return;

  const combinedQtys = getCombinedQuantities();
  const activeVar = getActiveVariant();

  if (grid.children.length === 0) {
    sizeKeys.forEach((sz) => {
      const col = document.createElement("div");
      col.id = `stack-col-${sz}`;
      col.className =
        "flex flex-col items-center justify-end cursor-pointer group select-none pt-1 touch-manipulation";
      col.onclick = () => changeSizeQty(sz, 1);

      col.innerHTML = `
        <div
          id="stack-badge-${sz}"
          class="mb-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-tight transition-all duration-200 bg-zinc-200/80 text-zinc-500"
        >
          ${sz} • 0
        </div>
        <div
          id="stack-tower-${sz}"
          class="relative w-full max-w-[100px] sm:max-w-[116px] flex items-end justify-center transition-all duration-300"
          style="height: ${FOLDED_VEST_BASE_H}px;"
        ></div>
      `;
      grid.appendChild(col);
    });
  }

  sizeKeys.forEach((sz) => {
    const displayQty =
      stackDisplayMode === "combined"
        ? combinedQtys[sz] || 0
        : activeVar.quantities[sz] || 0;

    const prevQty = prevRenderedQuantities[sz] || 0;
    const badge = document.getElementById(`stack-badge-${sz}`);
    const tower = document.getElementById(`stack-tower-${sz}`);
    if (!badge || !tower) return;

    badge.textContent = `${sz} • ${displayQty}`;
    if (displayQty > 0) {
      badge.className =
        "mb-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-tight transition-all duration-200 bg-[#eff6ff] text-[#1d4ed8] border border-[#2563eb] shadow-2xs";
    } else {
      badge.className =
        "mb-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-tight transition-all duration-200 bg-zinc-200/80 text-zinc-500 group-hover:bg-zinc-300/80";
    }

    const stackColors = getStackItemsForSize(sz);
    const visibleCount = stackColors.length;
    const towerHeight =
      visibleCount > 0
        ? FOLDED_VEST_BASE_H + (visibleCount - 1) * STACK_STEP_PX
        : FOLDED_VEST_BASE_H;
    tower.style.height = `${towerHeight}px`;

    tower.innerHTML = "";

    if (visibleCount === 0) {
      const ghost = document.createElement("div");
      ghost.className =
        "w-full transition-transform duration-200 group-hover:scale-105";
      ghost.style.height = `${FOLDED_VEST_BASE_H}px`;
      ghost.innerHTML = buildGhostFoldedVestSVG();
      tower.appendChild(ghost);
    } else {
      const shadow = document.createElement("div");
      shadow.className =
        "absolute bottom-0 left-1/2 -translate-x-1/2 w-[82%] h-2.5 rounded-full bg-black/15 blur-[3px] pointer-events-none";
      tower.appendChild(shadow);

      stackColors.forEach((hexColor, i) => {
        const layer = document.createElement("div");
        layer.className = "absolute left-0 right-0 w-full pointer-events-none";
        layer.style.bottom = `${i * STACK_STEP_PX}px`;
        layer.style.height = `${FOLDED_VEST_BASE_H}px`;
        layer.style.zIndex = `${i + 2}`;
        layer.innerHTML = buildFoldedVestSVG(hexColor);
        tower.appendChild(layer);

        if (
          animateChanges &&
          displayQty > prevQty &&
          i === visibleCount - 1 &&
          window.Motion &&
          window.Motion.animate
        ) {
          Motion.animate(
            layer,
            {
              opacity: [0, 1],
              transform: [
                "translateY(-22px) scale(1.06)",
                "translateY(0px) scale(1)",
              ],
            },
            {
              type: "spring",
              stiffness: 440,
              damping: 22,
            },
          );
        }
      });

      if (displayQty > MAX_VISIBLE_STACK) {
        const extraTag = document.createElement("div");
        extraTag.className =
          "absolute -top-2 right-0 z-30 px-1.5 py-0.5 rounded-full bg-[#2563eb] text-white text-[9px] font-black shadow-xs";
        extraTag.textContent = `+${displayQty - MAX_VISIBLE_STACK}`;
        tower.appendChild(extraTag);
      }
    }

    prevRenderedQuantities[sz] = displayQty;
  });
}

// ================= KONTROL ANGKA JUMLAH ORDERAN PER UKURAN =================
function renderQtyControls() {
  const grid = document.getElementById("qty-controls-grid");
  const editLabel = document.getElementById("qty-editing-label");
  if (!grid) return;

  const activeVar = getActiveVariant();
  const closureName =
    closureCatalog[activeVar.closure]?.shortLabel || "Resleting";
  if (editLabel) {
    editLabel.textContent = `2. Atur Jumlah Ukuran — ${activeVar.color.name} (${closureName}):`;
  }

  grid.innerHTML = "";

  sizeKeys.forEach((sz) => {
    const val = activeVar.quantities[sz] || 0;
    const surcharge = SIZE_SURCHARGE[sz] || 0;
    const unitPrice = getSizeUnitPrice(activeVar, sz);
    const card = document.createElement("div");
    card.className = `rounded-xl border p-2.5 sm:p-2 transition-all ${
      val > 0
        ? "bg-[#eff6ff] border-[#2563eb] shadow-2xs"
        : "bg-[#fafaf8] border-[#e4e5e0]"
    }`;

    card.innerHTML = `
      <div class="flex items-center justify-between mb-1.5">
        <span class="text-xs font-extrabold text-zinc-900">${sz}</span>
        <span class="text-[9.5px] font-bold ${
          surcharge > 0 ? "text-[#1d4ed8]" : "text-zinc-500"
        }">
          ${Math.round(unitPrice / 1000)}rb
        </span>
      </div>
      <div class="flex items-center justify-between bg-white rounded-lg border border-[#e4e5e0] overflow-hidden">
        <button
          type="button"
          onclick="changeSizeQty('${sz}', -1)"
          aria-label="Kurangi ukuran ${sz}"
          class="qty-stepper-btn text-zinc-600 hover:bg-zinc-100 active:bg-zinc-200 font-extrabold text-base cursor-pointer transition"
        >
          −
        </button>
        <input
          type="number"
          min="0"
          max="9999"
          inputmode="numeric"
          value="${val}"
          aria-label="Jumlah ukuran ${sz}"
          onchange="setSizeQty('${sz}', this.value)"
          onfocus="this.select()"
          class="qty-input w-full text-center font-extrabold text-zinc-900 bg-transparent focus:outline-none"
        />
        <button
          type="button"
          onclick="changeSizeQty('${sz}', 1)"
          aria-label="Tambah ukuran ${sz}"
          class="qty-stepper-btn text-zinc-900 hover:bg-blue-50 hover:text-[#2563eb] active:bg-blue-100 font-extrabold text-base cursor-pointer transition"
        >
          +
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function changeSizeQty(sizeKey, delta) {
  const activeVar = getActiveVariant();
  const next = Math.max(
    0,
    Math.min(9999, (activeVar.quantities[sizeKey] || 0) + delta),
  );
  activeVar.quantities[sizeKey] = next;
  selectedSize = next > 0 ? sizeKey : selectedSize;

  renderSizeChart();
  renderVariantManager();
  renderQtyControls();
  renderFoldedStacks(true);
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

function setSizeQty(sizeKey, rawVal) {
  const activeVar = getActiveVariant();
  const parsed = parseInt(rawVal, 10);
  const next = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(9999, parsed));
  activeVar.quantities[sizeKey] = next;
  selectedSize = next > 0 ? sizeKey : selectedSize;

  renderSizeChart();
  renderVariantManager();
  renderQtyControls();
  renderFoldedStacks(true);
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

function applyPresetMinOrder() {
  const activeVar = getActiveVariant();
  activeVar.quantities = {
    S: 2,
    M: 4,
    L: 4,
    XL: 2,
    "2XL": 0,
    "3XL": 0,
    "4XL": 0,
    "5XL": 0,
  };
  selectedSize = "M";

  renderSizeChart();
  renderVariantManager();
  renderQtyControls();
  renderFoldedStacks(true);
  updateOrderTotalsAndWA();
  pulseFloatingStageFeedback();
}

function resetActiveVariantQuantities() {
  const activeVar = getActiveVariant();
  activeVar.quantities = createEmptyQuantities();
  selectedSize = null;

  renderSizeChart();
  renderVariantManager();
  renderQtyControls();
  renderFoldedStacks(false);
  updateOrderTotalsAndWA();
}

// ================= PERHITUNGAN TOTAL, ESTIMASI HARGA & RINCIAN =================
function getActivePrintSides() {
  const sides = [
    { key: "dadaKiri", label: "Dada Kiri" },
    { key: "dadaKanan", label: "Dada Kanan" },
    { key: "belakang", label: "Punggung" },
    { key: "sakuBahu", label: "Saku / Bawah" },
  ];
  return sides
    .filter((s) => !selectedPrints[s.key].isNone)
    .map((s) => ({
      label: s.label,
      name: selectedPrints[s.key].name,
      dim: selectedPrints[s.key].dim,
      hasFile: Boolean(customDesigns[s.key]),
    }));
}

function updateOrderTotalsAndWA() {
  const totalAllQty = getTotalAllVariantsQty();
  const activeVar = getActiveVariant();
  const activeSubQty = getVariantQty(activeVar);
  const fabric = getSelectedFabric();

  const totalText = document.getElementById("total-qty-text");
  const stageBadge = document.getElementById("stage-total-qty-badge");
  const floatingPriceBadge = document.getElementById(
    "stage-floating-price-badge",
  );
  const activeSubEl = document.getElementById("active-variant-subtotal");
  const minNote = document.getElementById("min-order-note");
  const multiBox = document.getElementById("multi-variant-summary-box");
  const multiRows = document.getElementById("multi-variant-rows");

  const estSpecBadge = document.getElementById("est-spec-badge");
  const estBreakdownList = document.getElementById("est-breakdown-list");
  const estTotalPrice = document.getElementById("est-total-price");
  const estPrintWarning = document.getElementById("est-print-warning");

  if (totalText) totalText.textContent = String(totalAllQty);
  if (stageBadge) stageBadge.textContent = `${totalAllQty} pcs`;
  if (activeSubEl) {
    activeSubEl.textContent = `Subtotal Varian: ${activeSubQty} pcs`;
  }

  let grandTotalPrice = 0;
  orderVariants.forEach((v) => {
    grandTotalPrice += calculateVariantTotalPrice(v);
  });

  if (floatingPriceBadge) {
    floatingPriceBadge.textContent = formatRupiah(grandTotalPrice);
  }

  if (estSpecBadge) {
    estSpecBadge.textContent = `Rompi V-Neck • ${fabric.name}`;
  }

  if (estTotalPrice) {
    estTotalPrice.textContent = formatRupiah(grandTotalPrice);
  }

  const activePrints = getActivePrintSides();
  if (estPrintWarning) {
    if (activePrints.length > 3) {
      estPrintWarning.classList.remove("hidden");
    } else {
      estPrintWarning.classList.add("hidden");
    }
  }

  if (estBreakdownList) {
    const liningInfo = liningCatalog[selectedLining];
    const pocketInfo = pocketCatalog[selectedPocket];

    const specLine = `
      <div class="flex items-center justify-between gap-2 text-[11px] text-zinc-600 pb-1 border-b border-blue-100/80">
        <span>V-Neck • ${liningInfo.shortLabel} • ${pocketInfo.shortLabel}</span>
        <span class="font-bold text-zinc-800">Base ${formatRupiah(getVariantBaseUnitPrice(activeVar))}/pcs</span>
      </div>
    `;

    if (totalAllQty === 0) {
      estBreakdownList.innerHTML =
        specLine +
        `
        <div class="flex items-center justify-between text-zinc-500 pt-1">
          <span>Harga dasar (${fabric.name} + furing &amp; saku)</span>
          <span class="font-bold text-zinc-700">${formatRupiah(getVariantBaseUnitPrice(activeVar))} / pcs</span>
        </div>
        <div class="text-[11px] text-zinc-500">
          Masukkan jumlah per ukuran di atas untuk menghitung total biaya otomatis.
        </div>
      `;
    } else {
      const lines = [specLine];
      orderVariants.forEach((v) => {
        const vQty = getVariantQty(v);
        if (vQty <= 0) return;
        const vSubtotal = calculateVariantTotalPrice(v);
        const closureShort = closureCatalog[v.closure]?.shortLabel || "Zipper";

        const sizeParts = sizeKeys
          .filter((sz) => (v.quantities[sz] || 0) > 0)
          .map((sz) => {
            const q = v.quantities[sz];
            const extra = SIZE_SURCHARGE[sz] || 0;
            return extra > 0
              ? `${sz}(${q} × ${Math.round(getSizeUnitPrice(v, sz) / 1000)}rb)`
              : `${sz}(${q})`;
          })
          .join(", ");

        lines.push(`
          <div class="flex flex-wrap items-baseline justify-between gap-2 py-0.5">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0" style="background-color:${v.color.hex}"></span>
              <span class="font-bold text-zinc-800">${v.color.name} (${closureShort})</span>
              <span class="text-zinc-500 text-[11px]">[${sizeParts}]</span>
            </div>
            <span class="font-extrabold text-zinc-900 tabular-nums shrink-0">
              ${formatRupiah(vSubtotal)}
            </span>
          </div>
        `);
      });
      estBreakdownList.innerHTML = lines.join("");
    }
  }

  if (multiBox && multiRows) {
    const activeVariantsWithQty = orderVariants.filter(
      (v) => getVariantQty(v) > 0,
    );
    if (orderVariants.length > 1 || activeVariantsWithQty.length > 0) {
      multiBox.classList.remove("hidden");
      multiRows.innerHTML = orderVariants
        .map((v) => {
          const vQty = getVariantQty(v);
          const vTotal = calculateVariantTotalPrice(v);
          const closureShort =
            closureCatalog[v.closure]?.shortLabel || "Resleting";
          const breakdown = sizeKeys
            .filter((sz) => (v.quantities[sz] || 0) > 0)
            .map((sz) => `${sz}:${v.quantities[sz]}`)
            .join(", ");

          return `
            <div class="flex items-center justify-between gap-2 py-1 border-b border-[#ecece8] last:border-b-0">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-3 h-3 rounded-full border border-black/20 shrink-0" style="background-color:${v.color.hex}"></span>
                <span class="font-bold text-zinc-900 truncate">${v.color.name}</span>
                <span class="text-[10px] font-semibold text-zinc-500">(${closureShort})</span>
                <span class="text-[11px] text-zinc-500 truncate">${breakdown ? `(${breakdown})` : "(Belum diisi)"}</span>
              </div>
              <div class="text-right shrink-0">
                <span class="font-extrabold text-zinc-900">${vQty} pcs</span>
                ${
                  vQty > 0
                    ? `<span class="text-[10.5px] font-bold text-[#2563eb] ml-1.5">${formatRupiah(vTotal)}</span>`
                    : ""
                }
              </div>
            </div>
          `;
        })
        .join("");
    } else {
      multiBox.classList.add("hidden");
    }
  }

  if (minNote) {
    if (totalAllQty === 0) {
      minNote.textContent = "Masukkan jumlah minimal 12 pcs untuk produksi";
      minNote.className = "text-[11px] font-semibold text-zinc-500";
    } else if (totalAllQty < 12) {
      minNote.textContent = `Kurang ${12 - totalAllQty} pcs lagi untuk memenuhi minimal order 12 pcs`;
      minNote.className = "text-[11px] font-bold text-[#2563eb]";
    } else {
      minNote.textContent = `Memenuhi syarat produksi (${totalAllQty} pcs • ${orderVariants.length} varian)`;
      minNote.className = "text-[11px] font-bold text-emerald-600";
    }
  }
}

// ================= GENERATOR DOKUMEN SPESIFIKASI ORDER (PNG & PDF — DISAMAKAN DENGAN KAOS) =================
function canvasRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function loadImageElement(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function buildStandaloneVestSVG(viewMode, hexColor) {
  const isBack = viewMode === "belakang";
  const dark = isDark(hexColor);
  const lum = getLuminance(hexColor);
  const outlineColor = dark && lum < 35 ? "#3f3f46" : "#0f172a";
  const accentFill = shadeHex(hexColor, dark ? 9 : -10);
  const innerNeckFill = shadeHex(hexColor, dark ? -10 : -24);
  const facingFill = shadeHex(hexColor, dark ? -4 : -16);
  const subtleStitch = dark ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.28)";
  const bodyPath = isBack ? BACK_SILHOUETTE_PATH : FRONT_SILHOUETTE_PATH;

  let liningFill = "transparent";
  if (selectedLining === "jaring") liningFill = "url(#spec-mesh-pat)";
  else if (selectedLining === "quilting") liningFill = "url(#spec-quilt-pat)";
  else if (selectedLining === "hyget") liningFill = "rgba(255,255,255,0.08)";

  let closureMarkup = "";
  if (!isBack) {
    if (selectedClosure === "zipper") {
      closureMarkup = `
        <rect x="148.5" y="114" width="3" height="134" fill="#111827"/>
        <line x1="150" y1="115" x2="150" y2="247" stroke="#e5e7eb" stroke-width="2" stroke-dasharray="1.4 1.1"/>
        <rect x="147.6" y="116" width="4.8" height="6.5" rx="1" fill="#e5e7eb" stroke="#374151" stroke-width="0.8"/>
      `;
    } else if (selectedClosure === "snap_zip") {
      closureMarkup = `
        <rect x="143" y="114" width="14" height="135" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.2"/>
        <circle cx="150" cy="128" r="2.2" fill="#d4d4d8" stroke="#18181b" stroke-width="0.8"/>
        <circle cx="150" cy="166" r="2.2" fill="#d4d4d8" stroke="#18181b" stroke-width="0.8"/>
        <circle cx="150" cy="204" r="2.2" fill="#d4d4d8" stroke="#18181b" stroke-width="0.8"/>
        <circle cx="150" cy="240" r="2.2" fill="#d4d4d8" stroke="#18181b" stroke-width="0.8"/>
      `;
    } else {
      closureMarkup = `
        <rect x="144" y="114" width="12" height="135" fill="rgba(0,0,0,0.18)" stroke="${outlineColor}" stroke-width="1.1"/>
        <rect x="146" y="130" width="8" height="16" rx="1" fill="#111827" opacity="0.55"/>
        <rect x="146" y="176" width="8" height="16" rx="1" fill="#111827" opacity="0.55"/>
        <rect x="146" y="222" width="8" height="16" rx="1" fill="#111827" opacity="0.55"/>
      `;
    }
  }

  let pocketMarkup = "";
  if (!isBack) {
    if (selectedPocket === "saku2") {
      pocketMarkup = `
        <path d="M78 184 L124 196 L120 232 L78 224 Z" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.3"/>
        <path d="M222 184 L176 196 L180 232 L222 224 Z" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.3"/>
      `;
    } else if (selectedPocket === "saku4") {
      pocketMarkup = `
        <rect x="78" y="141" width="58" height="6.5" rx="1" fill="${innerNeckFill}" stroke="${outlineColor}" stroke-width="1"/>
        <line x1="80" y1="144.2" x2="134" y2="144.2" stroke="#e5e7eb" stroke-width="1.8" stroke-dasharray="1.4 1"/>
        <rect x="164" y="141" width="58" height="6.5" rx="1" fill="${innerNeckFill}" stroke="${outlineColor}" stroke-width="1"/>
        <line x1="166" y1="144.2" x2="220" y2="144.2" stroke="#e5e7eb" stroke-width="1.8" stroke-dasharray="1.4 1"/>

        <path d="M73 155 L140 155 L140 228 L131 237 L82 237 L73 228 Z" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.3" stroke-linejoin="round"/>
        <rect x="85" y="177" width="43" height="49" rx="5" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.2"/>
        <path d="M84 176 L129 176 L129 191 Q129 195 125 195 L88 195 Q84 195 84 191 Z" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.2"/>

        <path d="M160 155 L227 155 L227 228 L218 237 L169 237 L160 228 Z" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.3" stroke-linejoin="round"/>
        <rect x="172" y="177" width="43" height="49" rx="5" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.2"/>
        <path d="M171 176 L216 176 L216 191 Q216 195 212 195 L175 195 Q171 195 171 191 Z" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.2"/>
      `;
    } else {
      pocketMarkup = `
        <rect x="86" y="94" width="38" height="34" rx="3" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.2"/>
        <rect x="85" y="93" width="40" height="11" rx="2" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.2"/>
        <rect x="176" y="94" width="38" height="34" rx="3" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.2"/>
        <rect x="175" y="93" width="40" height="11" rx="2" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.2"/>
        <rect x="76" y="158" width="60" height="74" rx="4" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.3"/>
        <rect x="75" y="157" width="62" height="16" rx="3" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.3"/>
        <rect x="164" y="158" width="60" height="74" rx="4" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.3"/>
        <rect x="163" y="157" width="62" height="16" rx="3" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.3"/>
      `;
    }
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="360" height="360">
      <defs>
        <pattern id="spec-mesh-pat" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
          <rect width="3.2" height="3.2" fill="#18202c"/>
          <rect x="0.4" y="0.4" width="1.6" height="1.6" rx="0.3" fill="#9ca3af" opacity="0.72"/>
        </pattern>
        <pattern id="spec-quilt-pat" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M 6 0 L 12 6 L 6 12 L 0 6 Z" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.8"/>
        </pattern>
      </defs>

      ${
        !isBack
          ? `
        <path d="M64 251 Q150 267 236 251 L234 257 Q150 272 66 257 Z" fill="${innerNeckFill}" stroke="${outlineColor}" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M114 24 Q150 33 186 24 Q176 72 150 114 Q124 72 114 24 Z" fill="${innerNeckFill}" stroke="${outlineColor}" stroke-width="1.4"/>
        <path d="M116 25 Q150 34 184 25 L178 58 Q150 63 122 58 Z" fill="${facingFill}" stroke="${outlineColor}" stroke-width="0.9"/>
        <path d="M122 58 Q150 63 178 58 Q169 88 150 113 Q131 88 122 58 Z" fill="${liningFill}"/>
      `
          : ""
      }

      <path d="${bodyPath}" fill="${hexColor}" stroke="${outlineColor}" stroke-width="1.6" stroke-linejoin="round"/>

      <path d="M114 24 L76 38" stroke="${outlineColor}" stroke-width="1.4" fill="none"/>
      <path d="M186 24 L224 38" stroke="${outlineColor}" stroke-width="1.4" fill="none"/>
      <path d="M79 39 C84 69 81 105 65 127" fill="none" stroke="${subtleStitch}" stroke-width="0.9" stroke-dasharray="2 1.5"/>
      <path d="M221 39 C216 69 219 105 235 127" fill="none" stroke="${subtleStitch}" stroke-width="0.9" stroke-dasharray="2 1.5"/>

      ${
        !isBack
          ? `
        <line x1="78" y1="74" x2="128" y2="74" stroke="${outlineColor}" stroke-width="1"/>
        <line x1="172" y1="74" x2="222" y2="74" stroke="${outlineColor}" stroke-width="1"/>
        <path d="M117 25 Q127 72 148 114" fill="none" stroke="${subtleStitch}" stroke-width="1" stroke-dasharray="2.2 1.5"/>
        <path d="M183 25 Q173 72 152 114" fill="none" stroke="${subtleStitch}" stroke-width="1" stroke-dasharray="2.2 1.5"/>
        ${closureMarkup}
        ${pocketMarkup}
      `
          : `
        <path d="M114 24 Q150 34 186 24 L184 30 Q150 40 116 30 Z" fill="${accentFill}" stroke="${outlineColor}" stroke-width="1.2"/>
        <path d="M78 74 L222 74" stroke="${outlineColor}" stroke-width="1.1" fill="none"/>
      `
      }

      <circle cx="141" cy="249" r="3.2" fill="#111827" stroke="#6b7280" stroke-width="1"/>
      <circle cx="159" cy="249" r="3.2" fill="#111827" stroke="#6b7280" stroke-width="1"/>
      <path d="M141 249 L141 271 M159 249 L159 271" stroke="#09090b" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;
}

async function renderVestMockupToCanvas(viewMode, hexColor) {
  const svgMarkup = buildStandaloneVestSVG(viewMode, hexColor);
  const svgBlob = new Blob([svgMarkup], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(svgBlob);
  const vestImg = await loadImageElement(url);
  URL.revokeObjectURL(url);

  const c = document.createElement("canvas");
  c.width = 360;
  c.height = 360;
  const ctx = c.getContext("2d");

  if (vestImg) {
    ctx.drawImage(vestImg, 0, 0, 360, 360);
  }

  const scale = 360 / 300;
  const sidesToDraw =
    viewMode === "belakang"
      ? ["belakang"]
      : ["dadaKiri", "dadaKanan", "sakuBahu"];

  for (const sideKey of sidesToDraw) {
    const opt = selectedPrints[sideKey];
    if (!opt || opt.isNone || !opt.mainZone) continue;

    const z = getResolvedMainZone(opt.mainZone);
    const zx = z.x * scale;
    const zy = z.y * scale;
    const zw = z.w * scale;
    const zh = z.h * scale;

    ctx.save();
    ctx.strokeStyle = "#3b82f6";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 3]);
    ctx.fillStyle = "rgba(37, 99, 235, 0.14)";
    ctx.fillRect(zx, zy, zw, zh);
    ctx.strokeRect(zx, zy, zw, zh);
    ctx.restore();

    if (customDesigns[sideKey]) {
      const logoImg = await loadImageElement(customDesigns[sideKey]);
      if (logoImg) {
        ctx.drawImage(logoImg, zx + 2, zy + 2, zw - 4, zh - 4);
      }
    }

    ctx.save();
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#1e293b";
    const labelY = zy + zh + 13 > 345 ? zy - 5 : zy + zh + 13;
    ctx.fillText(opt.dim, zx + zw / 2, labelY);
    ctx.restore();
  }

  return c;
}

async function generateOrderSpecImage() {
  const activeVar = getActiveVariant();
  const fabric = getSelectedFabric();
  const liningInfo = liningCatalog[selectedLining];
  const pocketInfo = pocketCatalog[selectedPocket];
  const totalAllQty = getTotalAllVariantsQty();
  const activePrints = getActivePrintSides();

  let grandTotalPrice = 0;
  orderVariants.forEach((v) => {
    grandTotalPrice += calculateVariantTotalPrice(v);
  });

  const [frontCanvas, backCanvas] = await Promise.all([
    renderVestMockupToCanvas("depan", activeVar.color.hex),
    renderVestMockupToCanvas("belakang", activeVar.color.hex),
  ]);

  const W = 1200;
  const variantRowCount = Math.max(1, orderVariants.length);
  const H = 825 + variantRowCount * 40;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Background Utama Putih Bersih
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Header Gelap Minimalis (Sama seperti Kaos)
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, W, 94);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 26px sans-serif";
  ctx.fillText("ATENSI KONVEKSI", 44, 46);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 14px sans-serif";
  ctx.fillText(
    "LEMBAR SPESIFIKASI ORDER ROMPI CUSTOM • KONSULTASI DESAIN",
    44,
    72,
  );

  // Badge Status Kanan Atas
  canvasRoundRect(ctx, W - 310, 26, 266, 42, 21);
  ctx.fillStyle = "#1d4ed8";
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("STATUS: KONSULTASI DESAIN", W - 177, 52);
  ctx.textAlign = "left";

  // ================= KARTU MOCKUP KIRI (DEPAN & BELAKANG) =================
  const cardY = 118;
  const leftCardW = 540;
  const cardH = 385;

  canvasRoundRect(ctx, 44, cardY, leftCardW, cardH, 20);
  ctx.fillStyle = "#f8fafc";
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#0f172a";
  ctx.font = "800 15px sans-serif";
  ctx.fillText(
    `Preview Mockup Rompi (${activeVar.color.name})`,
    66,
    cardY + 32,
  );

  ctx.drawImage(frontCanvas, 58, cardY + 52, 250, 250);
  ctx.drawImage(backCanvas, 318, cardY + 52, 250, 250);

  ctx.fillStyle = "#475569";
  ctx.font = "700 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("TAMPAK DEPAN", 183, cardY + 324);
  ctx.fillText("TAMPAK BELAKANG", 443, cardY + 324);
  ctx.textAlign = "left";

  // Chip Warna Utama
  canvasRoundRect(ctx, 66, cardY + 340, leftCardW - 44, 32, 10);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(88, cardY + 356, 8, 0, Math.PI * 2);
  ctx.fillStyle = activeVar.color.hex;
  ctx.fill();
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = "#1e293b";
  ctx.font = "700 12.5px sans-serif";
  ctx.fillText(
    `Warna Utama: ${activeVar.color.name} (${activeVar.color.hex}) • Model Kerah V-Neck`,
    106,
    cardY + 360,
  );

  // ================= KARTU SPESIFIKASI PRODUK KANAN =================
  const rightCardX = 608;
  const rightCardW = W - rightCardX - 44;

  canvasRoundRect(ctx, rightCardX, cardY, rightCardW, cardH, 20);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#2563eb";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("SPESIFIKASI PRODUKSI", rightCardX + 24, cardY + 32);

  ctx.fillStyle = "#0f172a";
  ctx.font = "800 19px sans-serif";
  ctx.fillText(`Rompi V-Neck • ${fabric.name}`, rightCardX + 24, cardY + 58);

  const specRows = [
    ["Model & Kerah", "Rompi Reguler • Kerah V-Neck"],
    ["Lapisan Dalam", liningInfo.label],
    ["Konfigurasi Saku", pocketInfo.label],
    [
      "Penutup Depan",
      closureCatalog[activeVar.closure]?.label || "Full Resleting (Zipper)",
    ],
    [
      "Harga Dasar / pcs",
      `${formatRupiah(getVariantBaseUnitPrice(activeVar))} (2XL +10rb, 3XL +20rb)`,
    ],
  ];

  let sy = cardY + 86;
  specRows.forEach(([k, v]) => {
    ctx.fillStyle = "#64748b";
    ctx.font = "600 13px sans-serif";
    ctx.fillText(k, rightCardX + 24, sy);

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 13px sans-serif";
    ctx.fillText(`:  ${v}`, rightCardX + 168, sy);
    sy += 24;
  });

  // Garis pemisah titik bordir/sablon
  ctx.beginPath();
  ctx.moveTo(rightCardX + 24, sy + 2);
  ctx.lineTo(rightCardX + rightCardW - 24, sy + 2);
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.stroke();

  sy += 24;
  ctx.fillStyle = "#2563eb";
  ctx.font = "800 12px sans-serif";
  ctx.fillText(
    `TITIK BORDIR / SABLON (${activePrints.length} TITIK AKTIF)`,
    rightCardX + 24,
    sy,
  );
  sy += 22;

  if (activePrints.length === 0) {
    ctx.fillStyle = "#64748b";
    ctx.font = "600 13px sans-serif";
    ctx.fillText("Polos (Tanpa Bordir / Sablon)", rightCardX + 24, sy);
  } else {
    activePrints.forEach((p) => {
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 13px sans-serif";
      const fileTag = p.hasFile ? " [File Logo Terlampir]" : "";
      ctx.fillText(
        `• ${p.label}: ${p.name} (${p.dim})${fileTag}`,
        rightCardX + 24,
        sy,
      );
      sy += 22;
    });
  }

  // ================= TABEL RINCIAN ORDERAN BAWAH =================
  const tableY = cardY + cardH + 24;
  const tableW = W - 88;
  const tableH = 148 + variantRowCount * 40;

  canvasRoundRect(ctx, 44, tableY, tableW, tableH, 20);
  ctx.fillStyle = "#f8fafc";
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#0f172a";
  ctx.font = "800 16px sans-serif";
  ctx.fillText("Rincian Jumlah Ukuran & Estimasi Biaya", 68, tableY + 34);

  // Header Tabel
  const thY = tableY + 52;
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(68, thY, tableW - 48, 34);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 12px sans-serif";
  ctx.fillText("VARIAN WARNA & PENUTUP", 84, thY + 21);
  ctx.fillText("RINCIAN UKURAN", 400, thY + 21);
  ctx.fillText("QTY", 820, thY + 21);
  ctx.textAlign = "right";
  ctx.fillText("SUBTOTAL ESTIMASI", tableW + 2, thY + 21);
  ctx.textAlign = "left";

  let ry = thY + 34;
  orderVariants.forEach((v, idx) => {
    const vQty = getVariantQty(v);
    const vTotal = calculateVariantTotalPrice(v);
    const closureShort = closureCatalog[v.closure]?.shortLabel || "Resleting";
    const sizeText =
      sizeKeys
        .filter((sz) => (v.quantities[sz] || 0) > 0)
        .map((sz) => `${sz}: ${v.quantities[sz]}`)
        .join("  |  ") || "Belum diisi (Konsultasi)";

    ctx.fillStyle = idx % 2 === 0 ? "#ffffff" : "#f1f5f9";
    ctx.fillRect(68, ry, tableW - 48, 40);

    // Dot warna
    ctx.beginPath();
    ctx.arc(92, ry + 20, 7, 0, Math.PI * 2);
    ctx.fillStyle = v.color.hex;
    ctx.fill();
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 13px sans-serif";
    ctx.fillText(`${v.color.name} (${closureShort})`, 108, ry + 25);

    ctx.fillStyle = "#334155";
    ctx.font = "600 12.5px sans-serif";
    ctx.fillText(sizeText, 400, ry + 25);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 13px sans-serif";
    ctx.fillText(`${vQty} pcs`, 820, ry + 25);

    ctx.textAlign = "right";
    ctx.fillText(vQty > 0 ? formatRupiah(vTotal) : "-", tableW + 2, ry + 25);
    ctx.textAlign = "left";

    ry += 40;
  });

  // Bar Total Akhir di Bawah Tabel
  const totalBarY = ry + 12;
  canvasRoundRect(ctx, 68, totalBarY, tableW - 48, 46, 12);
  ctx.fillStyle = "#eff6ff";
  ctx.fill();
  ctx.strokeStyle = "#93c5fd";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#1e3a8a";
  ctx.font = "800 14px sans-serif";
  ctx.fillText(
    `TOTAL KESELURUHAN ORDER: ${totalAllQty} PCS (${orderVariants.length} VARIAN)`,
    88,
    totalBarY + 28,
  );

  ctx.textAlign = "right";
  ctx.fillStyle = "#1d4ed8";
  ctx.font = "900 18px sans-serif";
  ctx.fillText(
    `ESTIMASI TOTAL: ${formatRupiah(grandTotalPrice)}`,
    tableW + 2,
    totalBarY + 29,
  );
  ctx.textAlign = "left";

  // Footer Dokumen
  ctx.fillStyle = "#64748b";
  ctx.font = "600 12px sans-serif";
  ctx.fillText(
    `Dokumen dibuat otomatis dari halaman Custom Rompi Atensi Konveksi • WhatsApp Official: ${WHATSAPP_DISPLAY}`,
    44,
    H - 22,
  );

  generatedSpecDataUrl = canvas.toDataURL("image/png");
  generatedSpecBlob = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png"),
  );
  return generatedSpecDataUrl;
}

function buildWhatsAppConsultationText() {
  const totalAllQty = getTotalAllVariantsQty();
  const fabric = getSelectedFabric();
  const liningInfo = liningCatalog[selectedLining];
  const pocketInfo = pocketCatalog[selectedPocket];
  const activePrints = getActivePrintSides();

  let grandTotalPrice = 0;
  orderVariants.forEach((v) => {
    grandTotalPrice += calculateVariantTotalPrice(v);
  });

  const variantLines = orderVariants
    .map((v, index) => {
      const vQty = getVariantQty(v);
      const vTotal = calculateVariantTotalPrice(v);
      const closureShort = closureCatalog[v.closure]?.shortLabel || "Resleting";
      const breakdown = sizeKeys
        .filter((sz) => (v.quantities[sz] || 0) > 0)
        .map((sz) => `${sz}: ${v.quantities[sz]}`)
        .join(", ");
      return `${index + 1}. *${v.color.name}* (${closureShort}) — ${vQty} pcs ${
        breakdown ? `(${breakdown})` : "(jumlah menyusul)"
      }${vQty > 0 ? ` = ${formatRupiah(vTotal)}` : ""}`;
    })
    .join("\n");

  const printLines =
    activePrints.length > 0
      ? activePrints
          .map(
            (p) =>
              `- ${p.label}: ${p.name} (${p.dim})${p.hasFile ? " [File Logo Siap]" : ""}`,
          )
          .join("\n")
      : "- Polos (Tanpa Bordir/Sablon)";

  const text =
    `Halo Atensi Konveksi, saya ingin *Konsultasi Desain & Order Rompi Custom* (Gambar Spesifikasi Order terlampir):\n\n` +
    `*1. Spesifikasi Rompi:*\n` +
    `- Model & Kerah: Rompi Reguler • Kerah V-Neck\n` +
    `- Bahan Luar: ${fabric.name}\n` +
    `- Lapisan Dalam: ${liningInfo.label}\n` +
    `- Konfigurasi Saku: ${pocketInfo.label}\n` +
    `- Total Keseluruhan: *${totalAllQty} pcs* (${orderVariants.length} varian)\n` +
    `- Estimasi Biaya: *${formatRupiah(grandTotalPrice)}*\n\n` +
    `*2. Rincian Varian & Ukuran:*\n${variantLines}\n\n` +
    `*3. Titik Bordir / Sablon:*\n${printLines}\n\n` +
    `Mohon bantuannya untuk cek desain dan konfirmasi estimasi produksinya. Terima kasih!`;

  return text;
}

async function openVisualSpecModal() {
  const modal = document.getElementById("visual-spec-modal");
  const imgEl = document.getElementById("spec-card-preview-img");
  if (!modal || !imgEl) return;

  const dataUrl = await generateOrderSpecImage();
  imgEl.src = dataUrl;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  refreshIcons();
}

function closeVisualSpecModal() {
  const modal = document.getElementById("visual-spec-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function downloadSpecPNG() {
  if (!generatedSpecDataUrl) return;
  const link = document.createElement("a");
  link.download = `Spesifikasi-Order-Rompi-Atensi-${Date.now()}.png`;
  link.href = generatedSpecDataUrl;
  link.click();
}

function printSpecPDF() {
  if (!generatedSpecDataUrl) return;
  const win = window.open("", "_blank");
  if (!win) {
    alert(
      "Popup diblokir browser. Silakan izinkan popup untuk mencetak / menyimpan PDF.",
    );
    return;
  }
  win.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Spesifikasi Order Rompi - Atensi Konveksi</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body {
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #ffffff;
          }
          img {
            max-width: 100%;
            max-height: 95vh;
            height: auto;
            display: block;
          }
        </style>
      </head>
      <body>
        <img src="${generatedSpecDataUrl}" onload="window.print(); setTimeout(() => window.close(), 400);" />
      </body>
    </html>
  `);
  win.document.close();
}

async function shareOrSendVisualToWA() {
  const waText = buildWhatsAppConsultationText();
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

  // 1. Coba Web Share API (Smartphone Android/iOS langsung lampirkan gambar ke WhatsApp)
  if (generatedSpecBlob && navigator.canShare && navigator.share) {
    try {
      const file = new File(
        [generatedSpecBlob],
        "Spesifikasi-Order-Rompi-Atensi.png",
        { type: "image/png" },
      );
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Spesifikasi Order Rompi - Atensi Konveksi",
          text: waText,
        });
        return;
      }
    } catch (err) {
      // Lanjut ke fallback desktop jika dibatalkan atau tidak didukung
    }
  }

  // 2. Fallback Desktop: Salin gambar ke clipboard + download otomatis lalu buka WhatsApp Web
  if (
    generatedSpecBlob &&
    navigator.clipboard &&
    typeof ClipboardItem !== "undefined"
  ) {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": generatedSpecBlob }),
      ]);
    } catch (e) {
      // Abaikan jika browser membatasi clipboard otomatis
    }
  }

  downloadSpecPNG();
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

// ================= FILTER WARNA & INITIALIZATION =================
function initFilterButtons() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const isAct = b.dataset.filter === activeFilter;
        b.className = isAct
          ? "filter-btn px-3 py-1.5 rounded-full text-xs font-bold bg-[#eff6ff] text-[#1d4ed8] border-2 border-[#2563eb] cursor-pointer"
          : "filter-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-[#f1f2ee] text-zinc-700 border border-transparent hover:bg-[#e4e5e0] cursor-pointer";
      });
      renderPalette();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initFilterButtons();
  renderPriceListTable();
  updateRompiColors(selectedColor.hex);
  updateRompiGeometry();
  renderPalette();
  renderDesignSlots();
  updateSideTabSubtitles();
  renderPrintOptions();
  updatePrintSummaryBar();
  renderSizeChart();
  renderVariantManager();
  renderQtyControls();
  renderFoldedStacks(false);
  updateOrderTotalsAndWA();
  updateMobileFloatingStage();
  refreshIcons();
});
