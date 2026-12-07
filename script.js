const EMAIL_ADDRESS = 'gudellysaikumar@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/saikumar-gudelly/';
const GITHUB_URL = 'https://github.com/saikumargudelly';
const GITLAB_URL = 'https://gitlab.com/saikumargudelly';
const X_URL = 'https://x.com/g_saikumar_';

// ── THEME SWITCHER (DARK DEFAULT / LIGHT) ──
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeMeta(next);
}

function updateThemeMeta(theme) {
  const themeIcon = document.getElementById('theme-icon');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? '#09090B' : '#FFFFFF');
  }
  if (!themeIcon) return;

  if (theme === 'dark') {
    themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>';
  } else {
    themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>';
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeMeta(savedTheme);

  const toggleBtn = document.getElementById('theme-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }
}

// ── LIVE IST CLOCK (ASIA/KOLKATA) ──
function initLiveClock() {
  const clockEl = document.getElementById('live-ist-clock');
  if (!clockEl) return;

  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  function updateClock() {
    const parts = formatter.formatToParts(new Date());
    const hh = parts.find(p => p.type === 'hour')?.value || '00';
    const mm = parts.find(p => p.type === 'minute')?.value || '00';
    clockEl.innerHTML = `${hh}<span class="clock-colon">:</span>${mm}`;
  }

  updateClock();
  setInterval(updateClock, 15000);
}

// ── SMOOTH SCROLL ──
function scrollToTarget(selector) {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── ACTIVE TOP NAV SCROLL SPY ──
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link[href^="#"]');

  function setActiveNav(id) {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  }

  function isAtBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
  }

  const observer = new IntersectionObserver((entries) => {
    if (isAtBottom()) {
      setActiveNav('contact');
      return;
    }
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveNav(entry.target.getAttribute('id'));
      }
    });
  }, {
    rootMargin: '-18% 0px -62% 0px',
    threshold: 0
  });

  sections.forEach(sec => observer.observe(sec));

  window.addEventListener('scroll', () => {
    if (window.scrollY < 120) {
      setActiveNav('');
    } else if (isAtBottom()) {
      setActiveNav('contact');
    }
  }, { passive: true });
}

// ── COLLAPSIBLE EXPERIENCE ACCORDIONS ──
function initExperienceCollapsible() {
  document.querySelectorAll('.exp-row').forEach(row => {
    const toggleBtn = row.querySelector('.exp-toggle-btn');
    if (!toggleBtn) return;

    function toggleRow() {
      const isOpen = row.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    }

    toggleBtn.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      toggleRow();
    });

    toggleBtn.addEventListener('keydown', (e) => {
      if (e.target.closest('a')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleRow();
      }
    });
  });
}

// ── PROJECTS "SEE MORE" TOGGLE ──
function initProjectsSeeMore() {
  const toggleBtn = document.getElementById('projects-see-more-btn');
  const moreContainer = document.getElementById('projects-more-container');
  const btnText = document.getElementById('projects-see-more-text');

  if (!toggleBtn || !moreContainer) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = moreContainer.classList.toggle('expanded');
    toggleBtn.classList.toggle('expanded', isExpanded);
    toggleBtn.setAttribute('aria-expanded', String(isExpanded));
    if (btnText) {
      btnText.textContent = isExpanded ? 'See less' : 'See more (4)';
    }
  });
}

// ── ONE-CLICK EMAIL COPY WITH MAILTO FALLBACK ──
function fallbackCopyText(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

async function copyEmail(buttonEl) {
  const labelEl = buttonEl ? buttonEl.querySelector('.copy-email-label') : null;
  const originalText = labelEl ? labelEl.textContent : '';
  let copied = false;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      copied = true;
    } catch {
      copied = fallbackCopyText(EMAIL_ADDRESS);
    }
  } else {
    copied = fallbackCopyText(EMAIL_ADDRESS);
  }

  if (copied) {
    if (labelEl) {
      labelEl.textContent = 'Copied!';
      clearTimeout(buttonEl._copyTimer);
      buttonEl._copyTimer = setTimeout(() => {
        labelEl.textContent = originalText;
      }, 2000);
    }
    return;
  }

  window.location.href = `mailto:${EMAIL_ADDRESS}`;
}

function initEmailCopy() {
  ['copy-email-hero-btn', 'copy-email-btn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => copyEmail(btn));
    }
  });
}

// ── ⌘K COMMAND PALETTE ──
function initCommandPalette() {
  const trigger = document.getElementById('cmdk-trigger');
  const overlay = document.getElementById('cmdk-overlay');
  const input = document.getElementById('cmdk-input');
  const listEl = document.getElementById('cmdk-list');

  if (!overlay || !input || !listEl) return;

  const commands = [
    { group: 'Sections', label: 'Experience', meta: 'Jump to #experience', run: () => scrollToTarget('#experience') },
    { group: 'Sections', label: 'Projects', meta: 'Jump to #projects', run: () => scrollToTarget('#projects') },
    { group: 'Sections', label: 'Tech Stack', meta: 'Jump to #skills', run: () => scrollToTarget('#skills') },
    { group: 'Sections', label: 'Contact', meta: 'Jump to #contact', run: () => scrollToTarget('#contact') },
    { group: 'Sections', label: 'Back to Top', meta: 'Jump to #top', run: () => scrollToTarget('#top') },
    {
      group: 'Actions',
      label: 'Copy Email',
      meta: EMAIL_ADDRESS,
      run: () => copyEmail(document.getElementById('copy-email-hero-btn'))
    },
    { group: 'Actions', label: 'Toggle Theme', meta: 'Dark / Light', run: toggleTheme },
    {
      group: 'Actions',
      label: 'Open LinkedIn',
      meta: 'External ↗',
      run: () => window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer')
    },
    {
      group: 'Actions',
      label: 'Open GitHub',
      meta: '@saikumargudelly ↗',
      run: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer')
    },
    {
      group: 'Actions',
      label: 'Open GitLab',
      meta: '@saikumargudelly ↗',
      run: () => window.open(GITLAB_URL, '_blank', 'noopener,noreferrer')
    },
    {
      group: 'Actions',
      label: 'Open X',
      meta: '@g_saikumar_ ↗',
      run: () => window.open(X_URL, '_blank', 'noopener,noreferrer')
    },
    {
      group: 'Actions',
      label: 'Request Resume',
      meta: 'Email request',
      run: () => { window.location.href = `mailto:${EMAIL_ADDRESS}?subject=Resume%20Request`; }
    }
  ];

  let filtered = commands.slice();
  let selectedIndex = 0;

  function renderList() {
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'cmdk-empty';
      empty.textContent = 'No matching sections or actions.';
      listEl.appendChild(empty);
      return;
    }

    let currentGroup = '';
    filtered.forEach((cmd, idx) => {
      if (cmd.group !== currentGroup) {
        currentGroup = cmd.group;
        const groupLabel = document.createElement('div');
        groupLabel.className = 'cmdk-group-label';
        groupLabel.textContent = currentGroup;
        listEl.appendChild(groupLabel);
      }

      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'cmdk-item';
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(idx === selectedIndex));

      const titleSpan = document.createElement('span');
      titleSpan.textContent = cmd.label;

      const metaSpan = document.createElement('span');
      metaSpan.className = 'cmdk-item-meta';
      metaSpan.textContent = cmd.meta;

      item.appendChild(titleSpan);
      item.appendChild(metaSpan);

      item.addEventListener('mouseenter', () => {
        selectedIndex = idx;
        updateSelection();
      });

      item.addEventListener('click', () => executeCommand(cmd));
      listEl.appendChild(item);
    });
  }

  function updateSelection() {
    const items = listEl.querySelectorAll('.cmdk-item');
    items.forEach((el, idx) => {
      const isSelected = idx === selectedIndex;
      el.setAttribute('aria-selected', String(isSelected));
      if (isSelected) {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function executeCommand(cmd) {
    closePalette();
    cmd.run();
  }

  function openPalette() {
    overlay.hidden = false;
    overlay.setAttribute('aria-hidden', 'false');
    input.value = '';
    filtered = commands.slice();
    selectedIndex = 0;
    renderList();
    input.focus();
  }

  function closePalette() {
    overlay.hidden = true;
    overlay.setAttribute('aria-hidden', 'true');
  }

  if (trigger) {
    trigger.addEventListener('click', openPalette);
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closePalette();
    }
  });

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    filtered = commands.filter(cmd =>
      cmd.label.toLowerCase().includes(query) ||
      cmd.meta.toLowerCase().includes(query) ||
      cmd.group.toLowerCase().includes(query)
    );
    selectedIndex = 0;
    renderList();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        selectedIndex = (selectedIndex + 1) % filtered.length;
        updateSelection();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
        updateSelection();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        executeCommand(filtered[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.hidden) {
        openPalette();
      } else {
        closePalette();
      }
    } else if (e.key === 'Escape' && !overlay.hidden) {
      e.preventDefault();
      closePalette();
    }
  });
}

// ── SHARED SVG CURSOR-REACTIVE SPOTLIGHT HELPER ──
function bindRadialSpotlight(containerId, gradientId, viewBoxW, viewBoxH, defaultX, defaultY) {
  const container = document.getElementById(containerId);
  const gradient = document.getElementById(gradientId);
  if (!container || !gradient) return;

  container.addEventListener('pointermove', (e) => {
    const svg = container.querySelector('svg');
    const rect = (svg || container).getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(viewBoxW, ((e.clientX - rect.left) / rect.width) * viewBoxW));
    const y = Math.max(0, Math.min(viewBoxH, ((e.clientY - rect.top) / rect.height) * viewBoxH));
    gradient.setAttribute('cx', x.toFixed(1));
    gradient.setAttribute('cy', y.toFixed(1));
  });

  container.addEventListener('pointerleave', () => {
    gradient.setAttribute('cx', String(defaultX));
    gradient.setAttribute('cy', String(defaultY));
  });
}

// ── CURSIVE SIGNATURE DRAW ANIMATION ON VIEW & REPLAY CLICK ──
function initSignatureReplay() {
  const btn = document.getElementById('sig-replay-btn');
  if (!btn) return;

  function triggerDraw() {
    btn.classList.remove('animating');
    void btn.offsetWidth;
    btn.classList.add('animating');
  }

  btn.addEventListener('click', triggerDraw);

  const observer = new IntersectionObserver((entries, obs) => {
    if (entries.some(e => e.isIntersecting)) {
      triggerDraw();
      obs.disconnect();
    }
  }, { threshold: 0.35 });
  observer.observe(btn);
}

// ── GITHUB CONTRIBUTIONS GRAPH ──
async function initGitHubContributions() {
  const root = document.getElementById('gh-contrib-root');
  if (!root) return;

  const PROFILE_URL = 'https://github.com/saikumargudelly';
  const API_URL = 'https://github-contributions-api.jogruber.de/v4/saikumargudelly?y=last';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const renderFallback = () => {
    root.innerHTML = `
      <div class="gh-contrib-fallback">
        <span>Unable to load GitHub contributions right now.</span>
        <a href="${PROFILE_URL}" target="_blank" rel="noopener noreferrer" class="gh-contrib-link">View @saikumargudelly on GitHub ↗</a>
      </div>
    `;
  };

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const contributions = Array.isArray(data.contributions) ? data.contributions : [];
    if (contributions.length === 0) {
      renderFallback();
      return;
    }

    const total = data.total && typeof data.total.lastYear === 'number'
      ? data.total.lastYear
      : contributions.reduce((sum, item) => sum + (item.count || 0), 0);

    const firstDayOffset = new Date(`${contributions[0].date}T00:00:00`).getDay();
    const totalCells = firstDayOffset + contributions.length;
    const totalWeeks = Math.ceil(totalCells / 7);

    const monthLabels = new Array(totalWeeks).fill('');
    let lastMonth = -1;
    let lastLabelCol = -3;

    contributions.forEach((item, idx) => {
      const col = Math.floor((firstDayOffset + idx) / 7);
      const month = new Date(`${item.date}T00:00:00`).getMonth();
      if (month !== lastMonth) {
        if (col - lastLabelCol >= 3) {
          monthLabels[col] = MONTHS[month];
          lastLabelCol = col;
        }
        lastMonth = month;
      }
    });

    const monthsHtml = monthLabels
      .map(label => `<span class="gh-contrib-month">${label}</span>`)
      .join('');

    const leadingHtml = Array.from({ length: firstDayOffset }, () =>
      '<span class="gh-cell-empty" aria-hidden="true"></span>'
    ).join('');

    const formatDate = (isoDate) => {
      const d = new Date(`${isoDate}T00:00:00`);
      const day = String(d.getDate()).padStart(2, '0');
      const month = MONTHS[d.getMonth()];
      const year = d.getFullYear();
      return `${day} ${month} ${year}`;
    };

    const cellsHtml = contributions.map((item) => {
      const count = item.count || 0;
      const level = Math.min(4, Math.max(0, Number(item.level) || 0));
      const label = `${count} ${count === 1 ? 'contribution' : 'contributions'} on ${formatDate(item.date)}`;
      return `<button type="button" class="gh-cell" data-level="${level}" data-tooltip="${label}" aria-label="${label}"></button>`;
    }).join('');

    root.innerHTML = `
      <div class="gh-contrib-scroll">
        <div class="gh-contrib-inner">
          <div class="gh-contrib-months" aria-hidden="true">${monthsHtml}</div>
          <div class="gh-contrib-grid" role="grid" aria-label="GitHub contribution calendar">${leadingHtml}${cellsHtml}</div>
        </div>
      </div>
      <div class="gh-contrib-footer">
        <span>${total.toLocaleString('en-US')} contributions in the last year on <a href="${PROFILE_URL}" target="_blank" rel="noopener noreferrer" class="gh-contrib-link">GitHub</a>.</span>
        <div class="gh-contrib-legend" aria-hidden="true">
          <span>Less</span>
          <span class="gh-cell" data-level="0"></span>
          <span class="gh-cell" data-level="1"></span>
          <span class="gh-cell" data-level="2"></span>
          <span class="gh-cell" data-level="3"></span>
          <span class="gh-cell" data-level="4"></span>
          <span>More</span>
        </div>
      </div>
    `;

    let tooltip = document.getElementById('gh-contrib-tooltip');
    if (!tooltip) {
      tooltip = document.createElement('div');
      tooltip.id = 'gh-contrib-tooltip';
      tooltip.className = 'gh-contrib-tooltip';
      tooltip.setAttribute('role', 'tooltip');
      document.body.appendChild(tooltip);
    }

    const showTooltip = (target) => {
      const text = target.getAttribute('data-tooltip');
      if (!text) return;
      const rect = target.getBoundingClientRect();
      tooltip.textContent = text;
      tooltip.style.left = `${rect.left + rect.width / 2}px`;
      tooltip.style.top = `${rect.top - 8}px`;
      tooltip.classList.add('visible');
    };

    const hideTooltip = () => {
      tooltip.classList.remove('visible');
    };

    const grid = root.querySelector('.gh-contrib-grid');
    if (grid) {
      grid.addEventListener('mouseover', (e) => {
        const cell = e.target.closest('.gh-cell');
        if (cell) showTooltip(cell);
      });
      grid.addEventListener('mouseout', (e) => {
        if (e.target.closest('.gh-cell')) hideTooltip();
      });
      grid.addEventListener('focusin', (e) => {
        const cell = e.target.closest('.gh-cell');
        if (cell) showTooltip(cell);
      });
      grid.addEventListener('focusout', hideTooltip);
    }
  } catch {
    renderFallback();
  }
}

// ── INITIALIZE ON DOM READY ──
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLiveClock();
  bindRadialSpotlight('hero-banner', 'sg-radial-gradient', 556, 354, 278, 177);
  bindRadialSpotlight('footer-logotype-band', 'logotype-spotlight', 1378, 258, 980, 129);
  initSignatureReplay();
  initSmoothScroll();
  initScrollSpy();
  initExperienceCollapsible();
  initProjectsSeeMore();
  initEmailCopy();
  initCommandPalette();
  initGitHubContributions();
});
