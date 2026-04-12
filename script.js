/* ============================================================
Dra. Sonrisas — script.js
Navbar · Reveal · Interactions · Form
============================================================ */

(function () {
  'use strict';

  /* ── 1. LUCIDE ICONS ────────────────────────────────────────── */
  if (window.lucide) lucide.createIcons();

  /* ── 2. NAVBAR SCROLL + HIDE/SHOW ──────────────────────────── */
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  let ticking = false;

  if (navbar) {
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const current = window.scrollY;

            if (current > 80) {
              navbar.classList.add('scrolled');
            } else {
              navbar.classList.remove('scrolled');
              navbar.style.transform = 'translateY(0)';
            }

            if (current > lastScroll && current > 120) {
              navbar.style.transform = 'translateY(-100%)';
            } else if (current < lastScroll) {
              navbar.style.transform = 'translateY(0)';
            }

            lastScroll = current;
            ticking = false;
          });

          ticking = true;
        }
      },
      { passive: true }
    );

    navbar.style.transition =
      'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), background 0.4s ease, box-shadow 0.4s ease';
  }

  /* ── 3. MOBILE MENU ─────────────────────────────────────────── */
  const mobileBtn = document.getElementById('mobileBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileIcon = document.getElementById('mobileIcon');
  let menuOpen = false;

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      menuOpen = !menuOpen;
      mobileMenu.classList.toggle('hidden', !menuOpen);

      if (mobileIcon) {
        mobileIcon.setAttribute('data-lucide', menuOpen ? 'x' : 'menu');
        if (window.lucide) lucide.createIcons();
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.add('hidden');

        if (mobileIcon) {
          mobileIcon.setAttribute('data-lucide', 'menu');
          if (window.lucide) lucide.createIcons();
        }
      });
    });
  }

  /* ── 4. REVEAL ON SCROLL ────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal-el');

  if (revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const siblings = Array.from(
              entry.target.parentElement.children
            ).filter((el) => el.classList.contains('reveal-el'));

            const idx = siblings.indexOf(entry.target);
            const delay = Math.min(idx * 90, 400);

            setTimeout(() => {
              entry.target.classList.add('revealed');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ── 5. HERO ANIMATIONS (stagger) ──────────────────────────── */
  document.querySelectorAll('.hero-anim').forEach((el) => {
    const baseDelay = parseFloat(el.style.animationDelay || 0);
    el.style.animationDelay = baseDelay + 0.1 + 's';
    el.style.animationFillMode = 'forwards';
  });

  /* ── 6. BENTO TILT 3D ───────────────────────────────────────── */
  const bentoCards = document.querySelectorAll('.bento-card');
  const isMobile = window.matchMedia('(max-width: 768px)').matches;

  if (!isMobile && bentoCards.length) {
    bentoCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;

        card.style.transform = `translateY(-6px) scale(1.01) rotateX(${-y}deg) rotateY(${x}deg)`;
        card.style.transition = 'transform 0.1s ease';
        card.style.perspective = '800px';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition =
          'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      });
    });
  }

  /* ── 7. CHAT BUBBLE HOVER SOUND (visual) ───────────────────── */
  document.querySelectorAll('.chat-bubble').forEach((bubble) => {
    bubble.addEventListener('mouseenter', () => {
      bubble.style.transition =
        'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease';
    });
  });

  /* ── 8. WHATSAPP BTN APPEAR ─────────────────────────────────── */
  const waBtn = document.getElementById('waBtn');

  if (waBtn) {
    setTimeout(() => waBtn.classList.add('show'), 2000);
  }

  /* ── 9. CONTACT FORM ────────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = contactForm.querySelector('button[type="submit"]');
      if (!btn) return;

      const originalHTML = btn.innerHTML;

      const inputs = contactForm.querySelectorAll('input, select, textarea');
      const childName = inputs[0]?.value || 'el pequeño';
      const age = inputs[1]?.value || '';
      const parentName = inputs[2]?.value || '';
      const phone = inputs[3]?.value || '';
      const reason = inputs[4]?.value || 'consulta general';

      const msg = encodeURIComponent(
        `Hola Dra. Sonrisas! 🦷\n\nQuiero agendar una cita:\n\n👦 Niño: ${childName}${age ? ` (${age} años)` : ''}\n👨‍👩‍👦 Papá/Mamá: ${parentName}\n📱 Teléfono: ${phone}\n🦷 Motivo: ${reason}\n\n¡Gracias!`
      );

      btn.innerHTML = '<span>✓ Redirigiendo a WhatsApp...</span>';
      btn.style.background = '#22C55E';

      setTimeout(() => {
        window.open(`https://wa.me/5215555555555?text=${msg}`, '_blank');
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        if (window.lucide) lucide.createIcons();
      }, 800);
    });

    contactForm.querySelectorAll('.form-input').forEach((input) => {
      input.addEventListener('focus', () => {
        const label = input.parentElement.querySelector('.form-label');
        if (label) label.style.color = '#0EA5E9';
      });

      input.addEventListener('blur', () => {
        const label = input.parentElement.querySelector('.form-label');
        if (label) label.style.color = '';
      });
    });
  }

  /* ── 10. SMOOTH ANCHOR SCROLL ───────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();
        const offset = 90;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
          top,
          behavior: 'smooth',
        });
      }
    });
  });

  /* ── 11. CERT CARDS ENTRANCE ────────────────────────────────── */
  const certCards = document.querySelectorAll('.cert-card');

  if (certCards.length) {
    const certObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
            }, i * 100);

            certObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    certCards.forEach((card) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      card.style.transition =
        'opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      certObserver.observe(card);
    });
  }
})();