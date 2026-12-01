/* EMTHI TV — Interactive Landing Page */
(() => {
  'use strict';

  const MANIFEST_URL = 'https://raw.githubusercontent.com/MiguelMfb/emthi-tv-releases/main/version.json';

  /* ---------- 1. Scroll Progress, Navbar Glass & Mobile Sticky Bar ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const mobileStickyBar = document.getElementById('mobileStickyBar');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 20);
    if (mobileStickyBar) mobileStickyBar.classList.toggle('visible', scrollTop > 420);

    let activeId = 'inicio';
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Mobile Menu (Animated X + Outside Click / Escape) ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle('open', open);
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(!mobileMenu.classList.contains('open'));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('open') && navbar && !navbar.contains(e.target)) {
        setMenuOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) setMenuOpen(false);
    });
  }

  /* ---------- 3. Scroll Reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- 4. Spotlight Hover Effect ---------- */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- 5. Copy Downloader Code ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  };

  document.querySelectorAll('.copy-code-trigger').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.getAttribute('data-code') || '8116213';
      try {
        await navigator.clipboard.writeText(code);
        showToast(`Código ${code} copiado. Pégalo en Downloader`);
      } catch {
        const tmp = document.createElement('input');
        tmp.value = code;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
        showToast(`Código ${code} copiado`);
      }
    });
  });

  /* ---------- 6. Interactive TV Preview ---------- */
  const tvTabs = document.querySelectorAll('.tv-tab');
  const tvViews = document.querySelectorAll('.tv-view');

  tvTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-mode');
      tvTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle('active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
      });
      tvViews.forEach((v) => {
        v.classList.toggle('active', v.id === `tvView-${mode}`);
      });
    });
  });

  const showcaseItems = [
    {
      type: 'EMTHI TV · PELÍCULA',
      rating: '★ 8.7',
      meta: '2025 · 2 h 28 min · Acción · Ciencia ficción',
      title: 'Horizonte Orbital',
      plot: 'Una expedición interplanetaria descubre una señal desconocida más allá de Júpiter que pondrá a prueba el destino de la humanidad.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(22, 75, 255, 0.56), rgba(0, 191, 255, 0.22) 34%, #05070e 76%)',
    },
    {
      type: 'EMTHI TV · SERIE',
      rating: '★ 9.1',
      meta: '2024 · 4 Temporadas · Drama · Aventura',
      title: 'Imperio Dorado',
      plot: 'Dos dinastías enfrentadas por el control de una ciudad futurista desatan una lucha silenciosa donde ninguna alianza es eterna.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(255, 170, 0, 0.48), rgba(255, 211, 106, 0.18) 34%, #070503 76%)',
    },
    {
      type: 'EMTHI TV · PELÍCULA',
      rating: '★ 8.4',
      meta: '2025 · 2 h 06 min · Suspenso · Acción',
      title: 'Código Abisal',
      plot: 'En las profundidades del Pacífico, una estación submarina despierta un misterio oculto que amenaza a todo el planeta.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(0, 191, 255, 0.50), rgba(22, 75, 255, 0.22) 36%, #030912 76%)',
    },
    {
      type: 'EMTHI TV · SERIE',
      rating: '★ 8.9',
      meta: '2025 · 3 Temporadas · Acción · Ciencia ficción',
      title: 'Crónicas de Neón',
      plot: 'Un ex piloto de carreras clandestinas recorre los distritos nocturnos para rescatar a su hermana desaparecida.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(99, 102, 241, 0.52), rgba(0, 191, 255, 0.20) 36%, #060412 76%)',
    },
    {
      type: 'EMTHI TV · PELÍCULA',
      rating: '★ 8.3',
      meta: '2024 · 2 h 14 min · Acción · Aventura',
      title: 'Última Frontera',
      plot: 'Cuando una tormenta aísla el último enclave del norte, un equipo de rescate emprende una misión imposible contra el reloj.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(239, 68, 68, 0.45), rgba(255, 170, 0, 0.18) 34%, #0c0406 76%)',
    },
  ];

  const mockBackdrop = document.getElementById('mockBackdrop');
  const mockType = document.getElementById('mockType');
  const mockRating = document.getElementById('mockRating');
  const mockMeta = document.getElementById('mockMeta');
  const mockTitle = document.getElementById('mockTitle');
  const mockPlot = document.getElementById('mockPlot');
  const posters = document.querySelectorAll('.mock-poster');

  const selectShowcase = (idx) => {
    const item = showcaseItems[idx];
    if (!item) return;
    posters.forEach((p, i) => p.classList.toggle('active', i === idx));
    if (mockBackdrop) mockBackdrop.style.background = item.bg;
    if (mockType) mockType.textContent = item.type;
    if (mockRating) mockRating.textContent = item.rating;
    if (mockMeta) mockMeta.textContent = item.meta;
    if (mockTitle) mockTitle.textContent = item.title;
    if (mockPlot) mockPlot.textContent = item.plot;
  };

  posters.forEach((btn) => {
    const idx = Number(btn.getAttribute('data-poster') || '0');
    btn.addEventListener('click', () => selectShowcase(idx));
    btn.addEventListener('mouseenter', () => selectShowcase(idx));
  });

  // Multi-Screen Audio Switch
  const setMultiAudio = (slot) => {
    const s0 = document.getElementById('multiSlot0');
    const s1 = document.getElementById('multiSlot1');
    const p0 = document.getElementById('slotPill0');
    const p1 = document.getElementById('slotPill1');
    const d0 = document.getElementById('dockAudio0');
    const d1 = document.getElementById('dockAudio1');
    s0?.classList.toggle('active', slot === 0);
    s1?.classList.toggle('active', slot === 1);
    p0?.classList.toggle('active', slot === 0);
    p1?.classList.toggle('active', slot === 1);
    d0?.classList.toggle('active', slot === 0);
    d1?.classList.toggle('active', slot === 1);
    if (p0) p0.textContent = slot === 0 ? 'PANTALLA 1 · AUDIO ACTIVO' : 'PANTALLA 1 · SILENCIO';
    if (p1) p1.textContent = slot === 1 ? 'PANTALLA 2 · AUDIO ACTIVO' : 'PANTALLA 2 · SILENCIO';
  };
  document.getElementById('multiSlot0')?.addEventListener('click', () => setMultiAudio(0));
  document.getElementById('multiSlot1')?.addEventListener('click', () => setMultiAudio(1));
  document.getElementById('dockAudio0')?.addEventListener('click', () => setMultiAudio(0));
  document.getElementById('dockAudio1')?.addEventListener('click', () => setMultiAudio(1));

  // Player Icon Caption
  const playerCaption = document.getElementById('playerCaption');
  document.querySelectorAll('#tvView-player .icon-circle[data-caption]').forEach((btn) => {
    const updateCap = () => {
      if (playerCaption) playerCaption.textContent = btn.getAttribute('data-caption') || '';
    };
    btn.addEventListener('mouseenter', updateCap);
    btn.addEventListener('focus', updateCap);
    btn.addEventListener('click', updateCap);
  });

  /* ---------- 7. Keep Download Links & Version Always Up-To-Date ---------- */
  const formatMb = (bytes) => {
    const n = Number(bytes);
    if (!Number.isFinite(n) || n <= 0) return '';
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  };

  fetch(MANIFEST_URL, { cache: 'no-cache' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !data.version) return;
      const ver = `v${data.version}`;
      document.querySelectorAll('[data-version-short]').forEach((el) => (el.textContent = ver));

      const v7 = data.apks?.['armeabi-v7a'];
      const v8 = data.apks?.['arm64-v8a'];
      if (v7?.downloadUrl) {
        const a = document.getElementById('linkV7');
        if (a) a.href = v7.downloadUrl;
        const s = document.getElementById('sizeV7');
        if (s && v7.sizeBytes) s.textContent = formatMb(v7.sizeBytes);
      }
      if (v8?.downloadUrl) {
        const a = document.getElementById('linkV8');
        if (a) a.href = v8.downloadUrl;
        const s = document.getElementById('sizeV8');
        if (s && v8.sizeBytes) s.textContent = formatMb(v8.sizeBytes);
      }
    })
    .catch(() => {});

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
