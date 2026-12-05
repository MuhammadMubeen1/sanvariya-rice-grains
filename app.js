/* ==========================================================================
   Sanvariya Rice Grains — Interactive Client Demo Logic
   ========================================================================== */

const RICE_CATALOG = [
  {
    id: '1121-steam',
    name: '1121 Steam Basmati Rice',
    category: '1121',
    badge: 'Flagship Export Grade',
    grade: '8.35 mm+',
    image: 'assets/rice-varieties.jpg',
    imagePos: '50% 52%',
    shortDesc:
      'Extra-long slender ivory grains steamed gently in the husk to preserve natural aroma, non-sticky separation, and remarkable cooking elongation.',
    specs: {
      avgLength: '8.35 mm',
      cookedLength: '20.5 mm',
      elongationRatio: '2.45x',
      moisture: '12.0% Max',
      broken: 'Under 1.0%',
      purity: '99.9% Sortex Clean',
      aging: '18 – 24 Months',
      aroma: 'Rich Natural Basmati',
      packaging: '5 kg, 10 kg, 25 kg, 50 kg PP / BOPP / Jute'
    }
  },
  {
    id: '1121-golden-sella',
    name: '1121 Golden Sella Basmati',
    category: 'sella',
    badge: 'HORECA & Gulf Favorite',
    grade: '8.30 mm+',
    image: 'assets/rice-varieties.jpg',
    imagePos: '88% 58%',
    shortDesc:
      'Parboiled in golden paddy husk to lock nutrients and impart an amber hue. Holds shape through high-volume biryani and pilaf service.',
    specs: {
      avgLength: '8.30 mm',
      cookedLength: '20.0 mm',
      elongationRatio: '2.40x',
      moisture: '12.2% Max',
      broken: 'Under 1.0%',
      purity: '99.9% Sortex Clean',
      aging: '14 – 18 Months',
      aroma: 'Warm Roasted Basmati',
      packaging: '5 kg, 20 kg, 25 kg, 50 kg Export BOPP / Jute'
    }
  },
  {
    id: '1121-white-sella',
    name: '1121 Creamy White Sella',
    category: 'sella',
    badge: 'Silky Parboiled',
    grade: '8.30 mm+',
    image: 'assets/rice-varieties.jpg',
    imagePos: '14% 40%',
    shortDesc:
      'Clean parboiled extra-long Basmati with a pearly cream finish, superior grain strength, and zero clumping for fine catering.',
    specs: {
      avgLength: '8.30 mm',
      cookedLength: '19.8 mm',
      elongationRatio: '2.38x',
      moisture: '12.0% Max',
      broken: 'Under 1.0%',
      purity: '99.9% Sortex Clean',
      aging: '12 – 18 Months',
      aroma: 'Delicate Classic Basmati',
      packaging: '5 kg, 10 kg, 25 kg, 50 kg PP / BOPP'
    }
  },
  {
    id: '1718-steam',
    name: '1718 Steam Basmati Rice',
    category: '1718',
    badge: 'High Value Export',
    grade: '8.20 mm+',
    image: 'assets/culinary-table.jpg',
    shortDesc:
      'Improved Pusa 1718 lineage delivering exceptional aroma, consistent grain geometry, and high volume yield for retail and foodservice.',
    specs: {
      avgLength: '8.20 mm',
      cookedLength: '19.2 mm',
      elongationRatio: '2.34x',
      moisture: '12.3% Max',
      broken: 'Under 1.5%',
      purity: '99.8% Sortex Clean',
      aging: '12 – 18 Months',
      aroma: 'Sweet Authentic Basmati',
      packaging: '5 kg, 10 kg, 25 kg, 50 kg Custom OEM'
    }
  },
  {
    id: '1509-steam',
    name: '1509 Steam Basmati Rice',
    category: 'sella',
    badge: 'Everyday Premium',
    grade: '8.05 mm+',
    image: 'assets/rice-varieties.jpg',
    shortDesc:
      'Lightweight, quick-cooking slender Basmati favored by modern retail chains and household brands seeking dependable elongation at scale.',
    specs: {
      avgLength: '8.05 mm',
      cookedLength: '18.2 mm',
      elongationRatio: '2.26x',
      moisture: '12.4% Max',
      broken: 'Under 1.5%',
      purity: '99.8% Sortex Clean',
      aging: '12 Months',
      aroma: 'Fresh Mild Basmati',
      packaging: '1 kg, 5 kg, 10 kg, 25 kg, 50 kg'
    }
  },
  {
    id: 'non-basmati-pr11',
    name: 'PR-11 / Parmal & Non-Basmati',
    category: 'non-basmati',
    badge: 'Bulk Domestic & Export',
    grade: '6.80 mm+',
    image: 'assets/milling-facility.jpg',
    shortDesc:
      'Uniformly polished non-basmati and parboiled grains engineered for wholesale distribution, institutional kitchens, and bulk commodity supply.',
    specs: {
      avgLength: '6.80 mm',
      cookedLength: '12.8 mm',
      elongationRatio: '1.88x',
      moisture: '13.0% Max',
      broken: 'Under 2.0% / 5% Grade Options',
      purity: '99.5% Sortex Clean',
      aging: 'Seasoned Stock',
      aroma: 'Clean Neutral Grain',
      packaging: '25 kg, 50 kg PP / Jumbo Bulk Bags'
    }
  }
];

const MILLING_STAGES = [
  {
    step: '01',
    title: 'Direct Heartland Procurement',
    brief: 'Kaithal & Karnal belt sourcing',
    tag: 'Stage 01 • Farm Traceability',
    image: 'assets/hero-paddy.jpg',
    description:
      'Paddy is sourced directly from trusted growers across Kaithal and Haryana’s prime Basmati belt. Every incoming lot undergoes moisture, aroma, and admixture screening before entering our facility.',
    kpis: [
      { value: '14–16%', label: 'Arrival Paddy Moisture' },
      { value: '100%', label: 'Lot Traceability' },
      { value: '4 KM', label: 'Chandana Rd Mill Hub' }
    ]
  },
  {
    step: '02',
    title: 'Multi-Stage Pre-Cleaning & Destoning',
    brief: 'Vibro-sieves & magnetic separation',
    tag: 'Stage 02 • Zero Impurity Intake',
    image: 'assets/milling-facility.jpg',
    description:
      'High-capacity vibro-cleaners, aspirators, and precision gravity destoners eliminate dust, chaff, stones, and ferrous particles before controlled paddy steaming or drying begins.',
    kpis: [
      { value: '99.9%', label: 'Foreign Matter Removal' },
      { value: 'Closed', label: 'Automated Intake Silos' },
      { value: '0%', label: 'Manual Contact' }
    ]
  },
  {
    step: '03',
    title: 'Precision Dehusking & Silky Polishing',
    brief: 'Rubber-roll shellers & mist polishers',
    tag: 'Stage 03 • Gentle Grain Care',
    image: 'assets/rice-varieties.jpg',
    description:
      'Low-pressure pneumatic rubber-roll hullers gently remove outer husks without stressing the slender endosperm, followed by multi-pass abrasive whitening and silky water-mist polishing.',
    kpis: [
      { value: '< 1.0%', label: 'Broken Target (1121)' },
      { value: 'Silky', label: 'Pearly Endosperm Finish' },
      { value: 'Intact', label: 'Natural Aroma Oils' }
    ]
  },
  {
    step: '04',
    title: 'RGB Optical Color Sorting',
    brief: 'High-speed camera defect ejection',
    tag: 'Stage 04 • Sortex Precision',
    image: 'assets/milling-facility.jpg',
    description:
      'Multi-chute high-resolution optical RGB and infrared color sorters inspect every single grain in mid-air, ejecting chalky, yellow, spotted, or immature kernels with microsecond air jets.',
    kpis: [
      { value: '99.9%', label: 'Color Purity' },
      { value: 'RGB+IR', label: 'Dual-Spectrum Sensors' },
      { value: 'Batch QA', label: 'Hourly Lab Sampling' }
    ]
  },
  {
    step: '05',
    title: 'Length Grading & Aging Calibration',
    brief: 'Tri-cylinder length sorters & moisture lock',
    tag: 'Stage 05 • Uniform Elongation',
    image: 'assets/culinary-table.jpg',
    description:
      'Indented length graders separate full grains from tips and brokens with sub-millimeter accuracy, while temperature-monitored silos age the milled rice to unlock maximum post-cooking elongation.',
    kpis: [
      { value: '8.35 mm', label: '1121 Raw Average' },
      { value: '≤ 12.5%', label: 'Export Moisture Lock' },
      { value: '2.45x', label: 'Cooking Elongation' }
    ]
  },
  {
    step: '06',
    title: 'Hygienic Packaging & Container Dispatch',
    brief: 'Retail pouches, BOPP & export jute bags',
    tag: 'Stage 06 • Export-Ready Dispatch',
    image: 'assets/milling-facility.jpg',
    description:
      'Final lab-certified lots pass through metal detectors and automated weighing/stitching lines into food-grade laminated pouches, BOPP sacks, or custom private-label export bags.',
    kpis: [
      { value: '1–50 kg', label: 'Flexible Bag Formats' },
      { value: 'OEM', label: 'Private Label Ready' },
      { value: 'COA', label: 'Batch Lab Certificate' }
    ]
  }
];

const PACKAGING_OPTIONS = [
  {
    id: 'retail-pouch',
    size: '1 – 5 kg',
    name: 'Retail Laminated & Zipper Pouch',
    desc: 'Stand-up matte or glossy retail packs with handle/zipper for supermarkets.',
    fcl20: '22 – 23 MT',
    fcl40: '26 – 27 MT',
    moq: '5 MT / SKU',
    material: 'Food-Grade PET/PE Laminate'
  },
  {
    id: 'bopp-25',
    size: '10 – 25 kg',
    name: 'BOPP Printed Export Bag',
    desc: 'High-strength woven polypropylene with vibrant multi-color branding.',
    fcl20: '24 – 25 MT',
    fcl40: '27 – 28 MT',
    moq: '10 MT / Brand',
    material: 'Laminated BOPP Woven Sack'
  },
  {
    id: 'jute-classic',
    size: '20 – 40 kg',
    name: 'Heritage Jute & Cotton Bag',
    desc: 'Breathable natural burlap/cotton sacks preferred for traditional export markets.',
    fcl20: '23 – 24 MT',
    fcl40: '26 – 27 MT',
    moq: '12 MT / Lot',
    material: 'Export-Grade Jute / Canvas'
  },
  {
    id: 'bulk-50',
    size: '50 kg / Jumbo',
    name: 'Wholesale PP & Container Bulk',
    desc: 'Cost-optimized wholesale sacks and 1 MT FIBC jumbo bags for distributors.',
    fcl20: '25 MT',
    fcl40: '28 MT',
    moq: '1×20ft FCL',
    material: 'Heavy-Duty Virgin PP'
  }
];

// State
const state = {
  activeCategory: 'all',
  searchQuery: '',
  activeStage: 0,
  selectedPack: 'bopp-25',
  inquiryList: ['1121 Steam Basmati Rice']
};

// DOM References
const productGridEl = document.getElementById('productGrid');
const searchInputEl = document.getElementById('catalogSearchInput');
const filterTabsEl = document.getElementById('filterTabs');
const processStepsEl = document.getElementById('processSteps');
const processStageCardEl = document.getElementById('processStageCard');
const labVarietySelectEl = document.getElementById('labVarietySelect');
const packGridEl = document.getElementById('packagingGrid');
const inquiryCountEl = document.getElementById('headerInquiryCount');
const selectedChipsEl = document.getElementById('selectedVarietiesChips');
const modalBackdropEl = document.getElementById('specModalBackdrop');
const modalContentEl = document.getElementById('specModalContent');

/* ==========================================================================
   Render Product Catalog
   ========================================================================== */

function renderCatalog() {
  const query = state.searchQuery.trim().toLowerCase();
  const filtered = RICE_CATALOG.filter((item) => {
    const matchesCat = state.activeCategory === 'all' || item.category === state.activeCategory;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.shortDesc.toLowerCase().includes(query) ||
      item.badge.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    productGridEl.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding: 48px 20px; background: #fff; border-radius: 18px; border: 1px solid rgba(0,0,0,0.08);">
        <p style="font-family: var(--font-serif); font-size: 1.35rem; color: var(--forest-900); margin-bottom: 8px;">No matching rice varieties found</p>
        <p style="color: var(--ink-500); margin-bottom: 18px;">Try clearing your search or selecting "All Varieties".</p>
        <button class="btn btn--forest btn--sm" id="resetCatalogBtn">Reset Filters</button>
      </div>
    `;
    document.getElementById('resetCatalogBtn')?.addEventListener('click', () => {
      state.activeCategory = 'all';
      state.searchQuery = '';
      searchInputEl.value = '';
      updateFilterTabsUI();
      renderCatalog();
    });
    return;
  }

  productGridEl.innerHTML = filtered
    .map((item) => {
      const inQuote = state.inquiryList.includes(item.name);
      return `
        <article class="product-card reveal is-visible">
          <div class="product-card__media">
            <img src="${item.image}" alt="${item.name}" style="--img-pos: ${item.imagePos || 'center center'};" loading="lazy" />
            <span class="product-card__badge">${item.badge}</span>
            <span class="product-card__grade">${item.grade}</span>
          </div>
          <div class="product-card__body">
            <span class="product-card__category">${item.category.toUpperCase()} SERIES</span>
            <h3 class="product-card__title">${item.name}</h3>
            <p class="product-card__desc">${item.shortDesc}</p>
            <div class="spec-mini-grid">
              <div>
                <div class="spec-mini__label">Raw Length</div>
                <div class="spec-mini__value">${item.specs.avgLength}</div>
              </div>
              <div>
                <div class="spec-mini__label">Moisture</div>
                <div class="spec-mini__value">${item.specs.moisture}</div>
              </div>
              <div>
                <div class="spec-mini__label">Purity</div>
                <div class="spec-mini__value">99.9%</div>
              </div>
            </div>
            <div class="product-card__footer">
              <button class="btn btn--outline-forest btn--sm" data-spec-id="${item.id}">
                Spec Sheet
              </button>
              <button class="btn ${inQuote ? 'btn--forest' : 'btn--gold'} btn--sm" data-quote-name="${item.name}">
                ${inQuote ? '✓ Added' : '+ Add to Quote'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  // Bind buttons inside cards
  productGridEl.querySelectorAll('[data-spec-id]').forEach((btn) => {
    btn.addEventListener('click', () => openSpecModal(btn.dataset.specId));
  });

  productGridEl.querySelectorAll('[data-quote-name]').forEach((btn) => {
    btn.addEventListener('click', () => toggleInquiryItem(btn.dataset.quoteName));
  });
}

function updateFilterTabsUI() {
  filterTabsEl.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.category === state.activeCategory);
  });
}

/* ==========================================================================
   Render Milling Process Interactive Stepper
   ========================================================================== */

function renderProcess() {
  processStepsEl.innerHTML = MILLING_STAGES.map(
    (s, idx) => `
      <button class="process-step-btn ${idx === state.activeStage ? 'is-active' : ''}" data-stage-idx="${idx}" type="button">
        <span class="process-step-num">${s.step}</span>
        <div>
          <div class="process-step-title">${s.title}</div>
          <div class="process-step-brief">${s.brief}</div>
        </div>
      </button>
    `
  ).join('');

  const current = MILLING_STAGES[state.activeStage];
  processStageCardEl.innerHTML = `
    <div class="process-stage-media">
      <img src="${current.image}" alt="${current.title}" />
      <span class="process-stage-tag">${current.tag}</span>
    </div>
    <div class="process-stage-body">
      <h3 class="process-stage-heading">${current.title}</h3>
      <p class="process-stage-desc">${current.description}</p>
      <div class="process-kpis">
        ${current.kpis
          .map(
            (k) => `
          <div class="process-kpi">
            <div class="process-kpi__val">${k.value}</div>
            <div class="process-kpi__lbl">${k.label}</div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  processStepsEl.querySelectorAll('.process-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeStage = Number(btn.dataset.stageIdx);
      renderProcess();
    });
  });
}

/* ==========================================================================
   Quality Lab Elongation Simulator
   ========================================================================== */

function renderLabInspector() {
  if (!labVarietySelectEl) return;
  labVarietySelectEl.innerHTML = RICE_CATALOG.map(
    (item) => `<option value="${item.id}">${item.name}</option>`
  ).join('');

  const updateLab = () => {
    const selected = RICE_CATALOG.find((r) => r.id === labVarietySelectEl.value) || RICE_CATALOG[0];
    const rawNum = parseFloat(selected.specs.avgLength);
    const cookedNum = parseFloat(selected.specs.cookedLength);
    const rawPct = Math.min(100, (rawNum / 22) * 100);
    const cookedPct = Math.min(100, (cookedNum / 22) * 100);

    document.getElementById('labRawVal').textContent = selected.specs.avgLength;
    document.getElementById('labCookedVal').textContent = `${selected.specs.cookedLength} (${selected.specs.elongationRatio})`;
    document.getElementById('labRawBar').style.width = `${rawPct}%`;
    document.getElementById('labCookedBar').style.width = `${cookedPct}%`;

    document.getElementById('labMoisture').textContent = selected.specs.moisture;
    document.getElementById('labBroken').textContent = selected.specs.broken;
    document.getElementById('labAging').textContent = selected.specs.aging;
    document.getElementById('labAroma').textContent = selected.specs.aroma;
  };

  labVarietySelectEl.addEventListener('change', updateLab);
  updateLab();
}

/* ==========================================================================
   Packaging Configurator
   ========================================================================== */

function renderPackaging() {
  packGridEl.innerHTML = PACKAGING_OPTIONS.map(
    (p) => `
      <button class="pack-card ${p.id === state.selectedPack ? 'is-selected' : ''}" data-pack-id="${p.id}" type="button">
        <div class="pack-card__size">${p.size}</div>
        <div class="pack-card__name">${p.name}</div>
        <p class="pack-card__desc">${p.desc}</p>
      </button>
    `
  ).join('');

  const activePack = PACKAGING_OPTIONS.find((p) => p.id === state.selectedPack) || PACKAGING_OPTIONS[0];
  document.getElementById('packMaterialVal').textContent = activePack.material;
  document.getElementById('packFcl20Val').textContent = activePack.fcl20;
  document.getElementById('packFcl40Val').textContent = activePack.fcl40;
  document.getElementById('packMoqVal').textContent = activePack.moq;

  packGridEl.querySelectorAll('.pack-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.selectedPack = card.dataset.packId;
      renderPackaging();
    });
  });
}

/* ==========================================================================
   Inquiry Cart & Spec Modal
   ========================================================================== */

function toggleInquiryItem(name) {
  const exists = state.inquiryList.includes(name);
  if (exists) {
    state.inquiryList = state.inquiryList.filter((i) => i !== name);
  } else {
    state.inquiryList.push(name);
  }
  syncInquiryUI();
  renderCatalog();
}

function syncInquiryUI() {
  inquiryCountEl.textContent = state.inquiryList.length;
  if (state.inquiryList.length === 0) {
    selectedChipsEl.innerHTML = `<span style="color: var(--ink-500); font-size: 0.84rem;">No varieties added yet — click "+ Add to Quote" on any rice variety above.</span>`;
    return;
  }
  selectedChipsEl.innerHTML = state.inquiryList
    .map(
      (name) => `
      <span class="chip">
        ${name}
        <button type="button" aria-label="Remove ${name}" data-remove-chip="${name}">&times;</button>
      </span>
    `
    )
    .join('');

  selectedChipsEl.querySelectorAll('[data-remove-chip]').forEach((btn) => {
    btn.addEventListener('click', () => toggleInquiryItem(btn.dataset.removeChip));
  });
}

function openSpecModal(id) {
  const item = RICE_CATALOG.find((r) => r.id === id);
  if (!item) return;

  modalContentEl.innerHTML = `
    <span class="eyebrow">${item.badge}</span>
    <h3 class="section-heading" style="font-size: 1.85rem; margin-bottom: 10px;">${item.name}</h3>
    <p style="color: var(--ink-500); font-size: 0.95rem;">${item.shortDesc}</p>
    <table class="modal-specs-table">
      <tbody>
        <tr><th>Average Grain Length (Raw)</th><td>${item.specs.avgLength}</td></tr>
        <tr><th>Cooked Grain Length</th><td>${item.specs.cookedLength} (${item.specs.elongationRatio} elongation)</td></tr>
        <tr><th>Moisture Content</th><td>${item.specs.moisture}</td></tr>
        <tr><th>Broken Grains</th><td>${item.specs.broken}</td></tr>
        <tr><th>Sorting & Purity</th><td>${item.specs.purity}</td></tr>
        <tr><th>Paddy / Silo Aging</th><td>${item.specs.aging}</td></tr>
        <tr><th>Aroma Profile</th><td>${item.specs.aroma}</td></tr>
        <tr><th>Standard Packaging</th><td>${item.specs.packaging}</td></tr>
      </tbody>
    </table>
    <div style="display:flex; gap:12px; flex-wrap:wrap;">
      <button class="btn btn--gold" id="modalAddQuoteBtn">Request Sample & Pricing for This Grade</button>
      <button class="btn btn--outline-forest" id="modalCloseSecondary">Close</button>
    </div>
  `;

  modalBackdropEl.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  document.getElementById('modalAddQuoteBtn').addEventListener('click', () => {
    if (!state.inquiryList.includes(item.name)) {
      state.inquiryList.push(item.name);
      syncInquiryUI();
      renderCatalog();
    }
    closeSpecModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('modalCloseSecondary').addEventListener('click', closeSpecModal);
}

function closeSpecModal() {
  modalBackdropEl.classList.remove('is-open');
  document.body.style.overflow = '';
}

/* ==========================================================================
   Navigation, Scroll Effects & RFQ Submission
   ========================================================================== */

function initNavigationAndScroll() {
  const header = document.getElementById('siteHeader');
  const drawer = document.getElementById('mobileDrawer');
  const openDrawerBtn = document.getElementById('openNavBtn');
  const closeDrawerBtn = document.getElementById('closeNavBtn');
  const drawerBackdrop = document.getElementById('mobileDrawerBackdrop');

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  openDrawerBtn?.addEventListener('click', () => {
    drawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
  closeDrawerBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  });

  // Intersection Observer for subtle fade-in reveals + scrollspy active nav
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));

  // Failsafe reveal so no section remains hidden on fast jump-scrolls or older browsers
  setTimeout(() => {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        el.classList.add('is-visible');
      }
    });
  }, 600);

  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['about', 'catalog', 'process', 'quality-lab', 'packaging', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;
    let currentId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  });
}

function initRFQForm() {
  const form = document.getElementById('rfqForm');
  const confirmation = document.getElementById('rfqConfirmation');
  const whatsappBtn = document.getElementById('whatsappQuoteBtn');

  const buildSummaryText = () => {
    const name = document.getElementById('buyerName').value || 'Prospective Buyer';
    const company = document.getElementById('buyerCompany').value || 'N/A';
    const destination = document.getElementById('buyerDestination').value || 'Domestic / Export';
    const volume = document.getElementById('buyerVolume').value;
    const varieties = state.inquiryList.length ? state.inquiryList.join(', ') : 'General Basmati Catalog';
    const pack = PACKAGING_OPTIONS.find((p) => p.id === state.selectedPack)?.name || 'Standard Export Bag';

    return `Hello Sanvariya Rice Grains, I would like a quote/sample.\nName: ${name}\nCompany: ${company}\nDestination: ${destination}\nVolume: ${volume}\nPackaging: ${pack}\nVarieties: ${varieties}`;
  };

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const refId = `SRG-${Math.floor(100000 + Math.random() * 900000)}`;
    const varieties = state.inquiryList.length ? state.inquiryList.join(', ') : 'Full Product Line';
    confirmation.innerHTML = `
      <strong>Trade Inquiry Logged (${refId})</strong><br/>
      Thank you! Your inquiry for <strong>${varieties}</strong> has been prepared for Sanvariya Rice Grains Pvt. Ltd. (Kaithal, Haryana). Our export & wholesale desk responds within 1 business day on <strong>+91 74948 44966</strong>.
    `;
    confirmation.classList.add('is-visible');
  });

  whatsappBtn?.addEventListener('click', () => {
    const encoded = encodeURIComponent(buildSummaryText());
    window.open(`https://wa.me/917494844966?text=${encoded}`, '_blank', 'noopener');
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  filterTabsEl?.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeCategory = tab.dataset.category;
      updateFilterTabsUI();
      renderCatalog();
    });
  });

  searchInputEl?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById('specModalClose')?.addEventListener('click', closeSpecModal);
  modalBackdropEl?.addEventListener('click', (e) => {
    if (e.target === modalBackdropEl) closeSpecModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdropEl.classList.contains('is-open')) {
      closeSpecModal();
    }
  });

  renderCatalog();
  renderProcess();
  renderLabInspector();
  renderPackaging();
  syncInquiryUI();
  initNavigationAndScroll();
  initRFQForm();
});
