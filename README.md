# 🎬 KinoFlex v2 — Видеобалансер

Продакшн-версия. Многофайловый проект с VAST-рекламой, 12 источниками, поиском по KP API, сохранением состояния, партнёрским лендингом и юридическими документами.

---

## 📁 Структура

```
kinoflex/
├── index.html                    # Редирект → landing
├── landing/
│   └── index.html                # Главный лендинг + поиск фильмов
├── player/
│   └── index.html                # Плеер-балансер (основной файл)
├── partner/
│   └── index.html                # Партнёрский лендинг
├── docs/
│   ├── privacy.html              # Политика конфиденциальности
│   ├── terms.html                # Пользовательское соглашение
│   ├── dmca.html                 # DMCA / Авторские права
│   └── cookies.html              # Политика Cookie
└── assets/
    ├── css/
    │   └── shared.css            # Общие стили (nav, footer, типография)
    └── js/
        ├── config.js             # 🔧 ГЛАВНЫЙ КОНФИГ — всё здесь
        ├── ui.js                 # Общий nav + footer (рендерится JS)
        ├── vast.js               # VAST-парсер и видео-преролл
        └── state.js              # Сохранение/загрузка состояния
```

---

## 🚀 Быстрый старт

### 1. Загрузите на хостинг
Структура папок должна сохраниться. Работает на любом хостинге (Apache, Nginx, GitHub Pages).

### 2. Настройте config.js

```js
const KF = {
  ad: {
    enabled: true,
    vastUrl: 'https://vast.yomeno.xyz/vast?spot_id=ВАШ_SPOT_ID',
    skipAfter: 5,   // секунды до кнопки "Пропустить"
    maxDuration: 30,
  },
  partnerEmail: 'ваш@email.ru',
  siteUrl: 'https://ваш-сайт.ru',
};
```

### 3. Встройте плеер на сайт

```html
<!-- Фильм -->
<iframe
  src="https://ваш-сайт.ru/player/?kp_id=464963&type=movie&title=Название"
  width="100%" height="600"
  frameborder="0" allowfullscreen allow="autoplay; fullscreen">
</iframe>

<!-- Сериал -->
<iframe
  src="https://ваш-сайт.ru/player/?kp_id=464963&type=series&title=Название&season=1&episode=1"
  width="100%" height="600"
  frameborder="0" allowfullscreen allow="autoplay; fullscreen">
</iframe>
```

---

## 🎯 Параметры URL плеера

| Параметр  | Описание                      | Пример            |
|-----------|-------------------------------|-------------------|
| `kp_id`   | ID Кинопоиска (обязательный)  | `464963`          |
| `type`    | `movie` или `series`          | `series`          |
| `title`   | Название (URL-encoded)        | `Игра+престолов`  |
| `year`    | Год выхода                    | `2011`            |
| `season`  | Начальный сезон               | `3`               |
| `episode` | Начальная серия               | `6`               |
| `source`  | Принудительный источник       | `namy`            |

**Где взять Kinopoisk ID?**
`https://www.kinopoisk.ru/film/464963/` → ID = `464963`

---

## 📢 VAST Реклама (Clickadilla)

Реклама уже настроена с вашим `spot_id=1488670`.

**Как работает:**
1. Плеер загружает VAST XML с `https://vast.yomeno.xyz/vast?spot_id=1488670`
2. Из XML извлекается URL видео-файла (MP4)
3. Видео показывается перед фильмом
4. Через `skipAfter` секунд — кнопка «Пропустить»
5. После пропуска или окончания рекламы — загружается основной плеер

**Изменить spot_id:**
```js
// config.js
ad: {
  vastUrl: 'https://vast.yomeno.xyz/vast?spot_id=ВАШ_НОВЫЙ_ID',
}
```

---

## 💾 Сохранение состояния (localStorage)

Плеер автоматически сохраняет:
- **Глобально** (одинаково для всех фильмов): источник, озвучка
- **Per-film** (для каждого KP ID отдельно): сезон, серия

При следующем открытии того же фильма — всё восстановится.

---

## 📺 Источники видео

| ID        | Название     | Тип    | URL шаблон                                          |
|-----------|-------------|--------|-----------------------------------------------------|
| namy      | Namy         | iframe | `api.namy.ws/embed/movie/{kp}`                     |
| atomics   | Atomics      | iframe | `api1690380040.atomics.ws/embed/kp/{kp}`           |
| marts     | Marts        | iframe | `api.marts.ws/embed/movie/{kp}`                    |
| domem     | Domem        | iframe | `api.domem.ws/embed/movie/{kp}`                    |
| obrut     | Obrut        | iframe | `obrut.show/embed/kDN?kinopoisk_id={kp}`           |
| embess    | Embess       | iframe | `api.embess.ws/embed/kp/{kp}`                      |
| cdnvh     | CDNvideoHub  | web-c  | `player.cdnvideohub.com` (data-publisher-id=1617)  |
| vk        | VK Video     | search | Открывает поиск VK в новой вкладке                 |
| rutube    | Rutube       | search | Открывает поиск Rutube в новой вкладке             |
| youtube   | YouTube      | search | Открывает поиск YouTube в новой вкладке            |
| lutube    | Lutube       | iframe | `lutube.base44.app/embed/{kp}`                     |
| plvideo   | PlVideo      | iframe | `plvideo.base44.app/embed/{kp}`                    |

**Добавить новый источник** — в `config.js`:
```js
{ id: 'mysrc', label: 'МойСайт', type: 'iframe', url: (kp,s,e) => `https://mysrc.ru/embed/${kp}` },
```

---

## 🌐 GitHub Pages (бесплатный хостинг)

1. Создайте репозиторий на GitHub
2. Загрузите все файлы
3. Settings → Pages → Source: `main` / `/ (root)`
4. Адрес: `https://username.github.io/kinoflex/`

---

## 📞 Контакты

Партнёрство: **ginkdev@mail.ru**
