const USER_LISTINGS_KEY = 'kjm_user_listings';

const form = document.getElementById('sell-form');
const previewContainer = document.getElementById('listing-preview');
const uploadPreview = document.getElementById('upload-preview');
const myListingsContainer = document.getElementById('my-listings');
const successModal = document.getElementById('success-modal');
const successClose = document.getElementById('success-close');
const resetBtn = document.getElementById('reset-form');

// Check if user is logged in
let currentUser = JSON.parse(localStorage.getItem('kjm_user')) || null;

function checkAuth() {
  if (!currentUser) {
    const authCheck = document.createElement('div');
    authCheck.innerHTML = `
      <div style="background: #f5f5f5; padding: 40px; text-align: center; margin: 20px 0; border-radius: 8px;">
        <h2>Login Required</h2>
        <p>You need to be logged in to list items on the marketplace.</p>
        <button onclick="window.location.href = 'index.html'" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px;">
          Go to Home & Login
        </button>
      </div>
    `;
    document.querySelector('.form-panel').innerHTML = authCheck.innerHTML;
    form.style.display = 'none';
    resetBtn.style.display = 'none';
    myListingsContainer.style.display = 'none';
  } else {
    // Pre-fill seller name if logged in
    setTimeout(() => {
      const sellerInput = document.getElementById('seller');
      if (sellerInput && !sellerInput.value) {
        sellerInput.value = currentUser.name || currentUser.username;
      }
    }, 500);
  }
}

// Check auth on page load
window.addEventListener('DOMContentLoaded', function() {
  checkAuth();
  const loginChip = document.querySelector('.login-chip');
  if (loginChip) {
    if (currentUser) {
      loginChip.textContent = currentUser.name.split(' ')[0] + ' (Logout)';
      loginChip.onclick = function(e) {
        e.preventDefault();
        currentUser = null;
        localStorage.removeItem('kjm_user');
        localStorage.removeItem('kjm_token');
        window.location.href = 'index.html';
      };
    } else {
      loginChip.onclick = function(e) {
        e.preventDefault();
        window.location.href = 'index.html';
      };
    }
  }
});

const inputRefs = {
  title: document.getElementById('title'),
  category: document.getElementById('category'),
  price: document.getElementById('price'),
  seller: document.getElementById('seller'),
  whatsapp: document.getElementById('whatsapp'),
  condition: document.getElementById('condition'),
  description: document.getElementById('description'),
  location: document.getElementById('location'),
  mainImage: document.getElementById('main-image'),
  extraImages: document.getElementById('extra-images')
};

let listingEditId = null;
let mainImageData = '';
let additionalImageData = [];

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function getStoredListings() {
  try {
    const raw = localStorage.getItem(USER_LISTINGS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function setStoredListings(listings) {
  localStorage.setItem(USER_LISTINGS_KEY, JSON.stringify(listings));
}

function sanitizeText(text) {
  return String(text || '').trim();
}

function getFormValues() {
  return {
    title: sanitizeText(inputRefs.title.value),
    category: sanitizeText(inputRefs.category.value),
    price: Number(inputRefs.price.value),
    seller: sanitizeText(inputRefs.seller.value),
    whatsapp: sanitizeText(inputRefs.whatsapp.value),
    condition: sanitizeText(inputRefs.condition.value),
    description: sanitizeText(inputRefs.description.value),
    location: sanitizeText(inputRefs.location.value)
  };
}

function setError(name, message) {
  const el = document.querySelector(`[data-error-for="${name}"]`);
  if (el) el.textContent = message || '';
}

function clearErrors() {
  Object.keys(inputRefs).forEach((key) => setError(key, ''));
}

function validateForm(values) {
  const errors = {};

  if (!values.title) errors.title = 'Product title is required.';
  if (!values.category) errors.category = 'Please select a category.';
  if (!values.price || Number.isNaN(values.price) || values.price <= 0) {
    errors.price = 'Enter a valid price greater than 0.';
  }
  if (!values.seller) errors.seller = 'Seller name is required.';
  if (!/^\d{10,15}$/.test(values.whatsapp)) {
    errors.whatsapp = 'Enter a valid WhatsApp number (10-15 digits).';
  }
  if (!values.condition) errors.condition = 'Please select item condition.';
  if (!values.description || values.description.length < 20) {
    errors.description = 'Description should be at least 20 characters.';
  }
  if (!mainImageData) errors.mainImage = 'Main product image is required.';

  return errors;
}

function renderUploadPreview() {
  const images = [mainImageData, ...additionalImageData].filter(Boolean);
  if (!images.length) {
    uploadPreview.innerHTML = '';
    return;
  }
  uploadPreview.innerHTML = images
    .map((src, index) => `<img src="${src}" alt="Upload ${index + 1}">`)
    .join('');
}

function renderLivePreview() {
  const values = getFormValues();
  const image = mainImageData || 'https://placehold.co/600x400?text=Your+Product+Preview';
  const description = values.description || 'Your item description will appear here as you fill the form.';

  previewContainer.innerHTML = `
    <div class="preview-card">
      <img class="preview-image" src="${image}" alt="Listing preview">
      <div class="preview-info">
        <div class="preview-meta">
          <span>${values.category || 'Category'}</span>
          <span>${values.condition || 'Condition'}</span>
        </div>
        <h3 class="preview-title">${values.title || 'Product title'}</h3>
        <p class="preview-price">₹${values.price ? Number(values.price).toLocaleString() : '0'}</p>
        <p class="preview-meta">Seller: ${values.seller || 'Seller name'}</p>
        <p class="preview-desc">${description.slice(0, 130)}</p>
      </div>
    </div>
  `;
}

function renderMyListings() {
  const listings = getStoredListings();
  if (!listings.length) {
    myListingsContainer.innerHTML = '<div class="empty-note">No listings yet. Submit your first item above.</div>';
    return;
  }

  myListingsContainer.innerHTML = listings
    .sort((a, b) => b.createdAt - a.createdAt)
    .map(
      (item) => `
      <article class="my-card">
        <img src="${item.image}" alt="${item.title}">
        <div class="my-card-body">
          <h3 class="my-card-title">${item.title}</h3>
          <p class="my-card-sub">${item.category} • ${item.condition}</p>
          <p class="my-card-price">₹${Number(item.price).toLocaleString()}</p>
          <span class="status-chip ${item.status === 'sold' ? 'status-sold' : 'status-live'}">${item.status === 'sold' ? 'Sold' : 'Live'}</span>
          <div class="my-actions">
            <button type="button" data-action="edit" data-id="${item.id}">Edit</button>
            <button type="button" data-action="sold" data-id="${item.id}">${item.status === 'sold' ? 'Mark Live' : 'Mark Sold'}</button>
            <button type="button" data-action="delete" data-id="${item.id}">Delete</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function resetFormState() {
  form.reset();
  listingEditId = null;
  mainImageData = '';
  additionalImageData = [];
  clearErrors();
  renderUploadPreview();
  renderLivePreview();
}

function openSuccessModal() {
  successModal.classList.add('active');
  successModal.setAttribute('aria-hidden', 'false');
  if (window.lucide) {
    lucide.createIcons();
  }
}

function closeSuccessModal() {
  successModal.classList.remove('active');
  successModal.setAttribute('aria-hidden', 'true');
}

function toMarketplaceCategory(category) {
  const map = {
    cycles: 'cycles',
    tech: 'tech',
    books: 'books',
    rooms: 'rooms',
    furniture: 'furniture',
    clothing: 'clothing',
    instruments: 'instruments'
  };
  return map[category] || 'others';
}

function createListingPayload(values) {
  const now = Date.now();
  return {
    id: listingEditId || now,
    title: values.title,
    category: toMarketplaceCategory(values.category),
    price: values.price,
    seller: values.seller,
    whatsapp: values.whatsapp,
    condition: values.condition,
    description: values.description,
    location: values.location || 'Kristu Jayanti Campus',
    image: mainImageData,
    additionalImages: additionalImageData,
    status: 'live',
    source: 'custom',
    createdAt: now
  };
}

async function onMainImageChange(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) {
    mainImageData = '';
    renderUploadPreview();
    renderLivePreview();
    return;
  }
  mainImageData = await readFileAsDataURL(file);
  setError('mainImage', '');
  renderUploadPreview();
  renderLivePreview();
}

async function onExtraImagesChange(event) {
  const files = Array.from(event.target.files || []).slice(0, 5);
  additionalImageData = [];
  for (const file of files) {
    const encoded = await readFileAsDataURL(file);
    additionalImageData.push(encoded);
  }
  renderUploadPreview();
}

async function submitListing(event) {
  event.preventDefault();
  clearErrors();

  const values = getFormValues();
  const errors = validateForm(values);

  Object.entries(errors).forEach(([key, message]) => setError(key, message));
  if (Object.keys(errors).length) return;

  const payload = createListingPayload(values);
  const listings = getStoredListings();

  if (listingEditId) {
    const nextListings = listings.map((item) => (item.id === listingEditId ? { ...item, ...payload, createdAt: item.createdAt } : item));
    setStoredListings(nextListings);
    renderMyListings();
    openSuccessModal();
    resetFormState();
  } else {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (data.success) {
        setStoredListings([data.product, ...listings]);
        renderMyListings();
        openSuccessModal();
        resetFormState();
      }
    } catch (err) {
      console.error('Submit error', err);
      alert('Failed to submit listing.');
    }
  }
}

function editListing(id) {
  const listing = getStoredListings().find((item) => item.id === id);
  if (!listing) return;

  listingEditId = listing.id;
  inputRefs.title.value = listing.title;
  inputRefs.category.value = listing.category;
  inputRefs.price.value = listing.price;
  inputRefs.seller.value = listing.seller;
  inputRefs.whatsapp.value = listing.whatsapp;
  inputRefs.condition.value = listing.condition;
  inputRefs.description.value = listing.description;
  inputRefs.location.value = listing.location;

  mainImageData = listing.image;
  additionalImageData = Array.isArray(listing.additionalImages) ? listing.additionalImages : [];

  renderUploadPreview();
  renderLivePreview();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteListing(id) {
  const listings = getStoredListings();
  const next = listings.filter((item) => item.id !== id);
  setStoredListings(next);
  renderMyListings();
}

function toggleSold(id) {
  const listings = getStoredListings();
  const next = listings.map((item) => {
    if (item.id !== id) return item;
    return { ...item, status: item.status === 'sold' ? 'live' : 'sold' };
  });
  setStoredListings(next);
  renderMyListings();
}

function handleListingActions(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const action = target.dataset.action;
  const id = Number(target.dataset.id);
  if (!action || !id) return;

  if (action === 'edit') editListing(id);
  if (action === 'delete') deleteListing(id);
  if (action === 'sold') toggleSold(id);
}

function bindLivePreview() {
  ['input', 'change'].forEach((eventName) => {
    Object.values(inputRefs).forEach((field) => {
      if (!field || field.type === 'file') return;
      field.addEventListener(eventName, renderLivePreview);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  bindLivePreview();
  renderLivePreview();
  renderMyListings();

  inputRefs.mainImage.addEventListener('change', onMainImageChange);
  inputRefs.extraImages.addEventListener('change', onExtraImagesChange);
  form.addEventListener('submit', submitListing);
  myListingsContainer.addEventListener('click', handleListingActions);
  successClose.addEventListener('click', closeSuccessModal);
  resetBtn.addEventListener('click', resetFormState);
});
