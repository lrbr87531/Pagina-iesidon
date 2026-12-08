/**
 * Modo oscuro - Institucion Etnoeducativa de Sidon
 */
(function () {
  const STORAGE_KEY = 'iesidon-theme';
  const root = document.documentElement;

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme, animate) {
    if (animate) {
      root.classList.add('theme-transition');
      window.setTimeout(function () { root.classList.remove('theme-transition'); }, 320);
    }
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#07110c' : '#165b9c');

    var btn = document.getElementById('themeToggleBtn');
    if (btn) {
      var isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
      btn.setAttribute('title', isDark ? 'Modo claro' : 'Modo oscuro');
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }
  }

  function toggleTheme() {
    var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark', true);
  }

  function ensureStylesheet() {
    if (!document.querySelector('link[data-dark-mode-css]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'css/dark-mode.css';
      link.setAttribute('data-dark-mode-css', '1');
      document.head.appendChild(link);
    }
  }

  function createToggle() {
    if (document.getElementById('themeToggleBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'themeToggleBtn';
    btn.className = 'theme-toggle';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Cambiar a modo oscuro');
    btn.title = 'Modo oscuro';
    btn.innerHTML = '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg><svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
    btn.addEventListener('click', toggleTheme);

    var sapred = document.querySelector('.btn-sapred');
    var nav = document.querySelector('.primary-nav');
    var headerInner = document.querySelector('.header-inner');
    if (sapred && sapred.parentNode) {
      sapred.parentNode.insertBefore(btn, sapred.nextSibling);
    } else if (nav) {
      nav.appendChild(btn);
    } else if (headerInner) {
      headerInner.appendChild(btn);
    } else {
      document.body.appendChild(btn);
    }
  }

  applyTheme(getPreferredTheme(), false);

  function boot() {
    ensureStylesheet();
    createToggle();
    applyTheme(getPreferredTheme(), false);

    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (e) {
        try {
          var saved = localStorage.getItem(STORAGE_KEY);
          if (saved !== 'dark' && saved !== 'light') {
            applyTheme(e.matches ? 'dark' : 'light', true);
          }
        } catch (err) {}
      };
      if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onChange);
      else if (typeof mq.addListener === 'function') mq.addListener(onChange);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
