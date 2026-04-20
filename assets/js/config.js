// ════════════════════════════════════════════════════════════════
//  KinoFlex — ГЛАВНЫЙ КОНФИГ
//  Все настройки рекламы, источников — здесь
//  Редактируйте только этот файл!
// ════════════════════════════════════════════════════════════════

const KF = {

  // ── РЕКЛАМА (VAST / Clickadilla) ─────────────────────────────
  ad: {
    enabled: true,
    vastUrl: 'https://vast.yomeno.xyz/vast?spot_id=1488670',
    vastUrl: 'https://vast.yomeno.xyz/vast?spot_id=1488671',
    skipAfter: 59,        // через сколько секунд появляется кнопка "Пропустить"
    maxDuration: 60,     // максимальная длина преролла (сек)
  },

  // ── ИСТОЧНИКИ ─────────────────────────────────────────────────
  // Порядок = порядок отображения кнопок
  sources: [
    { id: 'namy',      label: 'Namy',        type: 'iframe',  url: (kp,s,e) => `https://api.namy.ws/embed/movie/${kp}?season=${s}&episode=${e}` },
    { id: 'atomics',   label: 'Atomics',     type: 'iframe',  url: (kp,s,e) => `https://api1690380040.atomics.ws/embed/kp/${kp}?season=${s}&episode=${e}` },
    { id: 'marts',     label: 'Marts',       type: 'iframe',  url: (kp,s,e) => `https://api.marts.ws/embed/movie/${kp}?season=${s}&episode=${e}` },
    { id: 'domem',     label: 'Domem',       type: 'iframe',  url: (kp,s,e) => `https://api.domem.ws/embed/movie/${kp}?season=${s}&episode=${e}` },
    { id: 'obrut',     label: 'Obrut',       type: 'iframe',  url: (kp,s,e) => `https://5414e3c9.obrut.show/embed/kDN?kinopoisk_id=${kp}&season=${s}&episode=${e}` },
    { id: 'embess',    label: 'Embess',      type: 'iframe',  url: (kp,s,e) => `https://api.embess.ws/embed/kp/${kp}?season=${s}&episode=${e}` },
    { id: 'cdnvh',     label: 'CDNvideoHub', type: 'cdnvh',   publisherId: '1617' },
    { id: 'vkpoisk',        label: 'VK Video',    type: 'search',  engine: 'vk' },
    { id: 'rutubepoisk',    label: 'Rutube',      type: 'search',  engine: 'rutube' },
    { id: 'youtubepoisk',   label: 'YouTube',     type: 'search',  engine: 'youtube' },
    { id: 'kinopoisk.one',    label: 'Like',      type: 'iframe',  url: (kp,s,e) => `https://www.kinopoisk.one/film/${kp}?season=${s}&episode=${e}` },
    { id: 'kinopoisk.cfd',    label: 'Super',      type: 'iframe',  url: (kp,s,e) => `https://www.kinopoisk.cfd/film/${kp}?season=${s}&episode=${e}` },
    { id: 'kinopoisk.vip',   label: 'VIP',     type: 'iframe',  url: (kp,s,e) => `https://www.kinopoisk.vip/film/${kp}?season=${s}&episode=${e}` },
    { id: 'kinopoisk.gold',   label: 'GOLD',     type: 'iframe',  url: (kp,s,e) => `https://www.kinopoisk.gold/film/${kp}?season=${s}&episode=${e}` },
    { id: 'kinopoisk.cx',   label: 'SILVER',     type: 'iframe',  url: (kp,s,e) => `https://www.kinopoisk.cx/film/${kp}?season=${s}&episode=${e}` },
    { id: 'ggpoisk.cx',   label: 'ProPoisk',     type: 'iframe',  url: (kp,s,e) => `https://www.ggpoisk.ru/film/${kp}?season=${s}&episode=${e}` },
    { id: 'sspoisk.cx',   label: 'Poisk',     type: 'iframe',  url: (kp,s,e) => `https://www.sspoisk.ru/film/${kp}?season=${s}&episode=${e}` },
    { id: 'lutube',    label: 'Lutube',      type: 'iframe',  url: (kp,s,e,title, year) => `https://lutube.base44.app/search?q=${kp}?season=${s}&episode=${e}&title=${title}&year=${year}` },
    { id: 'plvideo',   label: 'PlVideo',     type: 'iframe',  url: (kp,s,e,title, year) => `https://plvideo.base44.app/search?q=${kp}?season=${s}&episode=${e}&title=${title}&year=${year}` },
    ],

  // ── ПОИСКОВЫЕ URL ДЛЯ VK / RUTUBE / YOUTUBE ──────────────────
  searchEngines: {
    vk:      (title, year) => `https://vk.com/video?q=${encodeURIComponent(title + ' ' + year)}&hd=1`,
    rutube:  (title, year) => `https://rutube.ru/search/?query=${encodeURIComponent(title + ' ' + year + ' смотреть онлайн')}`,
    youtube: (title, year) => `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' ' + year + ' полный фильм')}`,
  },

  // ── KINOPOISK API ─────────────────────────────────────────────
  kpApiKey: '960dc4e3-9eae-4072-8f0c-98a5ed6c0d2a',

  // ── ПАРТНЁРСКАЯ ПОЧТА ─────────────────────────────────────────
  partnerEmail: 'ginkdev@mail.ru',

  // ── САЙТ ─────────────────────────────────────────────────────
  siteUrl: 'https://kinoflex.ru',
  siteName: 'KinoFlex',
};
