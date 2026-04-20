// ════════════════════════════════════════════════════════════
//  KinoFlex — State Manager
//  Сохраняет выбор источника, сезона, серии, озвучки
//  для каждого фильма отдельно (по kp_id)
// ════════════════════════════════════════════════════════════

const KFState = {

  _KEY_PREFIX: 'kf_',
  _GLOBAL_KEY: 'kf_global',

  // Загрузить состояние для конкретного фильма
  load(kpId) {
    try {
      const global = JSON.parse(localStorage.getItem(this._GLOBAL_KEY) || '{}');
      const film   = JSON.parse(localStorage.getItem(this._KEY_PREFIX + kpId) || '{}');
      return {
        // Глобальные (одни на всё)
        source:      global.source      || KF.sources[0].id,
        translation: global.translation || 'multi',
        // Per-film
        season:  parseInt(film.season)  || 1,
        episode: parseInt(film.episode) || 1,
      };
    } catch(e) {
      return { source: KF.sources[0].id, translation: 'multi', season: 1, episode: 1 };
    }
  },

  // Сохранить текущее состояние
  save(kpId, { source, translation, season, episode }) {
    try {
      // Глобальные предпочтения
      const global = JSON.parse(localStorage.getItem(this._GLOBAL_KEY) || '{}');
      if (source)      global.source = source;
      if (translation) global.translation = translation;
      localStorage.setItem(this._GLOBAL_KEY, JSON.stringify(global));

      // Per-film
      const film = JSON.parse(localStorage.getItem(this._KEY_PREFIX + kpId) || '{}');
      if (season  !== undefined) film.season  = season;
      if (episode !== undefined) film.episode = episode;
      localStorage.setItem(this._KEY_PREFIX + kpId, JSON.stringify(film));
    } catch(e) {}
  },

  // Прочитать параметры из URL (приоритет над localStorage)
  fromUrl() {
    const p = new URLSearchParams(window.location.search);
    return {
      kpId:    p.get('kp_id')    || null,
      season:  parseInt(p.get('season'))  || null,
      episode: parseInt(p.get('episode')) || null,
      source:  p.get('source')   || null,
      type:    p.get('type')     || 'movie', // 'movie' | 'series'
      title:   p.get('title')    || '',
    };
  },
};
