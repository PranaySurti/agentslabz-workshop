// main.js — AgentsLabz GenAI Workshop

// Workshop Configuration
const WORKSHOP_DATE = "2026-06-17T10:00:00+05:30";

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxcYNcF5tHuXv27txcmOjfnNj2T9uQTDJQ1q45fy6ukH0kc9F0Ipyv1HgyXaGzKsXmVFQ/exec";

/* ── Navbar scroll effect ────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ── Scroll reveal ───────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .yellow-underline');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
revealEls.forEach(el => observer.observe(el));

/* ── Floating badge delay ────────────────────────────────── */
setTimeout(() => {
  const badge = document.getElementById('floatingBadge');
  badge.style.display = 'block';
  badge.style.animation = 'slideIn 0.55s cubic-bezier(0.16,1,0.3,1) both';
}, 8000);

/* ── Seat count animation ────────────────────────────────── */
function animateCount(el, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + range * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const seatCountEl = document.getElementById('seatCount');
const seatObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(seatCountEl, 25, 7, 1400);
      seatObserver.disconnect();
    }
  });
}, { threshold: 0.5 });
if (seatCountEl) seatObserver.observe(seatCountEl);

/* ── Form submit feedback ────────────────────────────────── */
function handleFormSubmit(btn) {
  btn.textContent = 'Processing…';
  btn.disabled = true;
  btn.style.opacity = '0.7';
  setTimeout(() => {
    btn.textContent = '✓ Booked! We\'ll be in touch within 2 hours.';
    btn.style.background = '#16a34a';
    btn.style.color = '#fff';
    btn.style.opacity = '1';
    btn.style.boxShadow = '0 4px 20px rgba(22,163,74,0.4)';
  }, 1600);
}

/* ── Smooth anchor scrolling ─────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Parallax on hero blobs ──────────────────────────────── */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const y = window.scrollY;
      document.querySelectorAll('.hero-blob').forEach((b, i) => {
        const speed = i === 0 ? 0.1 : i === 1 ? -0.07 : 0.13;
        b.style.transform = `translateY(${y * speed}px)`;
      });
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ── Magnetic button effect ──────────────────────────────── */
document.querySelectorAll('.btn-yellow, .btn-primary').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translateY(-3px) translate(${x * 0.08}px, ${y * 0.08}px) scale(1.025)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

/* ── Trust item counter animation ────────────────────────── */
const trustNums = document.querySelectorAll('.trust-num');
const trustObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const text = el.textContent;
    const num = parseFloat(text);
    if (isNaN(num)) return;
    const suffix = text.replace(/[0-9.]/g, '');
    
    const start = performance.now();
    const duration = 900;
    function update(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 2.5);
      const val = Math.round(num * eased);
      el.textContent = (val === num && text.includes('+')) ? num + '+' : val + (t >= 1 ? suffix : '');
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
    trustObserver.unobserve(el);
  });
}, { threshold: 0.5 });
trustNums.forEach(el => trustObserver.observe(el));

/* ==========================================================
   GOOGLE SHEET FORM SUBMISSION
========================================================== */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

  bookingForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const submitBtn = bookingForm.querySelector('button[type="submit"]');

    submitBtn.disabled = true;
    submitBtn.innerHTML = "Submitting...";

    const formData = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      role: document.getElementById("role").value,
      message: document.getElementById("message").value
    };

    try {

        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify(formData)
        });

        bookingForm.reset();

        window.location.href = "success.html";

    } catch(error) {

        console.error(error);

        alert("Connection error. Please try again.");

    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = "Book My FREE Workshop →";

  });

}

/* ==========================================================
   WORKSHOP COUNTDOWN
========================================================== */

const heroDays = document.getElementById("heroDays");
const heroHours = document.getElementById("heroHours");
const heroMinutes = document.getElementById("heroMinutes");
const heroSeconds = document.getElementById("heroSeconds");

function updateCountdown() {

  const target = new Date(WORKSHOP_DATE).getTime();
  const now = new Date().getTime();

  const distance = target - now;

  if (distance <= 0) {

    heroDays.textContent = "00";
    heroHours.textContent = "00";
    heroMinutes.textContent = "00";
    heroSeconds.textContent = "00";

    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60))
    / (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60))
    / 1000
  );

  heroDays.textContent = String(days).padStart(2, "0");
  heroHours.textContent = String(hours).padStart(2, "0");
  heroMinutes.textContent = String(minutes).padStart(2, "0");
  heroSeconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);