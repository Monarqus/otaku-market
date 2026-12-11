// =================================================================
// OTAKU MARKET — AUTHENTIFICATION SUPABASE (AUTH & PROFILES)
// =================================================================

// Nettoie un numéro WhatsApp pour garder uniquement les chiffres (format international sans +)
function sanitizeWhatsAppNumber(rawNumber) {
  if (!rawNumber) return '';
  return String(rawNumber).replace(/\D/g, '');
}

// Inscription d'un nouvel utilisateur + création/mise à jour de son profil
async function registerUser({ email, password, username, countryCode, city, whatsapp }) {
  if (!supabaseClient) {
    throw new Error('Client Supabase non initialisé.');
  }

  const cleanWhatsapp = sanitizeWhatsAppNumber(whatsapp);
  const countryObj =
    typeof COUNTRIES_DATA !== 'undefined'
      ? COUNTRIES_DATA.find((c) => c.code === countryCode)
      : null;

  const { data, error } = await supabaseClient.auth.signUp({
    email: email.trim(),
    password: password,
    options: {
      data: {
        username: username.trim(),
        country_code: countryCode || 'CD',
        city: city.trim()
      }
    }
  });

  if (error) throw error;

  // Si l'utilisateur est créé, on enregistre ses infos dans la table profiles
  if (data && data.user) {
    const profilePayload = {
      id: data.user.id,
      username: username.trim(),
      whatsapp_number: cleanWhatsapp,
      city: city.trim(),
      country: countryObj ? countryObj.name : 'RDC',
      country_code: countryObj ? countryObj.code : 'CD',
      preferred_language: getCurrentLang(),
      preferred_currency: countryObj ? countryObj.currency : 'CDF',
      updated_at: new Date().toISOString()
    };

    const { error: profileError } = await supabaseClient
      .from('profiles')
      .upsert(profilePayload, { onConflict: 'id' });

    if (profileError) {
      console.warn('Profil en attente de confirmation email:', profileError.message);
    }
  }

  return data;
}

// Connexion avec email et mot de passe
async function loginUser(email, password) {
  if (!supabaseClient) {
    throw new Error('Client Supabase non initialisé.');
  }

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: email.trim(),
    password: password
  });

  if (error) throw error;
  return data;
}

// Déconnexion
async function logoutUser(redirectUrl = '../index.html') {
  if (!supabaseClient) return;
  await supabaseClient.auth.signOut();
  window.location.href = redirectUrl;
}

// Réinitialisation du mot de passe par email
async function resetPassword(email) {
  if (!supabaseClient) {
    throw new Error('Client Supabase non initialisé.');
  }

  const { error } = await supabaseClient.auth.resetPasswordForEmail(email.trim());
  if (error) throw error;
}

// Protège une page privée : redirige vers login.html si non connecté
async function requireAuth(loginPath = 'login.html') {
  const user = await getCurrentUser();
  if (!user) {
    window.location.href = loginPath;
    return null;
  }
  return user;
}

// Met à jour les boutons de navigation (Connexion -> Mon compte) si connecté
async function updateAuthNavigation(isSubPage = false) {
  const user = await getCurrentUser();
  const loginLinks = document.querySelectorAll('[data-i18n="nav_login"]');

  loginLinks.forEach((link) => {
    if (user) {
      link.textContent = t('nav_account');
      link.setAttribute('data-i18n', 'nav_account');
      link.href = isSubPage ? 'account.html' : 'pages/account.html';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const isSubPage = window.location.pathname.includes('/pages/');
  updateAuthNavigation(isSubPage);
});
