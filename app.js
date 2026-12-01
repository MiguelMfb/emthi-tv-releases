/* EMTHI TV — Interactive Website Controller */
(() => {
  'use strict';

  const MANIFEST_URL = 'https://raw.githubusercontent.com/MiguelMfb/emthi-tv-releases/main/version.json';

  /* ---------- 1. Scroll Progress & Navbar Glass ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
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

  /* ---------- 2. Mobile Menu ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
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

  /* ---------- 4. Mouse Spotlight Glow on Bento / Download Cards ---------- */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- 5. Toast Helper & Copy Downloader Code ---------- */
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
        showToast(`Código Downloader ${code} copiado al portapapeles`);
      } catch {
        const tmp = document.createElement('input');
        tmp.value = code;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
        showToast(`Código Downloader ${code} copiado`);
      }
    });
  });

  /* ---------- 6. Interactive OLED Smart TV Showcase ---------- */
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

  // Dynamic Home Showcase Data (simulates TMDB crossfade on card focus)
  const showcaseItems = [
    {
      type: 'EMTHI TV · PELÍCULA',
      rating: '★ 8.7',
      meta: '2025 · 148 min · Ciencia ficción · Acción',
      title: 'Horizonte Orbital',
      plot: 'Una expedición interplanetaria descubre una señal desconocida más allá de Júpiter que pondrá a prueba el destino de la humanidad.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(22, 75, 255, 0.56), rgba(0, 191, 255, 0.22) 34%, #05070e 76%)',
    },
    {
      type: 'EMTHI TV · SERIE',
      rating: '★ 9.1',
      meta: '2024 · 4 Temporadas · Drama · Aventura',
      title: 'Imperio Dorado',
      plot: 'Dos dinastías enfrentadas por el control de una metrópoli futurista desatan una lucha silenciosa donde ninguna alianza es eterna.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(255, 170, 0, 0.48), rgba(255, 211, 106, 0.18) 34%, #070503 76%)',
    },
    {
      type: 'EMTHI TV · PELÍCULA',
      rating: '★ 8.4',
      meta: '2025 · 126 min · Suspenso · Tecnología',
      title: 'Código Abisal',
      plot: 'En las profundidades del Pacífico, una estación autónoma despierta una inteligencia oculta que amenaza con apagar las redes globales.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(0, 191, 255, 0.50), rgba(22, 75, 255, 0.22) 36%, #030912 76%)',
    },
    {
      type: 'EMTHI TV · SERIE',
      rating: '★ 8.9',
      meta: '2025 · 3 Temporadas · Cyberpunk · Acción',
      title: 'Crónicas de Neón',
      plot: 'Un ex piloto de carreras clandestinas recorre los distritos nocturnos para recuperar la memoria cifrada de su hermana desaparecida.',
      bg: 'radial-gradient(circle at 75% 32%, rgba(99, 102, 241, 0.52), rgba(0, 191, 255, 0.20) 36%, #060412 76%)',
    },
    {
      type: 'EMTHI TV · PELÍCULA',
      rating: '★ 8.3',
      meta: '2024 · 134 min · Acción · Épica',
      title: 'Última Frontera',
      plot: 'Cuando la tormenta solar aísla el último enclave del norte, un grupo de rescatistas emprende una misión imposible contra el reloj.',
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

  // Interactive Multi-Screen Audio Toggle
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

  // Interactive Icon-Only Player Caption
  const playerCaption = document.getElementById('playerCaption');
  document.querySelectorAll('#tvView-player .icon-circle[data-caption]').forEach((btn) => {
    const updateCap = () => {
      if (playerCaption) playerCaption.textContent = btn.getAttribute('data-caption') || '';
    };
    btn.addEventListener('mouseenter', updateCap);
    btn.addEventListener('focus', updateCap);
    btn.addEventListener('click', updateCap);
  });

  /* ---------- 7. Live Sync with version.json on GitHub ---------- */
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
      const code = data.versionCode ? ` (código ${data.versionCode})` : '';

      document.querySelectorAll('[data-version-short]').forEach((el) => (el.textContent = ver));
      document.querySelectorAll('[data-version-badge]').forEach((el) => (el.textContent = `VERSIÓN ${data.version}`));
      document.querySelectorAll('[data-version-label]').forEach((el) => (el.textContent = `${ver}${code}`));

      const v7 = data.apks?.['armeabi-v7a'];
      const v8 = data.apks?.['arm64-v8a'];
      if (v7?.downloadUrl) {
        const a = document.getElementById('linkV7');
        if (a) a.href = v7.downloadUrl;
        const s = document.getElementById('sizeV7');
        if (s && v7.sizeBytes) s.textContent = formatMb(v7.sizeBytes);
        const h = document.getElementById('shaV7');
        if (h && v7.sha256) h.textContent = v7.sha256;
      }
      if (v8?.downloadUrl) {
        const a = document.getElementById('linkV8');
        if (a) a.href = v8.downloadUrl;
        const s = document.getElementById('sizeV8');
        if (s && v8.sizeBytes) s.textContent = formatMb(v8.sizeBytes);
        const h = document.getElementById('shaV8');
        if (h && v8.sha256) h.textContent = v8.sha256;
      }
    })
    .catch(() => {
      // Static verified fallback values already rendered in HTML
    });

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
