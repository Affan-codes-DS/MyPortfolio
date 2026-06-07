/* ═══════════════════════════════════════
   Mohammad Affan — Portfolio Script
   Pure vanilla JS, zero dependencies
═══════════════════════════════════════ */

// ── Theme ──────────────────────────────
const html = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

// Init theme
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(saved || (prefersDark ? 'dark' : 'light'));

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ── Mobile menu ─────────────────────────
const menuBtn  = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const iconMenu  = menuBtn.querySelector('.icon-menu');
const iconClose = menuBtn.querySelector('.icon-close');

menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  iconMenu.style.display  = open ? 'none'  : 'block';
  iconClose.style.display = open ? 'block' : 'none';
});

// Close mobile menu on nav link click
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    iconMenu.style.display  = 'block';
    iconClose.style.display = 'none';
  });
});

// ── Navbar scroll ───────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── Smooth scroll helper ─────────────────
window.scrollTo = function(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

// Override nav link clicks
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = a.getAttribute('href');
    if (target.length > 1) {
      e.preventDefault();
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Footer year ──────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Typewriter ───────────────────────────
const roles = ['Data Scientist', 'Data Analyst', 'Python Developer', 'B.Tech Final Year'];
const el = document.getElementById('typewriter');
let rIdx = 0, cIdx = 0, deleting = false, pauseTimer = null;

function type() {
  const current = roles[rIdx];
  if (!deleting) {
    el.textContent = current.slice(0, cIdx + 1);
    cIdx++;
    if (cIdx === current.length) {
      pauseTimer = setTimeout(() => { deleting = true; type(); }, 1900);
      return;
    }
  } else {
    el.textContent = current.slice(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 42 : 72);
}
type();

// ── Reveal on scroll ─────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Skill bars ───────────────────────────
let barsAnimated = false;
const skillsSection = document.getElementById('skills');

const barObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !barsAnimated) {
    barsAnimated = true;
    document.querySelectorAll('.skill-fill').forEach((fill, i) => {
      const w = fill.getAttribute('data-width');
      setTimeout(() => { fill.style.width = w + '%'; }, i * 90);
    });
  }
}, { threshold: 0.2 });

if (skillsSection) barObserver.observe(skillsSection);

// ── Skill filter ─────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const skillCards = document.querySelectorAll('.skill-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    skillCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.removeAttribute('data-hidden');
        card.style.display = '';
      } else {
        card.setAttribute('data-hidden', '');
        card.style.display = 'none';
      }
    });
    // Re-animate bars for visible cards
    barsAnimated = false;
    document.querySelectorAll('.skill-fill').forEach(f => (f.style.width = '0'));
    setTimeout(() => {
      document.querySelectorAll('.skill-card:not([data-hidden]) .skill-fill').forEach((fill, i) => {
        setTimeout(() => { fill.style.width = fill.getAttribute('data-width') + '%'; }, i * 90);
      });
    }, 50);
  });
});

// ── Contact form ─────────────────────────
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.open(`mailto:mohammadaffan06april2004@gmail.com?subject=${subject}&body=${body}`);

  submitBtn.innerHTML = `✓ Message Sent!`;
  submitBtn.style.opacity = '0.8';
  setTimeout(() => {
    submitBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message`;
    submitBtn.style.opacity = '';
    form.reset();
  }, 3000);
});
