// =================================================================
// OTAKU MARKET — SYSTÈME DE TRADUCTION & DONNÉES INTERNATIONALES
// =================================================================

const COUNTRIES_DATA = [
  { code: 'ALL', name: 'Tous les pays / All countries', dial: '', currency: 'USD', flag: '🌍' },
  // Afrique
  { code: 'CD', name: 'RDC', dial: '243', currency: 'CDF', flag: '🇨🇩' },
  { code: 'CI', name: "Côte d'Ivoire", dial: '225', currency: 'XOF', flag: '🇨🇮' },
  { code: 'CM', name: 'Cameroun', dial: '237', currency: 'XAF', flag: '🇨🇲' },
  { code: 'SN', name: 'Sénégal', dial: '221', currency: 'XOF', flag: '🇸🇳' },
  { code: 'MA', name: 'Maroc', dial: '212', currency: 'MAD', flag: '🇲🇦' },
  { code: 'DZ', name: 'Algérie', dial: '213', currency: 'DZD', flag: '🇩🇿' },
  { code: 'ZA', name: 'Afrique du Sud', dial: '27', currency: 'ZAR', flag: '🇿🇦' },
  { code: 'NG', name: 'Nigeria', dial: '234', currency: 'NGN', flag: '🇳🇬' },
  { code: 'GH', name: 'Ghana', dial: '233', currency: 'GHS', flag: '🇬🇭' },
  { code: 'BJ', name: 'Bénin', dial: '229', currency: 'XOF', flag: '🇧🇯' },
  { code: 'TG', name: 'Togo', dial: '228', currency: 'XOF', flag: '🇹🇬' },
  { code: 'GA', name: 'Gabon', dial: '241', currency: 'XAF', flag: '🇬🇦' },
  { code: 'CG', name: 'Congo-Brazzaville', dial: '242', currency: 'XAF', flag: '🇨🇬' },
  // Europe
  { code: 'FR', name: 'France', dial: '33', currency: 'EUR', flag: '🇫🇷' },
  { code: 'BE', name: 'Belgique', dial: '32', currency: 'EUR', flag: '🇧🇪' },
  { code: 'DE', name: 'Allemagne', dial: '49', currency: 'EUR', flag: '🇩🇪' },
  { code: 'GB', name: 'Royaume-Uni', dial: '44', currency: 'GBP', flag: '🇬🇧' },
  { code: 'ES', name: 'Espagne', dial: '34', currency: 'EUR', flag: '🇪🇸' },
  { code: 'IT', name: 'Italie', dial: '39', currency: 'EUR', flag: '🇮🇹' },
  { code: 'CH', name: 'Suisse', dial: '41', currency: 'CHF', flag: '🇨🇭' },
  { code: 'PT', name: 'Portugal', dial: '351', currency: 'EUR', flag: '🇵🇹' },
  { code: 'NL', name: 'Pays-Bas', dial: '31', currency: 'EUR', flag: '🇳🇱' },
  // Asie
  { code: 'JP', name: 'Japon', dial: '81', currency: 'JPY', flag: '🇯🇵' },
  { code: 'CN', name: 'Chine', dial: '86', currency: 'CNY', flag: '🇨🇳' },
  { code: 'KR', name: 'Corée du Sud', dial: '82', currency: 'KRW', flag: '🇰🇷' },
  { code: 'PH', name: 'Philippines', dial: '63', currency: 'PHP', flag: '🇵🇭' },
  { code: 'ID', name: 'Indonésie', dial: '62', currency: 'IDR', flag: '🇮🇩' },
  { code: 'TH', name: 'Thaïlande', dial: '66', currency: 'THB', flag: '🇹🇭' },
  // Amérique
  { code: 'US', name: 'États-Unis', dial: '1', currency: 'USD', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', dial: '1', currency: 'CAD', flag: '🇨🇦' },
  { code: 'BR', name: 'Brésil', dial: '55', currency: 'BRL', flag: '🇧🇷' },
  { code: 'MX', name: 'Mexique', dial: '52', currency: 'MXN', flag: '🇲🇽' },
  // Océanie
  { code: 'AU', name: 'Australie', dial: '61', currency: 'AUD', flag: '🇦🇺' },
  { code: 'NZ', name: 'Nouvelle-Zélande', dial: '64', currency: 'NZD', flag: '🇳🇿' }
];

const CURRENCIES_LIST = [
  { code: 'CDF', label: 'CDF - Franc congolais' },
  { code: 'USD', label: 'USD - Dollar américain' },
  { code: 'EUR', label: 'EUR - Euro' },
  { code: 'JPY', label: 'JPY - Yen japonais' },
  { code: 'GBP', label: 'GBP - Livre sterling' },
  { code: 'CAD', label: 'CAD - Dollar canadien' },
  { code: 'XOF', label: 'XOF - Franc CFA (Ouest)' },
  { code: 'XAF', label: 'XAF - Franc CFA (Centre)' },
  { code: 'NGN', label: 'NGN - Naira nigérian' },
  { code: 'MAD', label: 'MAD - Dirham marocain' },
  { code: 'CNY', label: 'CNY - Yuan chinois' }
];

const TRANSLATIONS = {
  fr: {
    nav_login: 'Connexion',
    nav_account: 'Mon compte',
    nav_sell: 'Vendre',
    nav_favorites: 'Favoris',
    hero_title: 'YOUR ANIME UNIVERSE. YOUR MARKET.',
    hero_subtitle: 'Découvrez, achetez et vendez des produits animes et mangas partout dans le monde.',
    search_placeholder: 'Rechercher une figurine, un manga, un cosplay...',
    search_btn: 'Rechercher',
    cat_title: 'Catégories Otaku',
    sec_recent: 'Produits récents',
    sec_popular: 'Produits populaires',
    sec_new: 'Articles neufs',
    sec_used: "Articles d'occasion",
    condition_new: 'Neuf',
    condition_used: 'Occasion',
    sold_badge: 'VENDU',
    contact_whatsapp: 'CONTACTER LE VENDEUR SUR WHATSAPP',
    safety_warning: '⚠️ Prudence : Aucun paiement n’est effectué sur le site. Organisez la remise ou la livraison directement avec le vendeur.',
    no_products: 'Aucune annonce trouvée pour cette recherche.',
    loading: 'Chargement du système...',
    publish_title: 'Publier une annonce',
    label_title: 'Titre du produit',
    label_price: 'Prix',
    label_currency: 'Devise',
    label_country: 'Pays',
    label_city: 'Ville',
    label_category: 'Catégorie',
    label_condition: 'État',
    label_description: 'Description',
    label_photo: 'Photo du produit (Max 5 Mo)',
    label_whatsapp: 'Numéro WhatsApp international (sans +)',
    btn_publish: 'Publier maintenant',
    login_title: 'Connexion au Système',
    register_title: 'Créer un compte Chasseur',
    label_email: 'Adresse email',
    label_password: 'Mot de passe',
    label_username: "Nom d'utilisateur",
    btn_login: 'Se connecter',
    btn_register: "S'inscrire",
    btn_logout: 'Déconnexion'
  },
  en: {
    nav_login: 'Login',
    nav_account: 'My Account',
    nav_sell: 'Sell',
    nav_favorites: 'Favorites',
    hero_title: 'YOUR ANIME UNIVERSE. YOUR MARKET.',
    hero_subtitle: 'Discover, buy and sell anime products from around the world.',
    search_placeholder: 'Search for a figure, manga, accessory...',
    search_btn: 'Search',
    cat_title: 'Otaku Categories',
    sec_recent: 'Recent Products',
    sec_popular: 'Popular Products',
    sec_new: 'Brand New Items',
    sec_used: 'Used / Second-hand Items',
    condition_new: 'New',
    condition_used: 'Used',
    sold_badge: 'SOLD',
    contact_whatsapp: 'CONTACT SELLER ON WHATSAPP',
    safety_warning: '⚠️ Safety notice: No payments are processed on this site. Arrange payment and delivery directly with the seller.',
    no_products: 'No listings found matching your search.',
    loading: 'Loading system...',
    publish_title: 'Post an Ad',
    label_title: 'Product Title',
    label_price: 'Price',
    label_currency: 'Currency',
    label_country: 'Country',
    label_city: 'City',
    label_category: 'Category',
    label_condition: 'Condition',
    label_description: 'Description',
    label_photo: 'Product Photo (Max 5 MB)',
    label_whatsapp: 'International WhatsApp Number (without +)',
    btn_publish: 'Publish Now',
    login_title: 'System Login',
    register_title: 'Create Hunter Account',
    label_email: 'Email address',
    label_password: 'Password',
    label_username: 'Username',
    btn_login: 'Log In',
    btn_register: 'Sign Up',
    btn_logout: 'Log Out'
  },
  ja: {
    nav_login: 'ログイン',
    nav_account: 'マイページ',
    nav_sell: '出品する',
    nav_favorites: 'お気に入り',
    hero_title: 'YOUR ANIME UNIVERSE. YOUR MARKET.',
    hero_subtitle: '世界中のアニメ・マンガグッズを発見・購入・出品しよう。',
    search_placeholder: 'フィギュア、マンガ、グッズを検索...',
    search_btn: '検索',
    cat_title: 'オタクカテゴリー',
    sec_recent: '新着アイテム',
    sec_popular: '人気アイテム',
    sec_new: '新品アイテム',
    sec_used: '中古アイテム',
    condition_new: '新品',
    condition_used: '中古',
    sold_badge: '売り切れ',
    contact_whatsapp: 'WHATSAPPで出品者に連絡',
    safety_warning: '⚠️ ご注意：サイト上での決済は行われません。取引・配送は出品者と直接ご相談ください。',
    no_products: '該当する商品が見つかりませんでした。',
    loading: 'システム読み込み中...',
    publish_title: '商品を出品する',
    label_title: '商品名',
    label_price: '価格',
    label_currency: '通貨',
    label_country: '国',
    label_city: '都市',
    label_category: 'カテゴリー',
    label_condition: '状態',
    label_description: '商品説明',
    label_photo: '商品画像（最大5MB）',
    label_whatsapp: '国際WhatsApp番号（+なし）',
    btn_publish: '出品する',
    login_title: 'システムログイン',
    register_title: 'アカウント作成',
    label_email: 'メールアドレス',
    label_password: 'パスワード',
    label_username: 'ユーザー名',
    btn_login: 'ログイン',
    btn_register: '登録する',
    btn_logout: 'ログアウト'
  }
};

// Langue active sauvegardée dans le navigateur (défaut: fr)
function getCurrentLang() {
  return localStorage.getItem('otaku_lang') || 'fr';
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  localStorage.setItem('otaku_lang', lang);
  applyTranslations();
}

function t(key) {
  const lang = getCurrentLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.fr[key] || key;
}

// Applique automatiquement les traductions à tous les éléments avec data-i18n
function applyTranslations() {
  const lang = getCurrentLang();
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.placeholder = TRANSLATIONS[lang][key];
    }
  });
}

document.addEventListener('DOMContentLoaded', applyTranslations);
