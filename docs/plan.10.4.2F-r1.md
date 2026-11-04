---
# МАСТЕР-ПЛАН «ЗЕЛЁНАЯ ГОРКА» V1 — РЕВИЗИЯ `r1`

## Дополнение к `v10.4.2 FINAL MERGED`

### Версия ревизии: `plan.10.4.2F-r1`

### Дата: `2026-11-04`

### Базовый нормативный документ: `v10.4.2 FINAL MERGED` (остаётся источником правды)

### Операционный контроль: `control.v10.4.2.2-r1`

### Статус: ACTIVE / ADDENDUM TO FINAL MERGED
---

## 0. Назначение и правила применения ревизии

Настоящий документ — **аддендум** к `v10.4.2 FINAL MERGED`. Он не заменяет базовый план, а вносит в него только подтверждённые изменения и фиксирует промежуточный статус реализации.

Правила применения:

1. Базовый `plan.10.4.2F.md` остаётся нормативным источником правды по продукту, архитектуре, UI, данным, API, email, SEO и инфраструктуре.
2. Разделы настоящей ревизии с пометкой **[ЗАМЕНИТЬ]** заменяют одноимённые разделы базового плана.
3. Разделы с пометкой **[ДОБАВИТЬ]** включаются в базовый план как новые подразделы с указанными номерами.
4. Разделы с пометкой **[СТАТУС]** являются операционной пометкой и дублируют данные журнала контроля; нормативной силы сверх журнала не имеют.
5. Любое последующее изменение, выходящее за рамки настоящей ревизии, оформляется через `CHG` в журнале и требует новой ревизии или выпуска `v10.4.3` при достижении порога.

---

## 1. Change log ревизии `r1`

| #   | Секция базового плана                                              | Тип        | Что изменено                                                                                                                                                                | Основание                                    |
| --- | ------------------------------------------------------------------ | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 1   | Таблица статусов этапов (§ «Дорожная карта / статусы»)             | [ЗАМЕНИТЬ] | Этап 3: `NEXT` → `IN_PROGRESS`; пакеты 1–6 `DONE`, пакеты 7–9 `PENDING`                                                                                                     | Реализация Этапа 3, EVID-008…018             |
| 2   | §15.1 «Текущий baseline»                                           | [ЗАМЕНИТЬ] | Unit-baseline расширен с 1 файла / 3 тестов до 13 файлов / 124 тестов; перечислены покрытые контракты                                                                       | EVID-019                                     |
| 3   | §9.4 / Appendix E — тип `SpecialPeriod`                            | [ЗАМЕНИТЬ] | Добавлено нормативное поле `cottageIds: string[]`; описана семантика фильтрации спец-периодов по коттеджам                                                                  | `CHG-006` / `DEC-014` / `CL-021` / `DEV-005` |
| 4   | §8 «Калькулятор» — изоляция и layout-контракт                      | [ДОБАВИТЬ] | Зафиксирован layout-контракт пропсов `initialCottageId`, `variant`; подтверждена изоляция на уровне кода                                                                    | `TASK-318` / `EVID-024`                      |
| 5   | Appendix (новый) — «Технические уроки Этапа 3»                     | [ДОБАВИТЬ] | `no-control-regex` → `codePointAt()`; `preserve-caught-error` → `{ cause }`; баг маски телефона; unused-переменная в клиентском компоненте; опечатка в `.env.example`       | `CHG-007`, `CHG-008`, `DEC-015…019`          |
| 6   | Новый раздел — «Фактические артефакты Этапа 3 (handoff в Stage 4)» | [ДОБАВИТЬ] | Полный список созданных файлов `lib/*`, `types`, `components/widgets`, `tests/unit` с назначением                                                                           | `EVID-008…018`                               |
| 7   | §11 «Email» — контракт письма                                      | [СТАТУС]   | Подтверждено реализацией и тестами: отсутствие расчётных полей, `text/plain`, экранирование, `CONSENT_VERSION`, маскированный телефон в subject, soft warning `guests > 30` | `EVID-015`                                   |
| 8   | §10 / §13 «Антиспам, SQLite, идемпотентность»                      | [СТАТУС]   | Подтверждено реализацией и тестами: канонический HMAC-fingerprint, TTL-матрица, `BEGIN IMMEDIATE`, stale-pending, error-cleanup, отсутствие PII в БД                        | `EVID-012`                                   |
| 9   | §12 «SEO / legacy redirects» — данные редиректов                   | [СТАТУС]   | Нормативный набор из 37 URL + catch-all зафиксирован в `lib/data/legacy-redirects.ts`; финальные redirect-тесты — зона Этапа 5                                              | `TASK-305`, `TASK-325` OPEN                  |

> Примечание по пп. 7–9: это **не изменения нормативного текста**, а подтверждение, что реализация соответствует плану. Нормативные формулировки базового плана в этих разделах сохраняются без правок.

---

## 2. [ЗАМЕНИТЬ] Таблица статусов этапов

Заменяет строку Этапа 3 в таблице дорожной карты базового плана. Остальные строки не изменяются.

| Этап    | Название                                 | Статус          | Кратко                                                                                                                                                                                                                                                           |
| ------- | ---------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Block B | Проверка совместимости стека             | DONE            | Подтверждены Node.js 24.21.0, Yarn 1.22.22, Next 16, React 19, TypeScript 5.9, Tailwind 4, better-sqlite3, Nodemailer, Zod 4, Vitest 5, Playwright, ESLint flat config workaround, audit.                                                                        |
| 2       | Новый проект и core UI baseline          | DONE            | Чистый проект, стек, layout, тема, шрифты, токены, UI-kit, базовые тесты. История атомарна.                                                                                                                                                                      |
| **3**   | **Данные, калькулятор, форма, API**      | **IN_PROGRESS** | **Пакеты 1–6 DONE: типы, справочники данных, config/dates/phone/pricing/uuid, SQLite-антиспам, security/request-body/logger/email, Zod-валидация, информационный калькулятор. Пакеты 7–9 PENDING: `/api/booking`, `/api/health`, финальный gate (e2e + audit).** |
| 4       | UI страниц                               | PENDING         | Главная, каталог, страницы коттеджей/услуг, инфостраницы, ошибки.                                                                                                                                                                                                |
| 5       | SEO / Schema / legacy redirects          | PENDING         | Metadata, sitemap, robots, Schema.org, редиректы.                                                                                                                                                                                                                |
| 6       | Тесты, audit, hero budget, accessibility | PENDING         | Lighthouse, axe, hero budget, security headers, SMTP dry-run, redirect coverage.                                                                                                                                                                                 |
| 7       | Деплой и smoke test                      | PENDING         | Atomic deploy, PM2, Nginx, SSL, prod checks.                                                                                                                                                                                                                     |
| 8       | Наполнение и публичный запуск            | PENDING         | Замена launch-blocker заглушек, финальные проверки, go-live.                                                                                                                                                                                                     |

Детальная разбивка по пакетам и CHK-статусы — в `control.v10.4.2.2-r1` §2.2, §5.6.

---

## 3. [ЗАМЕНИТЬ] §15.1 «Текущий baseline»

Заменяет раздел 15.1 базового плана целиком.

### 15.1 Текущий baseline (ревизия `r1`, 2026-11-04)

**Unit (Vitest, `node` environment): 13 файлов, 124 теста, ALL PASS.**

| Файл                                    | Тестов | Покрытый контракт                                                                                                                                                                                                                               |
| --------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/unit/cn.test.ts`                 | 3      | Склейка truthy class names; отбрасывание falsy/nullish; пустая строка при отсутствии классов.                                                                                                                                                   |
| `tests/unit/config.test.ts`             | 5      | Инварианты таймаутов/TTL: `SMTP_TOTAL < PENDING_STALE`, `DUPLICATE_PENDING ≤ PENDING_STALE`, `DUPLICATE > DUPLICATE_PENDING`, `IDEMPOTENCY > PENDING_STALE`.                                                                                    |
| `tests/unit/dates.test.ts`              | 10     | Парсинг `YYYY-MM-DD`; UTC-арифметика; «сегодня/завтра» по `Asia/Yekaterinburg` через `Intl`; rollover на 19:00 UTC; ночи; выходные; запрет заезда в прошлое.                                                                                    |
| `tests/unit/phone.test.ts`              | 3      | Нормализация `+7/8/7/городской` → `+7XXXXXXXXXX`; отклонение невалидных; валидация нормализованного.                                                                                                                                            |
| `tests/unit/pricing.test.ts`            | 10     | Мульти-коттеджность; будни/выходные; скидка 10% (2+ ночи или день рождения, не суммируется); предоплата `ceil(total/3/1000)*1000`; залог; спец-период только warning; фильтрация mock в prod; отсутствие связи с формой.                        |
| `tests/unit/uuid.test.ts`               | 3      | Валидность UUID; формат `bookingId` `ZG-YYMMDD-XXXXXX` по Екатеринбургу; отклонение невалидного UUID.                                                                                                                                           |
| `tests/unit/db.test.ts`                 | 4      | Создание parent directory; WAL; read/write; схема `idempotency`/`duplicates`.                                                                                                                                                                   |
| `tests/unit/spam.test.ts`               | 20     | Honeypot не пишет в БД; канонический payload и HMAC; idempotency pending/success/replay; duplicate pending/success и TTL-ротация; stale-pending перезахват; ROLLBACK без ложного pending; error-cleanup только текущего ключа; cleanup expired. |
| `tests/unit/security.test.ts`           | 8      | `Sec-Fetch-Site` → `Origin` → `Referer` → block; same-origin OK; evil domain FAIL; invalid URL block.                                                                                                                                           |
| `tests/unit/request-body.test.ts`       | 9      | `application/json` (+charset) OK; не-JSON → 415; >64 KB → 413; invalid/empty/missing JSON → 400.                                                                                                                                                |
| `tests/unit/logger.test.ts`             | 5      | Маска `+7 XXX ***-**-YY`; redaction ФИО/email/comment; sanitization unsafe event; сохранение уже замаскированного.                                                                                                                              |
| `tests/unit/email.test.ts`              | 9      | Экранирование HTML; subject с маской телефона; отсутствие расчётных полей/лейблов; soft warning `guests > 30`; dry-run без транспорта; `sendMail` в non-dry-run; `smtp_timeout`.                                                                |
| `tests/unit/validation-booking.test.ts` | 35     | Zod `.strict()` отклоняет calculator-поля; нормализация fullName/email/phone/objectIds/control-chars; hard-validation дат/ночей/guests/comment/consent/idempotencyKey; honeypot detection.                                                      |

**E2E (Playwright): baseline Этапа 2 сохранён.**

`tests/e2e/smoke.spec.ts` покрывает: загрузку главной; H1 «Зелёная Горка»; видимость ссылки «Коттеджи»; доступность `ThemeSwitcher` после гидрации.

> Расширение e2e-покрытия (API `/api/booking`, калькулятор в DOM, форма) — зона пакетов 7–9 Этапа 3 и Этапа 4/6. На checkpoint `yarn test:e2e` не прогонялся как часть gate пакетов 1–6 (не затронуты UI-роуты/тема/роутинг); обязательный прогон — на финальном gate Этапа 3.

---

## 4. [ЗАМЕНИТЬ] Тип `SpecialPeriod` (§9.4 / Appendix E.3)

Заменяет определение типа `SpecialPeriod` и связанное описание фильтрации. Основание: `CHG-006`.

### 4.1 Нормативное уточнение

В базовом плане текст §8/§9 утверждает: _«Спец-периоды принадлежат конкретным коттеджам»_, однако определение `SpecialPeriod` не содержало явного поля принадлежности. Для корректной работы warning в калькуляторе (определения затронутых коттеджей и построения списка «Спец-тариф может применяться к: …») поле вводится нормативно.

Это **не меняет продуктовую логику**: на проде калькулятор по-прежнему только показывает warning и ссылку `/holiday-prices`, не применяя спец-цены автоматически. Поле закрывает неоднозначность модели данных.

### 4.2 Обновлённый тип

```ts
export type SpecialPeriod = {
  id: string;
  title: string;
  startDate: DateISO; // YYYY-MM-DD
  endDate: DateISO; // YYYY-MM-DD, включительно
  isActive: boolean;
  isMock?: boolean; // true => dev/test only, исключается на проде
  description?: string;
  cottageIds: string[]; // NEW (CHG-006): принадлежность периодов коттеджам
  fixedNightlyPrice?: Money;
  weekdayPrice?: Money;
  weekendPrice?: Money;
  minNights?: number;
  disableDiscount?: boolean;
  prepayPercent?: number;
};
```

### 4.3 Семантика `cottageIds`

- `cottageIds` — массив `id` коттеджей, к которым применяется период.
- Период считается «затрагивающим» выбор пользователя, если хотя бы один выбранный коттедж присутствует в `cottageIds` **и** хотя бы одна ночь диапазона попадает в `[startDate, endDate]` включительно.
- Функция фильтрации по коттеджу: `getSpecialPeriodsForCottage(cottageId, periods)`.
- Функция исключения mock на проде: `getEffectiveSpecialPeriods(isProduction)` — при `isProduction === true` отбрасывает периоды с `isMock === true`.
- В dev/test mock-периоды присутствуют с `isMock: true` и используются для проверки warning-ветки; на проде они не должны отображаться как финальные цены (RISK-006 / RISK-305 — MITIGATED тестами `pricing.test.ts`).

### 4.4 Влияние на `CalculatorResult`

Поле `affectedCottageIds: string[]` в `CalculatorResult` заполняется множеством `id` выбранных коттедей, к которым применим хотя бы один эффективный спец-период. При `affectedCottageIds.length > 0`:

- `specialPeriodDetected === true`;
- в `warnings` добавляется нормативный текст спец-периода;
- добавляется вторая строка warning со списком имён затронутых коттеджей;
- `specialPeriodUrl === "/holiday-prices"`.

Расчётные поля (`subtotal`, `discountAmount`, `total`, `estimatedPrepay`, `depositTotal`) при этом **не изменяются** спец-периодом — warning носит исключительно информационный характер.

---

## 5. [ДОБАВИТЬ] §8 — Layout-контракт и подтверждение изоляции калькулятора

Добавляется как подраздел §8.x в базовый план. Основание: `TASK-318`, `EVID-024`.

### 5.1 Layout-контракт пропсов

Информационный калькулятор `components/widgets/CottageCalculator.tsx` принимает:

```ts
export type CottageCalculatorProps = {
  initialCottageId?: string; // предвыбор коттеджа (страница /cottages/[slug])
  variant?: "section" | "sidebar"; // full-width секция или узкая колонка
};
```

Правила:

- на `/cottages` — `variant="section"`, без `initialCottageId` (ничего не предвыбрано);
- на `/cottages/[slug]` — `variant` по макету страницы, `initialCottageId` = `id` текущего коттеджа;
- пользователь может снять предвыбор и выбрать любые другие коттеджи (мульти-выбор не блокируется);
- при смене `initialCottageId` компонент синхронизирует выбор через `useEffect` (контролируемый сброс).

### 5.2 Подтверждение изоляции (нормативный инвариант, зафиксирован кодом)

Калькулятор **не** импортирует и **не** вызывает:
`lib/validation`, `lib/spam`, `lib/email`, `lib/security`, `lib/request-body`, `lib/logger`, `react-hook-form`, `@hookform/resolvers`, `fetch`, `<form>`.

Разрешённые импорты: `lib/data/cottages`, `lib/pricing`, `lib/dates`, `lib/data/holiday-prices`, `lib/cn`, `types`, `lucide-react`, `next/link`, `react`.

Изоляция проверяется grep-контрактами (EVID-024) и поддерживается как регрессионная защита RISK-004 / RISK-304 / RISK-018.

### 5.3 Доступность (реализовано)

- блок результата — `aria-live="polite"` + `aria-atomic="true"`;
- кастомные чекбоксы коттедей/дня рождения — скрытый нативный `input[type=checkbox]` + визуальный индикатор `aria-hidden`, hit-area ≥ 44px (`min-h-11`);
- `prefers-reduced-motion` — `motion-reduce:transition-none`;
- обе темы (light/dark) через токены;
- дисклеймер присутствует постоянно;
- warning спец-периода не исчезает без действия пользователя (воспроизводится из детерминированного расчёта).

---

## 6. [ДОБАВИТЬ] Appendix F — Технические уроки Этапа 3

Новый приложение к базовому плану. Основание: `CHG-007`, `CHG-008`, `DEC-015…019`. Нормативной силы по продукту не имеет; обязательно для соблюдения при дальнейшей разработке.

### F.1 ESLint `no-control-regex` (CHG-007 / DEC-015)

Правило блокирует литералы управляющих символов (`\x00`–`\x1F`, `\x7F`) в regex. Для stripping control characters в пользовательском вводе (`comment`) использовать **не regex**, а явную проверку кодовых точек:

```ts
function isControlCharCode(code: number): boolean {
  return (
    (code >= 0x00 && code <= 0x08) ||
    code === 0x0b ||
    code === 0x0c ||
    (code >= 0x0e && code <= 0x1f) ||
    code === 0x7f
  );
}

function stripControlChars(value: string): string {
  let result = "";
  for (const char of value) {
    // for...of корректен с surrogate pairs
    const code = char.codePointAt(0);
    if (code !== undefined && !isControlCharCode(code)) result += char;
  }
  return result;
}
```

Поведение идентично regex-варианту; правило не триггерится. Не ослаблять правило eslint-disable — обходить на уровне реализации.

### F.2 ESLint `preserve-caught-error` (CHG-008 / DEC-016)

При выбрасывании нового «симптомного» `Error` внутри `catch` ESLint требует привязку причины:

```ts
} catch (error) {
  if (error instanceof Error) throw error;
  throw new Error("smtp_send_failed", { cause: error });   // cause обязателен
}
```

Правило действует во всём проекте; новые `throw` в `catch` всегда несут `{ cause }`.

### F.3 Контракт маски телефона в логах (DEC-017)

Нормативный формат: `+7 XXX ***-**-YY` (без пробела между дефисом и последними двумя цифрами). Типичный баг — `.replace(" -", "-")` при фактическом шаблоне `"- "`; фикс — корректный шаблон строки, а не пост-обработка. Покрытие тестами `logger.test.ts` / `email.test.ts`.

### F.4 Unused-переменные в клиентских компонентах (DEC-018)

ESLint `no-unused-vars` с `^_/u` для разрешённых unused. Мёртвые хелперы (напр. `formatDateDisplay`, не используемый в JSX) удалять, а не подавлять. Клиентские компоненты не имеют unit-покрытия в `node`-environment — регрессия ловится только lint/build, поэтому чистота импортов/локальных функций обязательна.

### F.5 `.env.example` — валидность числовых значений (DEC-019)

Числовые env-переменные (TTL/timeout в ms) не должны содержать суффиксов единиц (`86400000s` → `86400000`). `lib/config.ts` парсит через `Number()` + `Number.isSafeInteger` и fail-fast на невалидном значении; опечатка в `.env.example` приводит к падению на старте.

### F.6 Generalization для будущих этапов

- Новые доменные модели — только в `types/index.ts` + `lib/data/*`; никаких `any` в публичных контрактах.
- Расчётные функции (`lib/pricing`) — чистые, без副作用 на форму/API/email.
- Все серверные утилиты (`lib/spam`, `lib/security`, `lib/request-body`, `lib/logger`, `lib/email`) — с unit-контрактами до подключения к API.
- Перед каждым коммитом: `yarn format && yarn lint && yarn type-check && yarn test:run && yarn build`.

---

## 7. [ДОБАВИТЬ] Раздел «Фактические артефакты Этапа 3 (handoff в Stage 4)»

Операционный слой. Дублирует `control.v10.4.2.2-r1` §5.4/§5.14. Назначение — чтобы Stage 4 не пересоздавал и не конфликтовал с существующими файлами.

### 7.1 Типы и справочники данных (Пакет 1)

| Файл                                                           | Назначение                                                                                                                                                                                                     |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `types/index.ts`                                               | `Cottage`, `Service`, `SpecialPeriod` (+`cottageIds`), `CalculatorInput/Result`, `BookingRequest/Response`, `ValidationFieldError`, `LegacyRedirect`, `HealthResponse`, `Money/DateISO/Slug`, галерейные типы. |
| `lib/data/cottages.ts`                                         | 4 коттеджа `cottage-1..4` (будни/выходные/залог), helper-ы `getCottageById/BySlug/ByIds`, `getCottagePriceFrom`, `cottageIds`.                                                                                 |
| `lib/data/services.ts`                                         | 6 услуг (`banya-1/2`, `chan`, `besedka`, `palatka`, `sup-board`), `additionalServicesId`, helper-ы, SUP `priceOnRequest: true`.                                                                                |
| `lib/data/holiday-prices.ts`                                   | `SpecialPeriod[]` (mock `isMock:true`), `HOLIDAY_PRICES_PATH`, `getEffectiveSpecialPeriods`, `getSpecialPeriodsForCottage`.                                                                                    |
| `lib/data/faq.ts`, `tips.ts`, `payment-methods.ts`, `rules.ts` | Справочники с явными `TODO` под финальные материалы заказчика.                                                                                                                                                 |
| `lib/data/ratings.ts`                                          | `ratingLinks` из `site.reviewUrls` (2ГИС/Фламп/Яндекс).                                                                                                                                                        |
| `lib/data/legacy-redirects.ts`                                 | 37 URL + catch-all `/obekty/:path*` последним; `isLegacyRedirectSourceUnique()`.                                                                                                                               |

### 7.2 Core utilities (Пакет 2)

| Файл             | Назначение                                                                                                                                                       |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lib/config.ts`  | Env-parsing, `validateConfigContracts`, `assertBookingRuntimeConfig`, `CONSENT_VERSION`, `config.*`.                                                             |
| `lib/dates.ts`   | `TIME_ZONE`, `parseDateISO`, `formatDateISO`, `addUtcDays`, `getToday/TomorrowYekaterinburg`, `getNights`, `isCheckInAllowed`, `isWeekendNight`, `forEachNight`. |
| `lib/phone.ts`   | `normalizeRussianPhone`, `isValidRussianPhone`.                                                                                                                  |
| `lib/pricing.ts` | `calculatePreliminaryPrice`, константы скидок/пределов, тексты warning/дисклеймера.                                                                              |
| `lib/uuid.ts`    | `generateUuid`, `isValidUuid`, `generateBookingId`, `HONEYPOT_BOOKING_ID`.                                                                                       |

### 7.3 SQLite / антиспам (Пакет 3)

| Файл          | Назначение                                                                                                                                                                                                                                                       |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lib/db.ts`   | `createDatabase`, `getDatabase` (singleton), `closeDatabase`, PRAGMA, схема.                                                                                                                                                                                     |
| `lib/spam.ts` | `buildCanonicalFingerprintPayload`, `computeDuplicateFingerprint`, `createDuplicateFingerprint`, `runInImmediateTransaction`, `acquireAntispamLocks`, `markAntispamSuccess`, `releaseAntispamPending`, `cleanupExpiredAntispam`, `isHoneypotFilled`, TTL-конфиг. |

### 7.4 Security / request-body / logger / email (Пакет 4)

| Файл                  | Назначение                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `lib/security.ts`     | `verifyOriginHeaders`, `verifyOrigin`.                                                                              |
| `lib/request-body.ts` | `MAX_BODY_BYTES`, `isApplicationJson`, `readJsonBody`.                                                              |
| `lib/logger.ts`       | `maskPhoneForLog`, `logger.warn/error`, санитайзеры контекста/события.                                              |
| `lib/email.ts`        | `escapeHtml`, `formatObjectLabel`, `buildBookingEmailMessage`, `sendBookingEmail` (dry-run, timeout-race, `cause`). |

### 7.5 Validation (Пакет 5)

| Файл                        | Назначение                                                                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `lib/validation/booking.ts` | `bookingSchema` (Zod 4 `.strict()`), `validateBookingRequest`, `isHoneypotFilled`, нормализация + hard-validation, `ValidatedBookingRequest`. |

### 7.6 Calculator (Пакет 6)

| Файл                                       | Назначение                                                        |
| ------------------------------------------ | ----------------------------------------------------------------- |
| `components/widgets/CottageCalculator.tsx` | Client-компонент; layout-контракт §5.1; изоляция §5.2; a11y §5.3. |

### 7.7 Что осталось в Этапе 3 (пакеты 7–9)

| Пакет | Файл/артефакт                                                                                                                                                                            | Статус  |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 7     | `app/api/booking/route.ts` — полный pipeline (method → content-type → body → origin → JSON → Zod → honeypot → antispam → email → bookkeeping), HTTP-коды по таблице §9.21 базового плана | PENDING |
| 8     | `app/api/health/route.ts` — `{ ok: true }`, необязательная SQLite read/write проверка без раскрытия деталей                                                                              | PENDING |
| 9     | Финальный gate: `yarn test:e2e`, `yarn audit --groups dependencies`, `yarn audit`, `git status --short` clean                                                                            | PENDING |

> На момент ревизии `r1` пакеты 7–9 не реализованы. Все зависимости для них (`lib/spam`, `lib/security`, `lib/request-body`, `lib/logger`, `lib/email`, `lib/validation/booking`, `lib/uuid`, `lib/config`) уже готовы и покрыты тестами — API-route является чистой композицией существующих примитивов.

---

## 8. Что НЕ меняется в базовом плане

Настоящая ревизия сознательно **не трогает** следующие нормативные инварианты `v10.4.2 FINAL MERGED` (они остаются источниками правды без правок):

- продуктовая модель: 4 коттеджа, 6 услуг, SUP без публичной цены, залог бани/беседки = 0;
- центральный инвариант изоляции: калькулятор = информация, форма = заявка, API = доставка+антиспам, письмо = только данные пользователя, менеджер = финальный расчёт;
- контракт письма (отсутствие расчётных полей, `text/plain`, экранирование, `CONSENT_VERSION`);
- антиспам-матрица TTL и каноническая сериализация fingerprint;
- origin-policy приоритет `Sec-Fetch-Site` → `Origin` → `Referer` → block;
- body limit 64 KB;
- формат `bookingId` `ZG-YYMMDD-XXXXXX` и honeypot `ZG-REJECTED`;
- набор и целевые маршруты 37 legacy-редиректов + catch-all;
- SEO/Schema правила (`/booking` noindex-follow, FAQPage только на `/guest-info#faq`, отсутствие AggregateRating);
- инфраструктура: PM2 one-fork, Nginx, SSL, `shared/images`, SQLite вне git;
- launch-blocker матрица (CL-001…013, BLOCK-801…814) — все остаются OPEN, не закрыты реализацией Этапа 3.

Любая попытка изменить перечисленное сверх настоящей ревизии требует нового `CHG` в журнале и, при достижении порога, выпуска `v10.4.3`.

---

## 9. Инструкция по применению ревизии к базовому файлу

Для приведения `plan.10.4.2F.md` в состояние, согласованное с `control.v10.4.2.2-r1`:

1. В таблице статусов этапов заменить строку Этапа 3 на версию из §2.
2. Заменить раздел §15.1 на версию из §3.
3. В §9.4 (типы) и Appendix E заменить/дополнить `SpecialPeriod` по §4; добавить подпункт E.3 про `cottageIds` и фильтрацию.
4. В §8 добавить подраздел layout-контракта и изоляции по §5.
5. Добавить Appendix F по §6 (технические уроки).
6. Добавить операционный раздел «Артефакты Этапа 3» по §7 (или хранить только в журнале — на выбор владельца плана; нормативной силы не имеет).
7. Разделы §7–8 (статусные пометки email/антиспам/redirects) — не менять текст базового плана; статус фиксируется в журнале.

После применения базовый план остаётся `v10.4.2 FINAL MERGED` + ревизия `r1`. Новая мажорная версия не выпускается (порог `CHG` pending = 3 < 5 не достигнут).

---

## 10. Контрольная сверка ревизии с журналом

| Позиция ревизии                               | Подтверждение в `control.v10.4.2.2-r1`          |
| --------------------------------------------- | ----------------------------------------------- |
| Этап 3 IN_PROGRESS, пакеты 1–6 DONE           | §2.1, §2.2                                      |
| 124 unit / 13 files                           | §2.3, EVID-019                                  |
| `SpecialPeriod.cottageIds`                    | §5.6 CHK-325, DEC-014, CL-021, DEV-005, CHG-006 |
| Layout-контракт + изоляция калькулятора       | §5.6 CHK-400…408, EVID-018/024                  |
| `no-control-regex` → `codePointAt`            | DEC-015, CL-022, DEV-001, CHG-007               |
| `preserve-caught-error` → `{ cause }`         | DEC-016, CL-023, DEV-002, CHG-008               |
| Маска телефона, unused-хелпер, `.env.example` | DEC-017/018/019, DEV-003/004/006                |
| Email/антиспам/redirects — статус, не правка  | §5.6 CHK-349/360…368/380…387/400…408, CHK-324   |
| Порог v10.4.3 не достигнут (3 CHG pending)    | §13                                             |

Сверка полная: все внесённые в ревизию изменения имеют основание в журнале; ни одно нормативное утверждение базового плана не отменено без `CHG`.

---

Конец ревизии `plan.10.4.2F-r1`.

---
