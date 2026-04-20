// ════════════════════════════════════════════════════════════
//  KinoFlex — Shared UI (nav + footer)
//  Подключается на всех страницах
// ════════════════════════════════════════════════════════════

(function() {
  // Determine root path relative to current page
  const loc = window.location.pathname;
  const depth = (loc.match(/\//g) || []).length - 1;
  const root = depth <= 1 ? './' : '../';

  // ── NAV ──
  const navEl = document.getElementById('kf-nav');
  if (navEl) {
    navEl.innerHTML = `
      <a href="${root}landing/index.html" class="logo">Kino<span>Flex</span></a>
      <ul>
        <li><a href="${root}landing/index.html#how">Как работает</a></li>
        <li><a href="${root}landing/index.html#sources">Источники</a></li>
        <li><a href="${root}landing/index.html#monetize">Монетизация</a></li>
        <li><a href="${root}partner/index.html" class="nav-cta">Партнёрам</a></li>
      </ul>
    `;
  }

  // ── FOOTER ──
  const footEl = document.getElementById('kf-footer');
  if (footEl) {
    footEl.innerHTML = `
      <div class="kf-footer-grid">
        <div>
          <span class="foot-logo">Kino<span>Flex</span></span>
          <p class="foot-desc">Видеобалансер нового поколения. Фильмы и сериалы из ВКонтакте, Rutube, YouTube и других открытых источников — в одном плеере.</p>
        </div>
        <div>
          <h4>Навигация</h4>
          <ul>
            <li><a href="${root}landing/index.html">Главная</a></li>
            <li><a href="${root}player/index.html">Плеер</a></li>
            <li><a href="${root}partner/index.html">Партнёрам</a></li>
          </ul>
        </div>
        <div>
          <h4>Документы</h4>
          <ul>
            <li><a href="${root}docs/privacy.html">Политика конфиденциальности</a></li>
            <li><a href="${root}docs/terms.html">Пользовательское соглашение</a></li>
            <li><a href="${root}docs/dmca.html">DMCA / Авторские права</a></li>
            <li><a href="${root}docs/cookies.html">Политика Cookie</a></li>
          </ul>
        </div>
        <div>
          <h4>Контакты</h4>
          <ul>
            <li><a href="mailto:${KF.partnerEmail}">${KF.partnerEmail}</a></li>
            <li><a href="${root}partner/index.html">Партнёрская программа</a></li>
            <li><a href="${root}docs/terms.html">Правила использования</a></li>
          </ul>
        </div>
      </div>
      <div class="kf-footer-bottom">
        <span class="copy">© ${new Date().getFullYear()} KinoFlex. Все права защищены.</span>
        <div class="foot-links">
          <a href="${root}docs/privacy.html">Конфиденциальность</a>
          <a href="${root}docs/terms.html">Соглашение</a>
          <a href="${root}docs/dmca.html">DMCA</a>
          <a href="${root}docs/cookies.html">Cookie</a>
        </div>
      </div>
    `;
  }
})();
