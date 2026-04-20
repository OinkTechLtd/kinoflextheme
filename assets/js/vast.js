// ════════════════════════════════════════════════════════════
//  KinoFlex — VAST Ad Player
//  Парсит VAST XML и показывает видео-преролл
// ════════════════════════════════════════════════════════════

const KFAd = {

  _overlay: null,
  _video: null,
  _timer: null,
  _skipBtn: null,
  _timerEl: null,
  _interval: null,
  _callback: null,

  // Инициализация элементов DOM
  init() {
    this._overlay  = document.getElementById('adOverlay');
    this._video    = document.getElementById('adVideo');
    this._skipBtn  = document.getElementById('adSkipBtn');
    this._timerEl  = document.getElementById('adTimerTxt');

    if (this._skipBtn) {
      this._skipBtn.addEventListener('click', () => this.skip());
    }
    if (this._video) {
      this._video.addEventListener('ended', () => this.skip());
      this._video.addEventListener('error', () => this.skip());
    }
  },

  // Запустить рекламу, потом вызвать callback
  async run(callback) {
    this._callback = callback;

    if (!KF.ad.enabled) {
      callback();
      return;
    }

    // Загрузить VAST
    const mediaUrl = await this._fetchVAST(KF.ad.vastUrl);

    if (!mediaUrl) {
      // VAST не получился — показываем баннер-заглушку или сразу пропускаем
      this._showFallback(callback);
      return;
    }

    // Показываем оверлей
    if (this._overlay) this._overlay.style.display = 'flex';

    // Запускаем видео
    if (this._video) {
      this._video.src = mediaUrl;
      this._video.play().catch(() => this.skip());
    }

    // Таймер
    this._startTimer();
  },

  // Парсинг VAST XML
  async _fetchVAST(url) {
    try {
      const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;
      const res = await fetch(proxyUrl, { signal: AbortSignal.timeout(5000) });
      const text = await res.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'text/xml');

      // MediaFile
      const mediaFiles = doc.querySelectorAll('MediaFile');
      for (const mf of mediaFiles) {
        const type = mf.getAttribute('type') || '';
        if (type.includes('mp4') || type.includes('video')) {
          return mf.textContent.trim();
        }
      }
      // Fallback: любой MediaFile
      const first = doc.querySelector('MediaFile');
      if (first) return first.textContent.trim();

      return null;
    } catch (e) {
      console.warn('KFAd: VAST fetch failed', e);
      return null;
    }
  },

  _startTimer() {
    let secs = KF.ad.maxDuration || 30;
    let skipAt = KF.ad.skipAfter || 5;

    if (this._timerEl) this._timerEl.textContent = secs;
    if (this._skipBtn) this._skipBtn.style.display = 'none';

    this._interval = setInterval(() => {
      secs--;
      if (this._timerEl) this._timerEl.textContent = secs;

      if (secs <= (KF.ad.maxDuration - skipAt) || secs <= 0) {
        if (this._skipBtn) this._skipBtn.style.display = 'block';
      }
      if (secs <= 0) {
        this.skip();
      }
    }, 1000);
  },

  _showFallback(callback) {
    // Нет видео — показываем 5-секундный таймер без видео
    if (this._overlay) {
      this._overlay.style.display = 'flex';
      const vid = document.getElementById('adVideo');
      if (vid) vid.style.display = 'none';
      const fb = document.getElementById('adFallback');
      if (fb) fb.style.display = 'flex';
    }
    this._callback = callback;
    this._startTimer();
  },

  skip() {
    clearInterval(this._interval);
    if (this._overlay) this._overlay.style.display = 'none';
    if (this._video) { this._video.pause(); this._video.src = ''; }
    if (this._callback) {
      const cb = this._callback;
      this._callback = null;
      cb();
    }
  },
};
