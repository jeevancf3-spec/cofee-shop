/**
 * AURELIA ARTISAN COFFEE & ROASTERY
 * Core Application Logic & Interactive Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initCoffeeCatalog();
  initMenuFiltering();
  initBusinessHours();
  initReviewsSystem();
  initContactForm();
  initNewsletter();
  initModals();
  initHeaderScroll();
  initMobileMenu();
});

/* ==========================================================================
   COFFEE CATALOG DATA
   ========================================================================== */
const COFFEE_CATALOG = [
  {
    id: 'aurelia-gold-latte',
    name: 'Aurelia 24K Gold Latte',
    category: 'signature',
    badge: 'Signature',
    price: '$9.50',
    description: 'Double shot of volcanic Colombian espresso, steamed velvet oat milk, infused with Madagascar bourbon vanilla and finished with edible 24K gold flakes.',
    tags: ['Vanilla', 'Honeycomb', 'Gold Flakes'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    origin: 'Huila, Colombia',
    elevation: '1,850m',
    process: 'Washed Anaerobic',
    brewMethod: 'Synesso MVP Espresso Machine',
    sensory: {
      acidity: 45,
      body: 85,
      roast: 55,
      sweetness: 90
    }
  },
  {
    id: 'yirgacheffe-pourover',
    name: 'Ethiopian Geisha Pour Over',
    category: 'pourover',
    badge: 'Rare Micro-Lot',
    price: '$8.00',
    description: 'Hand-poured single origin through Japanese V60 mineral paper. Explodes with fragrant jasmine, bergamot tea, and crystallized stone fruit.',
    tags: ['Jasmine', 'Bergamot', 'Peach Nectar'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    origin: 'Guji Highland, Ethiopia',
    elevation: '2,150m',
    process: 'Natural Sun-Dried',
    brewMethod: 'Hario V60 Ceramic · 93°C',
    sensory: {
      acidity: 90,
      body: 40,
      roast: 30,
      sweetness: 85
    }
  },
  {
    id: 'velvet-flat-white',
    name: 'Velvet Flat White',
    category: 'espresso',
    badge: 'Barista Choice',
    price: '$5.75',
    description: 'A precise ristretto extraction layered beneath glossy micro-foam. Notes of roasted hazelnut, 70% dark cacao, and toasted brioche.',
    tags: ['Hazelnut', 'Dark Cacao', 'Silky'],
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
    origin: 'Brazil Fazenda + Guatemala Antigua',
    elevation: '1,600m',
    process: 'Pulped Natural',
    brewMethod: 'Ristretto 1:1.5 Ratio',
    sensory: {
      acidity: 40,
      body: 80,
      roast: 60,
      sweetness: 75
    }
  },
  {
    id: 'nitro-cold-brew-reserve',
    name: 'Kyoto Nitro Reserve',
    category: 'cold',
    badge: '24h Steep',
    price: '$7.00',
    description: 'Slow cold-dripped through Dutch towers over 24 hours, then nitrogenated on tap for an ultra-creamy, stout-like cascading head.',
    tags: ['Blackberry', 'Bourbon Oak', 'Velvety'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    origin: 'Sumatra Mandheling Single Estate',
    elevation: '1,500m',
    process: 'Wet Hulled (Giling Basah)',
    brewMethod: 'Slow Cold Drip Tower + Nitrogen Draft',
    sensory: {
      acidity: 25,
      body: 95,
      roast: 70,
      sweetness: 60
    }
  },
  {
    id: 'single-origin-cortado',
    name: 'Obsidian Cortado',
    category: 'espresso',
    badge: 'Classic',
    price: '$5.25',
    description: 'Equal parts dense espresso and textured warm whole milk served in a faceted Gibraltar glass. Sharp notes of blood orange and almond brittle.',
    tags: ['Blood Orange', 'Almond', 'Intense'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    origin: 'Tarrazú, Costa Rica',
    elevation: '1,750m',
    process: 'White Honey',
    brewMethod: 'Double Ristretto 1:1 Milk',
    sensory: {
      acidity: 65,
      body: 75,
      roast: 50,
      sweetness: 70
    }
  },
  {
    id: 'smoked-cardamom-mocha',
    name: 'Smoked Amber Mocha',
    category: 'signature',
    badge: 'Seasonal',
    price: '$8.50',
    description: 'Valrhona single-plantation dark chocolate paired with double espresso, smoked green cardamom syrup, and cracked sea salt caramel.',
    tags: ['Dark Chocolate', 'Cardamom', 'Sea Salt'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    origin: 'Chiapas, Mexico Organic',
    elevation: '1,400m',
    process: 'Washed',
    brewMethod: 'Steamed with 72% Valrhona Ganache',
    sensory: {
      acidity: 35,
      body: 90,
      roast: 65,
      sweetness: 85
    }
  },
  {
    id: 'chemex-kenya-aa',
    name: 'Kenya Nyeri Peaberry Chemex',
    category: 'pourover',
    badge: 'Micro-Lot',
    price: '$8.50',
    description: 'Brewed for two to share. Sparkling blackcurrant and red grapefruit brightness, balanced by a deep brown-sugar finish.',
    tags: ['Blackcurrant', 'Grapefruit', 'Cane Sugar'],
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80',
    origin: 'Nyeri Hill Estate, Kenya',
    elevation: '1,950m',
    process: 'Double Washed',
    brewMethod: 'Chemex Thick Bonded Filter',
    sensory: {
      acidity: 95,
      body: 55,
      roast: 40,
      sweetness: 80
    }
  },
  {
    id: 'gold-leaf-croissant',
    name: 'Almond & Gold Flake Croissant',
    category: 'bakery',
    badge: 'Artisan Bake',
    price: '$6.50',
    description: 'Hand-laminated Normandy butter pastry filled with rich almond frangipane, toasted Marcona almond slices, and dusted with edible gold dust.',
    tags: ['Laminated Butter', 'Almond', 'Crispy'],
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    origin: 'Baked fresh at 6:00 AM daily',
    elevation: 'Normandy Butter AOP',
    process: '72-Hour Cold Fermentation',
    brewMethod: 'Stone Deck Oven Baked',
    sensory: {
      acidity: 10,
      body: 70,
      roast: 30,
      sweetness: 80
    }
  }
];

/* ==========================================================================
   CUSTOMER REVIEWS DATA
   ========================================================================== */
let customerReviews = [
  {
    id: 1,
    author: 'Elena Rostova',
    role: 'Q-Grader & Food Critic',
    score: 5,
    favorite: 'Ethiopian Geisha Pour Over',
    date: '2 days ago',
    comment: 'The Ethiopian Geisha extracted via V60 at Aurelia was genuinely revelatory. The floral jasmine top-notes held clear from first sip to cold cup. A masterclass in extraction.'
  },
  {
    id: 2,
    author: 'Jonathan Sterling',
    role: 'Architect & Regular',
    score: 5,
    favorite: 'Aurelia 24K Gold Latte',
    date: '1 week ago',
    comment: 'The interior architecture is stunning—matte black and gold detailing without a hint of pretension. It is my favorite refuge in the city for deep design work.'
  },
  {
    id: 3,
    author: 'Dr. Soraya Mir',
    role: 'Sensory Scientist',
    score: 5,
    favorite: 'Kyoto Nitro Reserve',
    date: '2 weeks ago',
    comment: 'Their 120 PPM mineral-reconstituted water brew program is immediately noticeable in the palate clarity. The Kyoto nitro had zero astringency and luscious density.'
  }
];

/* ==========================================================================
   RENDER CATALOG
   ========================================================================== */
function initCoffeeCatalog() {
  renderCoffeeGrid(COFFEE_CATALOG);
}

function renderCoffeeGrid(items) {
  const grid = document.getElementById('coffeeGrid');
  if (!grid) return;

  grid.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'coffee-card';
    card.innerHTML = `
      <div class="coffee-card-img-wrap">
        <span class="card-tag">${item.badge}</span>
        <img src="${item.image}" alt="${item.name}" class="coffee-card-img" loading="lazy">
      </div>
      <div class="coffee-card-body">
        <div class="coffee-card-header">
          <h3 class="coffee-name">${item.name}</h3>
          <span class="coffee-price">${item.price}</span>
        </div>
        <p class="coffee-desc">${item.description}</p>
        <div class="flavor-tags">
          ${item.tags.map(tag => `<span class="flavor-chip">${tag}</span>`).join('')}
        </div>
        <div class="coffee-card-actions">
          <button class="view-notes-btn" data-coffee-id="${item.id}">
            <span>Tasting Profile</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          <button class="order-btn-pill" data-order-name="${item.name}">
            Order Ahead
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Attach event listeners to modal buttons
  document.querySelectorAll('.view-notes-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-coffee-id');
      openCoffeeDetailModal(id);
    });
  });

  // Quick Order Ahead Pill
  document.querySelectorAll('.order-btn-pill').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const name = btn.getAttribute('data-order-name');
      showToast(`Added "${name}" to your barista preparation queue!`);
    });
  });
}

/* ==========================================================================
   MENU FILTERING
   ========================================================================== */
function initMenuFiltering() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      if (filter === 'all') {
        renderCoffeeGrid(COFFEE_CATALOG);
      } else {
        const filtered = COFFEE_CATALOG.filter(item => item.category === filter);
        renderCoffeeGrid(filtered);
      }
    });
  });
}

/* ==========================================================================
   PRODUCT DETAIL MODAL
   ========================================================================== */
function openCoffeeDetailModal(coffeeId) {
  const coffee = COFFEE_CATALOG.find(c => c.id === coffeeId);
  if (!coffee) return;

  const modal = document.getElementById('coffeeModal');
  const modalContent = document.getElementById('modalContent');

  modalContent.innerHTML = `
    <div class="modal-img-col">
      <img src="${coffee.image}" alt="${coffee.name}">
    </div>
    <div class="modal-details-col">
      <div class="modal-tag">${coffee.badge} · ${coffee.origin}</div>
      <h2 class="modal-title">${coffee.name}</h2>
      <div class="modal-price">${coffee.price}</div>
      <p class="modal-desc">${coffee.description}</p>

      <div class="sensory-profile-box">
        <div class="profile-bar-row">
          <span class="profile-label">Acidity</span>
          <div class="profile-track"><div class="profile-fill" style="width: ${coffee.sensory.acidity}%;"></div></div>
          <span class="profile-val">${coffee.sensory.acidity}%</span>
        </div>
        <div class="profile-bar-row">
          <span class="profile-label">Body &amp; Crema</span>
          <div class="profile-track"><div class="profile-fill" style="width: ${coffee.sensory.body}%;"></div></div>
          <span class="profile-val">${coffee.sensory.body}%</span>
        </div>
        <div class="profile-bar-row">
          <span class="profile-label">Roast Level</span>
          <div class="profile-track"><div class="profile-fill" style="width: ${coffee.sensory.roast}%;"></div></div>
          <span class="profile-val">${coffee.sensory.roast}%</span>
        </div>
        <div class="profile-bar-row">
          <span class="profile-label">Sweetness</span>
          <div class="profile-track"><div class="profile-fill" style="width: ${coffee.sensory.sweetness}%;"></div></div>
          <span class="profile-val">${coffee.sensory.sweetness}%</span>
        </div>
      </div>

      <div class="modal-specs-list">
        <div><strong>Elevation:</strong> ${coffee.elevation}</div>
        <div><strong>Process:</strong> ${coffee.process}</div>
        <div><strong>Extraction:</strong> ${coffee.brewMethod}</div>
        <div><strong>Tasting Notes:</strong> ${coffee.tags.join(', ')}</div>
      </div>

      <button class="btn btn-gold btn-block modal-order-btn" data-item="${coffee.name}">
        Order Fresh Cup Ahead · ${coffee.price}
      </button>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  // Modal order button
  modalContent.querySelector('.modal-order-btn').addEventListener('click', (e) => {
    showToast(`Order dispatched to barista for ${coffee.name}!`);
    modal.classList.remove('open');
  });
}

function initModals() {
  const coffeeModal = document.getElementById('coffeeModal');
  const closeBtn = document.getElementById('closeModalBtn');

  if (closeBtn && coffeeModal) {
    closeBtn.addEventListener('click', () => {
      coffeeModal.classList.remove('open');
      coffeeModal.setAttribute('aria-hidden', 'true');
    });

    coffeeModal.addEventListener('click', (e) => {
      if (e.target === coffeeModal) {
        coffeeModal.classList.remove('open');
        coffeeModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Review Modal
  const reviewModal = document.getElementById('reviewModal');
  const openRevBtn = document.getElementById('openReviewModalBtn');
  const closeRevBtn = document.getElementById('closeReviewModalBtn');

  if (openRevBtn && reviewModal) {
    openRevBtn.addEventListener('click', () => {
      reviewModal.classList.add('open');
      reviewModal.setAttribute('aria-hidden', 'false');
    });
  }

  if (closeRevBtn && reviewModal) {
    closeRevBtn.addEventListener('click', () => {
      reviewModal.classList.remove('open');
      reviewModal.setAttribute('aria-hidden', 'true');
    });

    reviewModal.addEventListener('click', (e) => {
      if (e.target === reviewModal) {
        reviewModal.classList.remove('open');
        reviewModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (coffeeModal) coffeeModal.classList.remove('open');
      if (reviewModal) reviewModal.classList.remove('open');
    }
  });
}

/* ==========================================================================
   BUSINESS HOURS LOGIC (LIVE STATUS)
   ========================================================================== */
function initBusinessHours() {
  const now = new Date();
  const day = now.getDay(); // 0 is Sunday, 1 is Monday ...
  const hour = now.getHours();
  const minute = now.getMinutes();
  const timeDecimal = hour + minute / 60;

  // Operating Hours config
  // Mon-Thu (1-4): 7am - 8pm (20:00)
  // Fri (5): 7am - 9pm (21:00)
  // Sat (6): 8am - 9pm (21:00)
  // Sun (0): 8am - 7pm (19:00)
  let openHour = 7;
  let closeHour = 20;

  if (day === 5) { // Fri
    openHour = 7;
    closeHour = 21;
  } else if (day === 6) { // Sat
    openHour = 8;
    closeHour = 21;
  } else if (day === 0) { // Sun
    openHour = 8;
    closeHour = 19;
  }

  const isOpen = (timeDecimal >= openHour && timeDecimal < closeHour);

  // Update header badge
  const headerBadge = document.getElementById('liveStatus');
  const locationBadge = document.getElementById('locationHoursStatus');

  if (headerBadge) {
    if (isOpen) {
      headerBadge.classList.remove('closed');
      headerBadge.querySelector('.status-text').textContent = `OPEN NOW · Closes ${formatHour(closeHour)}`;
    } else {
      headerBadge.classList.add('closed');
      headerBadge.querySelector('.status-text').textContent = `CLOSED NOW · Opens ${formatHour(openHour)}`;
    }
  }

  if (locationBadge) {
    if (isOpen) {
      locationBadge.textContent = `Open Now · Closes at ${formatHour(closeHour)}`;
    } else {
      locationBadge.textContent = `Currently Closed · Opens tomorrow at ${formatHour(openHour)}`;
      locationBadge.parentElement.style.color = '#ef4444';
      locationBadge.parentElement.style.borderColor = 'rgba(239, 68, 68, 0.3)';
      locationBadge.parentElement.style.background = 'rgba(239, 68, 68, 0.1)';
    }
  }

  // Highlight current day in table
  document.querySelectorAll('.hours-row').forEach(row => {
    row.classList.remove('active-day');
    const rowDay = parseInt(row.getAttribute('data-day'), 10);
    if (day >= 1 && day <= 4 && rowDay === 1) {
      row.classList.add('active-day');
    } else if (day === rowDay) {
      row.classList.add('active-day');
    }
  });
}

function formatHour(h) {
  if (h === 12) return '12:00 PM';
  if (h > 12) return `${h - 12}:00 PM`;
  return `${h}:00 AM`;
}

/* ==========================================================================
   REVIEWS SYSTEM
   ========================================================================== */
function initReviewsSystem() {
  renderReviewsList();
  initReviewForm();
}

function renderReviewsList() {
  const container = document.getElementById('reviewsContainer');
  if (!container) return;

  container.innerHTML = '';
  customerReviews.forEach(rev => {
    const initials = rev.author.split(' ').map(n => n[0]).join('').substring(0, 2);
    const starString = '★'.repeat(rev.score) + '☆'.repeat(5 - rev.score);

    const card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML = `
      <div class="review-header">
        <span class="review-stars">${starString}</span>
        <span class="review-date">${rev.date}</span>
      </div>
      <div class="review-fav-tag">Brew: ${rev.favorite}</div>
      <p class="review-text">"${rev.comment}"</p>
      <div class="review-author">
        <div class="author-avatar">${initials}</div>
        <div>
          <div class="author-name">${rev.author}</div>
          <div class="author-role">${rev.role}</div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function initReviewForm() {
  const starContainer = document.getElementById('starRatingSelect');
  const scoreInput = document.getElementById('reviewScore');
  const stars = starContainer ? starContainer.querySelectorAll('span') : [];

  stars.forEach(star => {
    star.addEventListener('click', () => {
      const selected = parseInt(star.getAttribute('data-star'), 10);
      scoreInput.value = selected;
      stars.forEach((s, idx) => {
        if (idx < selected) {
          s.style.color = '#e5c378';
        } else {
          s.style.color = '#444';
        }
      });
    });
  });

  const form = document.getElementById('newReviewForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('revAuthor').value.trim();
      const favorite = document.getElementById('revFavorite').value.trim();
      const comment = document.getElementById('revComment').value.trim();
      const score = parseInt(scoreInput.value, 10) || 5;

      if (!author || !comment) return;

      const newRev = {
        id: Date.now(),
        author: author,
        role: 'Verified Patron',
        score: score,
        favorite: favorite || 'House Pour Over',
        date: 'Just now',
        comment: comment
      };

      customerReviews.unshift(newRev);
      renderReviewsList();

      document.getElementById('reviewModal').classList.remove('open');
      form.reset();
      showToast('Thank you! Your connoisseur review has been published.');
    });
  }
}

/* ==========================================================================
   CONTACT & RESERVATION FORM
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const messageInput = document.getElementById('formMessage');
    const submitBtn = document.getElementById('submitBtn');

    let isValid = true;

    // Reset error messages
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('messageError').textContent = '';

    if (!nameInput.value.trim()) {
      document.getElementById('nameError').textContent = 'Please enter your full name.';
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailPattern.test(emailInput.value)) {
      document.getElementById('emailError').textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!messageInput.value.trim() || messageInput.value.trim().length < 8) {
      document.getElementById('messageError').textContent = 'Please provide details (minimum 8 characters).';
      isValid = false;
    }

    if (!isValid) return;

    // Simulate submission state
    submitBtn.classList.add('submitting');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('submitting');
      submitBtn.disabled = false;
      form.reset();
      showToast('Dispatch received! Our concierge will confirm within 2 hours.');
    }, 1200);
  });
}

/* ==========================================================================
   NEWSLETTER
   ========================================================================== */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('nlEmail').value.trim();
    if (email) {
      form.reset();
      showToast('Welcome to the Connoisseur Society! Check your inbox for allocation access.');
    }
  });
}

/* ==========================================================================
   HEADER SCROLL & MOBILE MENU
   ========================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('navMenu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('active');
    });

    menu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   TOAST SYSTEM
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">✦</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  // Dismiss automatically after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}
