/* ============================================================
   giovedì — interactions.js
   Fresh, young, fizzy interactions:
   - Scramble text on hover
   - Magnetic CTA buttons
   - 3D tilt on cards
   - Parallax hero
   - Wordmark warble
   - Custom cursor in hero
   - Scroll reveal
   ============================================================ */
(function () {
  'use strict';

  // ─── Reveal on scroll ─────────────────────────────────────
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal, .reveal-up, .kenburns').forEach(el => io.observe(el));

  // ─── Scramble text on hover ───────────────────────────────
  const CHARS = '!@#$%^&*<>?/\\|ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function scramble(el, originalText) {
    if (el.dataset.scrambling) return;
    el.dataset.scrambling = '1';
    const target = originalText;
    const len = target.length;
    let frame = 0;
    const totalFrames = 14;
    const interval = setInterval(() => {
      frame++;
      let out = '';
      for (let i = 0; i < len; i++) {
        if (i < frame * (len / totalFrames)) out += target[i];
        else if (target[i] === ' ') out += ' ';
        else out += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      el.textContent = out;
      if (frame >= totalFrames) {
        clearInterval(interval);
        el.textContent = target;
        delete el.dataset.scrambling;
      }
    }, 28);
  }
  document.querySelectorAll('[data-scramble]').forEach(el => {
    const original = el.textContent;
    el.addEventListener('mouseenter', () => scramble(el, original));
  });
  // Auto-attach scramble to date row cities
  document.querySelectorAll('.dates__row .dates__city, .date-row .city, .listing .row .c').forEach(el => {
    const original = el.textContent;
    const parent = el.closest('a, .row');
    if (parent) parent.addEventListener('mouseenter', () => scramble(el, original));
  });

  // ─── Magnetic buttons ─────────────────────────────────────
  document.querySelectorAll('.magnetic, .btn--accent, .hero__btn').forEach(el => {
    el.classList.add('magnetic');
    const strength = 0.25;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // ─── 3D tilt on cards ─────────────────────────────────────
  document.querySelectorAll('.tilt, .press-card, .radio-card').forEach(el => {
    el.classList.add('tilt');
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateZ(0)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // ─── Parallax hero photo ──────────────────────────────────
  const heroImg = document.querySelector('.hero__img, .tour-hero__img, .ref-hero__img, .press-hero__photo');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > window.innerHeight) return;
      heroImg.style.transform = `translateY(${y * 0.25}px) scale(${1 + y * 0.0003})`;
    }, { passive: true });
  }

  // ─── Hero wordmark warble (per-letter tilt toward cursor) ─
  const wm = document.querySelector('.hero__wordmark');
  if (wm) {
    // Wrap each letter in a span (preserve nested .accent)
    const wrap = (node) => {
      const children = [...node.childNodes];
      children.forEach(c => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          [...c.textContent].forEach(ch => {
            if (ch === ' ') { frag.appendChild(document.createTextNode(' ')); return; }
            const s = document.createElement('span');
            s.className = 'warble-l';
            s.textContent = ch;
            s.style.display = 'inline-block';
            s.style.transition = 'transform .35s cubic-bezier(.2,.8,.3,1)';
            frag.appendChild(s);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) {
          wrap(c);
        }
      });
    };
    wrap(wm);
    const heroEl = wm.closest('.hero');
    if (heroEl) {
      heroEl.addEventListener('mousemove', (e) => {
        const rect = heroEl.getBoundingClientRect();
        const letters = wm.querySelectorAll('.warble-l');
        letters.forEach((l) => {
          const lrect = l.getBoundingClientRect();
          const lx = lrect.left + lrect.width / 2;
          const ly = lrect.top + lrect.height / 2;
          const dx = (e.clientX - lx) / rect.width;
          const dy = (e.clientY - ly) / rect.height;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const k = Math.max(0, 0.35 - dist) * 3;
          l.style.transform = `translate(${-dx * 8 * k}px, ${-dy * 8 * k}px) rotate(${dx * 4 * k}deg)`;
        });
      });
      heroEl.addEventListener('mouseleave', () => {
        wm.querySelectorAll('.warble-l').forEach(l => { l.style.transform = ''; });
      });
    }
  }

  // ─── Custom cursor in hero ────────────────────────────────
  const heroArea = document.querySelector('.hero, .tour-hero, .ref-hero, .press-hero');
  if (heroArea) {
    heroArea.classList.add('cursor-area');
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);
    heroArea.addEventListener('mouseenter', () => dot.classList.add('is-on'));
    heroArea.addEventListener('mouseleave', () => dot.classList.remove('is-on', 'is-big'));
    heroArea.addEventListener('mousemove', (e) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    });
    heroArea.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => dot.classList.add('is-big'));
      el.addEventListener('mouseleave', () => dot.classList.remove('is-big'));
    });
  }

  // ─── Auto-cycling sticker text ────────────────────────────
  document.querySelectorAll('[data-cycle]').forEach(el => {
    const lines = el.dataset.cycle.split('|');
    let i = 0;
    el.innerHTML = lines[0];
    setInterval(() => {
      i = (i + 1) % lines.length;
      el.style.opacity = '0';
      el.style.transition = 'opacity .25s';
      setTimeout(() => { el.innerHTML = lines[i]; el.style.opacity = '1'; }, 250);
    }, 2400);
  });

})();
