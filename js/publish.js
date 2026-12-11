// =================================================================
// OTAKU MARKET — LOGIQUE DE PUBLICATION D'ANNONCE & UPLOAD PHOTO
// =================================================================

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 Mo
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

// Charge le profil de l'utilisateur connecté pour préremplir ses infos
async function loadSellerProfile(userId) {
  if (!supabaseClient || !userId) return null;

  const { data, error } = await supabaseClient
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.warn('Profil non trouvé ou partiel:', error.message);
    return null;
  }

  return data;
}

// Valide le fichier image (type MIME et taille max 5 Mo)
function validateProductImage(file) {
  if (!file) {
    throw new Error('Veuillez sélectionner une photo du produit.');
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Format non supporté. Utilisez JPG, JPEG, PNG ou WEBP.');
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error('La photo dépasse la limite autorisée de 5 Mo.');
  }
}

// Upload la photo dans le bucket 'product-images' et retourne l'URL publique
async function uploadProductImage(file, userId) {
  validateProductImage(file);

  const rawExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeExt = ['jpg', 'jpeg', 'png', 'webp'].includes(rawExt) ? rawExt : 'jpg';
  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
  const filePath = `${userId}/${uniqueName}`;

  const { error: uploadError } = await supabaseClient.storage
    .from('product-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type
    });

  if (uploadError) {
    throw new Error('Échec de l’envoi de la photo : ' + uploadError.message);
  }

  const { data: publicUrlData } = supabaseClient.storage
    .from('product-images')
    .getPublicUrl(filePath);

  if (!publicUrlData || !publicUrlData.publicUrl) {
    throw new Error('Impossible de récupérer l’URL publique de la photo.');
  }

  return publicUrlData.publicUrl;
}

// Crée une annonce dans la table 'products'
async function createProductListing(payload) {
  if (!supabaseClient) {
    throw new Error('Client Supabase non initialisé.');
  }

  const cleanWhatsapp = sanitizeWhatsAppNumber(payload.whatsapp);
  if (!cleanWhatsapp || cleanWhatsapp.length < 7) {
    throw new Error('Numéro WhatsApp international invalide (ex: 243970000000).');
  }

  const priceNum = Number(payload.price);
  if (Number.isNaN(priceNum) || priceNum < 0) {
    throw new Error('Veuillez saisir un prix valide.');
  }

  const countryObj =
    typeof COUNTRIES_DATA !== 'undefined'
      ? COUNTRIES_DATA.find((c) => c.code === payload.countryCode)
      : null;

  const currencyCode = payload.currencyCode || 'CDF';
  const imageUrl = await uploadProductImage(payload.imageFile, payload.userId);

  const productData = {
    user_id: payload.userId,
    title: payload.title.trim(),
    description: payload.description.trim(),
    category: payload.category,
    condition: payload.condition,
    price_amount: priceNum,
    price_cdf: currencyCode === 'CDF' ? priceNum : null,
    currency_code: currencyCode,
    country: countryObj ? countryObj.name : payload.countryCode,
    country_code: payload.countryCode,
    city: payload.city.trim(),
    whatsapp_number: cleanWhatsapp,
    image_url: imageUrl,
    is_sold: false
  };

  const { data, error } = await supabaseClient
    .from('products')
    .insert(productData)
    .select()
    .single();

  if (error) {
    throw new Error('Erreur lors de la publication : ' + error.message);
  }

  return data;
}
