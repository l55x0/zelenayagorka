# ИТОГОВЫЙ МАСТЕР-ПЛАН v10.4.2 FINAL MERGED

> Актуализация: `2026-11-16`. Изменения ревизии `plan.10.4.2F-r1` объединены в этот файл; отдельная ревизия удалена. Этот мастер-план — единый нормативный источник.

**UI-merged RC2 + Block B passed + Stage 2 closed + full self-contained merge of v10.4 FINAL and v10.4.1**

**Статус:** продуктовые, архитектурные, SEO, инфраструктурные, UI, расчётные, email, form/API и приёмочные решения зафиксированы.  
**Block B compatibility check:** ВЫПОЛНЕН и пройден успешно.  
**Этап 2 (новый проект и core UI baseline):** ВЫПОЛНЕН, закрыт зелёным gate.  
**Этап 3 — DONE / VERIFIED.**

**Этап 4 — DONE / VERIFIED (2026-12-19):** UI страниц и booking flow реализованы, проверены 165 unit / 34 E2E; format, lint, type-check, production build и оба dependency audit пройдены. SEO Stage 5, performance/a11y gates Stage 6 и launch Stage 8 остаются отдельными этапами.

**Этап 6 — IN_PROGRESS:** image size budget и выбор Hero candidate проверены; LCP на simulated 4G не проходит из-за font critical path.
**Дата фиксации Block B:** `2026-10-20`  
**Дата фиксации Stage 2:** `2026-10-21`  
**Дата фиксации merged плана v10.4.2:** `2026-10-21`

**Артефакты:**

- `block-b-report-20261020-132837.md`
- атомарная серия коммитов `stage-2` в git-истории проекта
- настоящий merged-документ как единый самодостаточный план реализации

**Итог Block B:**

```text
Yarn 1.22.x: PASS
Fallback Yarn 4.x needed: NO
Ready for Stage 2: YES
Block B: PASS
```

**Итог Stage 2:**

```text
Node.js: 24.21.0
Yarn: 1.22.22
Lockfile: yarn.lock
package-lock.json: removed
Core UI baseline: implemented
Unit baseline: PASS
E2E baseline: PASS
Production audit: 0 vulnerabilities
Stage 2: DONE
Ready for Stage 3: YES
```

После фиксации настоящего документа план считается **v10.4.2 FINAL MERGED** и является основным самодостаточным источником для дальнейшей реализации.

---

## 0. Главное правило сохранения UI, деталей и самодостаточности

Настоящий документ объединяет:

- `plan.10.4f.md` — v10.4 FINAL, содержащий максимальную продуктовую, UI, калькуляторную, форменную, email, SEO и инфраструктурную детализацию;
- `plan.10.4.1.md` — v10.4.1, содержащий closure Stage 2, фактические конфиги, технические уроки, статус этапов и операционные уточнения.

**v10.4.2 FINAL MERGED не переписывает UI с нуля и не требует чтения старых версий для реализации.**

Все UI-разделы, компоненты, расположение блоков, адаптивные правила, анимации, доступность, Hero, Header, Footer, MobileSheet, галереи, лайтбокс, оглавление, карточки, формы, текстовые и визуальные ограничения из предыдущих версий остаются действительными, если в v10.4.2 явно не указано иное.

Настоящий документ является самодостаточным базлайном:

- ключевые детали из v9.2, восстановленные в v10.4 FINAL, сохранены;
- операционные детали, конфиги и уроки Stage 2 из v10.4.1 сохранены;
- критичные пробелы, которые были только неявны в v10.4.1, закрыты переносом из v10.4 FINAL;
- добавлены минимальные нормативные уточнения там, где без них реализация была бы неоднозначной.

### 0.1 Что явно сохраняется из предыдущих версий

Сохраняются без потерь:

- палитра и дизайн-токены;
- шрифты Inter и Montserrat;
- Tailwind CSS v4, Mobile First, CSS-first подход;
- базовые UI-компоненты:
  - Button;
  - Input;
  - Select;
  - Checkbox;
  - Card;
  - SectionTitle;
  - Badge;
  - Tabs;
  - Dialog;
- анимации и hover-эффекты;
- Hero:
  - гибрид AI-иллюстрация + SVG-оверлей;
  - light/dark;
  - mobile/desktop;
  - network budget;
  - запрет видео, карусели, iframe, параллакса на touch;
- Header:
  - без телефона в шапке;
  - без пункта «Главная»;
  - без кнопки «Забронировать» в мобильной шапке;
  - переключатель темы расположен рядом с бургером, не дублируется в MobileSheet;
- MobileSheet;
- Footer;
- главная страница;
- каталог коттеджей;
- страница коттеджа;
- услуги;
- `/guest-info`;
- `/contacts`;
- `/holiday-prices`;
- `/booking`;
- доступность:
  - WCAG AA;
  - keyboard navigation;
  - focus management;
  - aria-live;
  - reduced motion;
  - hit area ≥ 44px;
  - safe-area insets.

### 0.2 Что явно меняется в UI и архитектуре относительно более ранних версий

Явно меняются только эти пункты:

- Калькулятор становится исключительно информационным.
- Калькулятор поддерживает выбор нескольких коттеджей.
- Калькулятор размещается:
  - на `/cottages` — секцией после списка коттеджей и перед CTA;
  - на `/cottages/[slug]` — desktop справа, mobile под характеристиками;
  - на странице конкретного коттеджа текущий коттедж предвыбран.
- Калькулятор убирается из формы `/booking`.
- API `/api/booking` не принимает `calculatorSnapshot`.
- Письмо менеджеру не содержит предварительный расчёт.
- Спец-периоды в калькуляторе показывают warning и ссылку на `/holiday-prices`, но не применяются автоматически.
- MOCK-праздничные цены используются только в dev/test.
- Anti-FOUC тема реализуется inline script вместо external `theme-init.js`.
- Изображения сайта, включая фотографии коттеджей и услуг, хранятся в GitHub-репозитории в `public/images/`; production release получает их через `git archive`, без `shared/images` и симлинков.
- MAX ссылка временно использует `https://web.max.ru/`.
- OG image добавляется как pre-launch задача.
- RatingCard сохраняется, но рендерится как отдельный блок после SeasonAdvantages.
- Процедура коммита Этапа 2 и далее: атомарные коммиты по слоям, а не один большой коммит.

Все остальные UI-детали сохраняются без изменений.

### 0.3 Какие UI-детали восстановлены для самодостаточности

Для самодостаточности плана явно сохранены/восстановлены:

- точные hex-значения палитры;
- правила поверхностей;
- типографика и self-hosted шрифты;
- логотипная система;
- точная компоновка Header;
- детальная реализация Hero;
- классы видимости light/dark;
- запрет `media`-атрибута у тёмного источника;
- LCP-приоритеты;
- scrim для light/dark/mobile;
- SVG-оверлей Hero;
- высоты Hero;
- анимации появления Hero;
- Hero network budget с численными ориентирами;
- детальная спецификация лайтбокса;
- общая раскладка инфостраниц с оглавлением;
- страницы ошибок 404 / 500;
- каталог микро-интеракций;
- базовые данные услуг;
- структура проекта и медиа;
- точные тексты калькулятора, формы, ошибок, письма;
- точный API pipeline;
- точные SEO/redirects детали;
- инфраструктурные детали deploy/Nginx/PM2.

### 0.4 Устаревшие положения предыдущих версий

Следующие формулировки считаются неактуальными для v10.4.2:

- Ubuntu 22.04;
- Node.js 22.x / 24.x без точной версии;
- npm `allowScripts` / `npm install-scripts` как основной механизм;
- `package-lock.json` как основной lockfile;
- калькулятор в форме `/booking`;
- `calculatorSnapshot`;
- письмо с предварительным расчётом;
- external `theme-init.js` со `strategy="beforeInteractive"`;
- in-place deploy;
- rate limit `6r/h burst=8`;
- `DUPLICATE_TTL_MS` 1 час;
- guests 1–50;
- `booking@zelenayagorka.pro` как обязательный V1 email;
- RatingCard внутри SeasonAdvantages как обязательная структура;
- прямое использование `eslint-config-next@16` в финальном ESLint config до отдельной проверки совместимости;
- один большой коммит для Stage 2 как обязательная процедура.

### 0.5 Правило разрешения конфликтов в merged-плане

Приоритет источников:

1. **v10.4.2 FINAL MERGED / настоящий план** — основной и обязательный.
2. v10.4.1 — источник Stage 2 closure, фактических конфигов и технических уроков, если не противоречит настоящему плану.
3. v10.4 FINAL — источник детальных продуктовых, UI, калькуляторных, форменных, email, SEO и инфраструктурных спеков, если не противоречит настоящему плану.
4. v10.3 / `plan.10.13.md` — архитектурная основа.
5. v9.2 / `plan.9.md` — только как источник восстановленных UI-деталей, уже перенесённых в v10.4 и настоящий план.

Правило:

- если v10.4.2 явно что-то изменил — действует v10.4.2;
- если v10.4.2 молчит, но деталь есть в v10.4 FINAL — действует v10.4 FINAL;
- если v10.4.1 содержит фактический Stage 2 artefact/config/lesson, не противоречащий продуктовой логике, он перенесён в настоящий план как канон;
- UI-детали из v9.2 действуют только там, где они не противоречат v10.4.2 и явно сохранены в этом документе.

---

## 1. Паспорт проекта

### 1.1 Цель V1

Информационный сайт базы отдыха «Зелёная Горка» с:

- каталогом коттеджей;
- услугами;
- праздничными тарифами;
- полезной информацией;
- контактами;
- правилами;
- политикой конфиденциальности;
- формой заявки;
- информационным калькулятором;
- legacy-редиректами со старого WordPress-сайта.

### 1.2 V1 scope

В V1 входят:

- Next.js App Router;
- статические страницы;
- одна форма бронирования;
- отправка заявки на email;
- антиспам на SQLite;
- клиентский информационный калькулятор;
- SEO metadata;
- sitemap;
- robots.txt;
- Schema.org;
- legacy redirects;
- light/dark theme;
- accessibility baseline;
- atomic deploy;
- Nginx reverse proxy;
- PM2;
- Let's Encrypt SSL.

### 1.3 V1 non-goals

В V1 НЕ входят:

- база заявок;
- админка;
- CRM;
- онлайн-оплата;
- реальные брони;
- календарь доступности;
- CAPTCHA;
- внешние антиспам-сервисы;
- аналитика;
- WebSocket;
- микросервисы;
- Redis;
- очередь писем;
- мультиязычность;
- личный кабинет;
- отзывы с модерацией;
- blog/CMS.

### 1.4 Инфраструктура

| Параметр                 | Значение                                                                  |
| ------------------------ | ------------------------------------------------------------------------- |
| Hosting                  | Timeweb VPS                                                               |
| OS                       | Ubuntu 24.04 LTS                                                          |
| Node.js                  | 24.21.0                                                                   |
| Package manager          | Yarn 1.22.22, confirmed by Block B and Stage 2                            |
| Fallback package manager | Not needed for current stack                                              |
| Lockfile                 | yarn.lock                                                                 |
| Runtime mode             | production, SSR/App Router                                                |
| Process manager          | PM2                                                                       |
| Web server               | Nginx                                                                     |
| SSL                      | Let's Encrypt / certbot                                                   |
| Email provider           | Яндекс Почта                                                              |
| Booking email V1         | info@zelenayagorka.pro                                                    |
| Site URL                 | https://zelenayagorka.pro                                                 |
| Antispam DB              | SQLite, better-sqlite3                                                    |
| Bookings storage         | нет, только email                                                         |
| Linting                  | ESLint 10.x + fallback flat config                                        |
| ESLint config policy     | eslint-config-next@16 не используется напрямую до отдельной совместимости |

### 1.5 Ключевая архитектурная формула V1

Это центральное решение плана:

```text
Калькулятор = информация для пользователя.
Форма = заявка.
API = доставка заявки и антиспам.
Письмо = только данные пользователя.
Менеджер = финальный расчёт.
```

Оно убирает из продакшен-контракта:

- клиентские цены;
- клиентские скидки;
- клиентскую предоплату;
- клиентский залог;
- клиентские спец-правила;
- риск рассогласования «клиент увидел одно, менеджер получил другое»;
- необходимость доверять клиентскому расчёту.

Сайт становится проще, безопаснее и ближе к реальному MVP.

### 1.6 Progressive enhancement

Форма в V1 работает через JavaScript. Без JS отправка не выполняется.

Для пользователя без JS должен отображаться `<noscript>`:

```text
Для отправки заявки включите JavaScript или позвоните нам.
```

Обычный `<form action="/api/booking" method="post">` в V1 не делается.

---

## 2. Технологический стек, окружение и конфигурация

### 2.1 Основной стек

| Слой                 | Технология                                                                                                        |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Framework            | Next.js 16.x                                                                                                      |
| UI library           | React 19.x                                                                                                        |
| Language             | TypeScript 5.x                                                                                                    |
| Styling              | Tailwind CSS 4.x                                                                                                  |
| Forms                | react-hook-form 7.x                                                                                               |
| Validation           | Zod 4.x                                                                                                           |
| Resolver             | @hookform/resolvers 5.x                                                                                           |
| Email                | Nodemailer 10.x                                                                                                   |
| Antispam DB          | better-sqlite3 13.x                                                                                               |
| Unit tests           | Vitest 5.x                                                                                                        |
| E2E tests            | Playwright                                                                                                        |
| Linting              | ESLint 10.x + flat config                                                                                         |
| ESLint base packages | @eslint/js, typescript-eslint, globals                                                                            |
| Next ESLint config   | eslint-config-next@16 установлен/используется только опционально, но не extends напрямую в финальной конфигурации |
| Formatting           | Prettier                                                                                                          |
| Tailwind plugin      | prettier-plugin-tailwindcss                                                                                       |
| Icons                | lucide-react                                                                                                      |
| Utility              | clsx                                                                                                              |

### 2.2 Local tooling, не на VPS

Инструменты подготовки медиа могут использоваться локально или в CI:

- sharp для конвертации изображений и генерации favicon;
- svgo для оптимизации SVG;
- скрипты оптимизации Hero/галерей;
- генератор OG image.

Эти инструменты не входят в runtime продакшена и не должны устанавливаться на VPS как обязательные зависимости.

### 2.3 Package manager policy

Основной вариант подтверждён Block B и Stage 2:

```text
Yarn 1.22.22
```

Используется:

```text
yarn.lock
```

Не используется как основной механизм:

- `package-lock.json`;
- `npm ci`;
- `npm install-scripts`;
- `allowScripts`.

Fallback Yarn 4.x не требуется для текущей проверки.

### 2.4 Engines

`package.json` должен содержать:

```json
{
  "packageManager": "yarn@1.22.22",
  "engines": {
    "node": ">=24.21.0 <25.0.0",
    "yarn": ">=1.22.0 <2.0.0"
  }
}
```

Файл `.nvmrc`:

```text
24.21.0
```

Файл `.node-version` опционально:

```text
24.21.0
```

### 2.5 Fallback: Yarn 4.x

Этот раздел сохраняется как политика на будущее.

Если в будущем Yarn 1.22.x не пройдёт совместимость на новой версии Node.js или инфраструктуры, используется:

- Yarn 4.x;
- `nodeLinker: node-modules`.

`.yarnrc.yml`:

```yaml
nodeLinker: node-modules
```

`package.json`:

```json
{
  "packageManager": "yarn@4.x.x",
  "engines": {
    "node": ">=24.21.0 <25.0.0",
    "yarn": ">=4.0.0 <5.0.0"
  }
}
```

Точная версия Yarn 4 фиксируется только после успешной проверки.

Для текущего v10.4.2 fallback не активирован.

### 2.6 Verified dependency baseline

Ниже — зафиксированные версии, прошедшие Block B и использованные в Stage 2.

| Пакет                       | Версия                                    |
| --------------------------- | ----------------------------------------- |
| next                        | 16.4.2                                    |
| react                       | 19.3.1                                    |
| react-dom                   | 19.3.1                                    |
| typescript                  | 5.9.3                                     |
| tailwindcss                 | 4.3.3                                     |
| @tailwindcss/postcss        | 4.3.3                                     |
| postcss                     | 8.5.31                                    |
| zod                         | 4.6.7                                     |
| react-hook-form             | 7.90.0                                    |
| @hookform/resolvers         | 5.9.2                                     |
| better-sqlite3              | 13.0.3                                    |
| @types/better-sqlite3       | 9.6.0                                     |
| nodemailer                  | 10.1.7                                    |
| @types/nodemailer           | 8.0.2                                     |
| vitest                      | 5.0.5                                     |
| vite                        | 8.3.4                                     |
| @playwright/test            | 1.64.1                                    |
| eslint                      | 10.13.0                                   |
| @eslint/js                  | 10.0.1                                    |
| typescript-eslint           | 8.72.0                                    |
| globals                     | 17.13.0                                   |
| prettier                    | 3.9.10                                    |
| prettier-plugin-tailwindcss | 0.8.1                                     |
| lucide-react                | 1.60.0                                    |
| clsx                        | 2.1.1                                     |
| eslint-config-next          | removed / not used in final configuration |

Этот список является baseline для Этапов 2+.

### 2.7 ESLint policy после Block B и Stage 2

Финальная прошедшая конфигурация использует flat config на базе:

- `@eslint/js`;
- `typescript-eslint`;
- `globals`.

Официальный shareable config:

- `eslint-config-next@16`

в текущей связке вызывал проблему:

```text
TypeError: Converting circular structure to JSON
```

и/или peer-несовместимость вложенных плагинов при переходе на ESLint 10.

Поэтому для v10.4.2 действует правило:

> Не использовать `eslint-config-next` напрямую в `extends`, пока его совместимость с ESLint 10 и Next.js 16 не будет подтверждена отдельно.

Допустимые варианты:

- использовать fallback flat config, прошедший Block B;
- при необходимости точечно добавлять важные Next-правила через `@next/eslint-plugin-next`;
- вернуть `eslint-config-next` только после отдельного compatibility check.

Базовый `eslint.config.mjs`:

```js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

export default tseslint.config(
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "coverage/**",
      "playwright-report/**",
      "test-results/**",
      "out/**",
      "dist/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
    },
  },
);
```

Важное правило из Stage 2:

- в unit-тестах не использовать константные бинарные выражения вида `false && 'class'`, так как правило `no-constant-binary-expression` считает это ошибкой.

### 2.8 npm scripts

Базовые скрипты, зафиксированные Stage 2:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "type-check": "tsc --noEmit",
    "test": "vitest",
    "test:run": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

### 2.9 `next.config.ts`

Итоговый baseline Stage 2:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Dev-only: разрешить Playwright/браузеру грузить client-чанки Next dev
  // с обоих loopback-origin. В production build/start игнорируется.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

Обоснование:

- `images.unoptimized: true` — готовые WebP/AVIF и бренд-ассеты версионируются в `public/images/` и доставляются вместе с кодом; runtime-оптимизация изображений не требуется.
- `allowedDevOrigins` — Next 16 блокирует cross-origin доступ к dev-ресурсам. Без этого Playwright на `127.0.0.1` не загружает client-чанки, `ThemeSwitcher` не гидрируется, e2e падает. Это dev-only фикс, не влияющий на production.

### 2.10 `tsconfig.json`

Next 16 `build` сам приводит `tsconfig.json` к ожидаемому виду:

- `jsx` меняется на `react-jsx`;
- в `include` добавляется `.next/dev/types/**/*.ts`.

Правило v10.4.2:

> Не перезаписывать `tsconfig.json` вручную поверх результата build. Принимать build-версию как канон.

Иначе каждый `build` будет мутировать рабочий файл, а `type-check` и `build` могут видеть разные настройки.

Сохраняются:

```json
"paths": {
  "@/*": ["./*"]
}
```

и:

```json
"plugins": [
  {
    "name": "next"
  }
]
```

`next-env.d.ts` — автогенерируемый файл, в git не коммитится.

### 2.11 Tailwind CSS 4, PostCSS, Prettier

`postcss.config.mjs`:

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

`.prettierrc`:

```json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

Tailwind используется в CSS-first режиме через `@theme` в `app/globals.css`.

### 2.12 `.gitignore`

Канонический `.gitignore` Stage 2:

```gitignore
# dependencies
/node_modules
/.pnp
.pnp.*

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (commit only .env.example)
.env
.env.*
!.env.example

# typescript
*.tsbuildinfo
next-env.d.ts

# testing
/coverage
/playwright-report/
/blob-report/
/test-results/
/playwright/.cache/

# local databases / antispam (SQLite)
/data
*.db
*.db-journal
*.db-wal
*.db-shm

# editor
.idea
.vscode/*
!.vscode/settings.json
!.vscode/extensions.json
```

Правила:

- `.env.local` не коммитится;
- в git попадает только `.env.example`;
- SQLite-антиспам и артефакты тестов игнорируются;
- `next-env.d.ts` игнорируется.

### 2.13 `.env.example`

Базовый набор переменных:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NODE_ENV=development
PORT=3000
HOSTNAME=127.0.0.1

SMTP_HOST=smtp.yandex.ru
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@zelenayagorka.pro
SMTP_PASS=
MAIL_FROM=Зелёная Горка <info@zelenayagorka.pro>
MAIL_TO=info@zelenayagorka.pro

ANTISPAM_DB_PATH=./data/zg-antispam.db
DUPLICATE_SECRET=
EMAIL_DRY_RUN=true

SMTP_CONNECTION_TIMEOUT_MS=10000
SMTP_GREETING_TIMEOUT_MS=10000
SMTP_SOCKET_TIMEOUT_MS=30000
SMTP_TOTAL_TIMEOUT_MS=75000

PENDING_STALE_MS=120000
DUPLICATE_PENDING_TTL_MS=120000
DUPLICATE_TTL_MS=1800000
IDEMPOTENCY_TTL_MS=86400000
```

Для production приложение должно быть fail-fast при отсутствии критичных переменных.

### 2.14 Целевая структура проекта

Каноническая целевая структура после объединения v10.4 FINAL и v10.4.1:

```text
zelenayagorka/
  ├── app/
  │   ├── layout.tsx
  │   ├── page.tsx
  │   ├── globals.css
  │   ├── fonts.ts
  │   ├── not-found.tsx
  │   ├── error.tsx
  │   ├── global-error.tsx
  │   ├── sitemap.ts
  │   ├── robots.ts
  │   ├── booking/page.tsx
  │   ├── cottages/page.tsx
  │   ├── cottages/[slug]/page.tsx
  │   ├── services/page.tsx
  │   ├── services/[slug]/page.tsx
  │   ├── holiday-prices/page.tsx
  │   ├── guest-info/page.tsx
  │   ├── rules/page.tsx
  │   ├── privacy/page.tsx
  │   ├── contacts/page.tsx
  │   └── api/
  │       ├── booking/route.ts
  │       └── health/route.ts
  ├── middleware.ts
  ├── components/
  │   ├── layout/
  │   │   ├── Header.tsx
  │   │   ├── Footer.tsx
  │   │   ├── ThemeSwitcher.tsx
  │   │   ├── MobileSheet.tsx
  │   │   └── SkipLink.tsx
  │   ├── sections/
  │   │   ├── Hero.tsx
  │   │   ├── HeroIllustration.tsx
  │   │   ├── Intro.tsx
  │   │   ├── SeasonAdvantages.tsx
  │   │   ├── RatingCard.tsx
  │   │   ├── CottageGrid.tsx
  │   │   ├── ServiceGrid.tsx
  │   │   ├── CtaSection.tsx
  │   │   └── MapSection.tsx
  │   ├── widgets/
  │   │   ├── LogoMonogram.tsx
  │   │   ├── LogoWordmark.tsx
  │   │   ├── CottageCalculator.tsx
  │   │   ├── ImageGallery.tsx
  │   │   ├── Lightbox.tsx
  │   │   ├── TableOfContents.tsx
  │   │   ├── ContactChannels.tsx
  │   │   ├── FAQAccordion.tsx
  │   │   ├── GuestTips.tsx
  │   │   └── PaymentMethods.tsx
  │   ├── forms/
  │   │   ├── BookingForm.tsx
  │   │   ├── PhoneInput.tsx
  │   │   ├── ObjectCheckboxCard.tsx
  │   │   ├── HoneypotField.tsx
  │   │   └── FormStatus.tsx
  │   └── ui/
  │       ├── Button.tsx
  │       ├── Input.tsx
  │       ├── Select.tsx
  │       ├── Checkbox.tsx
  │       ├── Card.tsx
  │       ├── SectionTitle.tsx
  │       ├── Badge.tsx
  │       ├── Tabs.tsx
  │       └── Dialog.tsx
  ├── lib/
  │   ├── cn.ts
  │   ├── config.ts
  │   ├── dates.ts
  │   ├── pricing.ts
  │   ├── phone.ts
  │   ├── uuid.ts
  │   ├── db.ts
  │   ├── email.ts
  │   ├── spam.ts
  │   ├── security.ts
  │   ├── request-body.ts
  │   ├── logger.ts
  │   ├── validation/
  │   │   └── booking.ts
  │   └── data/
  │       ├── site.ts
  │       ├── cottages.ts
  │       ├── services.ts
  │       ├── holiday-prices.ts
  │       ├── faq.ts
  │       ├── tips.ts
  │       ├── payment-methods.ts
  │       ├── rules.ts
  │       ├── ratings.ts
  │       ├── navigation.ts
  │       └── legacy-redirects.ts
  ├── public/
  │   ├── fonts/
  │   │   ├── Inter/
  │   │   └── Montserrat/
  │   └── images/
  │       ├── brand/
  │       │   ├── logo-wordmark.svg
  │       │   ├── logo-monogram.svg
  │       │   ├── favicon-32.png
  │       │   ├── apple-touch-icon.png
  │       │   ├── icon-512.png
  │       │   └── logo.png
  │       ├── hero/
  │       ├── cottages/
  │       ├── services/
  │       └── map/
  │       # OG image 1200×630 is a pre-launch asset.
  ├── tests/
  │   ├── fixtures/
  │   │   └── old-sitemap-urls.ts
  │   ├── unit/
  │   └── e2e/
  ├── types/
  │   ├── index.ts
  │   └── css.d.ts
  ├── next.config.ts
  ├── postcss.config.mjs
  ├── eslint.config.mjs
  ├── vitest.config.mts
  ├── playwright.config.ts
  ├── tsconfig.json
  ├── package.json
  ├── .prettierrc
  ├── .env.example
  ├── .gitignore
  └── .nvmrc
```

Примечание по изображениям:

- готовые runtime-ассеты, включая фотографии объектов, хранятся в `public/images/` и отслеживаются в GitHub вместе с кодом;
- исходники/RAW-файлы вне `public/images/` в git не добавляются;
- `git archive` включает `public/images/` в release; внешнее хранилище `shared/images` и симлинки не используются;
- при добавлении новых ассетов сохраняются оптимизированные WebP/AVIF варианты и проверяются размеры.

Примечание по папкам компонентов:

- form-компоненты живут в `components/forms`;
- составные виджеты — в `components/widgets`;
- layout-блоки — в `components/layout`;
- новые UI-примитивы добавляются в `components/ui`.

Примечание по `middleware.ts`:

- обязателен для сценария `www → apex`;
- должен канонически редиректить `www.zelenayagorka.pro` на `https://zelenayagorka.pro` с сохранением path и query;
- не должен ломать legacy redirects;
- не должен раскрывать внутренние детали.

---

## 3. Обязательный gate: Block B compatibility check — ПРОЙДЕН

Этот этап был обязательным перед реализацией.  
На момент v10.4.2 он выполнен успешно.

### 3.1 Цель Block B

Подтвердить, что весь стек реально работает на:

- Node.js 24.21.0;
- Yarn 1.22.x;
- macOS Intel локально;
- Ubuntu 24.04 later на VPS.

Если Yarn 1.22.x не проходит, подтвердить fallback:

- Yarn 4.x + `nodeLinker: node-modules`.

Результат: Yarn 1.22.x прошёл успешно, fallback не требуется.

### 3.2 Критерии успеха Block B

Block B считается пройденным, если выполнены все пункты.

| №   | Проверка                         | Ожидаемый результат                                    | Итог                 |
| --- | -------------------------------- | ------------------------------------------------------ | -------------------- |
| 1   | `node -v`                        | v24.21.0                                               | PASS                 |
| 2   | `yarn -v`                        | 1.22.x или fallback 4.x.x                              | PASS, 1.22.22        |
| 3   | Чистая установка                 | `yarn install --frozen-lockfile` без ошибок            | PASS                 |
| 4   | better-sqlite3 basic             | SQLite OK                                              | PASS                 |
| 5   | better-sqlite3 WAL + transaction | smoke-скрипт успешен                                   | PASS                 |
| 6   | Intl Asia/Yekaterinburg          | дата выводится корректно                               | PASS                 |
| 7   | Nodemailer transport             | создаётся без ошибок                                   | PASS                 |
| 8   | Zod 4 + @hookform/resolvers      | unit smoke успешен                                     | PASS                 |
| 9   | TypeScript                       | `yarn tsc --noEmit` без ошибок                         | PASS                 |
| 10  | ESLint                           | `yarn lint` без ошибок                                 | PASS with workaround |
| 11  | Next.js build                    | `yarn build` успешен                                   | PASS                 |
| 12  | Vitest                           | `yarn test:run` успешен                                | PASS                 |
| 13  | Playwright install               | браузеры установлены                                   | PASS                 |
| 14  | Playwright e2e                   | smoke-тест успешен                                     | PASS                 |
| 15  | Yarn audit production            | 0 vulnerabilities                                      | PASS                 |
| 16  | Yarn audit overall               | acceptably low, dev issues зафиксированы               | PASS                 |
| 17  | Reproducibility                  | удаление `node_modules` и повторная установка работают | PASS                 |

### 3.3 Место выполнения

Локально на macOS Intel в чистой папке.  
Не выполнялось внутри текущего рабочего проекта.  
Использована отдельная проверочная директория:

```text
zg-stack-check
```

### 3.4 Минимальный порядок действий, подтверждённый Block B

Node.js:

```bash
nvm install 24.21.0
nvm use 24.21.0
nvm alias default 24.21.0
node -v
```

Yarn:

```bash
corepack enable
corepack prepare yarn@1.22.22 --activate
yarn -v
```

Если Corepack недоступен:

```bash
npm install -g yarn@1.22.22
hash -r
yarn -v
```

Проверка build tools:

```bash
xcode-select -p
python3 --version
clang --version
```

Создание чистого проверочного проекта:

```bash
CHECK_DIR=~/tmp/zg-block-b-$(date +%Y%m%d-%H%M%S)
mkdir -p "$CHECK_DIR"
cd "$CHECK_DIR"
```

Scaffold Next.js 16:

```bash
npx create-next-app@16 zg-stack-check \
  --typescript \
  --eslint \
  --tailwind \
  --app \
  --no-src-dir \
  --import-alias "@/*" \
  --use-npm
```

Перевод на Yarn:

```bash
cd zg-stack-check
rm -rf node_modules package-lock.json
yarn install
```

Production dependencies:

```bash
yarn add \
  next@^16 \
  react@^19 \
  react-dom@^19 \
  zod@^4 \
  react-hook-form@^7 \
  @hookform/resolvers@^5 \
  nodemailer@^10 \
  lucide-react@^1 \
  clsx@^2 \
  better-sqlite3@^13
```

Dev dependencies, подтверждённые финальным PASS:

```bash
yarn add -D \
  typescript@^5 \
  @types/node@^24 \
  @types/react@^19 \
  @types/react-dom@^19 \
  @types/nodemailer \
  @types/better-sqlite3@^9 \
  eslint@^10 \
  @eslint/js@^10 \
  typescript-eslint@^8 \
  globals@^17 \
  tailwindcss@^4 \
  @tailwindcss/postcss@^4 \
  postcss@^8 \
  vitest@^5 \
  vite@^8 \
  @playwright/test \
  prettier@^3 \
  prettier-plugin-tailwindcss@^0.8.1
```

Важно:

- `eslint-config-next@16` не используется напрямую в финальной ESLint конфигурации;
- если scaffold создал `eslint-config-next`, его можно удалить или оставить, но не extends;
- Vitest требует `vite` как peer dependency;
- основной lockfile — `yarn.lock`.

### 3.5 Обязательные smoke-проверки

#### SQLite basic

```bash
node -e "const Database = require('better-sqlite3'); const db = new Database(':memory:'); db.exec('select 1 as ok'); console.log('SQLite OK', db.prepare('select 1 as ok').get());"
```

Ожидаем:

```text
SQLite OK { ok: 1 }
```

Результат Block B: PASS

#### SQLite WAL + transaction

Проверить:

- `journal_mode = WAL`;
- `busy_timeout = 5000`;
- создание таблицы;
- транзакция с двумя insert;
- `SELECT COUNT`;
- cleanup временных файлов.

Ожидаем:

```text
SQLite WAL transaction OK { count: 2 }
```

Результат Block B: PASS

#### Intl Asia/Yekaterinburg

```bash
node -e "const d = new Date('2026-10-19T00:00:00Z'); console.log(new Intl.DateTimeFormat('ru-RU', { timeZone: 'Asia/Yekaterinburg', dateStyle: 'full', timeStyle: 'long' }).format(d)); console.log('ICU version:', process.versions.icu);"
```

Ожидаем корректную дату в Екатеринбурге и отсутствие ошибок.

Результат Block B: PASS

#### Nodemailer transport

```bash
node -e "const nodemailer = require('nodemailer'); const transport = nodemailer.createTransport({ host: 'smtp.invalid', port: 465, secure: true, auth: { user: 'test', pass: 'test' }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 30000 }); console.log('Nodemailer OK', typeof transport.sendMail);"
```

Ожидаем:

```text
Nodemailer OK function
```

Результат Block B: PASS

#### Build и тесты

```bash
yarn tsc --noEmit
yarn lint
yarn build
yarn test:run
yarn playwright install
yarn test:e2e
yarn audit
yarn audit --groups dependencies
```

Результат Block B:

```text
TypeScript: PASS
ESLint: PASS with fallback flat config
Next build: PASS
Vitest: PASS
Playwright install: PASS
Playwright e2e: PASS
Audit production: PASS, 0 vulnerabilities
Audit overall: PASS, no blocking production vulnerabilities
```

### 3.6 Отчёт Block B

Создан файл:

```text
block-b-report-20261020-132837.md
```

Основные данные отчёта:

```text
Date: 2026-10-20
OS: macOS 26.7.1
Arch: x86_64
Node.js: v24.21.0
npm: 11.19.0
Yarn: 1.22.22
ESLint: v10.13.0
```

Финальное решение:

```text
Yarn 1.22.x: PASS
Fallback Yarn 4.x needed: NO
Ready for Stage 2: YES
Block B: PASS
```

### 3.7 Решение по итогам Block B

Так как Yarn 1.22.x зелёный, фиксируем:

```text
Package manager: Yarn 1.22.22
Node.js: 24.21.0
Lockfile: yarn.lock
Block B: PASS
Fallback Yarn 4.x: not needed
Ready for Stage 2: YES
```

Переход к Этапу 2 был разрешён и выполнен.

### 3.8 Техническое примечание по ESLint

ESLint прошёл не через официальный `eslint-config-next`, а через fallback flat config.

Причина:

```text
eslint-config-next@16 + nested React/import/jsx-a11y plugins
caused circular structure JSON serialization issues
and/or ESLint 10 peer incompatibility.
```

Итоговое решение:

- для v10.4.2 используется ESLint 10 + `@eslint/js` + `typescript-eslint` + `globals`;
- `eslint-config-next` не используется напрямую;
- это accepted compatibility workaround.

Для Этапов 2+ нужно сохранять эту конфигурацию, пока `eslint-config-next` не будет проверен отдельно.

---

## 4. Статус этапов, roadmap и процедура коммитов

### 4.1 Статус этапов

| Этап    | Название                                               | Статус                    | Кратко                                                                                                                                                                                                             |
| ------- | ------------------------------------------------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0       | Подготовка среды, бренд-ассеты, hero-медиа, git/vscode | DONE / residual by design | Локальная среда переведена на Node.js 24.21.0 и Yarn 1.22.22. Шрифты и весь текущий набор готовых изображений версионируются в репозитории в `public/images/`; отдельный `shared/images` pipeline не используется. |
| 1       | Сведение продуктовых и архитектурных решений           | DONE                      | Решения зафиксированы в v10.4 FINAL. В v10.4.2 не пересматриваются.                                                                                                                                                |
| 1.5     | UI-merged RC2                                          | DONE                      | UI-детали из предыдущих версий сохранены там, где не противоречат v10.4. Конфликты решены в пользу v10.4 FINAL / v10.4.2.                                                                                          |
| Block B | Проверка совместимости стека                           | DONE                      | Подтверждены Node.js 24.21.0, Yarn 1.22.22, Next 16, React 19, TypeScript 5.9, Tailwind 4, better-sqlite3, Nodemailer, Zod 4, Vitest 5, Playwright, ESLint flat config workaround, audit.                          |
| 2       | Новый проект и core UI baseline                        | DONE                      | Создан чистый проект, зафиксирован стек, реализованы layout, тема, шрифты, токены, UI-kit, базовые тесты. История закоммичена атомарно.                                                                            |
| 3       | Данные, калькулятор, форма, API                        | DONE / VERIFIED           | Типы, данные, серверные utilities, SQLite antispam, email, валидация, калькулятор, `/api/booking`, `/api/health`; gate пройден: 15 unit-файлов / 137 тестов, e2e baseline, build/lint/type-check/format.           |
| 4       | UI страниц                                             | DONE / VERIFIED           | TASK-401…411 реализованы и проверены: 165 unit / 34 E2E, format/lint/type-check/build, audit; clean worktree и тематические commits подтверждены 2026-12-19.                                                       |
| 5       | SEO / Schema / legacy redirects                        | PENDING                   | Metadata, sitemap, robots, Schema.org, редиректы.                                                                                                                                                                  |
| 6       | Тесты, audit, hero budget, accessibility               | IN_PROGRESS               | Изображения в size budget, выбранный Hero request соответствует network budget; LCP 4.6–5.9s на simulated 4G (цель ≤2.5s), требуется font critical-path optimization, Lighthouse/axe, headers и прочие gates.      |
| 7       | Деплой и smoke test                                    | PENDING                   | Atomic deploy, PM2, Nginx, SSL, health check; образы `public/images/` входят в git archive release, без `shared/images` symlinks.                                                                                  |
| 8       | Наполнение и публичный запуск                          | PENDING                   | Замена launch blocker заглушек, финальные данные, финальный SEO/email/SSL/HSTS/monitoring.                                                                                                                         |

### 4.2 Важное изменение процедуры коммита

Изначально в Этапе 2 предполагался один коммит:

```bash
git add -A
git commit -m "chore: stable stack migration"
```

Фактически Этап 2 закрыт более безопасной атомарной серией коммитов:

```text
chore(stage-2): remove create-next-app boilerplate and normalize gitignore
chore(stage-2): lock toolchain and baseline configs
feat(stage-2): add design tokens and self-hosted fonts
feat(stage-2): add core layout and ui kit
test(stage-2): add baseline smoke tests
fix(stage-2): allow loopback dev origins so e2e hydrates
chore(stage-2): remove leftover scaffold README
```

Это не меняет продуктовое содержание Этапа 2, но улучшает читаемость истории и изоляцию слоёв.

Правило для Этапов 3–8:

> Атомарные коммиты по слоям, а не один большой коммит.

### 4.3 Этап 2 — Новый проект и core UI baseline — DONE

Цель была:

- создать чистый проект;
- перенести/создать core UI baseline;
- адаптировать под Next.js 16 / React 19 / Tailwind 4 / Vitest 5 / Playwright;
- закрыть audit по production dependencies;
- убедиться, что всё работает на Yarn 1.22.22.

Фактически закрыто:

- чистый проект на зафиксированном стеке;
- `yarn.lock` как единственный lockfile;
- удаление boilerplate `create-next-app`;
- канонический `.gitignore`;
- ESLint flat config без `eslint-config-next`;
- Tailwind v4 design tokens;
- self-hosted шрифты Inter/Montserrat;
- inline anti-FOUC theme script;
- Header, MobileSheet, Footer, SkipLink, ThemeSwitcher;
- LogoMonogram / LogoWordmark;
- UI-kit: Button, Input, Select, Checkbox, Card, SectionTitle, Badge, Tabs, Dialog;
- базовые данные `site` и `navigation`;
- unit-тест `cn`;
- e2e smoke;
- production audit 0 vulnerabilities.

### 4.4 Этап 3 — Данные, калькулятор, форма, API — DONE / VERIFIED

Пакеты 1–9 завершены. Реализованы типы и справочники, server utilities, SQLite antispam/idempotency, security/request-body/logger/email, Zod validation, информационный калькулятор, `/api/booking`, `/api/health` и route-level unit contracts.

Gate закрыт: 15 unit-файлов / 137 тестов, format/lint/type-check/build и E2E baseline — PASS; production dependency audit — 0 vulnerabilities. Пять moderate `minimatch` advisories находятся в dev-only lint toolchain и приняты согласно `DEC-022`.

Входит:

```text
types/index.ts
lib/data/site.ts
lib/data/cottages.ts
lib/data/services.ts
lib/data/holiday-prices.ts
lib/data/faq.ts
lib/data/tips.ts
lib/data/payment-methods.ts
lib/data/rules.ts
lib/data/ratings.ts
lib/data/navigation.ts
lib/data/legacy-redirects.ts
lib/config.ts
lib/dates.ts
lib/pricing.ts
lib/phone.ts
lib/uuid.ts
lib/db.ts
lib/spam.ts
lib/security.ts
lib/request-body.ts
lib/logger.ts
lib/email.ts
lib/validation/booking.ts
components/widgets/CottageCalculator.tsx
app/api/booking/route.ts
app/api/health/route.ts
unit-тесты
```

Проверенные инварианты Stage 3:

- SMTP timeout contract;
- duplicate pending/success TTL contract;
- engines contract;
- calculator multi-cottage;
- calculator special period warning;
- form no calculator snapshot;
- email no calculation.

Рекомендуемая нарезка коммитов Этапа 3:

```text
feat(stage-3): add core domain types and static data
feat(stage-3): add config, dates, phone, pricing, uuid utilities
feat(stage-3): add sqlite antispam and idempotency layer
feat(stage-3): add security, request-body, logger, email transport
feat(stage-3): add booking validation schema
feat(stage-3): add informational cottage calculator
feat(stage-3): add booking API route
feat(stage-3): add health API route
test(stage-3): add unit contracts for spam/email/pricing/security
```

Каждый коммит предварять:

```bash
yarn format
yarn lint
yarn type-check
yarn test:run
yarn build
```

Финальный gate Этапа 3 дополнительно включать:

```bash
yarn test:e2e
yarn audit --groups dependencies
yarn audit
git status --short
```

### 4.5 Этап 4 — UI страниц

Входит:

- главная;
- каталог коттеджей;
- страница коттеджа;
- услуги;
- страница услуги;
- праздничные цены;
- полезная информация;
- контакты;
- правила;
- политика;
- форма;
- Sheet;
- Lightbox;
- Tabs;
- Hero;
- Footer;
- общие инфостраницы с TOC;
- страницы ошибок.

UI-детали сохраняются из разделов настоящего плана с учётом изменений v10.4 / v10.4.2.

#### Текущее состояние Этапа 4 (финальный Gate 2026-12-19)

- TASK-401/402: главная и каталог `/cottages` реализованы и отражены в отдельных коммитах.
- TASK-403…409: страницы коттеджей и услуг, инфостраницы, booking UI/API error handling и страницы ошибок реализованы; существующие маршруты и сценарии проверены smoke/E2E.
- TASK-410/411: page baseline и booking/API E2E покрыты; suite включает успешную заявку, honeypot, валидацию, матрицу структурированных API-ошибок, duplicate и pending duplicate.
- Ошибки API обрабатываются по структурированному `BookingErrorCode` независимо от HTTP 5xx; HTML/невалидный ответ и сетевой сбой остаются в безопасном недоступном fallback.
- Изменённая форма фактически находится в `components/widgets/BookingForm.tsx`; устаревший путь из первоначальной формулировки не требовал переноса компонента.
- На 2026-12-19: `yarn format:check`, `yarn lint`, `yarn type-check`, `yarn test:run` (20 файлов / 165 тестов), `yarn build`, `yarn test:e2e --workers=1` (34/34), `yarn audit` и `yarn audit --groups dependencies` — PASS / 0 advisories.
- E2E использует отдельные порт, Next dist directory и SQLite-файл; созданные build/test artifacts исключены из Git и lint/format.
- Stage 4 изменения сохранены раздельными коммитами; финальный контроль подтвердил чистый Git status.
- Открытые launch blockers по неподтверждённым ценам, условиям и юридическим данным остаются в последующих этапах и не являются завершёнными данным UI Gate.

Статус: `DONE / VERIFIED`. Handoff: Stage 5 SEO/Schema/redirects остаётся `PENDING`; Stage 6 performance/a11y и полный Lighthouse/4G gate остаётся `IN_PROGRESS`; Stage 8 launch/content readiness остаётся `PENDING`. Этот Gate не объявляет их закрытыми.

### 4.6 Этап 5 — SEO, redirects, schema, sitemap

Входит:

- metadata;
- Open Graph;
- Twitter card;
- canonical;
- robots.txt;
- sitemap.xml;
- Schema.org;
- legacy redirects;
- anchor fallback;
- trailing slash checks;
- 404 page.

### 4.7 Этап 6 — Тесты, audit, Hero budget, accessibility — IN_PROGRESS

Входит:

- unit;
- e2e;
- Lighthouse;
- axe/pa11y или equivalent;
- Hero network budget;
- security headers check;
- SMTP dry-run;
- redirect coverage;
- production audit;
- UI baseline regression checks.

Частичная проверка Hero выполнена `2026-11-16`: все gallery assets в бюджете; для каждой комбинации темы/viewport загружается только один Hero AVIF, request budget проходит. LCP на локально симулированном 4G составил 4.6–5.9 s против цели ≤2.5 s из-за font preload/data transfer; Stage 6 остаётся `IN_PROGRESS` до оптимизации font critical path и повторного Lighthouse/4G gate.

### 4.8 Этап 7 — Деплой и smoke test

Входит:

- atomic deploy;
- проверка, что `public/images/` включена в git-архив релиза;
- PM2;
- Nginx;
- SSL;
- health check;
- smoke test:
  - главная;
  - коттедж;
  - услуга;
  - booking dry-run;
  - legacy redirect;
  - theme;
  - Sheet;
  - calculator;
  - lightbox;
  - info pages.

### 4.9 Этап 8 — Наполнение и публичный запуск

Входит:

- замена всех launch blocker заглушек;
- реальные телефоны;
- реальная MAX ссылка;
- реквизиты оператора ПДн;
- реальные тексты;
- подтвердить права, точность и финальное согласование изображений, уже поставляемых в `public/images/`;
- OG image;
- реальные праздничные цены, если сезон актуален;
- финальный email test;
- финальный SEO check;
- включение HSTS;
- подключение uptime monitoring.

---

## 5. UI/UX и доступность

### 5.1 Общий принцип

Все UI-детали из предыдущей версии сохраняются, если не противоречат v10.4.2.

Явно изменены:

- калькулятор вынесен из формы;
- форма не показывает расчёт;
- письмо не содержит расчёт;
- тема через inline script;
- готовые runtime-изображения в `public/images/`, включаемые в GitHub releases через `git archive`; исходники/RAW отдельно не коммитятся;
- MAX ссылка временная;
- OG image pre-launch;
- RatingCard как отдельный блок после SeasonAdvantages.

### 5.2 Design system: палитра

Вся дизайн-система — в `app/globals.css` через Tailwind v4 CSS-first, без `tailwind.config.ts`.

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-brand-light: #7eaf37;
  --color-brand: #559740;
  --color-brand-dark: #3e7a2e;
  --color-brand-deep: #2c5a20;
  --color-sand: #f8f5ee;
  --color-sand-warm: #f5f1e8;
  --color-surface: #ffffff;
  --color-bark: #2a2a2a;
  --color-bark-soft: #666666;
  --color-amber: #d97706;
  --color-amber-light: #fbbf24;
  --color-dark-bg: #1a1a1a;
  --color-dark-card: #2a2a2a;
  --color-line-light: #e7e2d8;
  --color-line-dark: #3a3a3a;
  --font-sans: "Inter", system-ui, sans-serif;
  --font-display: "Montserrat", system-ui, sans-serif;
}
```

Фирменная палитра логотипа, отдельный набор, не меняется по теме:

```css
:root {
  --logo-green-light: #61af22;
  --logo-green-dark: #009634;
}
```

Используются только в `logo-wordmark.svg` и бренд-ассетах.  
Не входят в общие UI-токены.

Контраст ≥ 4.4:1 на всех фонах, уровень AA.

Таблица токенов:

| Токен                 | Hex       | Назначение                       |
| --------------------- | --------- | -------------------------------- |
| `--color-brand-light` | `#7eaf37` | акцент в тёмной теме             |
| `--color-brand`       | `#559740` | основной бренд                   |
| `--color-brand-dark`  | `#3e7a2e` | основной CTA / активные элементы |
| `--color-brand-deep`  | `#2c5a20` | заголовки, глубокий зелёный      |
| `--color-sand`        | `#f8f5ee` | основной светлый фон             |
| `--color-sand-warm`   | `#f5f1e8` | тёплые поверхности               |
| `--color-surface`     | `#ffffff` | карточки, белые поверхности      |
| `--color-bark`        | `#2a2a2a` | основной текст в светлой теме    |
| `--color-bark-soft`   | `#666666` | вторичный текст                  |
| `--color-amber`       | `#d97706` | предупреждения / спец-периоды    |
| `--color-amber-light` | `#fbbf24` | мягкие warning-акценты           |
| `--color-dark-bg`     | `#1a1a1a` | тёмный фон                       |
| `--color-dark-card`   | `#2a2a2a` | тёмные карточки                  |
| `--color-line-light`  | `#e7e2d8` | границы в светлой теме           |
| `--color-line-dark`   | `#3a3a3a` | границы в тёмной теме            |

Базовые правила global CSS:

- `html { scroll-behavior: smooth; }`
- `body` использует `bg-sand`, `text-bark`, `font-sans`;
- в тёмной теме `body` использует `bg-dark-bg`, `text-sand`;
- заголовки используют `font-display`;
- `:focus-visible` имеет видимый outline в цвете бренда;
- `img`, `svg`, `video` — block, max-width 100%;
- `prefers-reduced-motion` отключает анимации и плавный scroll;
- утилиты `.d-only` / `.m-only` управляют видимостью по брейкпоинтам.

### 5.3 Правила поверхностей

Светлая тема:

- карточки = `surface`;
- граница = `line-light`;
- тень = `shadow-xs`.

Тёмная тема:

- карточки = `dark-card`;
- граница = `line-dark`.

Ритм главной:

- светлая: `sand ↔ surface`;
- тёмная: `dark-bg ↔ dark-card`.

Акценты и предупреждения:

- `amber`;
- `amber-light` только как вспомогательный акцент, не как основной текст.

### 5.4 Типографика

Inter — текст, формы, подписи.  
Montserrat — заголовки, кнопки, монограмма «ЗГ», итоги калькулятора.

Оба шрифта self-hosted woff2 через `next/font/local`.

Обязательно:

- кириллические подмножества физически присутствуют в файлах;
- fallback `system-ui, sans-serif`;
- анти-FOUC для шрифтов через `display: swap` или эквивалент Next.js font API;
- базовый размер текста не мельче 16px в полях ввода.

Используемые веса:

Inter:

- 400 Regular
- 500 Medium
- 600 SemiBold
- 700 Bold

Montserrat:

- 600 SemiBold
- 700 Bold
- 800 ExtraBold

Файлы шрифтов:

```text
public/fonts/Inter/Inter-Regular.woff2
public/fonts/Inter/Inter-Medium.woff2
public/fonts/Inter/Inter-SemiBold.woff2
public/fonts/Inter/Inter-Bold.woff2
public/fonts/Inter/LICENSE.txt
public/fonts/Montserrat/Montserrat-SemiBold.woff2
public/fonts/Montserrat/Montserrat-Bold.woff2
public/fonts/Montserrat/Montserrat-ExtraBold.woff2
public/fonts/Montserrat/LICENSE.txt
```

`Montserrat-Regular.woff2` удалён как неиспользуемый.

Важное техническое правило Stage 2:

```text
next/font/local не принимает опцию subsets.
subsets — опция next/font/google.
Передача subsets в localFont ломает type-check.
```

Правильно:

```ts
localFont({
  src: [...],
  variable: '--font-inter',
  display: 'swap',
});
```

Неправильно:

```ts
localFont({
  src: [...],
  variable: '--font-inter',
  display: 'swap',
  subsets: ['cyrillic', 'latin'],
});
```

### 5.5 Иконки

- Lucide React.
- Внешние ссылки: `ExternalLink`.
- В интерактиве иконки не меньше 20px.
- Декоративные иконки: `aria-hidden="true"`.
- Кликабельные иконки-действия: hit area ≥ 44×44px.

### 5.6 Базовые размеры

| Элемент                         | Минимум                  |
| ------------------------------- | ------------------------ |
| Кнопки, ссылки, иконки-действия | 44×44px                  |
| Поля ввода                      | 44px высота, шрифт ≥16px |
| Строки меню в Sheet             | ≥56px                    |

### 5.7 UI-кит

Реализовано на Stage 2:

| Компонент    | Назначение                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| Button       | primary / secondary / ghost; размеры default / compact / icon / h12; loading state; `buttonVariants` для Link |
| Input        | текстовое поле с label и error                                                                                |
| Select       | select с иконкой ChevronDown                                                                                  |
| Checkbox     | чекбокс с label и error                                                                                       |
| Card         | базовая карточка с hover-эффектом                                                                             |
| SectionTitle | заголовок секции с optional subtitle                                                                          |
| Badge        | небольшой статусный бейдж                                                                                     |
| Tabs         | доступные табы с клавиатурной навигацией                                                                      |
| Dialog       | модальное окно с Esc, overlay click, scroll-lock                                                              |

Детальные требования:

#### Button

Варианты:

- primary;
- secondary;
- ghost.

Состояния:

- idle;
- hover: `translateY(-1px)` только desktop;
- active: `scale(.98)`;
- loading: спиннер + `aria-busy="true"` + disabled;
- disabled: без hover, пониженный контраст, но читаемый.

#### Input

- label сверху;
- error под полём;
- `aria-describedby` на error;
- `aria-invalid="true"` при ошибке;
- фокус видимый.

#### Select

- как Input;
- кастомная стрелка Lucide;
- доступный label;
- error state.

#### Checkbox

- кастомный стиль для карточек объектов формы;
- доступный `label`;
- error state;
- hit area ≥ 44px.

#### Card

- `rounded-2xl`;
- граница;
- тень;
- hover-lift только desktop.

#### SectionTitle

- Montserrat;
- адаптивный размер;
- опциональный подзаголовок.

Правило для будущих компонентов:

- новые UI-примитивы добавляются в `components/ui`;
- составные виджеты — в `components/widgets`;
- layout-блоки — в `components/layout`;
- form-компоненты — в `components/forms`.

### 5.8 Логотипная система

| Место                  | Элемент                | Детали                                                                                                                                           |
| ---------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Шапка, все брейкпоинты | HTML-монограмма «ЗГ»   | Плитка 40px, radius 24%, Montserrat 800, кегль 55%, tracking −0.02em. Светлая: `brand-dark` + `#fff`; тёмная: `brand-light` + `#14210B`. Не SVG. |
| Sheet                  | Только wordmark-SVG    | Полное лого + ThemeSwitcher + ✕. Без монограммы, чтобы не дублировать шапку.                                                                     |
| Hero                   | Леттеринг + H1 вместе  | Сверху `logo-wordmark.svg` с фиксированными цветами, снизу H1 «Клуб загородного отдыха» в `brand-deep` / `sand`.                                 |
| Футер                  | Леттеринг-SVG          | h-12, 48px, фиксированные цвета.                                                                                                                 |
| Favicon / apple-touch  | Монограмма «ЗГ»        | Из `logo-monogram.svg`, подложка `#14210B`, текст `#7EAF37`.                                                                                     |
| OG image               | Леттеринг на `#f8f5ee` | 1200×630 PNG/WebP, pre-launch задача.                                                                                                            |
| Schema.org             | logo.png 1200w         | Pre-launch задача.                                                                                                                               |

Запрещено:

- менять фирменные цвета лого по теме;
- делать текстовую подпись «Зелёная Горка» рядом с монограммой в шапке;
- использовать SVG-лого в шапке вместо HTML-монограммы.

Текущее состояние Stage 2:

- `LogoMonogram` реализован как HTML-компонент;
- `LogoWordmark` использует `public/images/brand/logo-wordmark.svg`;
- `public/images/brand/logo-monogram.svg`, logo PNG и favicon-ассеты входят в runtime-набор; подключение favicon metadata и подготовка/согласование OG image остаются задачами Этапов 5/7.

### 5.9 Анимации и микро-интеракции

Общие правила:

- `prefers-reduced-motion: reduce` → все анимации отключены;
- hover-эффекты только при `(hover: hover) and (pointer: fine)`;
- `focus-visible` визуально равен hover;
- load-reveal проигрывается только при первоначальной загрузке документа; без IntersectionObserver и без анимации при обычной прокрутке;
- используется только `opacity` и небольшое `translateY` с сохранённым местом в потоке, чтобы не создавать layout shift;
- при `prefers-reduced-motion: reduce` все появления отключаются, содержимое остаётся видимым.

Каталог микро-интеракций для desktop:

| Элемент         | Эффект                                                                                                                                                                |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Карточки        | `translateY(-4px)` + `shadow-md` + граница `brand/40`; фото `scale(1.04)`                                                                                             |
| Кнопки          | hover `translateY(-1px)`; active `scale(.98)`                                                                                                                         |
| Ссылки в тексте | анимированное подчёркивание                                                                                                                                           |
| Галерея         | зум `1.05` + иконка `ZoomIn`                                                                                                                                          |
| Секции          | при загрузке: fade-up 12px, 0.9s, `cubic-bezier(0.22, 1, 0.36, 1)`; без scroll-triggered reveal                                                                       |
| Hero desktop    | SVG-оверлей: тёмная — мерцание звёзд + падающая звезда; светлая — дрейф облаков в 2 слоя + стая птиц; spotlight 400px за курсором; параллакс `--mx/--my`, глубина 3–6 |
| Hero mobile     | статичный кроп, без оверлея                                                                                                                                           |

Реализованные baseline-классы Stage 2:

- `.btn-lift` — лёгкий подъём кнопки на hover, только для устройств с hover/fine pointer;
- `.card-hover` — подъём карточки и зум изображения на hover, только desktop;
- `sheet-in` — анимация появления MobileSheet;
- все анимации отключаются при `prefers-reduced-motion`.

Гейты Hero:

- `prefers-reduced-motion` → анимации off, контент виден;
- `(hover:hover) and (pointer:fine)` → spotlight/параллакс только desktop.

### 5.10 Тема и Anti-FOUC

Переключатель темы:

- desktop: в шапке;
- mobile: в шапке непосредственно рядом с бургером, вне MobileSheet;
- во всём интерфейсе используется один экземпляр ThemeSwitcher, чтобы не дублировать состояние.

localStorage key:

```text
zg-theme
```

Поведение:

- Первый визит → системная тема через `prefers-color-scheme`.
- После ручного выбора тема сохраняется в localStorage.
- Inline script ставит класс `.dark` до гидрации.

Anti-FOUC реализуется inline script в `app/layout.tsx`.

Не используется external:

```html
<script src="/theme-init.js" strategy="beforeInteractive" />
```

Пример:

```tsx
const themeInit = `
  (function () {
    try {
      var stored = localStorage.getItem("zg-theme");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var theme = stored || (prefersDark ? "dark" : "light");
      document.documentElement.classList.toggle("dark", theme === "dark");
      document.documentElement.dataset.theme = theme;
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

Переключение темы в компоненте:

```ts
const toggleTheme = () => {
  const newTheme = theme === "light" ? "dark" : "light";
  setTheme(newTheme);
  localStorage.setItem("zg-theme", newTheme);
  document.documentElement.classList.toggle("dark", newTheme === "dark");
  document.documentElement.dataset.theme = newTheme;
};
```

Cookie можно оставить на будущее, но для V1 server-side тема не обязательна.

Stage 2 детали `ThemeSwitcher`:

- client-компонент;
- до гидрации рендерит `aria-hidden` заглушку фиксированного размера, чтобы вёрстка не прыгала;
- после гидрации показывает кнопку с `aria-label`:
  - «Переключить на светлую тему»;
  - «Переключить на тёмную тему»;
- пишет выбор в `localStorage` под ключом `zg-theme`;
- переключает класс `.dark` и `data-theme`.

### 5.11 Header

Header sticky + backdrop-blur.

#### Mobile, `< lg`

```text
[ЗГ] ... [🌙/☀️] [бургер]
```

В мобильной шапке доступны монограмма, переключатель темы и бургер. Телефон, пункт «Главная» и кнопка «Забронировать» в шапке запрещены. Кнопка «Забронировать» находится в MobileSheet.

#### Desktop, `lg+`

```text
[ЗГ] [Коттеджи · Услуги · Праздничные цены · Контакты] ... [Забронировать h-10] [🌙]
```

Правила:

- монограмма без текстового дубля;
- активный пункт подсвечивается;
- активный пункт имеет `aria-current="page"`;
- клик по лого ведёт на `/`;
- «Забронировать» ведёт на `/booking`.

Запрещено:

- телефон в шапке;
- пункт «Главная» в меню;
- текстовая подпись рядом с монограммой;
- SVG-лого в шапке.

Техническая деталь Stage 2:

Активность пункта вычисляется через типобезопасный хелпер:

```ts
function isActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
```

Это устраняет `TS2367`, который возникал при сравнении `as const` union-литерала с `"/"`.

### 5.12 MobileSheet

Полноэкранный dialog.

Структура:

```text
Брендовая строка:
   logo-wordmark.svg + ✕

Кнопка «Забронировать»
   primary, h-12, на всю ширину

Основной ярус, строки ≥56px, текст 18px:
   Коттеджи
   Услуги
   Праздничные цены
   Контакты

Вторичный ярус, приглушённый стиль:
   Полезная информация
   Правила
   Политика

Низ:
   Позвонить
   Написать в MAX
```

Требования:

- анимация 200ms;
- `prefers-reduced-motion` → мгновенно;
- фон: `sand` / `dark-card`;
- focus-trap;
- scroll-lock;
- `inert` фона;
- возврат фокуса на бургер;
- закрытие по Esc, крестику, оверлею;
- safe-area insets для iOS.

Stage 2 детали:

- рендер через `createPortal` в `document.body`;
- фон помечается `inert`;
- есть focus-trap, scroll-lock, возврат фокуса.

### 5.13 Footer

Содержимое:

- wordmark-SVG h-12;
- адрес;
- 3 телефона;
- email;
- MAX / VK;
- ссылки:
  - `/rules`;
  - `/privacy`;
  - `/holiday-prices`;
  - `/guest-info`;
- копирайт.

Раскладка:

- mobile: стек;
- `md+`: колонки.

Stage 2 note:

- часть контактов и ссылок сейчас является заглушкой/`TODO` до получения финальных данных от заказчика.

### 5.14 SkipLink

Сохраняется.

- первый интерактивный элемент в DOM;
- виден при фокусе;
- ведёт к основному контенту (`#main-content`);
- доступен с клавиатуры.

### 5.15 Hero

Hero сохраняет гибридную архитектуру:

- AI base image;
- SVG overlay;
- light/dark;
- mobile/desktop;
- `fetchPriority="high"`;
- `loading="lazy"` on all theme/viewport candidates; inline `themeInit` preloads only the selected AVIF for `/`, so hidden variants are not requested while the visible LCP image keeps high priority;
- decorative `alt=""`.

Реализован на Этапе 4: четыре варианта light/dark и desktop/mobile из `public/images/hero/`, `HeroAtmosphere`/`HeroInteraction`, текст и CTA. На Этапе 6 загрузка исправлена: `themeInit` учитывает сохранённую тему и breakpoint 1024px, предварительно загружает только соответствующий AVIF; `loading="lazy"` не запрашивает скрытые альтернативы, `fetchPriority="high"` сохраняет приоритет выбранного Hero.

#### Критичное правило LCP/тема

Inline `themeInit` в `app/layout.tsx` устанавливает `.dark` до гидрации. На главной скрипт синхронно добавляет один `<link rel="preload" as="image" type="image/avif" fetchpriority="high">` по сохранённой теме и breakpoint 1024px. `HomeHero` сохраняет четыре `HeroPicture` для fallback/CSS-переключения, но все используют `loading="lazy"`; Chromium подтвердил один запрос видимого AVIF на комбинацию viewport/theme, без запроса скрытых вариантов и без дублирования preload.

Hero image request budget проходит: desktop — 87 004 B (light) / 101 495 B (dark), mobile — 40 350 B / 55 325 B; по одному запросу на страницу, ниже лимитов 800 KB desktop / 500 KB mobile. Симулированный 4G выявил, что итоговый LCP **не проходит**: 4.6–5.9 s против цели ≤2.5 s. Семь self-hosted font faces занимают около 883 KiB и остаются отдельным открытым performance риском Stage 6 (§17).

#### Приоритет загрузки

| Изображение               | fetchPriority | loading                 | Причина                        |
| ------------------------- | ------------- | ----------------------- | ------------------------------ |
| hero-light desktop, light | high          | lazy + selected preload | LCP-кандидат для desktop light |
| hero-dark desktop, dark   | high          | lazy + selected preload | LCP-кандидат для desktop dark  |
| hero-light-mobile         | high          | lazy + selected preload | LCP-кандидат для mobile light  |
| hero-dark-mobile          | high          | lazy + selected preload | LCP-кандидат для mobile dark   |

#### Пример структуры

```tsx
<section className="hero relative">
  {/* Desktop light */}
  <picture className="d-only">
    <source srcSet="/images/hero/hero-light.avif" type="image/avif" />
    <source srcSet="/images/hero/hero-light.webp" type="image/webp" />
    <img
      src="/images/hero/hero-light.webp"
      alt=""
      fetchPriority="high"
      loading="lazy"
      className="block dark:hidden"
    />
  </picture>

  {/* Desktop dark */}
  <picture className="d-only">
    <source srcSet="/images/hero/hero-dark.avif" type="image/avif" />
    <source srcSet="/images/hero/hero-dark.webp" type="image/webp" />
    <img
      src="/images/hero/hero-dark.webp"
      alt=""
      fetchPriority="high"
      loading="lazy"
      className="hidden dark:block"
    />
  </picture>

  {/* Mobile light */}
  <picture className="m-only">
    <source srcSet="/images/hero/hero-light-mobile.avif" type="image/avif" />
    <source srcSet="/images/hero/hero-light-mobile.webp" type="image/webp" />
    <img
      src="/images/hero/hero-light-mobile.webp"
      alt=""
      fetchPriority="high"
      loading="lazy"
      className="block dark:hidden"
    />
  </picture>

  {/* Mobile dark */}
  <picture className="m-only">
    <source srcSet="/images/hero/hero-dark-mobile.avif" type="image/avif" />
    <source srcSet="/images/hero/hero-dark-mobile.webp" type="image/webp" />
    <img
      src="/images/hero/hero-dark-mobile.webp"
      alt=""
      fetchPriority="high"
      loading="lazy"
      className="hidden dark:block"
    />
  </picture>

  <svg className="hero-overlay d-only" aria-hidden="true">
    {/* звёзды / облака / птицы / spotlight */}
  </svg>

  <div className="hero-scrim" />

  <div className="hero-content">
    <LogoWordmark size="lg" />
    <h1 className="text-brand-deep dark:text-sand">Клуб загородного отдыха</h1>
    <p className="sub">...</p>
    <div className="btns">{/* Выбрать коттедж / Написать в MAX */}</div>
  </div>
</section>
```

На мобильных устройствах текст и CTA Hero выровнены по левому краю; мобильные варианты медиа статичны, без SVG-оверлея, spotlight и параллакса.

#### Экспозиция Hero

Единая композиция:

- справа большой двухэтажный коттедж:
  - оранжевый сайдинг;
  - графитовая крыша;
  - балкон;
- средний план:
  - баня: бревно, бордовая крыша;
  - чан: гранёная сталь, деревянный борт, внешняя печь с хром-трубой, подиум, апельсины в воде;
  - чан примерно 1/3 коттеджа;
- задний план:
  - озеро;
  - уральские сопки;
  - сосновый лес.

Запрещено:

- пирс;
- мостки;
- видео;
- карусель;
- iframe.

Небо desktop чистое.  
Мобильные постеры самодостаточные.

#### Скрим

Desktop light:

```css
linear-gradient(90deg, rgba(248, 245, 238, 0.78), transparent 55%)
```

Desktop dark:

```css
linear-gradient(90deg, rgba(26, 26, 26, 0.62), transparent 60%)
```

Mobile:
вертикальный градиент:

```css
linear-gradient(180deg, rgba(...), transparent 45–50%)
```

Конкретные rgba подбираются по теме, но принцип сохраняется: текст читаем в обеих темах, контраст AA.

#### SVG-оверлей desktop

Тёмная тема:

- ~11 мерцающих звёзд;
- падающая звезда:
  - толщина около 2px;
  - длительность около 1s;
  - частота примерно раз в 16s.

Светлая тема:

- облака в 2 слоя;
- скорости дрейфа:
  - 150s;
  - 90s;
- бесшовный дрейф через `translate(-1600, 0)`;
- 4 птицы;
- spotlight:
  - `<circle r="400">`;
  - следует за курсором;
- параллакс через CSS variables:
  - `--mx`;
  - `--my`;
  - глубина 3–6.

Мобильный Hero:

- статичный кроп;
- без SVG-оверлея;
- без spotlight;
- без параллакса.

#### Высота Hero

- mobile: 85vh;
- desktop: 90vh.

#### Появление контента

Load-reveal со stagger для wordmark, заголовка, подзаголовка и CTA: 0 / 90 / 180 / 270 ms.

При `prefers-reduced-motion` появление мгновенное, без трансформаций.

#### Кнопки Hero

- «Выбрать коттедж» → `/cottages`;
- «Написать в MAX» → MAX ссылка.

#### Hero network budget

Обязательная проверка перед приёмкой.

Целевые метрики:

| Метрика                       | Цель                                   |
| ----------------------------- | -------------------------------------- |
| LCP                           | ≤ 2.5s на симулированном 4G            |
| CLS                           | 0                                      |
| Hero SVG overlay              | ≤ 30 KB uncompressed, оптимизированный |
| Desktop base images, суммарно | ≤ 800 KB                               |
| Mobile base images, суммарно  | ≤ 500 KB                               |

Ориентировочные лимиты на файл:

| Ассет                   | WebP     | AVIF     |
| ----------------------- | -------- | -------- |
| Desktop hero light/dark | ≤ 400 KB | ≤ 250 KB |
| Mobile hero light/dark  | ≤ 250 KB | ≤ 180 KB |

Если бюджет превышается, страница не принимается.

Возможные меры:

- уменьшить качество WebP/AVIF;
- агрессивнее использовать AVIF;
- уменьшить dimensions без потери читаемости;
- рассмотреть одну base-картину + CSS-фильтр/оверлей для тёмной темы;
- перенести SSR-выбор темы по cookie в V2;
- принять double-download только внутри бюджета.

Любое изменение подхода к Hero сверх бюджета согласуется отдельно.

### 5.16 Изображения и галереи

Требования:

- alt-тексты для галерей обязательны;
- Hero декоративный — `alt=""`;
- lazy loading для всех изображений ниже Hero;
- `decoding="async"` для не-LCP изображений;
- если изображения нет — заглушка в цвет темы с названием объекта по центру;
- placeholder/blur-up лёгкий, без тяжёлых LQIP.

Готовые runtime-изображения хранятся и версионируются в GitHub в `public/images/`; `git archive` включает их в каждый релиз. После оптимизации инвентарь составляет 239 runtime-файлов / 36.23 MiB; все файлы ≤500 KB, галерейные изображения ≤1600px по большей стороне. `shared/images`, rsync и симлинки не используются. RAW/исходники вне runtime-каталога в git не коммитятся.

Лимиты галерей:

- целевой размер до 1600px и до 500 KB на изображение;
- форматы WebP/AVIF;
- без runtime sharp на сервере;
- проверка Stage 6: все 239 runtime-файлов ≤500 KB; для галерей cottage/service/map максимальная сторона ≤1600px; 38 файлов, ранее превышавших 500 KB, оптимизированы.

### 5.17 Формы и доступность

Обязательно:

- focus management;
- при ошибке отправки фокус на первую ошибку или сводку ошибок;
- при успехе фокус на success card;
- `aria-live="polite"` для калькулятора при изменении итога;
- `aria-live` для статусов формы;
- keyboard tabs;
- lightbox focus trap;
- Sheet focus trap;
- hit-area ≥ 44px;
- WCAG AA contrast.

### 5.18 Без JS

Форма без JS не отправляется.

`<noscript>`:

```text
Для отправки заявки включите JavaScript или позвоните нам.
```

Progressive enhancement через обычный `<form action="/api/booking" method="post">` в V1 не делается.

---

## 6. Страницы, маршруты и контент

### 6.1 Карта маршрутов V1

| Route              | Назначение                                                |
| ------------------ | --------------------------------------------------------- |
| `/`                | Главная                                                   |
| `/cottages`        | Каталог коттеджей + калькулятор                           |
| `/cottages/[slug]` | Страница коттеджа + калькулятор с предвыбранным коттеджем |
| `/services`        | Услуги                                                    |
| `/services/[slug]` | Страница услуги                                           |
| `/holiday-prices`  | Праздничные тарифы                                        |
| `/guest-info`      | Полезная информация, FAQ, способы оплаты                  |
| `/contacts`        | Контакты                                                  |
| `/rules`           | Правила                                                   |
| `/privacy`         | Политика конфиденциальности                               |
| `/booking`         | Форма заявки                                              |
| `/api/booking`     | Отправка заявки                                           |
| `/api/health`      | Health check                                              |
| `/sitemap.xml`     | XML sitemap                                               |
| `/robots.txt`      | Robots                                                    |
| `/404`             | Страница ошибки 404                                       |
| `/500`             | Страница ошибки 500 / server error                        |

### 6.2 Главная страница

#### Порядок блоков

```text
Hero
→ Лид «О клубе» id="about"
→ SeasonAdvantages id="advantages"
→ RatingCard
→ CottageGrid
→ CTA
→ Как нас найти / MapSection
```

Примечание:

- RatingCard сохраняется из предыдущей версии;
- в v10.4.2 он рендерится как отдельный блок после SeasonAdvantages;
- без цифр рейтинга;
- без звёзд;
- без `AggregateRating`;
- только ссылки на площадки отзывов.

#### Hero

Реализуется согласно разделу 5.15.

#### Intro / «О клубе»

Сохраняется:

- id `about`;
- текстовый лид;
- адаптивные отступы;
- на мобильных заголовок и текст центрированы, на desktop выравниваются в левую колонку;
- load-reveal только при загрузке, без запуска при прокрутке.

Текущий placeholder-текст: «Здесь можно выбрать коттедж, узнать об услугах клуба и заранее уточнить условия поездки. Подробности о территории и размещении мы дополняем по мере подтверждения информации». Финальный фактический текст — launch blocker из матрицы входных данных.

#### SeasonAdvantages

Сохраняется:

- id `advantages`;
- фон `surface` в светлой теме;
- табы сезонов:
  - Лето;
  - Зима;
  - Всесезонно;
- полноценные ARIA tabs;
- активный таб: `brand-dark` + белый текст;
- 4 карточки преимуществ;
- mobile: 2×2, заголовок, подпись, иконка и текст карточек центрированы;
- desktop: 4 в ряд, содержимое карточек выравнивается влево;
- иконка + заголовок + текст;
- при смене сезона карточки повторно появляются с fade-up и stagger 70ms; анимация не запускается прокруткой.

#### RatingCard

Сохраняется:

- заголовок «Отзывы и оценки на площадках»;
- ссылки:
  - 2ГИС;
  - Фламп;
  - Яндекс Карты;
- без цифр и звёзд;
- `target="_blank"`;
- `rel="noopener noreferrer"`;
- `aria-label="Читать отзывы на {название}"`;
- данные: `lib/data/ratings.ts`.

Ссылки на площадки — launch blocker, нужны от заказчика.

#### CottageGrid

Сетка:

```text
1 → 2 (md) → 4 (lg)
```

Карточка:

- фото;
- название;
- площадь;
- гости;
- «от X ₽»;
- «Подробнее».

Hover:

- только desktop;
- подъём карточки;
- зум фото.

#### CTA

Заголовок:

```text
Устали от городской суеты?
```

Кнопки:

- Забронировать;
- Позвонить;
- Написать в MAX.

#### MapSection / «Как нас найти»

Содержимое:

- адрес;
- статичная схема `rounded-2xl`;
- «Открыть в Яндекс.Картах»;
- «Построить маршрут»;
- мелкая ссылка на `/contacts`.

Запрещено:

- iframe карт;
- полный список контактов в этом блоке.

Внешние ссылки:

```html
target="_blank" rel="noopener noreferrer"
```

Из старого сайта известен адрес:

```text
Свердловская область, Невьянский район, посёлок Калиново, оз. Таватуй
```

Координаты и точка на Яндекс.Картах — launch blocker, нужны от заказчика.

### 6.3 Каталог коттеджей `/cottages`

Сетка карточек:

```text
1 → 2 (md) → 4 (lg)
```

Карточка коттеджа:

- вся карточка — единая ссылка на страницу коттеджа; отдельная ссылка «Подробнее» не используется;
- фото с бейджем вместимости «до N чел.» в правом нижнем углу;
- название и до 4 компактных бейджей с особенностями;
- тарифы «Будни» и «Выходные»; если они равны — одна строка «Стоимость»;
- более дешёвый тариф будней выделяется, только если он действительно дешевле.

Вместимость и особенности в `lib/data/cottages.ts` пока являются мок-данными и должны быть подтверждены до публикации.

Hover:

- подъём карточки;
- зум фото;
- только desktop.

#### Размещение калькулятора на `/cottages`

Фиксировано:

> Калькулятор размещается секцией после списка коттеджей и перед CTA.

Структура страницы:

```text
Заголовок каталога
→ CottageGrid
→ CottageCalculator
→ CTA
```

Desktop:

- широкая карточка/секция калькулятора после сетки;
- внутри может быть двухколоночная раскладка:
  - слева выбор коттеджей и даты;
  - справа результат.

Mobile:

- вертикально:
  - выбор коттеджей
  - даты
  - день рождения
  - результат
  - предупреждения
  - дисклеймер

### 6.4 Страница коттеджа `/cottages/[slug]`

Структура:

```text
Галерея с категориями
→ Название + описание
→ Характеристики
→ Таблица стоимости
→ Залог
→ Калькулятор
→ Что входит
→ CTA
```

#### Размещение калькулятора на странице коттеджа

Сохраняется прежнее размещение:

- desktop: сайдбар справа;
- mobile: под характеристиками.

Дополнительно в v10.4.2:

- текущий коттедж предвыбран в калькуляторе;
- пользователь может снять выбор и выбрать другие коттеджи;
- калькулятор поддерживает выбор нескольких коттеджей.

#### Галерея коттеджа

Категории:

```text
Все
Входная группа
Мангальная зона
1 этаж
2 этаж
```

Требования:

- чипы с `aria-pressed`;
- mobile: горизонтальный скролл;
- все 4 категории обязательны у всех коттеджей.

#### Лайтбокс

Сохраняются детальные требования:

- оверлей `black/90`;
- изображение `object-contain`;
- максимум 90vw / 90vh;
- бейдж категории;
- счётчик `n / total`;
- кнопки ← / → / ✕;
- все кнопки ≥ 44px;
- закрытие по Esc;
- навигация стрелками;
- свайпы на мобильном:
  - порог 50px;
- зациклено;
- scroll-lock;
- focus-trap;
- возврат фокуса на превью;
- `inert` фона;
- обе темы;
- `prefers-reduced-motion` → без анимаций.

#### Характеристики

Отображаются:

- площадь;
- гости;
- спальни;
- санузлы;
- удобства ✅/❌.

#### Таблица стоимости

| ID        | Название   |    Будни | Выходные |    Залог |
| --------- | ---------- | -------: | -------: | -------: |
| cottage-1 | Коттедж №1 | 19 000 ₽ | 26 000 ₽ | 10 000 ₽ |
| cottage-2 | Коттедж №2 | 10 000 ₽ | 15 000 ₽ |  5 000 ₽ |
| cottage-3 | Коттедж №3 | 24 000 ₽ | 36 000 ₽ | 10 000 ₽ |
| cottage-4 | Коттедж №4 | 10 000 ₽ | 15 000 ₽ |  5 000 ₽ |

Будни: воскресенье — четверг.  
Выходные: пятница, суббота.

#### Залог

| Коттедж    | Залог    |
| ---------- | -------- |
| Коттедж №1 | 10 000 ₽ |
| Коттедж №2 | 5 000 ₽  |
| Коттедж №3 | 10 000 ₽ |
| Коттедж №4 | 5 000 ₽  |

Условия:

- вносится при заселении;
- возвращается при соблюдении правил;
- точные условия возврата — на доработке заказчиком.

Из старого сайта подтверждается:

- для бани и беседки залоговая сумма не взимается.

Для чана, палатки, SUP-борда залог уточняется.

#### CTA-блок на странице коттеджа

Кнопки:

- «Забронировать этот коттедж» → `/booking?object={slug}`;
- телефон;
- «Другие коттеджи»;
- `ContactChannels` компактно.

### 6.5 Услуги

#### Каталог `/services`

Сетка:

```text
1 → 2 (sm) → 3 (lg)
```

Карточка:

- вся карточка — единая ссылка на страницу услуги; отдельная ссылка «Подробнее» не используется;
- фото с бейджем сезонности в левом верхнем углу и вместимости «до N чел.» в правом нижнем;
- название и до 4 компактных бейджей с особенностями вместо краткого описания;
- тарифы «Будни» и «Выходные»; если они равны — одна строка «Стоимость»;
- более дешёвый тариф будней выделяется, только если он действительно дешевле;
- услуга без публичной цены отображает «Цена по запросу».

Для беседки цена указывается за 10 часов (например, «4 000 ₽ / 10 ч»), без слова «пакет». Вместимость и особенности в `lib/data/services.ts` пока являются мок-данными и должны быть подтверждены до публикации.

#### Страница услуги `/services/[slug]`

Структура:

```text
Фото + бейдж
→ Название + описание
→ Стоимость
→ Плоская галерея + лайтбокс
→ CTA
```

Бейджи:

- 🌞 лето;
- ❄️ зима;
- 🌿 всесезонно.

CTA:

```text
Забронировать вместе с коттеджем
→ /booking?object={slug}
```

Запрещено:

> калькулятор на странице услуги.

#### Список услуг

```text
banya-1
banya-2
chan
besedka
palatka
sup-board
```

Правила:

- sup-board без публичной цены → «Цена по запросу»;
- для бани и беседки залог не взимается;
- для чана, палатки, SUP-борда залог уточняется.

#### Базовые данные услуг

| ID        | Название | Единица    |      Будни |   Выходные | Минимум | Предоплата      | Сезон       |
| --------- | -------- | ---------- | ---------: | ---------: | ------- | --------------- | ----------- |
| banya-1   | Баня №1  | час        |    2 000 ₽ |    3 000 ₽ | 2 часа  | 50% невозвр.    | Круглый год |
| banya-2   | Баня №2  | час        |    2 000 ₽ |    3 000 ₽ | 2 часа  | 50% невозвр.    | Круглый год |
| chan      | Чан      | час        |    2 000 ₽ |    3 000 ₽ | 2 часа  | 50% невозвр.    | Круглый год |
| besedka   | Беседка  | пакет 10 ч |    4 000 ₽ |    8 000 ₽ | 1 пакет | 2 000 / 4 000 ₽ | Лето        |
| palatka   | Палатка  | сутки      |    5 000 ₽ |    5 000 ₽ | 1 сутки | 2 500 / 2 500 ₽ | Лето        |
| sup-board | SUP-борд | —          | уточняется | уточняется | —       | 50%             | Лето        |

Примечание:

- услуги не участвуют в калькуляторе;
- стоимость дополнительных услуг уточняет менеджер;
- данные подлежат финальному подтверждению заказчиком.

### 6.6 Праздничные цены `/holiday-prices`

Только публичные спец-правила:

- карточки или таблица периодов;
- название;
- даты;
- условия;
- цены;
- инфоблок базовых тарифов;
- кнопки действий.

V1 data policy:

- MOCK-данные только dev/test;
- на проде до реальных цен показываем:

```text
Актуальные праздничные тарифы уточняйте у менеджера.
Специальные периоды могут изменять цену, скидку и размер предоплаты.
```

### 6.7 Полезная информация `/guest-info`

#### Общая раскладка инфостраниц с оглавлением

Для длинных информационных страниц сохраняется layout.

Desktop:

```text
[Оглавление 280px] | [Контент 1fr]
```

H1 + подзаголовок в правой колонке.  
Секции имеют `scroll-mt-24`.

Mobile:

```text
Заголовок
→ чипы оглавления, горизонтальный скролл
→ секции
```

Оглавление:

- карточка:
  - `surface` / `dark-card`;
  - граница;
  - `rounded-2xl`;
  - тень;
- шапка «Содержание» с иконкой;
- ссылки вертикальные;
- hover: песочный фон;
- активный пункт:
  - бренд-текст;
  - левая полоска 2px;
- подсветка активного раздела по скроллу;
- desktop sticky: `top: 96px`.

Применяется обязательно к:

- `/rules`
- `/privacy`
- `/guest-info`

Для `/contacts` и `/holiday-prices` оглавление используется по необходимости, если страница достаточно длинная, без противоречия общей структуре.

#### Разделы `/guest-info`

```text
#faq
#tips
#payment-methods
```

`#faq`:

- аккордеон;
- `aria-expanded`;
- FAQ-разметка только при видимых вопросах.

`#tips`:

- карточки;
- mobile: 2×2;
- desktop: 3 колонки.

`#payment-methods`:

- карточки с иконками;
- сюда ведёт legacy-редирект со старой `/sposoby-oplaty`.

Может включать:

- способы оплаты;
- FAQ;
- советы гостям;
- заезд/выезд;
- инфраструктуру;
- как добраться.

Якорь для редиректа:

```text
/guest-info#payment-methods
```

### 6.8 Контакты `/contacts`

Содержимое:

- адрес клуба;
- адрес офиса;
- схема;
- кнопка «Скачать схему»;
- «Открыть в Яндекс.Картах»;
- «Построить маршрут»;
- полные контакты:
  - телефоны;
  - email;
  - мессенджер;
  - VK;
  - ссылки на карты и сервисы отзывов.

Запрещено:

- форма;
- встроенная карта iframe.

Из старого сайта известно:

Клуб:

```text
Свердловская область, Невьянский район,
посёлок Калиново, оз. Таватуй
```

Офис:

```text
Свердловская область, г. Екатеринбург,
ул. Нагорная 49, офис № 2
```

Нужно подтвердить актуальность и добавить координаты.

### 6.9 Правила `/rules`

Сохраняется структура.

Разделы:

```text
#general
#schedule
#payment
#rights
#restrictions
#responsibility
```

Базовые данные:

- заезд: 18:00;
- выезд: 16:00;
- предоплата;
- полная оплата при заселении;
- удержание суток при отказе менее чем за 24 часа;
- возврат в течение 20 рабочих дней;
- залог — условия на доработке;
- огонь: 5000 ₽;
- курение: 1000 ₽;
- другие ограничения — финальные тексты нужны от заказчика.

Обязательно:

- ссылки на `/privacy`;
- кнопки действий;
- без формы.

### 6.10 Политика конфиденциальности `/privacy`

Сохраняется структура.

Разделы:

- Общие положения.
- Состав данных.
- Цели обработки.
- Основание обработки.
- Сроки хранения.
- Права субъекта.
- Отзыв согласия.
- Контакты оператора.

Обязательно указать:

```text
Заявки отправляются на email компании и не хранятся в базе сайта.
```

Реквизиты оператора ПДн — launch blocker, нужны от заказчика.

### 6.11 Кнопки действий на всех инфостраницах

Крупные:

- «Позвонить»;
- «Написать в мессенджер».

Мелко:

- email;
- VK.

Запрещено:

- формы, кроме `/booking`.

### 6.12 Страницы ошибок

#### 404

Файл:

```text
app/not-found.tsx
```

Содержимое:

- фирменный стиль;
- заголовок «Страница не найдена»;
- короткий дружелюбный текст;
- ссылка на главную;
- кнопки:
  - Позвонить;
  - Написать в MAX.

Без формы.

#### 500 / server error

Файлы:

```text
app/error.tsx
app/global-error.tsx
```

Содержимое:

- дружелюбный текст;
- рекомендация позвонить;
- без технических деталей;
- без stack trace для пользователя.

---

## 7. Данные, типы и справочники

### 7.1 `types/index.ts`

На Этапе 3 необходимо описать типы как минимум для:

- Cottage
- Service
- HolidayPrice / SpecialPeriod
- FaqItem
- Tip
- PaymentMethod
- RuleSection
- RatingLink
- LegacyRedirect
- BookingRequest
- BookingResponse
- ValidationFieldError
- CalculatorInput
- CalculatorResult

Типы должны быть строгими и не допускать случайных полей в API-контракте.

### 7.2 `lib/data/*`

Уже созданы на Stage 2:

```text
lib/data/site.ts
lib/data/navigation.ts
```

Добавить на Этапе 3:

```text
lib/data/cottages.ts
lib/data/services.ts
lib/data/holiday-prices.ts
lib/data/faq.ts
lib/data/tips.ts
lib/data/payment-methods.ts
lib/data/rules.ts
lib/data/ratings.ts
lib/data/legacy-redirects.ts
```

### 7.3 Правила данных

- Реальные цены, тексты, реквизиты, ссылки на отзывы и MAX — launch blockers.
- До получения данных от заказчика используются явные `TODO` или dev-only mock.
- MOCK-праздничные цены не должны попадать в production как финальные.
- Данные калькулятора не передаются в форму, API или письмо.
- Сайт не обещает клиенту финальную стоимость, предоплату или залог.

### 7.4 Коттеджи: нормативные данные

| ID        | Название   |    Будни | Выходные |    Залог |
| --------- | ---------- | -------: | -------: | -------: |
| cottage-1 | Коттедж №1 | 19 000 ₽ | 26 000 ₽ | 10 000 ₽ |
| cottage-2 | Коттедж №2 | 10 000 ₽ | 15 000 ₽ |  5 000 ₽ |
| cottage-3 | Коттедж №3 | 24 000 ₽ | 36 000 ₽ | 10 000 ₽ |
| cottage-4 | Коттедж №4 | 10 000 ₽ | 15 000 ₽ |  5 000 ₽ |

### 7.5 Услуги: нормативные данные

| ID        | Название | Единица    |      Будни |   Выходные | Минимум | Предоплата      | Сезон       |
| --------- | -------- | ---------- | ---------: | ---------: | ------- | --------------- | ----------- |
| banya-1   | Баня №1  | час        |    2 000 ₽ |    3 000 ₽ | 2 часа  | 50% невозвр.    | Круглый год |
| banya-2   | Баня №2  | час        |    2 000 ₽ |    3 000 ₽ | 2 часа  | 50% невозвр.    | Круглый год |
| chan      | Чан      | час        |    2 000 ₽ |    3 000 ₽ | 2 часа  | 50% невозвр.    | Круглый год |
| besedka   | Беседка  | пакет 10 ч |    4 000 ₽ |    8 000 ₽ | 1 пакет | 2 000 / 4 000 ₽ | Лето        |
| palatka   | Палатка  | сутки      |    5 000 ₽ |    5 000 ₽ | 1 сутки | 2 500 / 2 500 ₽ | Лето        |
| sup-board | SUP-борд | —          | уточняется | уточняется | —       | 50%             | Лето        |

### 7.6 Модель данных спец-периодов

Спец-периоды принадлежат конкретным коттеджам.

```ts
type SpecialPeriod = {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  isActive: boolean;
  isMock?: boolean;
  description?: string;
  cottageIds: string[];

  // Поля на будущее. В V1 калькулятор их не применяет.
  fixedNightlyPrice?: number;
  weekdayPrice?: number;
  weekendPrice?: number;
  minNights?: number;
  disableDiscount?: boolean;
  prepayPercent?: number;
};
```

`cottageIds` явно перечисляет ID коттеджей, к которым применяется спец-период. Pricing фильтрует период по выбранному коттеджу; период не должен влиять на коттеджи, которых нет в этом списке. Поле необходимо для мульти-коттеджного расчёта и будущих страниц коттеджей.

Границы:

- `startDate` включительно;
- `endDate` включительно.

Пример:

```text
2026-12-31 — 2027-01-02
```

означает ночи с заездом:

```text
31.12.2026
01.01.2027
02.01.2027
```

---

## 8. Калькулятор

### 8.1 Назначение

Калькулятор:

- информационный;
- предварительный;
- не участвует в форме `/booking`;
- не отправляет данные в API;
- не формирует письмо менеджеру;
- не является публичной офертой;
- итоговую стоимость, спец-тарифы, скидку и предоплату подтверждает менеджер.

### 8.2 Изоляция

Калькулятор не связан с формой:

- форма не принимает `calculatorSnapshot`;
- API не принимает расчётные поля;
- письмо не содержит расчёт;
- калькулятор не связан с form/Zustand/API payload state;
- `bookingSchema` с `.strict()` отклоняет неизвестные calculation fields;
- менеджер делает финальный расчёт самостоятельно.

### 8.3 Размещение

Калькулятор находится:

- На `/cottages` как секция после списка коттеджей и перед CTA.
- На `/cottages/[slug]` как тот же компонент.
- На странице конкретного коттеджа текущий коттедж предвыбран.
- Пользователь может снять выбор и выбрать другие коттеджи.
- Компонент принимает `initialCottageId?: string` и `variant?: "section" | "sidebar"` (default: `"section"`); variant меняет только layout, не расчётную логику.

### 8.4 Мульти-коттеджность

Калькулятор поддерживает выбор:

- одного коттеджа;
- нескольких коттеджей.

Дополнительные услуги в калькуляторе не участвуют.

### 8.5 Вход

```ts
type CalculatorInput = {
  cottageIds: string[];
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  birthday: boolean;
};
```

### 8.6 Если ничего не выбрано

```ts
subtotal = 0;
total = 0;
estimatedPrepay = 0;
depositTotal = 0;
message = "Выберите коттедж для предварительного расчёта.";
```

### 8.7 Даты

```ts
nights = checkOut - checkIn;
```

Правила:

- парсинг `YYYY-MM-DD`;
- арифметика через `Date.UTC()`;
- «сегодня / завтра» по `Asia/Yekaterinburg` через `Intl.DateTimeFormat`;
- хардкод `UTC+5` в логике запрещён;
- ночь принадлежит дате заезда;
- минимум 1 ночь;
- максимум 365 ночей.

### 8.8 Будни и выходные

Будни:

```text
воскресенье — четверг
```

Выходные:

```text
пятница, суббота
```

### 8.9 Расчёт стоимости

Для каждого выбранного коттеджа:

```ts
cottageSubtotal = сумма цен за все ночи
```

Общий:

```ts
subtotal = сумма cottageSubtotal по всем выбранным коттеджам
```

### 8.10 Скидка

```ts
if (nights >= 2 || birthday === true) {
  discountRate = 0.1;
} else {
  discountRate = 0;
}
```

Правила:

- скидка 10%;
- не суммируется;
- максимальная скидка 10%;
- применяется к общему `subtotal`.

```ts
discountAmount = Math.round(subtotal * discountRate);
total = subtotal - discountAmount;
```

### 8.11 Предоплата

```ts
estimatedPrepay = Math.ceil(total / 3 / 1000) * 1000;
```

То есть:

- 1/3 от итоговой стоимости после скидки;
- округление вверх до 1000 ₽.

### 8.12 Залог

```ts
depositTotal = сумма фиксированных залогов выбранных коттеджей;
```

Залог показывается всегда, если известен.

### 8.13 Спец-периоды

Калькулятор в V1 не применяет автоматически:

- спец-цены;
- отключение скидки;
- изменённую предоплату;
- `prepayPercent`;
- `disableDiscount`;
- повышенные коэффициенты.

Калькулятор только проверяет:

> Есть ли хотя бы одна ночь в активном спец-периоде хотя бы одного выбранного коттеджа?

Если да:

- показывается стандартный расчёт;
- добавляется предупреждение;
- даётся ссылка на `/holiday-prices`.

Текст предупреждения:

```text
Внимание! Выбраны даты специального периода.
В праздничные периоды цена, скидка и размер предоплаты могут отличаться.
Актуальные условия смотрите на странице праздничных тарифов.
Итоговую стоимость подтверждает менеджер.
```

Если затронуто несколько коттеджей:

```text
Спец-тариф может применяться к: Коттедж №1, Коттедж №3.
```

### 8.14 MOCK-праздничные цены

Правило:

- MOCK-данные используются только в dev/test.
- На проде до получения реальных праздничных цен не показываем фейковые цены.

На проде `/holiday-prices` до реальных данных:

```text
Актуальные праздничные тарифы уточняйте у менеджера.
Специальные периоды могут изменять цену, скидку и размер предоплаты.
```

В dev/test можно использовать mock-периоды:

```ts
isMock: true;
```

Но на проде такие периоды не должны влиять на публичную цену.

### 8.15 Выход калькулятора

```ts
type CalculatorResult = {
  valid: boolean;
  errors: string[];
  warnings: string[];
  nights: number;
  weekdayNights: number;
  weekendNights: number;
  subtotal: number | null;
  discountRate: number;
  discountAmount: number | null;
  total: number | null;
  estimatedPrepay: number | null;
  depositTotal: number | null;
  specialPeriodDetected: boolean;
  affectedCottageIds: string[];
  specialPeriodUrl: string;
};
```

### 8.16 UI калькулятора

Сохраняются элементы:

- выбор коттеджей;
- даты;
- чекбокс «день рождения»;
- разбивка по ночам;
- бейдж скидки;
- итог крупно, Montserrat;
- предоплата ориентировочно;
- залог;
- предупреждения;
- дисклеймер.

Дисклеймер:

```text
Расчёт является предварительным.
Итоговую стоимость, предоплату, залог и наличие специальных тарифов подтверждает менеджер.
```

Доступность:

- изменение итога объявляется через `aria-live="polite"`;
- все контролы доступны с клавиатуры;
- ошибки дат показываются понятно;
- при спец-периоде warning не исчезает без действия пользователя.

### 8.17 Тесты калькулятора

Необходимо покрыть:

- multi-cottage selection;
- special period warning;
- link to `/holiday-prices`;
- no connection to booking form;
- no calculation data in request payload;
- один коттедж;
- несколько коттеджей;
- будни / выходные;
- скидка 10% при 2+ ночах;
- скидка 10% при дне рождения;
- скидка не суммируется;
- предоплата 1/3 от total, округление вверх до 1000;
- залог суммируется;
- спец-период обнаруживается;
- при спец-периоде показывается warning и ссылка `/holiday-prices`;
- калькулятор не считает дополнительные услуги;
- калькулятор не отправляет данные в форму.

---

## 9. Форма `/booking` и API

### 9.1 Принцип

Форма собирает только пользовательские данные.

Форма:

- не содержит калькулятор;
- не отправляет предварительный расчёт;
- не отправляет subtotal;
- не отправляет discount;
- не отправляет total;
- не отправляет estimatedPrepay;
- не отправляет depositTotal;
- не отправляет calculatorSnapshot.

### 9.2 Структура страницы `/booking`

Сохраняется:

```text
Заголовок
→ Мини-шаги: Заявка → звонок менеджера → предоплата
→ Форма
→ «Удобнее голосом? Позвоните: ...»
→ Ссылки: правила · способы предоплаты
```

### 9.3 Поля формы

```text
fullName
objectIds
checkIn
checkOut
guests
phone
email
comment
birthday
consent
website
idempotencyKey
```

Где:

- `website` — honeypot;
- `idempotencyKey` — UUID.

### 9.4 Таблица полей

| Поле            | Тип             | Обязательное | Детали                                 |
| --------------- | --------------- | ------------ | -------------------------------------- |
| ФИО             | text            | ✅           | ≤100 символов                          |
| Объекты         | checkbox-card   | ✅           | 4 коттеджа + «Дополнительные услуги»   |
| Дата заезда     | date            | ✅           | мин = завтра по Asia/Yekaterinburg     |
| Дата выезда     | date            | ✅           | мин = заезд + 1                        |
| Гостей          | number          | ✅           | 1–100                                  |
| Телефон         | tel             | ✅           | без маски, нормализация в +7XXXXXXXXXX |
| Email           | email           | ✅           | формат email                           |
| Комментарий     | textarea        | ❌           | ≤1000 символов                         |
| День рождения   | checkbox        | ❌           |                                        |
| Согласие 152-ФЗ | checkbox        | ✅           | не предзаполнен, ссылка /privacy       |
| website         | hidden honeypot | ✅ серверно  | должно быть пустым                     |
| idempotencyKey  | hidden          | ✅           | UUID при монтировании формы            |

### 9.5 Объекты в форме

`objectIds` может включать:

```text
cottage-1
cottage-2
cottage-3
cottage-4
additional-services
```

Правила:

- хотя бы один объект обязателен;
- неизвестный objectId → 400;
- дополнительные услуги можно выбирать в форме;
- дополнительные услуги не участвуют в калькуляторе;
- если выбраны только дополнительные услуги, заявка валидна;
- менеджер уточняет стоимость допуслуг.

UI:

- 4 коттеджа в сетке 2×2;
- «Дополнительные услуги» на всю ширину.

Карточка «Дополнительные услуги»:

- иконка: `Sparkles`;
- заголовок: «Дополнительные услуги»;
- подзаголовок: «Баня, чан, беседка и другие услуги»;
- id: `additional-services`.

Под чекбоксом доп. услуг:

```html
role="note"
```

Текст:

```text
Стоимость дополнительных услуг рассчитает менеджер при звонке.
```

Под датами:

```text
Даты считаются по екатеринбургскому времени.
```

### 9.6 Гости

Hard validation:

```text
guests < 1 → 400
guests > 100 → 400
```

Soft warning:

```text
guests > 30 → «Возможность размещения нужно подтвердить с менеджером»
```

В V1 не сравниваем гостей с вместимостью коттеджей.

### 9.7 Даты

Hard validation:

```text
checkIn не YYYY-MM-DD → 400
checkOut не YYYY-MM-DD → 400
checkOut <= checkIn → 400
checkIn раньше завтра по Asia/Yekaterinburg → 400
nights > 365 → 400
```

Сервер обязан проверять, что заезд не в прошлом по `Asia/Yekaterinburg`.

### 9.8 Телефон

Принимаем только российские номера.

Входы:

```text
+7 999 123-45-67
8 999 123-45-67
7 999 123-45-67
+7(999)123-45-67
89991234567
+73431234567
```

Нормализация:

```text
+7XXXXXXXXXX
```

Правило:

- удалить не-цифры;
- если 11 цифр и начинается с 7 или 8 → взять последние 10 и добавить `+7`;
- если 10 цифр → добавить `+7`;
- иначе ошибка.

Городские номера допустимы.

UI:

- без маски;
- `inputmode="tel"`;
- `autocomplete="tel"`.

Валидация:

- после нормализации должно получиться 11 цифр, начинающихся с `7`;
- код оператора/города проверяется достаточно строго для MVP;
- в письме и базе антиспама используется нормализованный телефон.

### 9.9 Email

- trim;
- lowercase;
- валидация формата.

### 9.10 ФИО

- trim;
- схлопывать множественные пробелы в один;
- минимум 2 символа;
- максимум 100 символов.

Пример:

```text
"  Иван    Петров  " -> "Иван Петров"
```

### 9.11 Комментарий

- trim;
- максимум 1000 символов;
- control characters вырезать или отклонять;
- счётчик символов в V1 не нужен.

### 9.12 Согласие

```text
consent must be true
```

Иначе 400.

Ссылка на `/privacy`.  
Не предзаполнен.

Нормативное уточнение для реализации:

- версия согласия фиксируется как константа, например:

```ts
export const CONSENT_VERSION = "2026-10-21-v1";
```

- версия согласия включается в письмо менеджеру;
- версия согласия не входит в duplicate fingerprint;
- при изменении текста согласия версия увеличивается.

### 9.13 Idempotency key

Клиент генерирует UUID при монтировании формы.

Поведение:

- один `idempotencyKey` на одно монтирование формы;
- после success генерируется новый key;
- после ошибки валидации можно не перегенерировать;
- после сетевой ошибки/500 можно оставить или перегенерировать в зависимости от UX;
- для защиты от двойного клика используется disabled button + debounce + idempotency + duplicate fingerprint.

### 9.14 Zod-схема

Схема включает только:

```text
fullName
objectIds
checkIn
checkOut
guests
phone
email
comment
birthday
consent
website
idempotencyKey
```

Используется `.strict()`.

Не включаются:

```text
calculatorSnapshot
subtotal
discountAmount
total
estimatedPrepay
depositTotal
warnings
breakdown
applicableSpecialRules
```

### 9.15 Honeypot UI

Пример:

```tsx
<input
  type="text"
  name="website"
  tabIndex={-1}
  autoComplete="off"
  aria-hidden="true"
  className="absolute left-[-9999px] h-1 w-1 opacity-0"
/>
```

Сервер ожидает пустое значение.  
Заполнено → фиктивный успех, письмо не шлём.

### 9.16 Ошибки и состояния формы

Сообщения:

- «Выберите хотя бы один объект» — под сеткой.
- Янтарная плашка soft warning для гостей >30, `role="note"`, не блокирует отправку.

Кнопка:

- idle;
- loading: спиннер + `aria-busy`;
- success;
- error.

Успех: карточка с `bookingId`.

Валидация: сводка сверху `role="alert"` + ошибки под полями.

Сеть/SMTP:

```text
Не удалось отправить заявку. Пожалуйста, позвоните нам или напишите в мессенджер.
```

Дубль:

```text
Похоже, такая заявка уже была отправлена…
```

Лимит:

```text
Слишком много попыток…
```

`<noscript>`:

```text
Для отправки заявки включите JavaScript или позвоните нам.
```

### 9.17 Доступность формы

Сохраняется:

- каждый label через `htmlFor`;
- каждый input имеет `id`;
- ошибки через `aria-describedby`;
- `aria-invalid="true"` при ошибке;
- статус формы: `aria-live="polite"`;
- сводка ошибок: `role="alert"`;
- honeypot:
  - visually hidden;
  - `tabindex="-1"`;
  - `aria-hidden="true"`;
  - `autocomplete="off"`;
- client-side debounce кнопки отправки: 500ms;
- кнопка блокируется на время запроса.

### 9.18 API `/api/booking`

Метод:

```text
POST
```

Content-Type:

```text
application/json
```

Body limit:

```text
64 KB
```

Обработка:

1. Метод должен быть POST.
2. Проверка `Content-Type: application/json`.
3. Чтение тела с ограничением.
4. Если превышен лимит — 413.
5. Проверка происхождения через `verifyOrigin`.
6. `JSON.parse`.
7. Zod-валидация `.strict()`.
8. Honeypot: если `website` заполнен — фиктивный успех; письмо не отправляется; в SQLite ничего не пишется.
9. Атомарная проверка идемпотентности и дубликата через SQLite.
10. Нормализация телефона.
11. Проверка объектов по справочнику.
12. Hard validation дат и гостей.
13. Отправка письма через Nodemailer с таймаутами.
14. При успехе обновить idempotency и duplicate до success.
15. При ошибке отправки удалить pending locks и вернуть 502 `email_send_failed`.
16. Ответ с `bookingId`.

### 9.19 Server hard validation

Сервер блокирует:

| Проверка                                    | Результат             |
| ------------------------------------------- | --------------------- |
| не POST                                     | 405                   |
| неверный Content-Type                       | 415                   |
| тело > 64 KB                                | 413                   |
| неверный JSON                               | 400 invalid_json      |
| чужой Origin                                | 403                   |
| honeypot заполнен                           | fake success          |
| пусто objectIds                             | 400                   |
| неизвестный objectId                        | 400                   |
| невалидный телефон                          | 400                   |
| невалидный email                            | 400                   |
| пустое ФИО или >100                         | 400                   |
| guests < 1                                  | 400                   |
| guests > 100                                | 400                   |
| checkIn не YYYY-MM-DD                       | 400                   |
| checkOut не YYYY-MM-DD                      | 400                   |
| checkOut <= checkIn                         | 400                   |
| checkIn раньше завтра по Asia/Yekaterinburg | 400                   |
| nights > 365                                | 400                   |
| comment > 1000                              | 400                   |
| consent !== true                            | 400                   |
| idempotencyKey не UUID                      | 400                   |
| duplicate / pending lock                    | 400 duplicate_request |
| rate limit                                  | 429                   |

### 9.20 Soft warnings в форме

Для V1:

```text
guests > 30
```

Текст:

```text
Количество гостей больше 30. Возможность размещения нужно подтвердить с менеджером.
```

Сервер не проверяет:

- спец-периоды;
- minNights;
- скидки;
- предоплату;
- залог;
- вместимость;
- calculator snapshot.

Это зона калькулятора и менеджера.

### 9.21 HTTP-ответы

| Код | Ситуация                               | Тело                                                      |
| --- | -------------------------------------- | --------------------------------------------------------- |
| 200 | Успех                                  | `{ ok: true, bookingId, message }`                        |
| 200 | Honeypot                               | `{ ok: true, bookingId: "ZG-REJECTED", message }`         |
| 400 | Невалидный JSON                        | `{ ok: false, error: "invalid_json" }`                    |
| 400 | Валидация                              | `{ ok: false, error: "validation_error", fields: {...} }` |
| 400 | Дубликат / pending / success duplicate | `{ ok: false, error: "duplicate_request" }`               |
| 403 | Чужой Origin                           | `{ ok: false, error: "forbidden" }`                       |
| 405 | Метод не POST                          | `{ ok: false, error: "method_not_allowed" }`              |
| 413 | Большой запрос                         | `{ ok: false, error: "payload_too_large" }`               |
| 415 | Неверный Content-Type                  | `{ ok: false, error: "unsupported_media_type" }`          |
| 429 | Лимит                                  | `{ ok: false, error: "too_many_requests" }`               |
| 500 | Внутренняя ошибка / конфигурация       | `{ ok: false, error: "internal_error" }`                  |
| 502 | Ошибка отправки email                  | `{ ok: false, error: "email_send_failed" }`               |

`/api/health` выполняет внутренний `SELECT 1` в SQLite; наружу возвращает только `200 { ok: true }` либо `503 { ok: false }`. Внутренние ошибки и пути не раскрываются.

### 9.22 Сообщения пользователю

Успех:

```text
Заявка отправлена.
Номер заявки: ZG-...
Менеджер свяжется с вами.
```

Дубликат:

```text
Похоже, такая заявка уже была отправлена.
Она уже в обработке. Повторная отправка не требуется.
```

Лимит:

```text
Слишком много попыток отправки.
Пожалуйста, позвоните нам или напишите в мессенджер.
```

Ошибка сети/SMTP:

```text
Не удалось отправить заявку.
Пожалуйста, позвоните нам или напишите в мессенджер.
```

### 9.23 Формат `bookingId` (нормативное уточнение для реализации)

Чтобы письмо, success UI и тесты были детерминированными, фиксируем формат:

```text
ZG-YYMMDD-XXXXXX
```

Где:

- `ZG-` — фиксированный префикс;
- `YYMMDD` — дата по `Asia/Yekaterinburg` на момент создания заявки;
- `XXXXXX` — 6 крипто случайных символов из uppercase alphanumeric `[A-Z0-9]`;
- для honeypot используется специальное значение:

```text
ZG-REJECTED
```

Пример:

```text
ZG-261021-A1B2C3
```

Требования:

- `bookingId` не должен содержать PII;
- генерация через `crypto.randomBytes` или equivalent;
- `bookingId` попадает в письмо, success UI и idempotency response json;
- в логах можно логировать полный `bookingId`, так как он не является PII.

---

## 10. Антиспам и SQLite

### 10.1 Принципы

Цель:

- не спамить почту;
- не принимать мусорные заявки;
- не блокировать реальных пользователей без причины;
- не хранить PII в БД сайта;
- SQLite используется только для антиспам-состояний.

### 10.2 Honeypot

Поле:

```text
website
```

Если заполнено:

- возвращаем fake success;
- письмо не отправляется;
- в SQLite ничего не пишется.

### 10.3 Origin check

Используем:

- `Origin`;
- `Sec-Fetch-Site`;
- fallback `Referer`.

Правило:

```text
same-origin OK
evil domain FAIL
отсутствие заголовков → block
```

Пример реализации:

```ts
export function verifyOrigin(req: NextRequest): boolean {
  const secFetch = req.headers.get("sec-fetch-site");
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;

  let allowedOrigin: string;
  try {
    allowedOrigin = new URL(siteUrl).origin;
  } catch {
    return false;
  }

  if (secFetch) {
    return secFetch === "same-origin";
  }

  if (origin) {
    try {
      return new URL(origin).origin === allowedOrigin;
    } catch {
      return false;
    }
  }

  if (referer) {
    try {
      return new URL(referer).origin === allowedOrigin;
    } catch {
      return false;
    }
  }

  return false;
}
```

Запрещено использовать `referer.startsWith(siteUrl)`.

### 10.4 Rate limit

Nginx:

```nginx
limit_req_zone $binary_remote_addr zone=booking:10m rate=10r/h;

location /api/booking {
  limit_req zone=booking burst=10 nodelay;
  limit_req_status 429;
}
```

### 10.5 Idempotency

Клиент генерирует UUID.

Сервер хранит:

- idempotency_key
- status: pending / success
- booking_id
- response_json
- created_at
- expires_at

TTL:

```text
IDEMPOTENCY_TTL_MS = 24 часа
```

Поведение:

- если есть success — возвращается сохранённый ответ;
- если есть свежий pending — возвращается duplicate_request;
- если есть зависший pending старше `PENDING_STALE_MS` — можно перезахватить;
- после успеха статус становится success;
- после ошибки письма pending-запись удаляется.

### 10.6 Duplicate fingerprint

Финальный отпечаток:

```text
HMAC-SHA256(
  canonicalFingerprintPayload,
  DUPLICATE_SECRET
)
```

Входные данные:

- normalizedPhone
- sortedObjectIds
- checkIn
- checkOut
- guests
- birthday
- normalizedFullName
- lowercasedEmail

Не включаем:

- comment;
- idempotencyKey;
- calculatorSnapshot;
- consentVersion.

Это позволяет пользователю исправить опечатку в ФИО или email и отправить заявку повторно.

Нормативное уточнение для канонической сериализации:

```ts
const canonicalFingerprintPayload = [
  normalizedPhone,
  sortedObjectIds.join(","),
  checkIn,
  checkOut,
  String(guests),
  birthday ? "1" : "0",
  normalizedFullName,
  lowercasedEmail,
].join("|");
```

Правила:

- `sortedObjectIds` сортируются лексикографически по возрастанию;
- `birthday` сериализуется как `"1"` / `"0"`;
- `guests` сериализуется как decimal string без ведущих нулей;
- разделитель `|` не должен встречаться в нормализованных полях; при обнаружении — заявка отклоняется как validation_error или поля дополнительно нормализуются; для MVP достаточно запрещать `|` в fullName/email/phone/objectIds;
- HMAC считается по UTF-8.

### 10.7 Duplicate TTL

```ts
DUPLICATE_TTL_MS = 1800000;
DUPLICATE_PENDING_TTL_MS = 120000;
PENDING_STALE_MS = 120000;
IDEMPOTENCY_TTL_MS = 86400000;
```

Смысл:

- pending lock живёт 2 минуты;
- success duplicate lock живёт 30 минут;
- idempotency success живёт 24 часа.

### 10.8 Атомарность

Перед отправкой письма:

```sql
BEGIN IMMEDIATE;
DELETE FROM idempotency WHERE expires_at < @now;
DELETE FROM duplicates WHERE expires_at < @now;
INSERT INTO idempotency (...);
SELECT status ...;
INSERT INTO duplicates (...);
SELECT status ...;
COMMIT;
```

При конфликте:

```sql
ROLLBACK;
```

Возвращаем `duplicate_request`.

### 10.9 Crash-safe behavior

Если процесс упал после `COMMIT`, но до отправки письма:

- idempotency останется pending;
- duplicate останется pending;
- оба lock’а протухнут через `PENDING_STALE_MS` / `DUPLICATE_PENDING_TTL_MS`;
- следующий запрос cleanup удалит протухшие записи и позволит повторить отправку.

Это устраняет ложный `duplicate_request` после краха, хотя письмо не было отправлено.

### 10.10 Cleanup

На каждый запрос:

```sql
DELETE FROM idempotency WHERE expires_at < @now;
DELETE FROM duplicates WHERE expires_at < @now;
```

Опционально cron:

```bash
sqlite3 /var/lib/zelenayagorka/zg-antispam.db "VACUUM;"
```

Раз в неделю, если размер БД превышает порог.

### 10.11 SQLite paths

Dev:

```text
./data/zg-antispam.db
```

Prod:

```text
/var/lib/zelenayagorka/zg-antispam.db
```

Прод каталог:

```bash
sudo mkdir -p /var/lib/zelenayagorka
sudo chown www-data:www-data /var/lib/zelenayagorka
sudo chmod 750 /var/lib/zelenayagorka
```

### 10.12 SQLite pragmas

```sql
PRAGMA journal_mode = WAL;
PRAGMA busy_timeout = 5000;
PRAGMA foreign_keys = ON;
```

### 10.13 Backup

Timeweb backup обязателен.

Дополнительно рекомендуется:

```bash
sqlite3 /var/lib/zelenayagorka/zg-antispam.db ".backup '/var/backups/zelenayagorka/zg-antispam-$(date +%F).db'"
```

### 10.14 Logging и PII

Запрещено логировать:

- полные телефоны;
- email;
- ФИО;
- комментарии;
- ПДн.

Телефон в логах:

```text
+7 999 ***-**-21
```

Нужен `lib/logger.ts` с `maskPII`.

Запрещено:

```ts
console.log(req.body);
```

### 10.15 Тесты антиспама/БД

Необходимо покрыть:

- honeypot
- идемпотентность
- дубликаты
- TTL
- ротация
- pending cleanup при ошибке письма
- ROLLBACK не оставляет ложный pending
- stale pending перезахватывается после `PENDING_STALE_MS`
- pending duplicate протухает после `DUPLICATE_PENDING_TTL_MS`
- после краха до письма повторная отправка возможна после истечения pending locks
- success duplicate живёт `DUPLICATE_TTL_MS`
- error cleanup удаляет только pending lock текущего idempotencyKey

DB:

- создание файла
- dev path
- prod path
- WAL
- запись / чтение
- конкурентность в рамках одного процесса
- cleanup expired
- атомарность BEGIN IMMEDIATE
- duplicates status pending/success
- обновление expires_at после успеха

---

## 11. Email и SMTP

### 11.1 Email V1

Используем:

```env
SMTP_USER=info@zelenayagorka.pro
SMTP_PASS=пароль-приложения
MAIL_FROM=Зелёная Горка <info@zelenayagorka.pro>
MAIL_TO=info@zelenayagorka.pro
```

В будущем желательно разделить:

- `booking@zelenayagorka.pro` — заявки;
- `info@zelenayagorka.pro` — общая почта.

Но для V1 используем `info@`.

### 11.2 SMTP timeouts

```env
SMTP_CONNECTION_TIMEOUT_MS=10000
SMTP_GREETING_TIMEOUT_MS=10000
SMTP_SOCKET_TIMEOUT_MS=30000
SMTP_TOTAL_TIMEOUT_MS=75000
PENDING_STALE_MS=120000
DUPLICATE_PENDING_TTL_MS=120000
DUPLICATE_TTL_MS=1800000
```

Контракты:

```text
SMTP_TOTAL_TIMEOUT_MS < PENDING_STALE_MS
DUPLICATE_PENDING_TTL_MS <= PENDING_STALE_MS
DUPLICATE_TTL_MS > DUPLICATE_PENDING_TTL_MS
```

В коде нужен общий timeout:

```ts
await Promise.race([transporter.sendMail(mailOptions), timeout(SMTP_TOTAL_TIMEOUT_MS)]);
```

### 11.3 Retries

```text
retries = 0;
```

Повторных SMTP-попыток на уровне приложения не делаем.

### 11.4 Bookkeeping failure

Если SMTP вернул success, но SQLite update failed:

- считаем заявку успешной;
- возвращаем пользователю success;
- логируем критическую ошибку `bookkeeping_failure`;
- не заставляем пользователя повторять отправку.

Это снижает риск дублей на почте.

### 11.5 Шаблон письма

Тема:

```text
Заявка ZG-261007-A1B2C3 — 05.10–07.10 — Коттедж №2 — +7 999 ***-**-21
```

Тело:

```text
Заявка с сайта «Зелёная Горка»

Номер заявки: ZG-261007-A1B2C3
Дата и время: 07.10.2026, 18:42 (время Екатеринбурга)

ФИО: ...
Телефон: ...
Email: ...
Гостей: ...
Заезд: ...
Выезд: ...
Ночей: ...

Выбранные объекты:
— Коттедж №2
— Дополнительные услуги

День рождения: да / нет

Комментарий:
...

Согласие на обработку ПДн: да
Версия согласия: 2026-10-21-v1

Примечание:
Предварительный расчёт с сайта не передаётся.
Итоговую стоимость, спец-тарифы, предоплату и наличие мест подтверждает менеджер.
```

Если `guests > 30`, можно добавить техническую пометку:

```text
Гостей больше 30 — подтвердить размещение с менеджером.
```

В письме НЕ должно быть:

- ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ;
- Базовая стоимость;
- Скидка;
- Итого;
- Предоплата;
- Залог;
- Предупреждения калькулятора;
- breakdown;
- calculatorSnapshot.

### 11.6 Требования к письму

- обязательный `text/plain`;
- HTML простой, без внешних картинок и трекеров;
- пользовательские данные экранируются через `escapeHtml`;
- никаких расчётов из калькулятора.

### 11.7 Deliverability

Обязательно проверить:

- домен добавлен в Яндекс Почту;
- MX;
- SPF:

```text
v=spf1 include:_spf.yandex.net ~all
```

- DKIM;
- DMARC:

```text
v=DMARC1; p=none
```

- пароль приложения, не основной пароль;
- тест отправки;
- попадание в Inbox, а не Spam/Promotions;
- тест через Gmail/Yandex/Mail.ru.

### 11.8 Dry run

Для разработки:

```env
EMAIL_DRY_RUN=true
```

Для прода перед финальным тестом:

```env
EMAIL_DRY_RUN=false
```

---

## 12. SEO, Schema и legacy redirects

### 12.1 Sitemap подтверждён

Источник:

- предоставленный sitemap.xml

Подтверждено заказчиком:

- это полный список старых индексируемых URL.

Всего URL:

```text
38
```

Корень:

```text
/
```

не редиректится.

Остальные:

```text
37 URL
```

полностью покрыты редиректами.

Нужен fixture:

```text
tests/fixtures/old-sitemap-urls.ts
```

со всеми 38 URL из sitemap.

### 12.2 Индивидуальные редиректы

| Старый URL                          | Новый URL                                                                   |
| ----------------------------------- | --------------------------------------------------------------------------- |
| /polzovatelskoe-soglashenie         | /rules                                                                      |
| /politika-konfidentsialnosti        | /privacy                                                                    |
| /o-klube                            | /#about или fallback /?scroll=about                                         |
| /category/obekty                    | /cottages                                                                   |
| /obekty/kottedzh-1                  | /cottages/cottage-1                                                         |
| /obekty/kottedzh-2                  | /cottages/cottage-2                                                         |
| /obekty/kottedzh-3                  | /cottages/cottage-3                                                         |
| /obekty/kottedzh-4                  | /cottages/cottage-4                                                         |
| /obekty/banya-1                     | /services/banya-1                                                           |
| /obekty/banya-3                     | /services/banya-2                                                           |
| /obekty/besedka                     | /services/besedka                                                           |
| /obekty/otdelnyj-nomer              | /services                                                                   |
| /spetsialnye-predlozheniya-i-aktsii | /holiday-prices                                                             |
| /mestopolozhenie-cluba              | /contacts                                                                   |
| /preimushhestva-otdyha-za-gorodom   | /#advantages или fallback /?scroll=advantages                               |
| /sposoby-oplaty                     | /guest-info#payment-methods или fallback /guest-info?scroll=payment-methods |
| /kontaktnaya-informatsiya           | /contacts                                                                   |

### 12.3 Групповые редиректы: мероприятия → `/services`

```text
/organizovat-den-rozhdeniya-yubilej-ili-banket
/ukrashenie-zala-na-den-rozhdeniya
/organizatsiya-banketa-i-zastolya
/organizovat-korporativ
/organizatsiya-zastolya-ili-fursheta
/ukrashenie-zala-dlya-provedeniya-korporativa
/vedushhie-i-didzhei-dlya-korporativa
/organizatsiya-svadby
/vedushhie-i-didzhei-dlya-svadby
/vyezdnaya-registratsiya-braka
/ukrashenie-zala
/organizatsiya-banketa
/foto-i-videosemka-svadby
```

Все ведут:

```text
→ /services
```

### 12.4 Групповые редиректы: развлечения → `/services`

```text
/semejnyj-otdyh
/provesti-piknik-lyubogo-masshtaba
/katanie-na-loshadyah-i-sanyah
/arendovat-lodku-kater-ili-katamaran
/shodit-na-ekskursiyu-na-skaly-sem-bratev
/poezdit-na-kvadrotsiklah
/posetit-gornolyzhnyj-kompleks-stozhok
```

Все ведут:

```text
→ /services
```

### 12.5 Catch-all

Последним правилом:

```text
/obekty/:path* → /services
```

Важно:

> catch-all должен идти после всех индивидуальных и групповых редиректов.

### 12.6 WordPress-служебные URL

В V1 не покрываем:

```text
/feed
/comments/feed
/wp-login.php
/xmlrpc.php
/wp-json
/wp-cron.php
```

Ожидаемое поведение:

- могут отдавать 404.

Для V1 это допустимо.

### 12.7 Якоря и hash

Сначала пробуем:

```text
/o-klube → /#about
/preimushhestva-otdyha-za-gorodom → /#advantages
/sposoby-oplaty → /guest-info#payment-methods
```

Если Next.js 16 ненадёжно сохраняет hash, используем fallback:

```text
/o-klube → /?scroll=about
/preimushhestva-otdyha-za-gorodom → /?scroll=advantages
/sposoby-oplaty → /guest-info?scroll=payment-methods
```

Canonical:

```text
https://zelenayagorka.pro/
https://zelenayagorka.pro/guest-info
```

То есть `?scroll=` не должен попадать в canonical.

### 12.8 Trailing slash

Нужно проверить поведение:

```text
/obekty/kottedzh-1/
/category/obekty/
/sposoby-oplaty/
/o-klube/
```

Если Next.js не обрабатывает trailing slash автоматически, нужно:

- либо нормализовать в Nginx;
- либо добавить отдельные редиректы;
- либо покрыть тестами и зафиксировать поведение.

### 12.9 Query parameters

Старые ссылки могли быть с UTM:

```text
/obekty/kottedzh-1?utm_source=yandex
```

Ожидаемое поведение:

```text
/obekty/kottedzh-1?utm_source=yandex → /cottages/cottage-1
```

Без сохранения UTM в новом URL.

### 12.10 FAQ

FAQ только в одном месте:

```text
/guest-info#faq
```

FAQPage schema только там.  
На других страницах FAQ не дублируем.

### 12.11 Schema.org

Типы:

- `LodgingBusiness`;
- `Service`;
- `FAQPage`.

Также допустимо/нужно:

- Organization / LocalBusiness как база;
- WebSite;
- BreadcrumbList там, где уместно.

Нужны финальные данные:

- address;
- telephone E.164;
- geo coordinates;
- image/logo URLs;
- priceRange;
- provider/organization;
- service type для бани/чана/беседки.

До получения данных можно использовать заглушки в dev, но для прода schema должна быть корректной.

Запрещено:

- `AggregateRating`;
- цифры рейтинга на карточке;
- агрессивная товарная разметка.

RatingCard на сайте не должен подразумевать агрегированную оценку.

### 12.12 OG image

Pre-launch задача:

- подготовить `public/images/brand/og.png` или equivalent canonical path;
- размер 1200×630;
- формат PNG или WebP;
- вес желательно ≤200–300 KB;
- проверить превью в Telegram / WhatsApp / VK / Одноклассники.

Не блокирует разработку, но обязательно до публичного запуска.

### 12.13 Новый sitemap

Включаем:

```text
/
/cottages
/cottages/[slug]
/services
/services/[slug]
/guest-info
/rules
/privacy
/contacts
/holiday-prices
```

Исключаем:

```text
/booking
/api
```

Старые WordPress-URL не включаются в новый sitemap.  
Они обрабатываются через 301-редиректы.

### 12.14 robots.txt

```txt
User-agent: *
Allow: /
Disallow: /api/
Sitemap: https://zelenayagorka.pro/sitemap.xml
```

`/booking`:

- `noindex, follow` через meta robots;
- не через Disallow.

### 12.15 Мониторинг 404

После запуска:

- мониторить 404;
- при необходимости добавлять точечные редиректы.

### 12.16 Метаданные

Для каждой страницы:

- `title`;
- `description`;
- canonical;
- Open Graph;
- Twitter card;
- language `ru`;
- корректный `metadataBase`.

---

## 13. Инфраструктура, Nginx и деплой

### 13.1 Ubuntu 24.04

Базовые пакеты:

```bash
sudo apt update
sudo apt upgrade -y
sudo apt install -y \
  curl \
  git \
  nginx \
  build-essential \
  python3
```

### 13.2 Node.js 24.21.0 на сервере

NodeSource может поставить не exact `24.21.0`.

Если нужна именно эта версия, использовать официальный binary:

```bash
NODE_VERSION=24.21.0
ARCH=x64
curl -fsSL "https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-${ARCH}.tar.xz" -o "/tmp/node-v${NODE_VERSION}.tar.xz"
sudo mkdir -p "/opt/node-v${NODE_VERSION}"
sudo tar -xJf "/tmp/node-v${NODE_VERSION}.tar.xz" -C "/opt/node-v${NODE_VERSION}" --strip-components=1
echo 'export PATH=/opt/node-v24.21.0/bin:$PATH' | sudo tee /etc/profile.d/nodejs.sh
source /etc/profile.d/nodejs.sh
```

Проверка:

```bash
node -v
```

Ожидаем:

```text
v24.21.0
```

### 13.3 Yarn на сервере

Для Yarn 1.22.x:

```bash
sudo npm install -g yarn@1.22.22
yarn -v
```

Для fallback Yarn 4, если когда-нибудь потребуется:

```bash
corepack enable
yarn set version stable
yarn -v
```

Для текущего v10.4.2 используется Yarn 1.22.22.

### 13.4 Atomic deploy structure

```text
/var/www/zelenayagorka/
  releases/
    20261019-120000/
  shared/
    .env.production
  current -> releases/20261019-120000
```

`public/images/` is part of the repository and is copied by `git archive` into each release; no external image directory or symlink is required.

SQLite:

```text
/var/lib/zelenayagorka/zg-antispam.db
```

PM2 запускает приложение из:

```text
/var/www/zelenayagorka/current
```

### 13.5 Изображения

Готовые runtime-ассеты (включая фотографии коттеджей и услуг) хранятся в GitHub в `public/images/` и входят в `git archive` релиза. Не коммитятся только RAW/исходники вне runtime-каталога.

Внешнее `shared/images`, rsync-перенос и симлинки в `public/images/` не используются. Текущий inventory — 239 runtime-файлов / 36.23 MiB; все файлы ≤500 KB, а cottage/service/map изображения не превышают 1600px по большей стороне.

Рекомендуемая структура `public`:

```text
public/
  images/
    brand/
      logo-wordmark.svg
      logo-monogram.svg
      favicon-32.png
      apple-touch-icon.png
      icon-512.png
      logo.png
    hero/
    cottages/
    services/
    map/
```

### 13.6 Деплой script

Пример:

```bash
set -euo pipefail

APP_ROOT=/var/www/zelenayagorka
RELEASE_ID=$(date +%Y%m%d-%H%M%S)
RELEASE_DIR="$APP_ROOT/releases/$RELEASE_ID"

mkdir -p "$RELEASE_DIR"

git archive --format=tar.gz HEAD | tar -xzf - -C "$RELEASE_DIR"

ln -sfn ../../shared/.env.production "$RELEASE_DIR/.env.production"

cd "$RELEASE_DIR"

yarn install --frozen-lockfile

node -e "const Database=require('better-sqlite3'); const db=new Database(':memory:'); db.exec('select 1'); console.log('✅ SQLite OK on Node 24')"

yarn build

# Опционально: удалить dev-зависимости.
# Если после этого SQLite smoke падает, не делать prune и зафиксировать риск.
yarn install --production --ignore-scripts || true

node -e "const Database=require('better-sqlite3'); const db=new Database(':memory:'); db.exec('select 1'); console.log('✅ SQLite OK after prune')"

ln -sfn "releases/$RELEASE_ID" "$APP_ROOT/current"

pm2 reload zelenayagorka

curl -fsS http://127.0.0.1:3000/api/health
```

Rollback:

```bash
ln -sfn releases/<previous_release_id> /var/www/zelenayagorka/current
pm2 reload zelenayagorka
curl -fsS http://127.0.0.1:3000/api/health
```

### 13.7 PM2

Не используем:

```yaml
script: "yarn"
```

Лучше:

```js
module.exports = {
  apps: [
    {
      name: "zelenayagorka",
      cwd: "/var/www/zelenayagorka/current",
      script: "./node_modules/next/dist/bin/next",
      args: "start",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "127.0.0.1",
      },
      max_memory_restart: "500M",
      error_file: "/var/log/pm2/zelenayagorka-error.log",
      out_file: "/var/log/pm2/zelenayagorka-out.log",
      merge_logs: true,
      time: true,
    },
  ],
};
```

Строго 1 инстанс fork.

Причины:

- SQLite локальный;
- in-memory protections не должны расходиться между воркерами;
- упрощение отладки.

При смене мажорной версии Node.js:

```bash
pm2 kill
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 13.8 Nginx

#### HTTP/2

Для Ubuntu 24.04 использовать:

```nginx
listen 443 ssl;
http2 on;
```

Вместо старого:

```nginx
listen 443 ssl http2;
```

Проверка:

```bash
nginx -t
```

#### Без WebSocket

Убираем:

```nginx
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection 'upgrade';
proxy_cache_bypass $http_upgrade;
```

Для V1 достаточно:

```nginx
proxy_http_version 1.1;
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header Connection "";
```

#### Body size

Не глобально, а только:

```nginx
location /api/booking {
  client_max_body_size 64k;
  ...
}
```

#### Rate limit

В `http` block:

```nginx
limit_req_zone $binary_remote_addr zone=booking:10m rate=10r/h;
```

В `location /api/booking`:

```nginx
limit_req zone=booking burst=10 nodelay;
limit_req_status 429;
```

#### Security headers

Задаём в Nginx, не дублируем в Next.

Минимум:

```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests;" always;
```

HSTS включать после стабильного SSL:

```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

Точный CSP фиксируется на Этапе 6/7 после проверки гидрации, шрифтов, изображений и API.

#### Cache

```nginx
location /_next/static/ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}

location ~* \.(webp|avif|jpg|jpeg|png|svg)$ {
  expires 24h;
  add_header Cache-Control "public, max-age=86400, stale-while-revalidate=604800";
}

location / {
  proxy_pass http://127.0.0.1:3000;
  add_header Cache-Control "no-cache";
}
```

### 13.9 Health check

Эндпоинт:

```text
/api/health
```

Минимальный ответ:

```json
{ "ok": true }
```

Можно проверять SQLite write/read, но не раскрывать детали.

Внешний uptime check желателен даже для V1.

Минимум:

- `/api/health` 200;
- PM2 alive;
- disk space;
- SSL expiry.

### 13.10 Production env

Файл `.env.production` на сервере:

```bash
chmod 600 .env.production
chown <app-user>:<app-group> .env.production
```

Не коммитится.

Обязательные env:

```env
NEXT_PUBLIC_SITE_URL=https://zelenayagorka.pro
NODE_ENV=production
PORT=3000
HOSTNAME=127.0.0.1

SMTP_HOST=smtp.yandex.ru
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@zelenayagorka.pro
SMTP_PASS=...
MAIL_FROM=Зелёная Горка <info@zelenayagorka.pro>
MAIL_TO=info@zelenayagorka.pro

ANTISPAM_DB_PATH=/var/lib/zelenayagorka/zg-antispam.db
DUPLICATE_SECRET=...
EMAIL_DRY_RUN=false

SMTP_CONNECTION_TIMEOUT_MS=10000
SMTP_GREETING_TIMEOUT_MS=10000
SMTP_SOCKET_TIMEOUT_MS=30000
SMTP_TOTAL_TIMEOUT_MS=75000

PENDING_STALE_MS=120000
DUPLICATE_PENDING_TTL_MS=120000
DUPLICATE_TTL_MS=1800000
IDEMPOTENCY_TTL_MS=86400000
```

`DUPLICATE_SECRET` генерируется криптографически случайно.  
Нужна процедура ротации.

При отсутствии критичных env приложение должно fail-fast.

---

## 14. Безопасность V1 и соответствие 152-ФЗ

### 14.1 Обязательное

- проверка версии Node/Yarn через Block B и deploy script;
- контроль install scripts через Yarn lockfile и audit;
- `verifyOrigin`;
- honeypot;
- rate limit;
- idempotency;
- duplicate lock;
- body size limit;
- Zod `.strict()`;
- экранирование данных в письме;
- no PII в логах;
- security headers;
- CSP с `unsafe-inline` для V1;
- SSL;
- HSTS после стабильной работы;
- закрытый порт 3000;
- SSH по ключам;
- `.env.production` с правами `600`.

### 14.2 Не нужно в V1

- CAPTCHA;
- CSRF-токены, если API только same-origin JSON;
- сложная CSP с nonce/hash;
- COOP/COEP/CORP;
- WAF;
- fail2ban;
- очередь писем;
- Redis;
- внешние сервисы антиспама;
- хранение заявок в БД.

### 14.3 Обработка персональных данных

- Заявки отправляются на email компании и не хранятся в базе сайта.
- В SQLite антиспама хранятся только технические данные, необходимые для защиты от дублей и идемпотентности:
  - хеши/HMAC fingerprint;
  - idempotency key;
  - статусы;
  - сроки жизни;
  - bookingId;
  - минимальный response json без PII.

### 14.4 Согласие

- Чекбокс согласия не предзаполнен.
- Требуется явное согласие.
- Ссылка на `/privacy` обязательна.
- Текст согласия должен быть юридически корректен — launch blocker.
- Версия согласия фиксируется и попадает в письмо.

### 14.5 Реквизиты оператора ПДн

Launch blocker. Нужны от заказчика.

### 14.6 Секреты

- `DUPLICATE_SECRET` не коммитится.
- `SMTP_PASS` не коммитится.
- `.env.local` и `.env.production` не попадают в git.
- Нужна процедура ротации `DUPLICATE_SECRET`.

### 14.7 Rate limiting и защита API

- `10r/h burst=10`.
- Origin check.
- Sec-Fetch-Site check.
- Honeypot.
- Payload limit 64 KB.
- Content-Type check.
- Error cleanup не должен удалять чужие pending locks.

---

## 15. Тесты и приёмка

### 15.1 Текущая база проверок — Stage 3 закрыт, Stage 4 в работе (2026-11-16)

Stage 3 closure baseline: 15 файлов / 137 тестов по domain utilities, validation, pricing, SQLite antispam/idempotency, security, email и route contracts.

Текущая unit-база: 16 файлов / 138 тестов, включая invariant на лимит ≤500,000 B для всех runtime images.

E2E: `tests/e2e/smoke.spec.ts` — 8 проверок для главной и `/cottages`, включая единственный выбранный Hero image request для desktop/mobile и light/dark, тему, layout, tabs и load-only reveal.

Stage 3 gate (format, lint, type-check, unit, build, E2E baseline, production dependency audit) пройден. Полноценные API/booking E2E отложены до появления visual booking form и расширения тестов на Этапах 4/6; route-level unit contracts уже покрывают pipeline. Stage 4 продолжается: новые page-level сценарии добавлять вместе с реализуемыми страницами/виджетами.

### 15.2 Обязательные команды gate

```bash
node -v
yarn -v
yarn install --frozen-lockfile
yarn format:check
yarn lint
yarn type-check
yarn test:run
yarn build
yarn test:e2e
yarn audit --groups dependencies
yarn audit
git status --short
```

Ожидаемо:

```text
node -v => v24.21.0
yarn -v => 1.22.22
все проверки => PASS
production audit => 0 vulnerabilities
git status => working tree clean
```

### 15.3 Технические правила прогонов, выявленные Stage 2

- Перед `yarn test:e2e` останавливать ручной `yarn dev`, если он запущен:

```bash
pkill -f "next dev" || true
```

Иначе Playwright может переиспользовать старый dev-сервер без `allowedDevOrigins`.

- Vitest конфиг должен быть `vitest.config.mts`, а не `vitest.config.ts`, чтобы избежать предупреждения Vite про ESM/CJS и будущего риска native loader.

- В unit-тестах нельзя использовать константные бинарные выражения:

```ts
// Плохо, lint error
cn("a", false && "b", "c");

// Хорошо
cn("a", false, "b", null, undefined, "c");
```

- `tsconfig.json` не перезаписывать вручную поверх результата `next build`.

- В реальных `git add` не использовать `--ignore-missing` без `--dry-run`.

### 15.4 Unit tests

#### dates

- парсинг YYYY-MM-DD;
- UTC-арифметика;
- сегодня / завтра по Asia/Yekaterinburg через Intl;
- запрет хардкода UTC+5 в логике.

#### phone

- форматы:
  - `8...`;
  - `+7...`;
  - `7...`;
  - с пробелами / скобками / дефисами;
- нормализация в `+7XXXXXXXXXX`.

#### spam

- honeypot;
- идемпотентность;
- дубликаты;
- TTL;
- ротация;
- pending cleanup при ошибке письма;
- ROLLBACK не оставляет ложный pending;
- stale pending перезахватывается после `PENDING_STALE_MS`;
- pending duplicate протухает после `DUPLICATE_PENDING_TTL_MS`;
- после краха до письма повторная отправка возможна после истечения pending locks;
- success duplicate живёт `DUPLICATE_TTL_MS`;
- error cleanup удаляет только pending lock текущего idempotencyKey.

#### db

- создание файла;
- dev path;
- prod path;
- WAL;
- запись / чтение;
- конкурентность в рамках одного процесса;
- cleanup expired;
- атомарность BEGIN IMMEDIATE;
- duplicates status pending/success;
- обновление expires_at после успеха.

#### security

- verifyOrigin same-origin OK;
- evil domain FAIL;
- Sec-Fetch-Site;
- Origin fallback;
- Referer fallback;
- отсутствие заголовков → block.

#### config contracts

- `SMTP_TOTAL_TIMEOUT_MS < PENDING_STALE_MS`;
- `DUPLICATE_PENDING_TTL_MS <= PENDING_STALE_MS`;
- `DUPLICATE_TTL_MS > DUPLICATE_PENDING_TTL_MS`;
- `engines.node` соответствует Node.js 24.21.0;
- package manager соответствует выбранному Yarn 1.22.x.

#### pricing / calculator

- один коттедж;
- несколько коттеджей;
- будни / выходные;
- скидка 10% при 2+ ночах;
- скидка 10% при дне рождения;
- скидка не суммируется;
- предоплата 1/3 от total, округление вверх до 1000;
- залог суммируется;
- спец-период обнаруживается;
- при спец-периоде показывается warning и ссылка `/holiday-prices`;
- калькулятор не считает дополнительные услуги;
- калькулятор не отправляет данные в форму.

#### legacy redirects

- все source уникальны;
- все destination начинаются с `/`;
- нет редиректов на старые `/obekty/...`;
- все URL из старого sitemap, кроме `/`, покрыты;
- нет циклов;
- нет self-redirect `/ → /`;
- `/obekty/banya-3` ведёт на `/services/banya-2`;
- `/obekty/otdelnyj-nomer` ведёт на `/services`;
- дома `kottedzh-1..4` ведут только на `/cottages/*`;
- `/category/obekty` ведёт на `/cottages`;
- catch-all `/obekty/:path*` стоит последним;
- все legacy redirects `permanent: true`.

Нужен fixture:

```text
tests/fixtures/old-sitemap-urls.ts
```

со всеми 38 URL из sitemap.

### 15.5 E2E tests

Файлы:

```text
tests/e2e/booking-form.spec.ts
tests/e2e/lightbox.spec.ts
tests/e2e/theme.spec.ts
tests/e2e/middleware.spec.ts
tests/e2e/legacy-redirects.spec.ts
tests/e2e/hero-network.spec.ts
tests/e2e/calculator.spec.ts
tests/e2e/ui-baseline.spec.ts
tests/e2e/info-pages.spec.ts
tests/e2e/error-pages.spec.ts
```

Сценарии:

- главная грузится;
- тема переключается без мерцания;
- Sheet открывается / закрывается;
- лайтбокс:
  - Esc;
  - стрелки;
  - свайп на мобильном эмуляторе;
  - счётчик;
  - бейдж категории;
  - возврат фокуса;
- форма валидирует телефон;
- отправка в dry-run;
- показ bookingId;
- табы работают с клавиатуры;
- middleware www → apex;
- legacy redirect старый URL → новый URL;
- H1 в Hero имеет правильный цвет в обеих темах;
- карточка «Дополнительные услуги» содержит иконку Sparkles и подзаголовок;
- калькулятор на `/cottages` позволяет выбрать несколько коттеджей;
- калькулятор на `/cottages` размещён после списка коттеджей;
- калькулятор на странице коттеджа предвыбирает текущий коттедж;
- калькулятор не влияет на форму;
- при спец-периоде калькулятор показывает warning и ссылку;
- письмо в dry-run не содержит расчёт.

### 15.6 UI baseline checks

- Header mobile: нет кнопки «Забронировать», нет ThemeSwitcher;
- Header desktop: есть кнопка «Забронировать», есть ThemeSwitcher;
- монограмма без текстового дубля;
- Hero light image имеет класс `block dark:hidden`;
- Hero dark image имеет класс `hidden dark:block`;
- у dark `<source>` нет атрибута `media`;
- все Hero LCP-кандидаты имеют `fetchpriority="high"` и `loading="lazy"`;
- Footer содержит wordmark, адрес, телефоны, email, MAX/VK, ссылки;
- общие инфостраницы имеют TOC на desktop и chips на mobile;
- 404 страница содержит ссылку на главную и кнопки связи;
- 500 страница не раскрывает технические детали.

### 15.7 Lighthouse / performance

Цели:

| Категория      | Цель |
| -------------- | ---: |
| Performance    |  ≥90 |
| Accessibility  |  ≥90 |
| Best Practices |  ≥90 |
| SEO            |  ≥90 |

Hero network budget обязателен.

Предварительная production-like проверка `2026-11-16`: для каждой из 4 комбинаций theme/viewport запрашивается только выбранный AVIF (40,350–101,495 B); image request budget проходит. На локально симулированном 4G LCP составил 4.6–5.9 s и не проходит лимит ≤2.5 s; семь self-hosted font files суммарно около 883 KiB. До оптимизации font critical path и повторного Lighthouse/4G прогона Stage 6 не закрывать.

Если бюджет превышается — не принимаем.

### 15.8 Accessibility

Обязательно:

- WCAG AA;
- обычный текст ≥ 4.5:1;
- крупный текст ≥ 3:1;
- UI-элементы ≥ 3:1;
- focus visible;
- keyboard navigation;
- aria-live для калькулятора и формы;
- reduced motion;
- safe area;
- hit area ≥ 44px.

### 15.9 Визуальная приёмка

Проверить:

- обе темы на всех страницах;
- ширины:
  - 375;
  - 390;
  - 768;
  - 1024;
  - 1440;
  - 1920;
- reduced-motion;
- клавиатурную навигацию;
- Hero light/dark/mobile/desktop;
- Header mobile/desktop;
- Sheet;
- Footer;
- галереи и лайтбокс;
- калькулятор на `/cottages` и `/cottages/[slug]`;
- форму `/booking`;
- инфостраницы с TOC;
- страницы ошибок.

### 15.10 Этап 6: дополнительные проверки

- Lighthouse;
- axe/pa11y или equivalent;
- Hero network budget;
- security headers check;
- SMTP dry-run;
- redirect coverage;
- production audit;
- UI baseline regression checks.

---

## 16. Чеклист данных от заказчика

### 16.1 Можно разрабатывать с заглушками

- тексты коттеджей;
- тексты услуг;
- FAQ;
- советы;
- способы оплаты;
- правила;
- изображения;
- координаты;
- VK;
- OG image;
- праздничные цены.

### 16.2 Launch blockers

Для публичного запуска обязательно:

| №   | Что нужно                                                            | Куда                           | Приоритет |
| --- | -------------------------------------------------------------------- | ------------------------------ | --------- |
| 1   | Координаты + точка на Яндекс.Картах                                  | SEO, кнопки карт               | Высокий   |
| 2   | Адрес чата мессенджера MAX                                           | Кнопки «Написать»              | Высокий   |
| 3   | Сообщество VK                                                        | Футер, контакты                | Средний   |
| 4   | Ссылки отзывов: 2ГИС, Фламп, Яндекс Карты                            | RatingCard                     | Высокий   |
| 5   | Реквизиты оператора ПДн                                              | /privacy                       | Средний   |
| 6   | Основной телефон, подтвердить 3 телефона                             | Кнопки, форма, футер           | Высокий   |
| 7   | Новогодние цены и условия                                            | SpecialPeriod, /holiday-prices | Средний   |
| 8   | Адрес наличных в Екатеринбурге                                       | Способы оплаты                 | Средний   |
| 9   | Тексты: лид, 4 коттеджа, «что входит», 6 услуг, FAQ 5–10, советы 3–6 | Файлы данных                   | Высокий   |
| 10  | Залог: условия возврата для коттеджей                                | /rules                         | Средний   |
| 11  | Подтвердить залог для чана, палатки, SUP-борда                       | Услуги / rules                 | Средний   |
| 12  | OG image 1200×630                                                    | SEO / мессенджеры              | Высокий   |
| 13  | Подтвердить права/согласование текущих фото коттеджей и услуг        | UI / контент                   | Высокий   |

### 16.3 Уже известно из старого сайта

адрес клуба:

```text
Свердловская область, Невьянский район, посёлок Калиново, оз. Таватуй
```

офис:

```text
Екатеринбург, ул. Нагорная 49, офис № 2
```

залоговые суммы коттеджей:

- №1 — 10 000 ₽;
- №2 — 5 000 ₽;
- №3 — 10 000 ₽;
- №4 — 5 000 ₽;

для бани и беседки залог не взимается.

### 16.4 Принцип

- отсутствие данных не блокирует разработку;
- используются заглушки «на доработку»;
- но публичный запуск без launch blocker данных запрещён.

---

## 17. Риски и митигации

| Риск                                                                        | Влияние                                | Митигация                                                                                                          | Статус                                      |
| --------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| Yarn 1.22.x несовместим с Node.js 24.21.0                                   | блокирует старт                        | Block B, fallback Yarn 4.x node-modules                                                                            | Закрыто: Yarn 1.22.22 PASS                  |
| better-sqlite3 не собирается на Node 24                                     | блокирует антиспам                     | Block B, проверка native module, при необходимости другая версия                                                   | Закрыто: better-sqlite3 13.0.3 PASS         |
| Next.js 16 не сохраняет hash в redirects                                    | SEO/UX якорей                          | fallback `?scroll=`, canonical чистый                                                                              | Открыто, проверяется на Этапе 5             |
| Trailing slash ломает редиректы                                             | 404 на старых URL                      | проверка, Nginx normalization или дополнительные редиректы                                                         | Открыто, проверяется на Этапе 5             |
| SMTP таймаут после фактической отправки                                     | возможный дубль письма                 | total timeout, retries=0, bookkeeping success policy                                                               | Открыто, реализуется на Этапе 3             |
| Ложный duplicate при исправлении опечатки                                   | UX                                     | fingerprint включает fullName/email, TTL 30 минут                                                                  | Открыто, реализуется на Этапе 3             |
| Shared IP / NAT rate limit                                                  | ложные 429                             | 10r/h burst=10, мониторинг, при необходимости adjust                                                               | Открыто, infra                              |
| MOCK праздничные цены на проде                                              | юридический/репутационный риск         | только dev/test, прод текст «уточняйте у менеджера»                                                                | Открыто, data policy                        |
| LCP Hero на симулированном 4G выше цели                                     | скорость и расход трафика              | Один AVIF preload выбранного Hero уже работает; уменьшить блокирующую font загрузку и повторить 4G/Lighthouse gate | Открыто, Stage 6                            |
| Кэш изображений 24h                                                         | пользователи видят старое после замены | стабильные имена, 24h cache, при необходимости versioned filenames в V2                                            | Открыто                                     |
| Отсутствие мониторинга                                                      | сайт может лежать незаметно            | /api/health, uptime check, PM2 alive, disk, SSL expiry                                                             | Открыто                                     |
| PII в логах                                                                 | 152-ФЗ риск                            | logger redaction, запрет `console.log(req.body)`                                                                   | Открыто, реализуется на Этапе 3             |
| Недостаток данных заказчика                                                 | блокирует запуск                       | launch blocker matrix, заглушки только dev                                                                         | Открыто                                     |
| AI Hero права                                                               | юридический риск                       | зафиксировать промпты, модель, права на коммерческое использование                                                 | Открыто                                     |
| Потеря UI-детей при чтении только одной версии                              | визуальные регрессы                    | настоящий v10.4.2 восстанавливает UI baseline и делает его самодостаточным                                         | Закрыто документом                          |
| eslint-config-next@16 несовместим с ESLint 10 / вызывает circular structure | блокирует lint                         | fallback flat config с `@eslint/js`, `typescript-eslint`, `globals`; не использовать `eslint-config-next` напрямую | Закрыто для Block B, принято как workaround |
| Fallback ESLint config может не покрывать все Next-специфичные правила      | снижение линтерской защиты             | TypeScript, build, e2e, ручные UI baseline checks; при необходимости точечно добавить `@next/eslint-plugin-next`   | Открыто, мониторить                         |

---

## 18. Definition of Done для v10.4.2 FINAL MERGED

План считается FINAL и готовым к публичному запуску, если:

- [x] Block B report выполнен и приложен.  
      Статус: выполнено, `block-b-report-20261020-132837.md`.
- [x] Выбран и зафиксирован package manager: Yarn 1.22.22.
- [x] `yarn.lock` закоммичен.
- [ ] Локально и на сервере Node.js 24.21.0.  
      Статус: локально выполнено, сервер — Этап 7.
- [x] `better-sqlite3` успешно работает на Node.js 24.21.0.  
      Статус Block B: подтверждено.
- [~] Все unit tests зелёные.  
  Статус: baseline выполнено, полнота — Этапы 3/6.
- [~] Все e2e tests зелёные.  
  Статус: smoke выполнено, полнота — Этапы 4/6.
- [x] `yarn build` зелёный.
- [x] `yarn lint` зелёный.  
      Статус: PASS with accepted fallback flat config workaround.
- [x] `yarn audit --groups dependencies` = 0 vulnerabilities.
- [ ] Legacy redirects покрыты по fixture из sitemap.  
      Статус: PENDING, Этап 5.
- [ ] Catch-all `/obekty/:path*` стоит последним.  
      Статус: PENDING, Этап 5.
- [x] Калькулятор информационный и не связан с формой.  
      Статус: решение зафиксировано, реализация Этап 3.
- [ ] Калькулятор на `/cottages` размещён секцией после списка коттеджей.  
      Статус: PENDING, Этап 3/4.
- [ ] Калькулятор на странице коттеджа предвыбирает текущий коттедж.  
      Статус: PENDING, Этап 3/4.
- [ ] API не принимает calculator snapshot.  
      Статус: PENDING, Этап 3.
- [ ] Письмо не содержит расчёт.  
      Статус: PENDING, Этап 3.
- [ ] SMTP total timeout контракт выполнен.  
      Статус: PENDING, Этап 3.
- [ ] Duplicate fingerprint включает ФИО и email.  
      Статус: PENDING, Этап 3.
- [ ] Rate limit `10r/h burst=10`.  
      Статус: PENDING, Этап 3/7.
- [x] Тема без FOUC через inline script.
- [ ] Images доставляются отдельно и работают через симлинки.  
      Статус: PENDING, Этап 7.
- [ ] Atomic deploy работает, rollback проверен.  
      Статус: PENDING, Этап 7.
- [ ] Nginx security headers применены.  
      Статус: PENDING, Этап 7.
- [ ] SSL работает.  
      Статус: PENDING, Этап 1/7.
- [ ] Health check доступен.  
      Статус: PENDING, Этап 3/7.
- [ ] Все launch blocker данные получены и внесены.  
      Статус: PENDING, Этап 8.
- [ ] OG image готов и проверен в мессенджерах.  
      Статус: PENDING, Этап 8.
- [ ] MAX ссылка реальная.  
      Статус: PENDING, Этап 8.
- [ ] Реквизиты оператора ПДн и согласие юридически корректны.  
      Статус: PENDING, Этап 8.
- [ ] Lighthouse цели достигнуты или зафиксированы отклонения.  
      Статус: PENDING, Этап 6; на локальном simulated 4G Hero LCP `4.6–5.9s` (цель ≤2.5s), требуется устранить font critical-path bottleneck.
- [~] Hero image request budget пройден частично.
  Статус: выбранный AVIF — один request и `40–102 KB` для viewport/theme (лимиты соблюдены); LCP gate остаётся `PENDING` до повторной проверки после оптимизации шрифтов.
- [x] UI baseline самодостаточен в этом документе:
  - палитра с hex;
  - типографика;
  - логотипная система;
  - Header layout;
  - Hero implementation;
  - Lightbox details;
  - MobileSheet;
  - Footer;
  - общие инфостраницы;
  - страницы ошибок.
- [ ] RatingCard рендерится как отдельный блок после SeasonAdvantages.  
      Статус: в силе, реализация Этап 4.
- [x] Все конфликтующие положения v9.2 официально заменены v10.4 / v10.4.2.
- [x] ESLint compatibility workaround зафиксирован и принят для Block B и Stage 2.

### 18.1 Архитектурные инварианты

Обязательно сохранить:

- Catch-all `/obekty/:path*` стоит последним.
- Калькулятор информационный и не связан с формой.
- Калькулятор на `/cottages` размещён секцией после списка коттеджей.
- Калькулятор на странице коттеджа предвыбирает текущий коттедж.
- API не принимает calculator snapshot.
- Письмо не содержит расчёт.
- SMTP total timeout контракт выполнен.
- Duplicate fingerprint включает ФИО и email.
- Rate limit `10r/h burst=10`.
- Тема без FOUC через inline script.
- Images доставляются отдельно и работают через симлинки.
- Atomic deploy работает, rollback проверен.
- Nginx security headers применены.
- SSL работает.
- Health check доступен.

---

## 19. Ближайший шаг

Этап 2 выполнен.

Следующий шаг:

> **Этап 3. Данные, калькулятор, форма, API.**

При старте Этапа 3 использовать:

```text
Node.js: 24.21.0
Yarn: 1.22.22
Lockfile: yarn.lock
Baseline dependencies: раздел 2.6
ESLint: fallback flat config без прямого eslint-config-next
Theme: inline script, уже реализован
Fonts: next/font/local, без subsets
Tests: vitest.config.mts, playwright.config.ts
E2E: перед прогоном останавливать ручной dev
Commits: атомарные, по слоям
```

Рекомендуемая нарезка коммитов Этапа 3:

```text
feat(stage-3): add core domain types and static data
feat(stage-3): add config, dates, phone, pricing, uuid utilities
feat(stage-3): add sqlite antispam and idempotency layer
feat(stage-3): add security, request-body, logger, email transport
feat(stage-3): add booking validation schema
feat(stage-3): add informational cottage calculator
feat(stage-3): add booking API route
feat(stage-3): add health API route
test(stage-3): add unit contracts for spam/email/pricing/security
```

Каждый коммит предварять:

```bash
yarn format
yarn lint
yarn type-check
yarn test:run
yarn build
```

Финальный gate Этапа 3 дополнительно включать:

```bash
yarn test:e2e
yarn audit --groups dependencies
yarn audit
git status --short
```

---

## Приложение A. Итоги Block B compatibility check

### A.1 Общие данные

```text
Date: 2026-10-20
OS: macOS 26.7.1
BuildVersion: 25G241
Arch: x86_64
Node.js: v24.21.0
npm: 11.19.0
Yarn: 1.22.22
ESLint: v10.13.0
Package manager: Yarn 1.22.22
Lockfile: yarn.lock
```

### A.2 Resolved versions

| Пакет                       | Версия                                            |
| --------------------------- | ------------------------------------------------- |
| next                        | 16.4.2                                            |
| react                       | 19.3.1                                            |
| react-dom                   | 19.3.1                                            |
| typescript                  | 5.9.3                                             |
| tailwindcss                 | 4.3.3                                             |
| @tailwindcss/postcss        | 4.3.3                                             |
| postcss                     | 8.5.31                                            |
| zod                         | 4.6.7                                             |
| react-hook-form             | 7.90.0                                            |
| @hookform/resolvers         | 5.9.2                                             |
| better-sqlite3              | 13.0.3                                            |
| @types/better-sqlite3       | 9.6.0                                             |
| nodemailer                  | 10.1.7                                            |
| @types/nodemailer           | 8.0.2                                             |
| vitest                      | 5.0.5                                             |
| vite                        | 8.3.4                                             |
| @playwright/test            | 1.64.1                                            |
| eslint                      | 10.13.0                                           |
| @eslint/js                  | 10.0.1                                            |
| typescript-eslint           | 8.72.0                                            |
| globals                     | 17.13.0                                           |
| prettier                    | 3.9.10                                            |
| prettier-plugin-tailwindcss | 0.8.1                                             |
| lucide-react                | 1.60.0                                            |
| clsx                        | 2.1.1                                             |
| eslint-config-next          | removed / not used in final Block B configuration |

### A.3 Checks

| #   | Check                       | Command                                                 | Result                  | Notes                                                                                                                                                                                                                                          |
| --- | --------------------------- | ------------------------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Node version                | `node -v`                                               | PASS                    | v24.21.0                                                                                                                                                                                                                                       |
| 2   | Yarn version                | `yarn -v`                                               | PASS                    | 1.22.22                                                                                                                                                                                                                                        |
| 3   | Clean install               | `yarn install --frozen-lockfile`                        | PASS                    | Reproducible install succeeded                                                                                                                                                                                                                 |
| 4   | SQLite basic                | `node -e ... better-sqlite3`                            | PASS                    | SQLite OK { ok: 1 }                                                                                                                                                                                                                            |
| 5   | SQLite WAL transaction      | `node -e ... WAL + transaction`                         | PASS                    | SQLite WAL transaction OK { count: 2 }                                                                                                                                                                                                         |
| 6   | Intl Asia/Yekaterinburg     | `node -e ... Intl.DateTimeFormat`                       | PASS                    | Yekaterinburg timezone works, ICU available                                                                                                                                                                                                    |
| 7   | Nodemailer transport        | `node -e ... nodemailer.createTransport`                | PASS                    | Nodemailer OK function                                                                                                                                                                                                                         |
| 8   | Zod 4 + @hookform/resolvers | `yarn test:run`                                         | PASS                    | Unit smoke test passed                                                                                                                                                                                                                         |
| 9   | TypeScript                  | `yarn type-check`                                       | PASS                    | tsc --noEmit passed                                                                                                                                                                                                                            |
| 10  | ESLint                      | `yarn lint`                                             | PASS with workaround    | ESLint 10.13.0 used with fallback flat config. Official `eslint-config-next@16` shareable config was not used directly because it caused circular structure JSON serialization issues and/or ESLint 10 peer incompatibility in nested plugins. |
| 11  | Next.js build               | `yarn build`                                            | PASS                    | Production build succeeded                                                                                                                                                                                                                     |
| 12  | Vitest                      | `yarn test:run`                                         | PASS                    | Unit tests passed                                                                                                                                                                                                                              |
| 13  | Playwright install          | `yarn playwright install`                               | PASS                    | Browsers installed                                                                                                                                                                                                                             |
| 14  | Playwright e2e              | `yarn test:e2e`                                         | PASS                    | Smoke e2e passed                                                                                                                                                                                                                               |
| 15  | Audit production            | `yarn audit --groups dependencies`                      | PASS                    | 0 vulnerabilities                                                                                                                                                                                                                              |
| 16  | Audit overall               | `yarn audit`                                            | PASS with accepted risk | 5 moderate `minimatch` advisories are transitive dev-only lint-toolchain findings; accepted by DEC-022. Production dependency audit remains 0 vulnerabilities.                                                                                 |
| 17  | Reproducibility             | `rm -rf node_modules && yarn install --frozen-lockfile` | PASS                    | Confirmed after final dependency changes                                                                                                                                                                                                       |

### A.4 ESLint compatibility note

During Block B, ESLint 10.13.0 was used with a fallback flat configuration based on:

- `@eslint/js`
- `typescript-eslint`
- `globals`

The official `eslint-config-next` shareable config was not used directly in the final passing configuration because it triggered compatibility issues in this environment, including:

```text
TypeError: Converting circular structure to JSON
```

and peer-dependency limitations from nested plugins when moving to ESLint 10.

This is recorded as an accepted compatibility workaround for Block B.

For Stage 2+, the project should keep the working fallback ESLint flat config unless a future `eslint-config-next` release is verified to work cleanly with ESLint 10 and the selected stack.

### A.5 Final decision

```text
Yarn 1.22.x: PASS
Fallback Yarn 4.x needed: NO
Ready for Stage 2: YES
Block B: PASS
Package manager: Yarn 1.22.22
Node.js: 24.21.0
Lockfile: yarn.lock
ESLint: 10.13.0 with fallback flat config
```

---

## Приложение B. Stage 2 closure record

### B.1 Что закрыто

- Чистый проект на Next.js 16 App Router.
- React 19.
- TypeScript 5.9.
- Tailwind CSS 4 CSS-first.
- Yarn 1.22.22 и `yarn.lock`.
- Удаление `package-lock.json` и boilerplate `create-next-app`.
- Канонический `.gitignore`.
- ESLint flat config без `eslint-config-next`.
- Prettier с `prettier-plugin-tailwindcss`.
- Self-hosted Inter/Montserrat woff2 + OFL лицензии.
- Design tokens и глобальные стили.
- Inline anti-FOUC theme script.
- Header desktop/mobile.
- MobileSheet.
- Footer.
- SkipLink.
- ThemeSwitcher.
- LogoMonogram / LogoWordmark.
- UI-kit baseline.
- `lib/data/site.ts` и `lib/data/navigation.ts` с заглушками.
- Unit-тест `cn`.
- E2E smoke.
- Production audit 0 vulnerabilities.

### B.2 Фактическая история коммитов

```text
chore(stage-2): remove create-next-app boilerplate and normalize gitignore
chore(stage-2): lock toolchain and baseline configs
feat(stage-2): add design tokens and self-hosted fonts
feat(stage-2): add core layout and ui kit
test(stage-2): add baseline smoke tests
fix(stage-2): allow loopback dev origins so e2e hydrates
chore(stage-2): remove leftover scaffold README
```

### B.3 Gate Stage 2

```text
node -v                          => v24.21.0
yarn -v                          => 1.22.22
yarn install --frozen-lockfile   => PASS
yarn format:check                => PASS
yarn lint                        => PASS
yarn type-check                  => PASS
yarn test:run                    => PASS
yarn build                       => PASS
yarn test:e2e                    => PASS
yarn audit --groups dependencies => 0 vulnerabilities
yarn audit                       => acceptably low
git status --short               => working tree clean
```

---

## Приложение C. Технические уроки Stage 2, обязательные для Этапов 3+

### C.1 `next/font/local` и `subsets`

Нельзя передавать `subsets` в `localFont`.

Правильно:

```ts
localFont({
  src: [...],
  variable: '--font-inter',
  display: 'swap',
});
```

Неправильно:

```ts
localFont({
  src: [...],
  variable: '--font-inter',
  display: 'swap',
  subsets: ['cyrillic', 'latin'],
});
```

### C.2 ESLint `no-constant-binary-expression`

В тестах нельзя писать:

```ts
cn("a", false && "b", "c");
```

Нужно:

```ts
cn("a", false, "b", null, undefined, "c");
```

### C.3 `tsconfig.json`

Next build может самостоятельно изменить:

```text
jsx -> react-jsx
include -> + .next/dev/types/**/*.ts
```

Это канон. Не перезаписывать вручную без необходимости.

### C.4 Vitest config

Использовать:

```text
vitest.config.mts
```

а не:

```text
vitest.config.ts
```

Глобальный `"type": "module"` в `package.json` не вводить.

### C.5 Playwright и dev origins

Next 16 блокирует cross-origin dev-ресурсы.

Для e2e нужен:

```ts
allowedDevOrigins: ["127.0.0.1", "localhost"];
```

Перед `yarn test:e2e` останавливать старый ручной dev-сервер.

### C.6 Git add

Флаг:

```bash
--ignore-missing
```

легalen только с `--dry-run`.

В реальных коммитах использовать обычный pathspec:

```bash
git add -- <paths>
```

Если путь отсутствует, лучше убрать его из команды, а не добавлять `--ignore-missing`.

---

## Приложение D. Сохранённые UI-детали v10.4 / v10.4.2

Явно сохранены:

- палитра с hex;
- типографика;
- self-hosted шрифты;
- логотипная система;
- Header layout;
- MobileSheet;
- Footer;
- SkipLink;
- тема без FOUC через inline script;
- Hero implementation requirements;
- Lightbox details;
- общие инфостраницы;
- страницы ошибок;
- RatingCard как отдельный блок после SeasonAdvantages;
- карточка «Дополнительные услуги» с иконкой Sparkles и подзаголовком;
- спец-периоды только как warning + ссылка;
- MOCK-праздничные цены только dev/test;
- MAX ссылка временно `https://web.max.ru/`;
- OG image pre-launch;
- готовые изображения в `public/images/`, версионируемые в git и включаемые в `git archive` релиза; `shared/images` и симлинки не используются.

Все остальные UI-детали сохраняются без изменений, если не противоречат v10.4.2.

---

## Приложение E. Нормативные уточнения, добавленные для самодостаточности реализации

Эти уточнения не меняют продуктовую логику v10.4, но закрывают неоднозначности, без которых Этап 3 мог бы быть реализован по-разному.

### E.1 Формат `bookingId`

```text
ZG-YYMMDD-XXXXXX
```

- `YYMMDD` по `Asia/Yekaterinburg`;
- `XXXXXX` — 6 крипто случайных uppercase alphanumeric символов;
- honeypot: `ZG-REJECTED`.

### E.2 Версия согласия

```ts
export const CONSENT_VERSION = "2026-10-21-v1";
```

- включается в письмо;
- не включается в duplicate fingerprint;
- меняется при изменении текста согласия.

### E.3 Каноническая сериализация duplicate fingerprint

```ts
const canonicalFingerprintPayload = [
  normalizedPhone,
  sortedObjectIds.join(","),
  checkIn,
  checkOut,
  String(guests),
  birthday ? "1" : "0",
  normalizedFullName,
  lowercasedEmail,
].join("|");
```

### E.4 Политика папок компонентов

- `components/ui` — примитивы;
- `components/widgets` — составные виджеты;
- `components/layout` — layout;
- `components/forms` — form-компоненты;
- `components/sections` — секции страниц.

### E.5 `middleware.ts`

- обязателен;
- www → apex canonical redirect;
- сохраняет path/query;
- не ломает legacy redirects;
- не раскрывает внутренних деталей.

### E.6 Публичные бренд-ассеты

- `public/images/brand` — версионируемые SVG/PNG лого и готовые favicon-ассеты;
- OG image остаётся pre-launch задачей, если `og.png` не подготовлен и не согласован;
- metadata должна указывать на фактические закоммиченные пути.

---

## Приложение F. Технические уроки и handoff Stage 3 → Stage 4

### F.1 Технические уроки Stage 3

| Урок                                      | Принятое решение и инвариант                                                                                    |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `no-control-regex`                        | Контрольные символы удалять с обходом `codePointAt()`, не отключая ESLint rule.                                 |
| `preserve-caught-error`                   | При создании новой ошибки сохранять исходную через `{ cause }`.                                                 |
| Маска телефона в logger                   | Единый формат `+7 XXX ***-**-YY` для логов и email subject.                                                     |
| Неиспользуемый helper в client-компоненте | Удалять dead code; неиспользуемый `formatDateDisplay` ломал lint.                                               |
| `.env.example`                            | `IDEMPOTENCY_TTL_MS` — число миллисекунд без суффикса (`86400000`).                                             |
| API composition                           | `/api/booking` остаётся тонкой композицией протестированных примитивов; бизнес-логика не дублируется в route.   |
| `invalid_json` / `validation_error`       | Ошибка парсинга JSON отдельно от Zod semantic validation.                                                       |
| `internal_error` fallback                 | Неизвестные server/config/DB ошибки возвращают безопасный `500 internal_error`, не маскируются под SMTP error.  |
| Health без утечек                         | `/api/health` проверяет SQLite внутренне, наружу выдаёт только `{ ok: true }` / `{ ok: false }` и HTTP 200/503. |

### F.2 Handoff для Stage 4

- Существующие типы, справочники, server utilities, калькулятор и API перечислены в §4.4; использовать их, не создавать параллельные версии.
- Booking UI вызывает `/api/booking`, отправляя только поля `bookingSchema` и `idempotencyKey`.
- Калькулятор остаётся изолированным: не передавать snapshot/total/discount/prepayment/deposit в форму, API или email.
- API/booking E2E добавляются после появления визуальной формы; до этого pipeline защищён unit-контрактами route/validation.
- Пять moderate `minimatch` advisories относятся к dev-only lint toolchain и приняты по DEC-022; не менять ESLint/toolchain в рамках Stage 4 без отдельного согласования.

---

**Конец merged-плана v10.4.2 FINAL MERGED.**
