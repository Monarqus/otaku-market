// =================================================================
// OTAKU MARKET — CHARGEMENT ET AFFICHAGE DES PRODUITS
// =================================================================

function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Formate le prix en conservant toujours le prix original du vendeur
function formatProductPrice(product) {
  const amount =
    product.price_amount !== null && product.price_amount !== undefined
      ? Number(product.price_amount)
      : Number(product.price_cdf || 0);

  const currency = product.currency_code || 'CDF';

  if (Number.isNaN(amount)) return `0 ${currency}`;

  return `${amount.toLocaleString()} ${escapeHtml(currency)}`;
}

// Formate l'état de l'article selon la langue active
function formatCondition(condition) {
  if (!condition) return '';
  const lower = String(condition).toLowerCase();
  if (lower === 'neuf' || lower === 'new') return t('condition_new');
  if (lower === 'occasion' || lower === 'used') return t('condition_used');
  return escapeHtml(condition);
}

// Récupère les catégories actives depuis Supabase
async function fetchCategories() {
  if (!supabaseClient) return [];

  const { data, error } = await supabaseClient
    .from('categories')
    .select('id, name, slug, icon, is_active')
    .eq('is_active', true)
    .order('name', { ascending: true });

  if (error) {
    console.error('Erreur chargement catégories:', error.message);
    return [];
  }

  return data || [];
}

// Récupère les produits depuis Supabase avec filtres optionnels
async function fetchProducts(filters = {}) {
  if (!supabaseClient) return [];

  let query = supabaseClient
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (filters.countryCode && filters.countryCode !== 'ALL') {
    query = query.eq('country_code', filters.countryCode);
  }

  if (filters.category && filters.category !== 'ALL') {
    query = query.eq('category', filters.category);
  }

  if (filters.condition && filters.condition !== 'ALL') {
    query = query.ilike('condition', filters.condition);
  }

  if (filters.search && filters.search.trim() !== '') {
    const term = filters.search.trim();
    query = query.or(`title.ilike.%${term}%,description.ilike.%${term}%,city.ilike.%${term}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Erreur chargement produits:', error.message);
    return [];
  }

  return data || [];
}

// Génère le HTML d'une carte produit
function createProductCard(product) {
  const safeTitle = escapeHtml(product.title || 'Sans titre');
  const safeCity = escapeHtml(product.city || '');
  const safeCountry = escapeHtml(product.country || '');
  const locationText = [safeCity, safeCountry].filter(Boolean).join(', ');
  const priceText = formatProductPrice(product);
  const conditionText = formatCondition(product.condition);
  const imageUrl = product.image_url
    ? escapeHtml(product.image_url)
    : 'assets/images/placeholder.png';

  const soldBadge = product.is_sold
    ? `<span class="badge-sold">${escapeHtml(t('sold_badge'))}</span>`
    : '';

  const conditionBadge = conditionText
    ? `<span class="badge-condition">${escapeHtml(conditionText)}</span>`
    : '';

  return `
    <a href="pages/product.html?id=${encodeURIComponent(product.id)}" class="product-card">
      <div class="product-thumb-wrap">
        <img
          src="${imageUrl}"
          alt="${safeTitle}"
          class="product-thumb"
          loading="lazy"
          onerror="this.style.display='none';"
        />
        ${conditionBadge}
        ${soldBadge}
      </div>
      <div class="product-info">
        <h3 class="product-title">${safeTitle}</h3>
        <div class="product-price">${priceText}</div>
        <div class="product-meta">${locationText}</div>
      </div>
    </a>
  `;
}

// Affiche une liste de produits dans un conteneur HTML
function renderProductsGrid(containerId, productsList) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!productsList || productsList.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">${escapeHtml(
      t('no_products')
    )}</p>`;
    return;
  }

  container.innerHTML = productsList.map(createProductCard).join('');
}
