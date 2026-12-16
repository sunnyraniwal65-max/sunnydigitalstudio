
// SUNNY DIGITAL STUDIO

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// WhatsApp Business Number
// Replace with a guardian-approved business number.
// Format: country code + 10 digit number, without + or spaces.
const BUSINESS_WHATSAPP = "917742163642";

// Year
if ($('#year')) {
  $('#year').textContent = new Date().getFullYear();
}

// Mobile navigation
const menuBtn = $('#menuBtn');
const mainNav = $('#mainNav');

menuBtn?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuBtn.textContent = open ? '✕' : '☰';
  menuBtn.setAttribute('aria-expanded', String(open));
});

$$('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav?.classList.remove('open');
    if (menuBtn) {
      menuBtn.textContent = '☰';
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
});

// Theme toggle
const themeToggle = $('#themeToggle');

if (localStorage.getItem('sunny-theme') === 'light') {
  document.body.classList.add('light-mode');
}

themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  localStorage.setItem(
    'sunny-theme',
    document.body.classList.contains('light-mode') ? 'light' : 'dark'
  );
});

// Scroll progress
const progressBar = $('#progressBar');

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progressBar) progressBar.style.width = `${percent}%`;
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal animations
const revealItems = $$('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('active'));
}

// Toast
let toastTimer;

function toast(message) {
  const box = $('#toast');
  if (!box) return;

  box.textContent = message;
  box.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('show'), 3200);
}

// Modal
const backdrop = $('#modalBackdrop');
const modalTitle = $('#modalTitle');
const modalBody = $('#modalBody');

function openModal(title, html) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modalClose')?.focus();
}

function closeModal() {
  backdrop.hidden = true;
  document.body.style.overflow = '';
}

$('#modalClose')?.addEventListener('click', closeModal);

backdrop?.addEventListener('click', event => {
  if (event.target === backdrop) closeModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && backdrop && !backdrop.hidden) {
    closeModal();
  }
});

// Order form
function showOrderForm(plan = '', service = '') {

  openModal('Place Your Order', `
    <p>Fill in your project requirements below.</p>

    <form id="enquiryForm">

      <label for="serviceSelect">Choose Service</label>
      <select id="serviceSelect" required>
        <option value="">Choose a service</option>
        ${[
          'Website Design',
          'Graphic Design',
          'YouTube Thumbnail',
          'Instagram Post Design',
          'Logo Designing',
          'Video Editing',
          'Social Media Design'
        ].map(x =>
          `<option value="${x}" ${x === service ? 'selected' : ''}>${x}</option>`
        ).join('')}
      </select>

      <label for="planSelect">Choose Plan</label>
      <select id="planSelect">
        <option value="">Not selected</option>
        ${['Basic', 'Premium', 'Business'].map(x =>
          `<option value="${x}" ${x === plan ? 'selected' : ''}>${x}</option>`
        ).join('')}
      </select>

      <label for="brief">Project Details</label>
      <textarea
        id="brief"
        maxlength="500"
        placeholder="Describe what you want..."
      ></textarea>

      <button class="btn btn-gold btn-block" type="submit">
        Submit Order on WhatsApp
      </button>

    </form>
  `);

  $('#enquiryForm').addEventListener('submit', event => {
    event.preventDefault();

    const chosen = $('#serviceSelect').value;
    const selectedPlan = $('#planSelect').value || 'Not selected';
    const brief = $('#brief').value.trim();

    if (!chosen) {
      toast('Please choose a service.');
      return;
    }

    if (!/^91\d{10}$/.test(BUSINESS_WHATSAPP)) {
      toast('Business WhatsApp number is not configured.');
      return;
    }

    const message =
`Hello Sunny Digital Studio!

I want to enquire about a project.

Service: ${chosen}
Plan: ${selectedPlan}
Project Details: ${brief || 'Not provided'}

Please share more information about the project.

Thank you!`;

    const whatsappURL =
      `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    toast('WhatsApp enquiry is ready. Please press Send in WhatsApp.');
    closeModal();
  });
}

// Order buttons
$$('[data-open="order"]').forEach(button => {
  button.addEventListener('click', () => {
    showOrderForm(button.dataset.plan || '', '');
  });
});

// Service buttons
$$('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    showOrderForm('', button.dataset.service);
  });
});

// WhatsApp links
$$('[data-whatsapp]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();

    if (!/^91\d{10}$/.test(BUSINESS_WHATSAPP)) {
      toast('WhatsApp number is not configured yet.');
      return;
    }

    window.open(
      `https://wa.me/${BUSINESS_WHATSAPP}`,
      '_blank',
      'noopener,noreferrer'
    );
  });
});

// Account preview
$$('[data-open="account"]').forEach(button => {
  button.addEventListener('click', () => {
    openModal(
      'Login / Signup',
      '<p>Account login is not connected yet.</p><button class="btn btn-gold btn-block" id="accountClose">Close</button>'
    );
    $('#accountClose').addEventListener('click', closeModal);
  });
});

// Tracking preview
$$('[data-open="tracking"]').forEach(button => {
  button.addEventListener('click', () => {
    openModal(
      'Order Tracking',
      '<p>Order tracking will be available after a real order system is connected.</p><button class="btn btn-gold btn-block" id="trackClose">Close</button>'
    );
    $('#trackClose').addEventListener('click', closeModal);
  });
});

// Payment information
$$('[data-open="payment"]').forEach(button => {
  button.addEventListener('click', () => {
    openModal(
      'Payment Information',
      '<p>Payment details will be shared after project requirements are confirmed.</p><button class="btn btn-gold btn-block" id="paymentClose">Close</button>'
    );
    $('#paymentClose').addEventListener('click', closeModal);
  });
});

// Admin preview
$$('[data-open="admin"]').forEach(button => {
  button.addEventListener('click', () => {
    openModal(
      'Admin Dashboard',
      '<p>This is a demo dashboard. It is not connected to a database.</p><button class="btn btn-gold btn-block" id="adminClose">Close</button>'
    );
    $('#adminClose').addEventListener('click', closeModal);
  });
});

// Referral preview
$$('[data-open="referral"]').forEach(button => {
  button.addEventListener('click', () => {
    openModal(
      'Referral Program',
      '<p>Referral program information is coming soon.</p><button class="btn btn-gold btn-block" id="referralClose">Close</button>'
    );
    $('#referralClose').addEventListener('click', closeModal);
  });
});

// Reviews
const reviewSlides = [
  {
    title: 'Your feedback matters',
    text: 'Completed customer reviews will appear here.',
    author: 'Customer review placeholder'
  },
  {
    title: 'Share your experience',
    text: 'Honest customer feedback helps us improve.',
    author: 'Sunny Digital Studio'
  },
  {
    title: 'Thank you for visiting',
    text: 'We appreciate your visit.',
    author: 'Sunny Digital Studio'
  }
];

let reviewIndex = 0;

function renderReview() {
  const item = reviewSlides[reviewIndex];

  if ($('#reviewTitle')) $('#reviewTitle').textContent = item.title;
  if ($('#reviewText')) $('#reviewText').textContent = item.text;
  if ($('#reviewAuthor')) $('#reviewAuthor').textContent = item.author;

  if ($('#reviewDots')) {
    $('#reviewDots').textContent = reviewSlides
      .map((_, index) => index === reviewIndex ? '●' : '○')
      .join(' ');
  }
}

$('#prevReview')?.addEventListener('click', () => {
  reviewIndex = (reviewIndex - 1 + reviewSlides.length) % reviewSlides.length;
  renderReview();
});

$('#nextReview')?.addEventListener('click', () => {
  reviewIndex = (reviewIndex + 1) % reviewSlides.length;
  renderReview();
});

renderReview();
