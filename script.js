/* =============================================
   Krishnansh Bansal — Portfolio
   script.js
   ============================================= */

/* ── 1. SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in'), i * 70);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Hero elements reveal immediately on load (no scroll needed)
document.querySelectorAll('#hero .reveal').forEach((el, i) => {
  setTimeout(() => el.classList.add('in'), 100 + i * 130);
});


/* ── 2. NAV SHADOW ON SCROLL ── */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });


/* ── 3. STICKY CARD STACK ─────────────────────────────────────────────
   How it works:
   • Each .stack-slide gets position:sticky.
   • Stepped top values (NAV_H + i × PEEK) make each card appear to
     slide under the previous one as the user scrolls down.
   • Container height = n_cards × SCROLL_PER so each card has enough
     scroll distance before the next one arrives.
   • A rAF-synced scroll listener scales + dims cards that are being
     covered by the card above, giving a physical "depth" feel.
───────────────────────────────────────────────────────────────────── */
(function initStickyStack() {
  const slides    = Array.from(document.querySelectorAll('.stack-slide'));
  const container = document.getElementById('stackContainer');
  if (!slides.length || !container) return;

  const NAV_H      = 68;   // px — nav height + small breathing room
  const PEEK       = 16;   // px — how much each card peeks above the next
  const CARD_PAD   = 40;   // px — vertical padding inside each slide
  const SCROLL_PER = 120;  // vh — scroll distance allocated per card

  /* Assign sticky tops and z-indices */
  slides.forEach((slide, i) => {
    slide.style.top          = (NAV_H + i * PEEK) + 'px';
    slide.style.zIndex       = 10 + i;
    slide.style.paddingTop    = CARD_PAD + 'px';
    slide.style.paddingBottom = CARD_PAD + 'px';
  });

  /* Give the container enough height so cards scroll through properly */
  container.style.height = (slides.length * SCROLL_PER) + 'vh';

  /* Scale + dim cards that are getting covered by the card above */
  function update() {
    slides.forEach((slide, i) => {
      const card = slide.querySelector('.proj-card');
      if (!card) return;

      const next = slides[i + 1];
      if (!next) {
        // Last card: always full size
        card.style.transform = 'scale(1) translateY(0)';
        card.style.filter    = 'brightness(1)';
        return;
      }

      const nextRect   = next.getBoundingClientRect();
      // How far the next card has overlapped this one from the top
      const overlap    = (NAV_H + i * PEEK + CARD_PAD + card.offsetHeight) - nextRect.top;
      const maxOverlap = card.offsetHeight * 0.18;
      const p          = Math.max(0, Math.min(1, overlap / maxOverlap));

      card.style.transform  = `scale(${1 - p * 0.05}) translateY(${-p * 8}px)`;
      card.style.filter     = `brightness(${1 - p * 0.08})`;
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  update(); // run once on init
})();


/* ── 4. CONTACT FORM ── */
function handleSubmit(e) {
  e.preventDefault();
  const successMsg = document.getElementById('f-success');
  successMsg.style.display = 'block';
  e.target.reset();
  setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
}
