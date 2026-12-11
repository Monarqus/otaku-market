// =================================================================
// OTAKU MARKET — SCRIPT PRINCIPAL DE LA PAGE D'ACCUEIL
// =================================================================

let currentFilters = {
  countryCode: localStorage.getItem('otaku_country') || 'ALL',
  category: 'ALL',
  search: ''
};

let allLoadedProducts = [];

// Initialise le sélecteur de pays dans l'en-tête
function initCountrySelector() {
  const select = document.getElementById('countrySelect');
  if (!select || typeof COUNTRIES_DATA === 'undefined') return;

  select.innerHTML = COUNTRIES_DATA.map((c) => {
    const label = c.code === 'ALL' ? `${c.flag} ${t('no_products') ? 'Tous les pays' : c.name}` : `${c.flag} ${escapeHtml(c.name)}`;
    return `<option value="${escapeHtml(c.code)}">${label}</option>`;
  }).join('');

  select.value = currentFilters.countryCode;

  select.addEventListener('change', async (e) => {
    currentFilters.countryCode = e.target.value;
    localStorage.setItem('otaku_country', currentFilters.countryCode);
    await refreshHomeProducts();
  });
}

// Initialise le sélecteur de langue dans l'en-tête
function initLanguageSelector() {
  const select = document.getElementById('langSelect');
  if (!select) return;

  select.value = getCurrentLang();

  select.addEventListener('change', (e) => {
    setLanguage(e.target.value);
    renderHomeSections();
  });
}

// Affiche les puces de catégories
async function loadAndRenderCategories() {
  const container = document.getElementById('categoriesContainer');
  if (!container) return;

  let categories = await fetchCategories();

  // Secours si la table categories est vide ou inaccessible
  if (!categories || categories.length === 0) {
    categories = [
      { name: 'Figurines', slug: 'figurines', icon: '🗿' },
      { name: 'Posters / Affiches', slug: 'posters', icon: '🖼️' },
      { name: 'T-Shirts / Hoodies', slug: 'vetements', icon: '👕' },
      { name: 'Mangas / Light Novels', slug: 'mangas', icon: '📚' },
      { name: 'Accessoires', slug: 'accessoires', icon: '💍' },
      { name: 'Cosplay', slug: 'cosplay', icon: '🎭' },
      { name: 'Jeux vidéo', slug: 'jeux-video', icon: '🎮' },
      { name: 'Cartes à collectionner', slug: 'cartes', icon: '🃏' },
      { name: 'Décoration Otaku', slug: 'decoration', icon: '🏮' },
      { name: 'Collections rares', slug: 'collections-rares', icon: '💎' }
    ];
  }

  const allChip = `
    <button type="button" class="category-chip ${currentFilters.category === 'ALL' ? 'active' : ''}" data-category="ALL">
      <span>⚡</span><span>Tout</span>
    </button>
  `;

  const chipsHtml = categories
    .map((cat) => {
      const value = cat.slug || cat.name;
      const isActive = currentFilters.category === value ? 'active' : '';
      return `
        <button type="button" class="category-chip ${isActive}" data-category="${escapeHtml(value)}">
          <span>${escapeHtml(cat.icon || '✨')}</span>
          <span>${escapeHtml(cat.name)}</span>
        </button>
      `;
    })
    .join('');

  container.innerHTML = allChip + chipsHtml;

  container.querySelectorAll('.category-chip').forEach((btn) => {
    btn.addEventListener('click', async () => {
      currentFilters.category = btn.getAttribute('data-category');
      await loadAndRenderCategories();
      await refreshHomeProducts();
    });
  });
}

// Répartit les produits chargés dans les différentes sections de l'accueil
function renderHomeSections() {
  const recentList = allLoadedProducts.slice(0, 8);
  const popularList = [...allLoadedProducts].slice(0, 8);

  const newItems = allLoadedProducts.filter((p) => {
    const cond = (p.condition || '').toLowerCase();
    return cond === 'neuf' || cond === 'new';
  });

  const usedItems = allLoadedProducts.filter((p) => {
    const cond = (p.condition || '').toLowerCase();
    return cond === 'occasion' || cond === 'used';
  });

  renderProductsGrid('recentProductsGrid', recentList);
  renderProductsGrid('popularProductsGrid', popularList);
  renderProductsGrid('newProductsGrid', newItems);
  renderProductsGrid('usedProductsGrid', usedItems);
}

// Recharge les produits depuis Supabase et met à jour l'écran
async function refreshHomeProducts() {
  allLoadedProducts = await fetchProducts(currentFilters);
  renderHomeSections();
}

// Gère la barre de recherche
function initSearchBar() {
  const form = document.getElementById('searchForm');
  const input = document.getElementById('searchInput');
  if (!form || !input) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    currentFilters.search = input.value.trim();
    await refreshHomeProducts();
  });

  input.addEventListener('input', async () => {
    currentFilters.search = input.value.trim();
    await refreshHomeProducts();
  });
}

// =================================================================
// CYCLE D'ÉVEIL DES YEUX DE POUVOIR (ROTATION + CHANGEMENT)
// =================================================================
(function initPowerEyeCycle() {
  const spinLayer = document.getElementById('eyeSpinLayer');
  const stageLabel = document.getElementById('eyeStageLabel');
  const svgRoot = document.getElementById('powerEyeSvg');
  const corePupil = document.getElementById('eyeCorePupil');

  if (!spinLayer || !stageLabel || !svgRoot || !corePupil) return;

  function makeTomoe(angleDeg, radius = 23) {
    return `
      <g transform="rotate(${angleDeg} 50 50) translate(50 ${50 - radius})">
        <circle cx="0" cy="0" r="5.2" fill="#09050F" />
        <path d="M -2.5 -4.2 C 3.5 -7.5, 8.5 -2.5, 4.2 3.5 C 2.2 1.2, 1.5 -1.5, -2.5 -4.2 Z" fill="#09050F" />
      </g>
    `;
  }

  const eyeStages = [
    {
      label: '1 TOMOE • SHARINGAN',
      color: '#FF5C7C',
      stroke: '#FF2A55',
      pupilFill: '#09050F',
      svg: makeTomoe(0, 23)
    },
    {
      label: '2 TOMOES • SHARINGAN',
      color: '#FF4D6D',
      stroke: '#FF1E56',
      pupilFill: '#09050F',
      svg: makeTomoe(0, 23) + makeTomoe(180, 23)
    },
    {
      label: '3 TOMOES • FULL EYE',
      color: '#FF3366',
      stroke: '#FF0044',
      pupilFill: '#09050F',
      svg: makeTomoe(0, 23) + makeTomoe(120, 23) + makeTomoe(240, 23)
    },
    {
      label: 'MANGÉKYŌ • ÉCLIPSE',
      color: '#FF758F',
      stroke: '#E11D48',
      pupilFill: '#09050F',
      svg: `
        <path d="M50 14 L57 42 L84 32 L64 50 L84 68 L57 58 L50 86 L43 58 L16 68 L36 50 L16 32 L43 42 Z"
              fill="#09050F" opacity="0.92" />
      `
    },
    {
      label: 'MONARCH • ABYSS EYE',
      color: '#C084FC',
      stroke: '#A855F7',
      pupilFill: '#09050F',
      svg: `
        <polygon points="50,15 58,42 85,50 58,58 50,85 42,58 15,50 42,42"
                 fill="none" stroke="#E9D5FF" stroke-width="2.2" />
        <circle cx="50" cy="22" r="4" fill="#E9D5FF" />
        <circle cx="78" cy="50" r="4" fill="#E9D5FF" />
        <circle cx="50" cy="78" r="4" fill="#E9D5FF" />
        <circle cx="22" cy="50" r="4" fill="#E9D5FF" />
      `
    }
  ];

  let stageIndex = 0;

  function renderStage() {
    const stage = eyeStages[stageIndex];
    spinLayer.innerHTML = stage.svg;
    stageLabel.textContent = stage.label;
    stageLabel.style.color = stage.color;
    corePupil.setAttribute('fill', stage.pupilFill);

    const outerCircle = svgRoot.querySelector('circle');
    if (outerCircle) {
      outerCircle.setAttribute('stroke', stage.stroke);
    }

    stageIndex = (stageIndex + 1) % eyeStages.length;
  }

  renderStage();
  setInterval(renderStage, 1400);
})();

// Point d'entrée de la page d'accueil
document.addEventListener('DOMContentLoaded', async () => {
  initLanguageSelector();
  initCountrySelector();
  initSearchBar();
  applyTranslations();
  await loadAndRenderCategories();
  await refreshHomeProducts();
});
