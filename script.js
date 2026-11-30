// ── THEME SWITCHER (DARK / LIGHT) ──
function initTheme() {
  const toggleBtn = document.getElementById('theme-btn');
  const themeIcon = document.getElementById('theme-icon');

  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'dark') {
      // Sun icon when in dark mode (click to switch to light)
      themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>';
    } else {
      // Moon icon when in light mode (click to switch to dark)
      themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>';
    }
  }
}

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── ACTIVE DOCK SCROLL SPY ──
function initScrollSpy() {
  const sections = document.querySelectorAll('header[id], section[id]');
  const dockBtns = document.querySelectorAll('.bottom-dock .dock-btn[href^="#"]');

  function setActiveDock(id) {
    dockBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('href') === `#${id}`);
    });
  }

  function isAtBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
  }

  const observer = new IntersectionObserver((entries) => {
    if (isAtBottom()) {
      setActiveDock('contact');
      return;
    }
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveDock(entry.target.getAttribute('id'));
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  });

  sections.forEach(sec => observer.observe(sec));

  // Ensure last section (#contact) activates when scrolled to the bottom
  window.addEventListener('scroll', () => {
    if (isAtBottom()) {
      setActiveDock('contact');
    }
  }, { passive: true });
}

// ── COLLAPSIBLE EXPERIENCE DROPDOWNS ──
function initExperienceCollapsible() {
  const cards = document.querySelectorAll('.exp-card');
  cards.forEach(card => {
    const toggleBtn = card.querySelector('.exp-toggle-btn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = card.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
    });
  });
}

// ── PROJECTS "SEE MORE" TOGGLE ──
function initProjectsSeeMore() {
  const toggleBtn = document.getElementById('projects-see-more-btn');
  const moreContainer = document.getElementById('projects-more-container');
  const btnText = document.getElementById('projects-see-more-text');

  if (!toggleBtn || !moreContainer) return;

  toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const isExpanded = moreContainer.classList.toggle('expanded');
    toggleBtn.classList.toggle('expanded', isExpanded);
    toggleBtn.setAttribute('aria-expanded', isExpanded);
    if (btnText) {
      btnText.textContent = isExpanded ? 'See less' : 'See more';
    }
  });
}

// ── ONE-CLICK EMAIL COPY WITH MAILTO FALLBACK ──
function initEmailCopy() {
  const copyBtn = document.getElementById('copy-email-btn');
  const copyText = document.getElementById('copy-email-text');
  if (!copyBtn || !copyText) return;

  const email = copyBtn.getAttribute('data-email') || 'gudellysaikumar@gmail.com';
  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      window.location.href = `mailto:${email}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      copyText.textContent = 'Copied!';
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyText.textContent = email;
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// ── INITIALIZE ON DOM READY ──
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollSpy();
  initExperienceCollapsible();
  initProjectsSeeMore();
  initEmailCopy();
});
