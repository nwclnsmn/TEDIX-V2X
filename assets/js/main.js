(function () {
  // Переключение цветовых тем
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('[data-theme-set]');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const colors = { dark: '#0a0f1e', light: '#fafaf8' };

  function setTheme(theme) {
    if (!colors[theme]) theme = 'dark';
    root.dataset.theme = theme;
    themeButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.themeSet === theme));
    });
    if (themeColor) themeColor.content = colors[theme];
    try {
      localStorage.setItem('tedix-theme', theme);
    } catch (e) {}
  }

  themeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setTheme(button.dataset.themeSet);
    });
  });
  setTheme(root.dataset.theme || 'dark');

  // Мобильное меню
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobile-nav');

  function toggleMenu(open) {
    mobileNav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  burger.addEventListener('click', function () {
    toggleMenu(burger.getAttribute('aria-expanded') !== 'true');
  });

  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggleMenu(false);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') toggleMenu(false);
  });

  // Демонстрационная отправка формы
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
})();
