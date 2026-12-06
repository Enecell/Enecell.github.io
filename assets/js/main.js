(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 年份 ---------- */
  const year = new Date().getFullYear();
  document.querySelectorAll('.year').forEach((el) => {
    el.textContent = String(year);
  });

  /* ---------- 主题切换 ---------- */
  const themeToggle = document.querySelector('.theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const syncThemeUI = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    if (themeToggle) {
      const label = isDark ? '切换到浅色模式' : '切换到深色模式';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
      themeToggle.setAttribute('aria-pressed', String(isDark));
    }

    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#111316' : '#f4f1ea');
    }
  };

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next =
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      syncThemeUI();
    });
  }

  // 用户没有手动选择时，跟随系统主题变化
  themeQuery.addEventListener?.('change', (event) => {
    if (localStorage.getItem('theme')) return;
    document.documentElement.setAttribute(
      'data-theme',
      event.matches ? 'dark' : 'light'
    );
    syncThemeUI();
  });

  /* ---------- 入场动效 ---------- */
  const revealTargets = document.querySelectorAll('.reveal');

  revealTargets.forEach((el, index) => {
    el.style.setProperty('--reveal-delay', `${(index % 5) * 70}ms`);
  });

  if (reduceMotion || typeof IntersectionObserver === 'undefined') {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 导航高亮 ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  if (sections.length && typeof IntersectionObserver !== 'undefined') {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => navObserver.observe(section));

    // 回到首屏时清除高亮，避免停留在最后一个栏目
    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < 160) {
          navLinks.forEach((link) => link.classList.remove('is-active'));
        }
      },
      { passive: true }
    );
  }

  /* ---------- 回到顶部 ---------- */
  const toTop = document.querySelector('.to-top');

  if (toTop) {
    const toggleToTop = () => {
      toTop.classList.toggle('is-visible', window.scrollY > 640);
    };

    window.addEventListener('scroll', toggleToTop, { passive: true });
    toggleToTop();

    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
})();
