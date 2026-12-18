# ЖУРНАЛ КОНТРОЛЯ ЭТАПОВ «ЗЕЛЁНАЯ ГОРКА» V1

- Документ: `control.v10.4.2.2-r1`
- Файл: `docs/control.v10.4.2.2-r1.md`
- Дата и последнее обновление: `2026-11-16`
- Базовый нормативный план: `docs/plan.10.4.2F.md` (`v10.4.2 FINAL MERGED`)
- `plan.10.4.2F-r1` полностью объединена в базовый план и удалена
- Статус: `ACTIVE / OPERATIONAL CONTROL / STAGE 4 IN_PROGRESS`

---

## 0. Назначение и правила применения

Настоящий документ является операционным журналом контроля этапов реализации проекта «Зелёная Горка» V1.

Журнал не заменяет базовый мастер-план `v10.4.2 FINAL MERGED`, а фиксирует:

- фактический статус этапов;
- выполненные пакеты работ;
- принятые решения;
- уточнения;
- отклонения;
- изменения, подлежащие переносу в базовый план;
- риски;
- доказательства выполнения gate-проверок;
- handoff для следующего этапа.

Правила применения:

1. Базовый план остаётся источником правды по продукту, архитектуре, UI, данным, API, email, SEO и инфраструктуре.
2. Журнал контроля фиксирует операционное состояние реализации.
3. Нормативные изменения в базовый план вносятся только через `CHG` и, при необходимости, через ревизию плана или новую версию мастер-плана.
4. Этап считается `DONE / VERIFIED` только при наличии доказательств: коммиты, тесты, сборка, аудит, e2e, чистый git status.
5. Любое отклонение от плана должно быть зафиксировано как `DEV`, с оценкой критичности и решением `DEC` или `CHG`.
6. Любое уточнение плана должно быть зафиксировано как `CL`.
7. Любое решение, влияющее на реализацию, должно быть зафиксировано как `DEC`.
8. Любое изменение, которое должно быть перенесено в базовый план, фиксируется как `CHG`.
9. Публичный запуск невозможен при наличии открытых `BLOCK` / launch blockers.

---

## 1. Легенда статусов

### Этапы

| Статус            | Значение                                                  |
| ----------------- | --------------------------------------------------------- |
| `DONE`            | этап завершён                                             |
| `VERIFIED`        | этап завершён и проверен                                  |
| `DONE / VERIFIED` | этап завершён, gate пройден, доказательства зафиксированы |
| `NEXT`            | следующий этап                                            |
| `IN_PROGRESS`     | этап начат                                                |
| `PENDING`         | этап ещё не начат                                         |
| `BLOCKED`         | этап заблокирован                                         |
| `PARTIAL`         | часть выполнена, остаток перенесён                        |

### Пакеты и задачи

| Статус        | Значение                  |
| ------------- | ------------------------- |
| `OPEN`        | не сделано                |
| `IN_PROGRESS` | делается                  |
| `DONE`        | сделано                   |
| `VERIFIED`    | проверено                 |
| `DEFERRED`    | перенесено на другой этап |
| `N/A`         | не применимо              |
| `BLOCKED`     | заблокировано             |

### CHK

| Статус        | Значение                                   |
| ------------- | ------------------------------------------ |
| `OPEN`        | проверка не выполнена                      |
| `IN_PROGRESS` | проверка выполняется                       |
| `DONE`        | проверка выполнена                         |
| `VERIFIED`    | проверка выполнена и подтверждена evidence |
| `N/A`         | не применимо                               |
| `BLOCKED`     | проверка заблокирована                     |

### CL, DEC, CHG, DEV

| Статус        | Значение                         |
| ------------- | -------------------------------- |
| `OPEN`        | вопрос открыт                    |
| `RESOLVED`    | вопрос решён                     |
| `APPROVED`    | решение утверждено               |
| `IMPLEMENTED` | реализовано                      |
| `VERIFIED`    | проверено                        |
| `ACCEPTED`    | отклонение принято               |
| `FIXED`       | отклонение исправлено            |
| `PENDING`     | ожидается перенос в базовый план |

---

## 2. Текущий контрольный срез

| Параметр                          | Значение                                                                                                                                                                           |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Нормативный план                  | `docs/plan.10.4.2F.md` (`v10.4.2 FINAL MERGED`)                                                                                                                                    |
| Операционная ревизия плана        | Нет; `plan.10.4.2F-r1` полностью объединена в мастер-план                                                                                                                          |
| Контрольный документ              | `control.v10.4.2.2-r1`                                                                                                                                                             |
| Текущий этап                      | `Этап 4 — IN_PROGRESS`                                                                                                                                                             |
| Stage 2                           | `DONE / VERIFIED`                                                                                                                                                                  |
| Stage 3                           | `DONE / VERIFIED`, gate пройден                                                                                                                                                    |
| Block B                           | `DONE / PASS`                                                                                                                                                                      |
| Stage 4 progress                  | TASK-403…411 реализованы; quality Gate 165 unit / 34 E2E и оба audit pass. Stage остаётся IN_PROGRESS до отдельных commits и clean tree (исходное дерево содержало 72 WIP entries) |
| Stage 6 progress                  | `IN_PROGRESS`: изображения и выбранный Hero request в бюджете; simulated 4G LCP 4.6–5.9s (цель ≤2.5s), font critical path остаётся открытым                                        |
| Ready for Stage 4                 | `IN_PROGRESS`                                                                                                                                                                      |
| Blocking issues for Stage 4       | `NONE`                                                                                                                                                                             |
| Blocking issues for public launch | `YES`, см. launch blocker register                                                                                                                                                 |
| Production readiness              | `NOT READY`                                                                                                                                                                        |
| Current focus                     | Отделить согласованные Stage 4 changes в отдельные commits, не затронув исходный WIP; затем подтвердить чистое дерево и зафиксировать closure gate                                 |

---

## 3. Дорожная карта этапов

| Этап    | Название                                               | Статус                      | Кратко                                                                                                                                                                                                                                                                                |
| ------- | ------------------------------------------------------ | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0       | Подготовка среды, бренд-ассеты, hero-медиа, git/vscode | `DONE / residual by design` | Node.js 24.21.0 и Yarn 1.22.22. Готовые бренд- и runtime-изображения (239 runtime-файлов) находятся в `public/images/`, отслеживаются в Git и включаются в `git archive`; `shared/images` pipeline не используется.                                                                   |
| 1       | Сведение продуктовых и архитектурных решений           | `DONE`                      | Решения зафиксированы в `v10.4 FINAL`. В `v10.4.2` не пересматриваются.                                                                                                                                                                                                               |
| 1.5     | UI-merged RC2                                          | `DONE`                      | UI-детали из предыдущих версий сохранены там, где не противоречат `v10.4`. Конфликты решены в пользу `v10.4 FINAL` / `v10.4.2`.                                                                                                                                                       |
| Block B | Проверка совместимости стека                           | `DONE / PASS`               | Подтверждены Node.js 24.21.0, Yarn 1.22.22, Next 16, React 19, TypeScript 5.9, Tailwind 4, better-sqlite3, Nodemailer, Zod 4, Vitest 5, Playwright, ESLint flat config workaround, audit.                                                                                             |
| 2       | Новый проект и core UI baseline                        | `DONE / VERIFIED`           | Чистый проект, стек, layout, тема, шрифты, токены, UI-kit, базовые тесты. История атомарна.                                                                                                                                                                                           |
| 3       | Данные, калькулятор, форма, API                        | `DONE / VERIFIED`           | Пакеты 1–9 DONE: типы, справочники данных, config/dates/phone/pricing/uuid, SQLite-антиспам, security/request-body/logger/email, Zod-валидация, информационный калькулятор, `/api/booking`, `/api/health`, финальный gate: unit API contracts, e2e baseline, audit, clean git status. |
| 4       | UI страниц                                             | `IN_PROGRESS`               | TASK-403…411 реализованы; проверка 2026-12-18: 20 unit-файлов / 165 tests, 34 E2E, format/lint/type/build/audit PASS. Отдельные Stage 4 commits и чистый Git status ещё не зафиксированы.                                                                                             |
| 5       | SEO / Schema / legacy redirects                        | `PENDING`                   | Metadata, sitemap, robots, Schema.org, редиректы.                                                                                                                                                                                                                                     |
| 6       | Тесты, audit, hero budget, accessibility               | `IN_PROGRESS`               | Image size/selected Hero request budgets pass; LCP 4.6–5.9s on simulated 4G (target ≤2.5s), font critical path and remaining Stage 6 gates open.                                                                                                                                      |
| 7       | Деплой и smoke test                                    | `PENDING`                   | Atomic deploy, PM2, Nginx, SSL, prod checks; runtime-изображения уже включаются в git archive релиза, без внешних image symlinks.                                                                                                                                                     |
| 8       | Наполнение и публичный запуск                          | `PENDING`                   | Замена launch-blocker заглушек, финальные проверки, go-live.                                                                                                                                                                                                                          |

---

## 4. Closure records

### 4.1 Block B closure record

Статус: `DONE / PASS`

Подтверждено:

| Проверка            | Результат                                                        |
| ------------------- | ---------------------------------------------------------------- |
| Node.js             | `24.21.0`                                                        |
| Yarn                | `1.22.22`                                                        |
| Lockfile            | `yarn.lock`                                                      |
| `package-lock.json` | отсутствует                                                      |
| Next.js 16          | совместим                                                        |
| React 19            | совместим                                                        |
| TypeScript 5.9      | совместим                                                        |
| Tailwind CSS 4      | совместим                                                        |
| better-sqlite3      | совместим                                                        |
| Nodemailer          | совместим                                                        |
| Zod 4               | совместим                                                        |
| Vitest 5            | совместим                                                        |
| Playwright          | совместим                                                        |
| ESLint flat config  | работает через fallback без прямого `extends eslint-config-next` |
| Production audit    | `0 vulnerabilities`                                              |

Итог:

```txt
Block B: PASS
Ready for Stage 2: YES
```

````

---

### 4.2 Stage 2 closure record

Статус: `DONE / VERIFIED`

Выполнено:

| Артефакт                 | Назначение                                                               |
| ------------------------ | ------------------------------------------------------------------------ |
| Чистый Next.js 16 проект | App Router, TypeScript, Tailwind 4                                       |
| Layout                   | Header, Footer, MobileSheet, SkipLink                                    |
| Тема                     | light/dark, inline script без FOUC                                       |
| Шрифты                   | self-hosted Montserrat + Inter, без subsets                              |
| Токены                   | палитра, типографика, spacing, radii, shadows                            |
| UI-kit                   | Button, Input, Select, Checkbox, Card, SectionTitle, Badge, Tabs, Dialog |
| Логотип                  | LogoMonogram, LogoWordmark                                               |
| Данные                   | `lib/data/site.ts`, `lib/data/navigation.ts`                             |
| Утилита                  | `lib/cn.ts`                                                              |
| Unit-тест                | `tests/unit/cn.test.ts`                                                  |
| E2E smoke                | theme, sheet, baseline                                                   |
| Production audit         | `0 vulnerabilities`                                                      |
| Коммиты                  | атомарная серия `stage-2`                                                |

Итог:

```txt
Stage 2: DONE / VERIFIED
Ready for Stage 3: YES
```

---

### 4.3 Stage 3 closure record

Статус: `DONE / VERIFIED`
Дата closure: `2026-11-04`
Ready for Stage 4: `YES`

#### 4.3.1 Entry criteria

| Критерий                                   | Ожидание           | Результат |
| ------------------------------------------ | ------------------ | --------- |
| Stage 2 завершён                           | `DONE / VERIFIED`  | `PASS`    |
| Block B завершён                           | `DONE / PASS`      | `PASS`    |
| Node.js                                    | `24.21.0`          | `PASS`    |
| Yarn                                       | `1.22.22`          | `PASS`    |
| Lockfile                                   | только `yarn.lock` | `PASS`    |
| Активные BLOCK для Stage 3                 | отсутствуют        | `PASS`    |
| Готовность данных и типов к реализации API | да                 | `PASS`    |

#### 4.3.2 Exit criteria

| Критерий                             | Ожидание                                      | Результат         |
| ------------------------------------ | --------------------------------------------- | ----------------- |
| Доменные типы описаны                | `types/index.ts`                              | `DONE / VERIFIED` |
| Статические данные готовы            | `lib/data/*`                                  | `DONE / VERIFIED` |
| Server utilities готовы              | config, dates, phone, pricing, uuid           | `DONE / VERIFIED` |
| SQLite antispam / idempotency готовы | db, spam                                      | `DONE / VERIFIED` |
| Security pipeline готов              | origin, request-body, logger                  | `DONE / VERIFIED` |
| Email pipeline готов                 | Nodemailer, dry-run, escaping, subject mask   | `DONE / VERIFIED` |
| Zod validation готов                 | strict schema, normalization, hard validation | `DONE / VERIFIED` |
| Калькулятор готов и изолирован       | informational calculator                      | `DONE / VERIFIED` |
| `/api/booking` готов                 | полный pipeline                               | `DONE / VERIFIED` |
| `/api/health` готов                  | deploy smoke                                  | `DONE / VERIFIED` |
| Unit-контракты проходят              | все тесты зелёные                             | `DONE / VERIFIED` |
| Build проходит                       | Next build успешен                            | `DONE / VERIFIED` |
| E2E baseline проходит                | Stage 2 smoke не сломан                       | `DONE / VERIFIED` |
| Production audit чистый              | `0 vulnerabilities`                           | `DONE / VERIFIED` |
| Overall audit рассмотрен             | dev-only risk принят                          | `DONE / VERIFIED` |
| Git status чистый после коммитов     | воспроизводимость                             | `DONE / VERIFIED` |

---

## 5. Stage 3 packages

| Пакет | Содержание                                                                                                     | Статус            | Evidence                     |
| ----- | -------------------------------------------------------------------------------------------------------------- | ----------------- | ---------------------------- |
| 1     | Типы и статические данные: `types/index.ts`, `lib/data/*`                                                      | `DONE / VERIFIED` | EVID-008                     |
| 2     | Server utilities: `lib/config.ts`, `lib/dates.ts`, `lib/phone.ts`, `lib/pricing.ts`, `lib/uuid.ts`             | `DONE / VERIFIED` | EVID-009, EVID-010           |
| 3     | SQLite antispam / idempotency: `lib/db.ts`, `lib/spam.ts`                                                      | `DONE / VERIFIED` | EVID-011, EVID-012           |
| 4     | Security / request / logger / email: `lib/security.ts`, `lib/request-body.ts`, `lib/logger.ts`, `lib/email.ts` | `DONE / VERIFIED` | EVID-013, EVID-015           |
| 5     | Zod validation: `lib/validation/booking.ts`                                                                    | `DONE / VERIFIED` | EVID-016                     |
| 6     | Informational calculator: `components/widgets/CottageCalculator.tsx`                                           | `DONE / VERIFIED` | EVID-018, EVID-024           |
| 7     | Booking API route: `app/api/booking/route.ts`                                                                  | `DONE / VERIFIED` | EVID-025, EVID-027, EVID-028 |
| 8     | Health API route: `app/api/health/route.ts`                                                                    | `DONE / VERIFIED` | EVID-026, EVID-028           |
| 9     | Финальный gate Этапа 3                                                                                         | `DONE / VERIFIED` | EVID-028…034                 |

Примечание:

- `CottageCalculator.tsx` — client-компонент.
- Unit-покрытие в `node`-environment для самого клиентского компонента не предусмотрено.
- Его поведение фиксируется через чистые функции `lib/pricing` и isolation-checks.
- Полноценные компонентные / e2e-тесты калькулятора — зона Этапа 4/6.

---

## 6. Stage 3 delivered artifacts

### 6.1 Types

| Файл             | Назначение                                                                                                                                                                                                                                                                              | Статус |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `types/index.ts` | Доменные типы: `Cottage`, `Service`, `SpecialPeriod`, `CalculatorInput`, `CalculatorResult`, `BookingRequest`, `BookingResponse`, `BookingSuccessResponse`, `BookingErrorCode`, `ValidationFieldError`, `LegacyRedirect`, `HealthResponse`, `Money`, `DateISO`, `Slug`, галерейные типы | `DONE` |

Важно:

- `SpecialPeriod` дополнен полем `cottageIds: string[]`.
- `BookingErrorCode` включает `internal_error` как fallback для непредвиденных серверных ошибок.
- Публичные контракты не используют `any`.

### 6.2 Static data

| Файл                           | Назначение                                                                                       | Статус |
| ------------------------------ | ------------------------------------------------------------------------------------------------ | ------ |
| `lib/data/cottages.ts`         | 4 коттеджа, цены, залоги, helper-функции                                                         | `DONE` |
| `lib/data/services.ts`         | 6 услуг, SUP без публичной цены, `additionalServicesId`                                          | `DONE` |
| `lib/data/holiday-prices.ts`   | `SpecialPeriod[]`, mock-периоды, `getEffectiveSpecialPeriods()`, `getSpecialPeriodsForCottage()` | `DONE` |
| `lib/data/faq.ts`              | FAQ items с TODO-текстами                                                                        | `DONE` |
| `lib/data/tips.ts`             | Tips с TODO-текстами                                                                             | `DONE` |
| `lib/data/payment-methods.ts`  | Payment methods с TODO-текстами                                                                  | `DONE` |
| `lib/data/rules.ts`            | Rule sections с TODO-текстами                                                                    | `DONE` |
| `lib/data/ratings.ts`          | Rating links из `site.ts`                                                                        | `DONE` |
| `lib/data/legacy-redirects.ts` | Нормативный набор legacy URL и catch-all для Этапа 5                                             | `DONE` |
| `lib/data/site.ts`             | Общие данные сайта                                                                               | `DONE` |
| `lib/data/navigation.ts`       | Навигация                                                                                        | `DONE` |

### 6.3 Server utilities

| Файл             | Назначение                                                                                                                 | Статус |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------- | ------ |
| `lib/config.ts`  | Чтение и валидация конфигурации, TTL/timeout инварианты, `assertBookingRuntimeConfig`, `consentVersion`, `duplicateSecret` | `DONE` |
| `lib/dates.ts`   | Дата-логика, `Asia/Yekaterinburg`, rollover, ночи, проверка прошлого                                                       | `DONE` |
| `lib/phone.ts`   | Нормализация и валидация телефона                                                                                          | `DONE` |
| `lib/pricing.ts` | Чистый информационный расчёт, изолированный от формы/API/email                                                             | `DONE` |
| `lib/uuid.ts`    | UUID, `generateBookingId`, `HONEYPOT_BOOKING_ID`                                                                           | `DONE` |

### 6.4 Persistence and antispam

| Файл          | Назначение                                                                                                 | Статус |
| ------------- | ---------------------------------------------------------------------------------------------------------- | ------ |
| `lib/db.ts`   | `createDatabase`, `getDatabase`, `closeDatabase`, PRAGMA, схема `idempotency` / `duplicates`               | `DONE` |
| `lib/spam.ts` | Honeypot detection, canonical fingerprint, HMAC, antispam locks, idempotency replay, pending/stale/cleanup | `DONE` |

### 6.5 Security, request, logging, email

| Файл                  | Назначение                                                                 | Статус |
| --------------------- | -------------------------------------------------------------------------- | ------ |
| `lib/security.ts`     | Origin verification через `Sec-Fetch-Site`, `Origin`, `Referer`            | `DONE` |
| `lib/request-body.ts` | Content-type check, body limit, safe JSON reading                          | `DONE` |
| `lib/logger.ts`       | Structured logging, PII redaction, phone masking                           | `DONE` |
| `lib/email.ts`        | Nodemailer transport, dry-run, HTML escaping, booking email builder/sender | `DONE` |

### 6.6 Validation

| Файл                        | Назначение                                                                 | Статус |
| --------------------------- | -------------------------------------------------------------------------- | ------ |
| `lib/validation/booking.ts` | Zod `.strict()` schema, normalization, hard validation, honeypot detection | `DONE` |

### 6.7 Components

| Файл                                       | Назначение                                        | Статус |
| ------------------------------------------ | ------------------------------------------------- | ------ |
| `components/widgets/CottageCalculator.tsx` | Client-компонент; layout-контракт; изоляция; a11y | `DONE` |

### 6.8 API routes

| Файл                       | Назначение                      | Статус |
| -------------------------- | ------------------------------- | ------ |
| `app/api/booking/route.ts` | Основной pipeline приёма заявки | `DONE` |
| `app/api/health/route.ts`  | Deploy / monitoring endpoint    | `DONE` |

---

## 7. Stage 3 unit baseline

Финальный baseline после закрытия Этапа 3:

```txt
Unit (Vitest, node environment): 15 файлов, 137 тестов, ALL PASS.
```

| Файл                                    |  Тестов | Покрытый контракт                                                                                                                                                                                                                               |
| --------------------------------------- | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/unit/cn.test.ts`                 |       3 | Склейка truthy class names; отбрасывание falsy/nullish; пустая строка при отсутствии классов.                                                                                                                                                   |
| `tests/unit/config.test.ts`             |       5 | Инварианты таймаутов/TTL: `SMTP_TOTAL < PENDING_STALE`, `DUPLICATE_PENDING <= PENDING_STALE`, `DUPLICATE > DUPLICATE_PENDING`, `IDEMPOTENCY > PENDING_STALE`.                                                                                   |
| `tests/unit/dates.test.ts`              |      10 | Парсинг `YYYY-MM-DD`; UTC-арифметика; «сегодня/завтра» по `Asia/Yekaterinburg` через `Intl`; rollover на 19:00 UTC; ночи; выходные; запрет заезда в прошлое.                                                                                    |
| `tests/unit/phone.test.ts`              |       3 | Нормализация `+7/8/7/городской -> +7XXXXXXXXXX`; отклонение невалидных; валидация нормализованного.                                                                                                                                             |
| `tests/unit/pricing.test.ts`            |      10 | Мульти-коттеджность; будни/выходные; скидка 10%; предоплата; залог; спец-период только warning; фильтрация mock в prod; отсутствие связи с формой.                                                                                              |
| `tests/unit/uuid.test.ts`               |       3 | Валидность UUID; формат `bookingId ZG-YYMMDD-XXXXXX` по Екатеринбургу; отклонение невалидного UUID.                                                                                                                                             |
| `tests/unit/db.test.ts`                 |       4 | Создание parent directory; WAL; read/write; схема `idempotency` / `duplicates`.                                                                                                                                                                 |
| `tests/unit/spam.test.ts`               |      20 | Honeypot не пишет в БД; канонический payload и HMAC; idempotency pending/success/replay; duplicate pending/success и TTL-ротация; stale-pending перезахват; ROLLBACK без ложного pending; error-cleanup только текущего ключа; cleanup expired. |
| `tests/unit/security.test.ts`           |       8 | `Sec-Fetch-Site -> Origin -> Referer -> block`; same-origin OK; evil domain FAIL; invalid URL block.                                                                                                                                            |
| `tests/unit/request-body.test.ts`       |       9 | `application/json` (+charset) OK; не-JSON -> 415; >64 KB -> 413; invalid/empty/missing JSON -> 400.                                                                                                                                             |
| `tests/unit/logger.test.ts`             |       5 | Маска `+7 XXX ***-**-YY`; redaction ФИО/email/comment; sanitization unsafe event; сохранение уже замаскированного.                                                                                                                              |
| `tests/unit/email.test.ts`              |       9 | Экранирование HTML; subject с маской телефона; отсутствие расчётных полей/лейблов; soft warning `guests > 30`; dry-run без транспорта; `sendMail` в non-dry-run; `smtp_timeout`.                                                                |
| `tests/unit/validation-booking.test.ts` |      35 | Zod `.strict()` отклоняет calculator-поля; нормализация fullName/email/phone/objectIds/control-chars; hard-validation дат/ночей/guests/comment/consent/idempotencyKey; honeypot detection.                                                      |
| `tests/unit/api-booking-route.test.ts`  |      11 | HTTP pipeline `/api/booking`: method, content-type, origin, body limit, invalid JSON, Zod validation, honeypot fake success, idempotency replay, duplicate request, email failure, success response.                                            |
| `tests/unit/api-health-route.test.ts`   |       2 | Health contract: SQLite available returns `200 { ok: true }`; SQLite unavailable returns `503 { ok: false }` without internal details.                                                                                                          |
| **Итого**                               | **137** | **ALL PASS**                                                                                                                                                                                                                                    |

---

## 8. Stage 3 final gate

| Проверка                            | Результат                                       | Зачем                       | Ожидание                                                  |
| ----------------------------------- | ----------------------------------------------- | --------------------------- | --------------------------------------------------------- |
| `yarn format` / `yarn format:check` | `PASS`                                          | Единый стиль                | Нет drift по форматированию                               |
| `yarn lint`                         | `PASS`                                          | Статический контроль        | Нет ESLint-нарушений                                      |
| `yarn type-check`                   | `PASS`                                          | Типовые контракты           | API, типы и утилиты согласованы                           |
| `yarn test:run`                     | `PASS`, 15 files / 137 tests                    | Защита контрактов           | Все unit-контракты, включая API routes, зелёные           |
| `yarn build`                        | `PASS`                                          | Сборка Next.js              | App Router собирает `/api/booking` и `/api/health`        |
| `yarn test:e2e`                     | `PASS`, baseline smoke                          | Регресс UI/роутинга         | Stage 2 baseline не сломан                                |
| `yarn audit --groups dependencies`  | `PASS`, 0 vulnerabilities                       | Production security         | В runtime-зависимостях нет известных уязвимостей          |
| `yarn audit`                        | 5 moderate dev-only advisories accepted         | Общий security review       | Проблемы только в dev lint-chain, production group чистый |
| `yarn why minimatch`                | dev-only через ESLint / typescript-eslint chain | Подтверждение области риска | `minimatch` не входит в production dependency group       |
| `git status --short`                | clean после коммитов Этапа 3                    | Воспроизводимость           | Нет незакоммиченных изменений Этапа 3                     |

---

## 9. Accepted dev-only audit risk

Дата: `2026-11-04`

### 9.1 Production dependency group

```txt
yarn audit --groups dependencies
0 vulnerabilities
```

### 9.2 Overall audit

```txt
yarn audit
5 moderate advisories
```

### 9.3 Advisory

```txt
minimatch has potential denial of service via globparts amplification
Patched in: >=11.0.1
```

### 9.4 Affected dependency paths

```txt
eslint > minimatch
eslint > @eslint/config-array > minimatch
typescript-eslint > @typescript-eslint/utils > @typescript-eslint/typescript-estree > minimatch
typescript-eslint > @typescript-eslint/eslint-plugin > @typescript-eslint/type-utils > @typescript-eslint/typescript-estree > minimatch
typescript-eslint > @typescript-eslint/eslint-plugin > @typescript-eslint/type-utils > @typescript-eslint/utils > @typescript-eslint/typescript-estree > minimatch
```

### 9.5 Classification

- devDependencies only;
- not present in production dependency group;
- not included in Next.js runtime bundle;
- risk limited to local/CI linting with controlled glob patterns.

### 9.6 Decision

Accepted for Stage 3 close.

### 9.7 Follow-up

- Monitor upstream ESLint / typescript-eslint releases with patched `minimatch >= 11.0.1`.
- Do not force dependency resolutions during Stage 3.
- Не менять lint toolchain внутри Stage 4 без отдельного approval.

Основание: `DEC-022`, `CL-027`, `EVID-031`, `EVID-032`.

---

## 10. Stage 3 API contracts

### 10.1 `/api/booking`

Назначение:

- Основной pipeline приёма заявки.

Порядок обработки:

```txt
method -> runtime/config guard -> content-type -> origin -> body limit / safe JSON -> Zod validation -> honeypot -> duplicate fingerprint -> SQLite antispam/idempotency -> email -> bookkeeping success -> response
```

HTTP-контракт:

| Сценарий                        |  HTTP | Тело                                               | Зачем                                             | Ожидание                                                           |
| ------------------------------- | ----: | -------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------ |
| Успешная заявка                 | `201` | `{ ok: true, bookingId, message }`                 | Заявка принята, письмо отправлено, дубли защищены | Клиент показывает success с `bookingId`                            |
| Повтор того же `idempotencyKey` | `200` | тот же success                                     | Идемпотентность                                   | Клиент не создаёт ложную ошибку при retry                          |
| Дубль с другим ключом           | `409` | `{ ok: false, error: "duplicate_request" }`        | Защита от повторной отправки тех же данных        | Клиент объясняет, что заявка уже отправлялась                      |
| Pending-дубль                   | `429` | `{ ok: false, error: "too_many_requests" }`        | Защита от одновременных повторных попыток         | Клиент предлагает подождать                                        |
| Неверный метод                  | `405` | `{ ok: false, error: "method_not_allowed" }`       | API принимает только POST                         | Клиент/monitoring не путает с валидацией                           |
| Не JSON                         | `415` | `{ ok: false, error: "unsupported_media_type" }`   | Чёткий контракт content-type                      | Клиент отправляет JSON                                             |
| Слишком большое тело            | `413` | `{ ok: false, error: "payload_too_large" }`        | Защита от DoS                                     | Клиент сокращает comment/поле                                      |
| Неверный JSON                   | `400` | `{ ok: false, error: "invalid_json" }`             | Отдельно от Zod-валидации                         | Диагностика malformed body                                         |
| Cross-origin                    | `403` | `{ ok: false, error: "forbidden" }`                | Защита от CSRF/несанкционированных origin         | Клиент работает с same-origin                                      |
| Ошибка валидации                | `400` | `{ ok: false, error: "validation_error", fields }` | Поля формы получают ошибки                        | UI подсвечивает конкретные поля                                    |
| Honeypot заполнен               | `200` | fake success `ZG-REJECTED`                         | Бот не понимает, что его отклонили                | Нет PII/письма/БД-записи                                           |
| SMTP failed                     | `502` | `{ ok: false, error: "email_send_failed" }`        | Клиент видит, что заявка не отправлена            | Pending lock освобождается                                         |
| Неизвестная серверная ошибка    | `500` | `{ ok: false, error: "internal_error" }`           | Без раскрытия деталей                             | Мониторинг логирует внутреннюю причину, клиент видит generic error |

Инварианты:

- PII не пишется в SQLite antispam БД.
- PII не логируется в открытом виде.
- Calculator fields не принимаются благодаря Zod `.strict()`.
- Honeypot не должен вызывать email или antispam write.
- Email failure не должен оставлять ложный success duplicate.
- Success bookkeeping failure после отправленного письма не должен превращать успех в ошибку для пользователя; логируется как bookkeeping failure.

### 10.2 `/api/health`

Назначение:

- Deploy / monitoring endpoint.

Поведение:

| Сценарий      |  HTTP | Тело            | Зачем                     | Ожидание                               |
| ------------- | ----: | --------------- | ------------------------- | -------------------------------------- |
| БД доступна   | `200` | `{ ok: true }`  | Smoke test деплоя         | PM2/Nginx/uptime проверяют живость     |
| БД недоступна | `503` | `{ ok: false }` | Мониторинг видит проблему | Внутренние пути/ошибки не раскрываются |

Инварианты:

- Внутренняя SQLite read-проверка допускается.
- Ответ не должен содержать stack trace, file path, SQL error, env var name или PII.

---

## 11. Stage 3 task register

| ID       | Задача                                                  | Зависимости                                                                    | Статус                  | Evidence                     |
| -------- | ------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------- | ---------------------------- |
| TASK-301 | Описать доменные типы                                   | Block B, Stage 2                                                               | `DONE`                  | EVID-008                     |
| TASK-302 | Подготовить статические данные коттеджей и услуг        | TASK-301                                                                       | `DONE`                  | EVID-008                     |
| TASK-303 | Подготовить holiday / special period data               | TASK-301                                                                       | `DONE`                  | EVID-008                     |
| TASK-304 | Подготовить FAQ / tips / payment / rules / ratings data | TASK-301                                                                       | `DONE`                  | EVID-008                     |
| TASK-305 | Зафиксировать legacy redirect data                      | TASK-301                                                                       | `DONE`                  | EVID-008                     |
| TASK-306 | Реализовать `lib/config.ts`                             | TASK-301                                                                       | `DONE`                  | EVID-009                     |
| TASK-307 | Реализовать `lib/dates.ts`                              | TASK-301                                                                       | `DONE`                  | EVID-009                     |
| TASK-308 | Реализовать `lib/phone.ts`                              | TASK-301                                                                       | `DONE`                  | EVID-009                     |
| TASK-309 | Реализовать `lib/uuid.ts`                               | TASK-301                                                                       | `DONE`                  | EVID-009                     |
| TASK-310 | Реализовать `lib/pricing.ts`                            | TASK-302, TASK-303, TASK-307                                                   | `DONE`                  | EVID-010                     |
| TASK-311 | Реализовать `lib/db.ts`                                 | TASK-306                                                                       | `DONE`                  | EVID-011                     |
| TASK-312 | Реализовать `lib/spam.ts`                               | TASK-306, TASK-311                                                             | `DONE`                  | EVID-012                     |
| TASK-313 | Реализовать `lib/security.ts`                           | TASK-306                                                                       | `DONE`                  | EVID-013                     |
| TASK-314 | Реализовать `lib/request-body.ts`                       | TASK-306                                                                       | `DONE`                  | EVID-013                     |
| TASK-315 | Реализовать `lib/logger.ts`                             | TASK-306                                                                       | `DONE`                  | EVID-013                     |
| TASK-316 | Реализовать `lib/email.ts`                              | TASK-306, TASK-315                                                             | `DONE`                  | EVID-015                     |
| TASK-317 | Реализовать `lib/validation/booking.ts`                 | TASK-301, TASK-307, TASK-308                                                   | `DONE`                  | EVID-016                     |
| TASK-318 | Реализовать информационный калькулятор                  | TASK-302, TASK-303, TASK-310                                                   | `DONE`                  | EVID-018                     |
| TASK-319 | Реализовать `app/api/booking/route.ts`                  | TASK-306, TASK-311, TASK-312, TASK-313, TASK-314, TASK-315, TASK-316, TASK-317 | `DONE`                  | EVID-025, EVID-027, EVID-028 |
| TASK-320 | Реализовать `app/api/health/route.ts`                   | TASK-311                                                                       | `DONE`                  | EVID-026, EVID-028           |
| TASK-321 | Добавить unit-контракты для server primitives           | TASK-306…TASK-317                                                              | `DONE`                  | EVID-019                     |
| TASK-322 | Подтвердить изоляцию калькулятора                       | TASK-310, TASK-317, TASK-318                                                   | `DONE`                  | EVID-024                     |
| TASK-323 | Пройти format / lint / type-check / build               | все Stage 3 code tasks                                                         | `DONE`                  | EVID-029                     |
| TASK-324 | Пройти e2e baseline                                     | Stage 2 + Stage 3 routes                                                       | `DONE`                  | EVID-030                     |
| TASK-325 | Добавить финальные legacy redirect tests                | TASK-305, Stage 5 routing                                                      | `DEFERRED to Stage 5`   | DEC-023, CL-028              |
| TASK-326 | Добавить API/form e2e tests                             | TASK-319, Stage 4 form UI                                                      | `DEFERRED to Stage 4/6` | DEC-023, CL-028              |
| TASK-327 | Пройти финальный gate Этапа 3                           | все                                                                            | `DONE`                  | EVID-028…033                 |

---

## 12. Stage 3 CHK register

| ID      | Проверка                                                       | Статус     | Evidence                     |
| ------- | -------------------------------------------------------------- | ---------- | ---------------------------- |
| CHK-300 | Доменные типы соответствуют плану                              | `VERIFIED` | EVID-008                     |
| CHK-301 | Статические данные доступны                                    | `VERIFIED` | EVID-008                     |
| CHK-302 | Legacy redirect data зафиксированы                             | `VERIFIED` | EVID-008                     |
| CHK-303 | Config contracts валидны                                       | `VERIFIED` | EVID-009                     |
| CHK-304 | Date logic использует `Asia/Yekaterinburg`                     | `VERIFIED` | EVID-009                     |
| CHK-305 | Phone normalization работает                                   | `VERIFIED` | EVID-009                     |
| CHK-306 | UUID / bookingId формат соответствует плану                    | `VERIFIED` | EVID-009                     |
| CHK-307 | Pricing isolation подтверждена тестами                         | `VERIFIED` | EVID-010                     |
| CHK-308 | SQLite bootstrap работает                                      | `VERIFIED` | EVID-011                     |
| CHK-309 | Antispam / idempotency contracts работают                      | `VERIFIED` | EVID-012                     |
| CHK-310 | Honeypot не пишет в БД                                         | `VERIFIED` | EVID-012                     |
| CHK-311 | Canonical fingerprint сериализуется по DEC-011                 | `VERIFIED` | EVID-012                     |
| CHK-312 | Stale pending перезахватывается                                | `VERIFIED` | EVID-012                     |
| CHK-313 | Error cleanup удаляет только текущий pending lock              | `VERIFIED` | EVID-012                     |
| CHK-314 | Origin verification работает                                   | `VERIFIED` | EVID-013                     |
| CHK-315 | Request body limit работает                                    | `VERIFIED` | EVID-013                     |
| CHK-316 | Logger masks PII                                               | `VERIFIED` | EVID-013                     |
| CHK-317 | Email contract не содержит расчётных полей                     | `VERIFIED` | EVID-015                     |
| CHK-318 | Email dry-run работает                                         | `VERIFIED` | EVID-015                     |
| CHK-319 | Zod strict отклоняет calculator fields                         | `VERIFIED` | EVID-016                     |
| CHK-320 | Booking validation покрывает hard rules                        | `VERIFIED` | EVID-016                     |
| CHK-321 | Калькулятор информационный                                     | `VERIFIED` | EVID-018                     |
| CHK-322 | Калькулятор не связан с формой/API/email                       | `VERIFIED` | EVID-024                     |
| CHK-323 | Layout-контракт калькулятора зафиксирован                      | `VERIFIED` | EVID-018                     |
| CHK-324 | Legacy redirect data готовы к Этапу 5                          | `VERIFIED` | EVID-008                     |
| CHK-325 | `SpecialPeriod.cottageIds` реализован                          | `VERIFIED` | EVID-008, DEC-014            |
| CHK-349 | Email subject использует маску телефона                        | `VERIFIED` | EVID-015                     |
| CHK-360 | Antispam DB не хранит PII                                      | `VERIFIED` | EVID-012                     |
| CHK-361 | Idempotency replay возвращает исходный success                 | `VERIFIED` | EVID-012, EVID-027           |
| CHK-362 | Duplicate request возвращает 409                               | `VERIFIED` | EVID-012, EVID-027           |
| CHK-363 | Pending duplicate возвращает 429                               | `VERIFIED` | EVID-012, EVID-027           |
| CHK-380 | `/api/booking` принимает только POST                           | `VERIFIED` | EVID-027                     |
| CHK-381 | `/api/booking` отклоняет не-JSON                               | `VERIFIED` | EVID-027                     |
| CHK-382 | `/api/booking` отклоняет oversized payload                     | `VERIFIED` | EVID-027                     |
| CHK-383 | `/api/booking` отклоняет invalid JSON как `invalid_json`       | `VERIFIED` | EVID-027, DEC-020            |
| CHK-384 | `/api/booking` отклоняет cross-origin                          | `VERIFIED` | EVID-027                     |
| CHK-385 | `/api/booking` возвращает validation fields                    | `VERIFIED` | EVID-027                     |
| CHK-386 | `/api/booking` возвращает fake success для honeypot            | `VERIFIED` | EVID-027                     |
| CHK-387 | `/api/booking` возвращает `email_send_failed` при SMTP failure | `VERIFIED` | EVID-027                     |
| CHK-400 | Калькулятор не импортирует form/API/email primitives           | `VERIFIED` | EVID-024                     |
| CHK-401 | Калькулятор не отправляет snapshot в API                       | `VERIFIED` | EVID-024                     |
| CHK-402 | Калькулятор не влияет на email                                 | `VERIFIED` | EVID-024                     |
| CHK-403 | Калькулятор использует `lib/pricing`                           | `VERIFIED` | EVID-018                     |
| CHK-404 | Калькулятор поддерживает `initialCottageId`                    | `VERIFIED` | EVID-018                     |
| CHK-405 | Калькулятор поддерживает `variant`                             | `VERIFIED` | EVID-018                     |
| CHK-406 | Калькулятор имеет a11y-подписи                                 | `VERIFIED` | EVID-018                     |
| CHK-407 | Grep-изоляция калькулятора пройдена                            | `VERIFIED` | EVID-024                     |
| CHK-408 | Pricing unit tests пройдены                                    | `VERIFIED` | EVID-010                     |
| CHK-440 | `yarn format` / `format:check` PASS                            | `VERIFIED` | EVID-029                     |
| CHK-441 | `yarn lint` PASS                                               | `VERIFIED` | EVID-029                     |
| CHK-442 | `yarn type-check` PASS                                         | `VERIFIED` | EVID-029                     |
| CHK-443 | `yarn test:run` PASS                                           | `VERIFIED` | EVID-028                     |
| CHK-444 | `yarn build` PASS                                              | `VERIFIED` | EVID-029                     |
| CHK-445 | `yarn test:e2e` PASS                                           | `VERIFIED` | EVID-030                     |
| CHK-446 | `yarn audit --groups dependencies` = 0 vulnerabilities         | `VERIFIED` | EVID-031                     |
| CHK-447 | `git status --short` clean после коммитов                      | `VERIFIED` | EVID-033                     |
| CHK-450 | Stage 3 закрыт как `DONE / VERIFIED`                           | `VERIFIED` | EVID-034                     |
| CHK-451 | Данные коттеджей/услуг доступны                                | `VERIFIED` | EVID-008                     |
| CHK-452 | Калькулятор реализован и изолирован                            | `VERIFIED` | EVID-018, EVID-024           |
| CHK-453 | API контракт стабилен                                          | `VERIFIED` | EVID-025, EVID-027, EVID-028 |
| CHK-454 | UI-kit достаточен для страниц                                  | `VERIFIED` | Stage 2                      |
| CHK-455 | Тема, шрифты, токены работают                                  | `VERIFIED` | Stage 2                      |
| CHK-456 | Нет High blockers для UI                                       | `VERIFIED` | EVID-030, EVID-034           |
| CHK-457 | API route unit contracts green                                 | `VERIFIED` | EVID-027, EVID-028           |
| CHK-458 | Overall audit dev-only risk accepted and documented            | `VERIFIED` | EVID-032, DEC-022            |
| CHK-459 | `/api/booking` pipeline composes validated primitives          | `VERIFIED` | EVID-025, EVID-027           |
| CHK-460 | `/api/health` does not leak internal details                   | `VERIFIED` | EVID-026, EVID-028           |

---

## 13. Risk register

| ID       | Риск                                                    | Этап появления | Влияние                        | Вероятность               | Митигация                                                  | Владелец  | Статус                                                                             |
| -------- | ------------------------------------------------------- | -------------- | ------------------------------ | ------------------------- | ---------------------------------------------------------- | --------- | ---------------------------------------------------------------------------------- |
| RISK-001 | Next.js 16 не сохраняет hash в redirects                | Stage 5        | SEO/UX якорей                  | Средняя                   | fallback `?scroll=`, canonical чистый, tests               | dev       | `OPEN`                                                                             |
| RISK-002 | Trailing slash ломает legacy redirects                  | Stage 5        | 404 на старых URL              | Средняя                   | Nginx normalization или дополнительные редиректы           | dev/ops   | `OPEN`                                                                             |
| RISK-003 | SMTP таймаут после фактической отправки                 | Stage 3        | дубль письма                   | Низкая/средняя            | total timeout, retries=0, bookkeeping success policy       | dev       | `MITIGATED at Stage 3 composition; live SMTP timeout validation remains Stage 7/8` |
| RISK-004 | Ложный duplicate при исправлении опечатки               | Stage 3        | UX                             | Средняя                   | fingerprint включает fullName/email, TTL 30 минут          | dev       | `MITIGATED`                                                                        |
| RISK-005 | PII попадает в логи                                     | Stage 3        | privacy                        | Низкая                    | logger redaction, maskPhoneForLog, tests                   | dev       | `MITIGATED`                                                                        |
| RISK-006 | PII попадает в SQLite antispam DB                       | Stage 3        | privacy                        | Низкая                    | DB хранит только fingerprint/idempotency metadata, tests   | dev       | `MITIGATED`                                                                        |
| RISK-007 | Honeypot обнаруживается ботом                           | Stage 3/4      | spam                           | Средняя                   | hidden field, fake success, no DB/email write              | dev       | `MITIGATED at API level; UI review Stage 4`                                        |
| RISK-008 | Idempotency key генерируется некорректно                | Stage 3/4      | duplicate / UX                 | Низкая                    | UUID contract, client generation, API tests                | dev       | `MITIGATED`                                                                        |
| RISK-009 | Duplicate fingerprint слишком агрессивен                | Stage 3        | UX                             | Средняя                   | fullName/email включены, TTL 30 минут, tests               | dev       | `MITIGATED`                                                                        |
| RISK-010 | Duplicate fingerprint слишком слабый                    | Stage 3        | spam                           | Низкая                    | canonical payload + HMAC, tests                            | dev       | `MITIGATED`                                                                        |
| RISK-011 | SQLite concurrency issue                                | Stage 3        | data integrity                 | Низкая                    | `BEGIN IMMEDIATE`, WAL, busy_timeout, tests                | dev       | `MITIGATED`                                                                        |
| RISK-012 | Stale pending lock блокирует пользователя               | Stage 3        | UX                             | Средняя                   | `PENDING_STALE_MS`, перезахват, tests                      | dev       | `MITIGATED`                                                                        |
| RISK-013 | Email failure оставляет ложный success                  | Stage 3        | data integrity                 | Низкая                    | release pending on email failure, tests                    | dev       | `MITIGATED`                                                                        |
| RISK-014 | Success bookkeeping failure теряет письмо               | Stage 3        | operations                     | Низкая                    | return success, log bookkeeping failure                    | dev       | `MITIGATED`                                                                        |
| RISK-015 | Origin verification ломает legit request                | Stage 3        | UX                             | Низкая                    | `Sec-Fetch-Site`, Origin, Referer fallback, tests          | dev       | `MITIGATED`                                                                        |
| RISK-016 | Body limit слишком мал                                  | Stage 3        | UX                             | Низкая                    | 64 KB, comment limit 1000, tests                           | dev       | `MITIGATED`                                                                        |
| RISK-017 | Ошибка в formula calculator                             | Stage 3        | неверные ожидания пользователя | Средняя                   | unit tests, disclaimer, no API transmission                | dev       | `MITIGATED`                                                                        |
| RISK-018 | Форма случайно начнёт отправлять calculator snapshot    | Stage 3/4      | архитектурный регресс          | Низкая                    | Zod strict, API route tests, code review                   | dev       | `MITIGATED`                                                                        |
| RISK-019 | Legacy redirect coverage неполный                       | Stage 5        | SEO loss / 404                 | Средняя                   | fixture 38 URLs, tests, monitoring                         | dev       | `OPEN`                                                                             |
| RISK-020 | SEO metadata / Schema.org будет неполным                | Stage 5        | SEO                            | Средняя                   | dedicated Stage 5 implementation and tests                 | dev       | `OPEN`                                                                             |
| RISK-301 | SMTP таймаут после фактической отправки                 | Stage 3        | дубль письма                   | Низкая/средняя            | total timeout, retries=0, bookkeeping success policy       | dev       | `MITIGATED at Stage 3 composition; live validation Stage 7/8`                      |
| RISK-304 | Калькулятор будет связан с формой/API                   | Stage 3/4      | architectural regression       | Низкая                    | isolation tests, grep contracts, Zod strict                | dev       | `MITIGATED`                                                                        |
| RISK-401 | Stage 4 форма будет неправильно обрабатывать API ошибки | Stage 4        | UX                             | Средняя                   | использовать `BookingErrorCode`, добавить form tests/e2e   | dev       | `OPEN`                                                                             |
| RISK-402 | Обновление lint toolchain сломает accepted flat config  | Stage 4+       | CI/dev experience              | Средняя                   | не менять ESLint/typescript-eslint без отдельного approval | dev       | `OPEN`                                                                             |
| RISK-501 | Runtime-изображения отсутствуют в git release             | Stage 7        | UI broken                      | Низкая                    | `public/images/` включён в `git archive`; проверка состава release | dev/ops   | `RESOLVED` по DEC-024                                                              |
| RISK-502 | Runtime-изображения превышают лимиты                      | Stage 6        | скорость/расход трафика        | Низкая                    | 239 assets ≤500,000 B; gallery max side ≤1600px; контрольный inventory | dev | `RESOLVED` по EVID-041 |
| RISK-503 | Hero LCP превышает цель в simulated 4G                    | Stage 6        | скорость/конверсия             | Средняя                   | Уменьшить critical font transfer/preload; повторить Lighthouse + 4G | dev | `OPEN`, EVID-043 |
| RISK-601 | Письма будут попадать в Spam                            | Stage 7/8      | lead loss                      | Средняя                   | SPF/DKIM/DMARC, inbox tests                                | dev/ops   | `OPEN`                                                                             |
| RISK-701 | Prod secrets будут раскрыты                             | Stage 7/8      | security                       | Низкая                    | `.env.production`, chmod 600, no commit, redaction         | dev/ops   | `OPEN`                                                                             |
| RISK-801 | Публичный запуск с launch blockers                      | Stage 8        | legal/business risk            | Высокая если игнорировать | BLOCK register must be closed before go-live               | owner/dev | `OPEN`                                                                             |

---

## 14. Decision register

| ID      | Дата       | Этап        | Решение                                                                                                                                                                                                | Статус                   | Влияние                  |
| ------- | ---------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ------------------------ |
| DEC-001 | 2026-10-21 | Stage 2+    | Атомарные коммиты по слоям                                                                                                                                                                             | `IMPLEMENTED`            | git procedure            |
| DEC-002 | 2026-10-20 | Block B     | Не использовать `eslint-config-next@16` напрямую                                                                                                                                                       | `IMPLEMENTED`            | lint config              |
| DEC-003 | 2026-10-21 | Stage 2     | `next/font/local` не принимает `subsets`                                                                                                                                                               | `IMPLEMENTED`            | fonts                    |
| DEC-004 | 2026-10-21 | Stage 2     | Использовать `vitest.config.mts`                                                                                                                                                                       | `IMPLEMENTED`            | tests                    |
| DEC-005 | 2026-10-21 | Stage 2     | `allowedDevOrigins` для Playwright/e2e                                                                                                                                                                 | `IMPLEMENTED`            | dev/e2e                  |
| DEC-006 | 2026-10-21 | Stage 2     | Build-изменения `tsconfig.json` как канон                                                                                                                                                              | `IMPLEMENTED`            | typescript               |
| DEC-007 | 2026-10-21 | Stage 3     | Stage 3 реализует контракт формы/API, не полный visual UI `/booking`                                                                                                                                   | `APPROVED`               | scope                    |
| DEC-008 | 2026-10-21 | Merged plan | Объединить `v10.4 FINAL` и `v10.4.1` в `v10.4.2 FINAL MERGED`                                                                                                                                          | `IMPLEMENTED`            | documentation            |
| DEC-009 | 2026-10-21 | Stage 3     | `bookingId`: `ZG-YYMMDD-XXXXXX`, honeypot: `ZG-REJECTED`                                                                                                                                               | `APPROVED`               | API/email/UI             |
| DEC-010 | 2026-10-21 | Stage 3     | Consent version: `2026-10-21-v1`, в письмо, не в fingerprint                                                                                                                                           | `APPROVED`               | email/legal/antispam     |
| DEC-011 | 2026-10-21 | Stage 3     | Canonical fingerprint: `-разделённый payload`                                                                                                                                                          | `APPROVED`               | antispam                 |
| DEC-012 | 2026-10-21 | Stage 3     | `components/forms` — отдельная папка                                                                                                                                                                   | `APPROVED`               | structure                |
| DEC-013 | 2026-10-21 | Stage 5     | `middleware.ts` обязателен для `www -> apex`                                                                                                                                                           | `APPROVED`               | routing                  |
| DEC-014 | 2026-11-04 | Stage 3     | `SpecialPeriod` дополнен `cottageIds: string[]`                                                                                                                                                        | `IMPLEMENTED`            | types, pricing           |
| DEC-015 | 2026-11-04 | Stage 3     | `no-control-regex` обход через `codePointAt()`                                                                                                                                                         | `VERIFIED`               | validation               |
| DEC-016 | 2026-11-04 | Stage 3     | `preserve-caught-error`: добавлен `cause`                                                                                                                                                              | `VERIFIED`               | email                    |
| DEC-017 | 2026-11-04 | Stage 3     | `maskPhoneForLog`: исправлен формат, убран лишний пробел                                                                                                                                               | `VERIFIED`               | logger, email            |
| DEC-018 | 2026-11-04 | Stage 3     | Unused `formatDateDisplay` удалена из калькулятора                                                                                                                                                     | `VERIFIED`               | calculator               |
| DEC-019 | 2026-11-04 | Stage 3     | `.env.example`: исправлена опечатка `86400000s`                                                                                                                                                        | `VERIFIED`               | config                   |
| DEC-020 | 2026-11-04 | Stage 3     | API error taxonomy уточнён: `invalid_json` возвращается отдельно от `validation_error`; для непредвиденных серверных/конфиговых/DB-ошибок добавлен `internal_error`                                    | `IMPLEMENTED / VERIFIED` | types, `/api/booking`    |
| DEC-021 | 2026-11-04 | Stage 3     | `/api/health` выполняет внутреннюю SQLite read-проверку, но наружу возвращает только `{ ok: true }` или `{ ok: false }` с 503; внутренние пути, ошибки и детали не раскрываются                        | `IMPLEMENTED / VERIFIED` | `/api/health`, ops       |
| DEC-022 | 2026-11-04 | Stage 3     | Для закрытия Этапа 3 приняты 5 moderate dev-only advisories в `minimatch` через ESLint / typescript-eslint transitive dependencies, при условии `yarn audit --groups dependencies = 0 vulnerabilities` | `VERIFIED`               | security, toolchain      |
| DEC-023 | 2026-11-04 | Stage 3     | Полноценные e2e tests для API/booking отложены до Stage 4/6, потому что visual booking form UI ещё не реализован. Stage 3 закрыт через route-level unit contracts и baseline e2e                       | `APPROVED`               | testing, Stage 4 handoff |
| DEC-024 | 2026-11-16 | Stage 4/7   | Готовые runtime-изображения сайта (включая фото коттеджей и услуг) хранятся в GitHub в `public/images/` и включаются в каждый release через `git archive`; `shared/images`, rsync и symlinks не используются | `IMPLEMENTED` | assets, deployment |
| DEC-025 | 2026-11-16 | Stage 4     | Mobile theme switcher остаётся в Header; Hero copy выровнен влево, About/SeasonAdvantages центрированы; reveal только при load и смене season tab, не при прокрутке | `IMPLEMENTED` | home UI, UX |
| DEC-026 | 2026-11-16 | Stage 6     | Preload только выбранного Hero AVIF по теме и breakpoint; оставшиеся picture variants используют `loading="lazy"` + `fetchPriority="high"` | `IMPLEMENTED` | LCP, Hero network |
| DEC-027 | 2026-12-18 | Stage 4*    | По отдельному approval обновить уязвимые dev dependencies/resolutions после обнаружения critical/high audit advisories; после обновления full и production audit должны быть zero | `IMPLEMENTED / VERIFIED` | security, toolchain |

---

## 15. Clarification register

| ID     | Дата       | Этап      | Уточнение / вопрос                                                                                                                                     | Блокирует?                      | Статус     | Действие                                                                                      |
| ------ | ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------- | ---------- | --------------------------------------------------------------------------------------------- |
| CL-001 | 2026-10-21 | Stage 3   | Цены коттеджей и услуг — provisional                                                                                                                   | Нет для dev, да для launch      | `OPEN`     | использовать как provisional, не оферта                                                       |
| CL-002 | 2026-10-21 | Stage 8   | Точные условия возврата залога для коттеджей                                                                                                           | Да для launch                   | `OPEN`     | запросить у заказчика, внести в `/rules`                                                      |
| CL-003 | 2026-10-21 | Stage 8   | Залог для чана, палатки, SUP-борда                                                                                                                     | Да для launch                   | `OPEN`     | запросить, обновить services/rules                                                            |
| CL-004 | 2026-10-21 | Stage 8   | Юридический текст согласия и реквизиты оператора ПДн                                                                                                   | Да для launch                   | `OPEN`     | запросить, обновить `/privacy` и consent                                                      |
| CL-005 | 2026-10-21 | Stage 8   | Реальные телефоны, MAX, VK, ссылки на отзывы, координаты                                                                                               | Да для launch                   | `OPEN`     | запросить                                                                                     |
| CL-006 | 2026-10-21 | Stage 8   | Реальные праздничные цены                                                                                                                              | Да для launch                   | `OPEN`     | MOCK только dev/test                                                                          |
| CL-007 | 2026-10-21 | Stage 8   | Права на AI Hero изображения                                                                                                                           | Да для launch                   | `OPEN`     | зафиксировать artifacts и license                                                             |
| CL-008 | 2026-10-21 | Stage 7   | Фактическая доставка runtime-изображений в production                                                                                                  | Нет                             | `RESOLVED` | ассеты в GitHub `public/images/`, входят в `git archive`; внешнее `shared/images` не используется |
| CL-009 | 2026-10-21 | Stage 5   | Next.js 16 сохраняет ли hash в redirects                                                                                                               | Нет для Stage 3, да для Stage 5 | `OPEN`     | тест на Stage 5, fallback `?scroll=`                                                          |
| CL-010 | 2026-10-21 | Stage 5   | Trailing slash behavior для старых URL                                                                                                                 | Да для Stage 5                  | `OPEN`     | Nginx normalization или дополнительные редиректы                                              |
| CL-011 | 2026-10-21 | Stage 6/7 | Точный CSP, не ломающий Next hydration, fonts, images, API                                                                                             | Да для prod hardening           | `OPEN`     | проверить на Stage 6/7                                                                        |
| CL-012 | 2026-10-21 | Stage 7   | Rate limit при shared IP/NAT может давать ложные 429                                                                                                   | Да для prod UX                  | `OPEN`     | мониторинг, при необходимости adjust                                                          |
| CL-013 | 2026-10-21 | Stage 7/8 | Попадание письма в Inbox, а не Spam/Promotions                                                                                                         | Да для launch                   | `OPEN`     | SPF/DKIM/DMARC, тест Gmail/Yandex/Mail.ru                                                     |
| CL-014 | 2026-10-21 | Stage 3   | Нужен ли минимальный UI `/booking` в Stage 3 для e2e dry-run                                                                                           | Нет                             | `RESOLVED` | API контракт обязателен, visual UI в Stage 4                                                  |
| CL-017 | 2026-10-21 | Stage 3   | Как сериализовать boolean и arrays в fingerprint                                                                                                       | Нет                             | `RESOLVED` | `birthday ? "1" : "0"`, `sortedObjectIds.join(",")`, payload join                             |
| CL-018 | 2026-10-21 | Stage 3   | Можно ли логировать полный `bookingId`                                                                                                                 | Нет                             | `RESOLVED` | да, если не содержит PII                                                                      |
| CL-019 | 2026-10-21 | Stage 3   | Что делать, если SMTP success, но SQLite update failed                                                                                                 | Нет                             | `RESOLVED` | возвращать success, логировать `bookkeeping_failure`                                          |
| CL-021 | 2026-11-04 | Stage 3   | Тип `SpecialPeriod` в плане не содержал явного поля принадлежности коттеджам, хотя текст плана говорит «Спец-периоды принадлежат конкретным коттеджам» | Нет                             | `RESOLVED` | добавлено `cottageIds` (DEC-014, CHG-006)                                                     |
| CL-022 | 2026-11-04 | Stage 3   | ESLint `no-control-regex` блокирует regex с control characters                                                                                         | Нет                             | `RESOLVED` | использован `codePointAt()` (DEC-015, CHG-007)                                                |
| CL-023 | 2026-11-04 | Stage 3   | ESLint `preserve-caught-error` требует сохранять исходную ошибку                                                                                       | Нет                             | `RESOLVED` | добавлен `cause` (DEC-016, CHG-008)                                                           |
| CL-024 | 2026-11-04 | Stage 3   | Нужно ли покрывать клиентский калькулятор unit-тестами в `node`-environment                                                                            | Нет                             | `RESOLVED` | поведение фиксируется через `lib/pricing` tests и isolation checks; component/e2e — Stage 4/6 |
| CL-025 | 2026-11-04 | Stage 3   | Нужно ли неверный JSON возвращать как `validation_error` или как отдельный `invalid_json`?                                                             | Нет                             | `RESOLVED` | DEC-020: отдельный `invalid_json`                                                             |
| CL-026 | 2026-11-04 | Stage 3   | Делать ли `/api/health` минимальным или с проверкой SQLite?                                                                                            | Нет                             | `RESOLVED` | DEC-021: внутренняя SQLite-проверка, внешний ответ без деталей                                |
| CL-027 | 2026-11-04 | Stage 3   | Блокируют ли dev-only `minimatch` advisories закрытие Stage 3 при чистом production audit?                                                             | Нет                             | `RESOLVED` | DEC-022: accepted dev-only risk                                                               |
| CL-028 | 2026-11-04 | Stage 3   | Нужны ли полноценные API e2e уже в Stage 3 без booking form UI?                                                                                        | Нет                             | `RESOLVED` | DEC-023: deferred to Stage 4/6                                                                |
| CL-029 | 2026-11-16 | Stage 6   | Текущий размер части изображений выше целевого лимита 500 KB                                                                                           | Нет для Stage 4; да для performance gate | `RESOLVED` | 239 runtime assets ≤500,000 B; gallery max side ≤1600px (EVID-041)                          |

---

## 16. Deviation register

| ID      | Дата       | Этап    | Описание отклонения                                                                                                                 | Критичность | Статус     | Решение                  |
| ------- | ---------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------- | ---------- | ------------------------ |
| DEV-001 | 2026-11-04 | Stage 3 | `no-control-regex`: заменён regex на `codePointAt()`                                                                                | Low         | `ACCEPTED` | DEC-015, CHG-007         |
| DEV-002 | 2026-11-04 | Stage 3 | `preserve-caught-error`: добавлен `cause`                                                                                           | Low         | `ACCEPTED` | DEC-016, CHG-008         |
| DEV-003 | 2026-11-04 | Stage 3 | `maskPhoneForLog`: лишний пробел                                                                                                    | Low         | `FIXED`    | DEC-017                  |
| DEV-004 | 2026-11-04 | Stage 3 | unused `formatDateDisplay`                                                                                                          | Low         | `FIXED`    | DEC-018                  |
| DEV-005 | 2026-11-04 | Stage 3 | `SpecialPeriod` дополнен `cottageIds`                                                                                               | Low         | `ACCEPTED` | DEC-014, CL-021, CHG-006 |
| DEV-006 | 2026-11-04 | Stage 3 | `.env.example` опечатка `86400000s`                                                                                                 | Low         | `FIXED`    | DEC-019                  |
| DEV-007 | 2026-11-04 | Stage 3 | В API добавлен error code `internal_error`, не перечисленный явно в базовой таблице HTTP-ответов как отдельный server-side fallback | Low         | `ACCEPTED` | DEC-020                  |

---

## 17. Change register

| ID      | Дата       | Основание                       | Изменение                                                                                                            | Статус        | Куда перенести                |
| ------- | ---------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------- |
| CHG-001 | 2026-10-21 | merge `v10.4 FINAL` + `v10.4.1` | Создан самодостаточный `v10.4.2 FINAL MERGED`                                                                        | `IMPLEMENTED` | master plan                   |
| CHG-002 | 2026-10-21 | Stage 2 closure                 | Процедура коммитов: атомарные коммиты по слоям                                                                       | `IMPLEMENTED` | master plan section 4         |
| CHG-003 | 2026-10-21 | Stage 2 lessons                 | Технические уроки fonts/ESLint/Vitest/Playwright/tsconfig                                                            | `IMPLEMENTED` | master plan appendices        |
| CHG-004 | 2026-10-21 | merged gap analysis             | Добавлены нормативные уточнения: bookingId, consent version, fingerprint serialization, middleware, components/forms | `IMPLEMENTED` | master plan appendix E        |
| CHG-005 | 2026-10-21 | control doc                     | Введён операционный документ `control.v10.4.2.1`                                                                     | `ACTIVE`      | repo docs                     |
| CHG-006 | 2026-11-04 | Stage 3 pricing/types           | В тип `SpecialPeriod` добавлено нормативное поле `cottageIds: string[]`                                              | `IMPLEMENTED` | master plan §7.6              |
| CHG-007 | 2026-11-04 | Stage 3 validation lesson       | Зафиксировать технический урок: `no-control-regex` обходится через `codePointAt()`                                   | `IMPLEMENTED` | master plan Appendix F        |
| CHG-008 | 2026-11-04 | Stage 3 email lesson            | Зафиксировать технический урок: `preserve-caught-error` требует `cause` при re-throw                                 | `IMPLEMENTED` | master plan Appendix F        |
| CHG-009 | 2026-11-16 | Stage 4/7 assets                | Runtime-ассеты переведены на GitHub `public/images/`; release включает их из `git archive`, без внешнего image pipeline | `IMPLEMENTED` | master plan §5.16, §13.4–13.6 |
| CHG-010 | 2026-11-16 | Stage 4 UI                      | Зафиксировать фактический статус главной/каталога, mobile header, alignments и load/tab animation behavior            | `IMPLEMENTED` | master plan §4.5, §5.9–5.12, §6.2 |
| CHG-011 | 2026-11-16 | Stage 6 images/Hero             | Оптимизировать все текущие assets до лимита; preload только активный Hero; записать measurements и остаточный LCP gap | `IMPLEMENTED` | master plan §5.15–5.16, §13.5, §15.7, §17 |

Текущий статус порога:

```txt
Pending CHG count: 0
Threshold for v10.4.3: not reached
```

Примечание:

- `DEC-020…023`, `CL-025…028`, `DEV-007`, `EVID-025…034` фиксируются как операционные решения и доказательства Этапа 3.
- Они не выпускают новую мажорную версию плана автоматически.
- При следующей синхронизации мастер-плана эти пункты могут быть перенесены в базовый документ как уточнения, если владелец плана решит закрепить их нормативно.

---

## 18. Evidence register

| ID       | Тип         | Артефакт / проверка                                                         | Этап    | Статус     | Источник                                                              |
| -------- | ----------- | --------------------------------------------------------------------------- | ------- | ---------- | --------------------------------------------------------------------- |
| EVID-001 | stack check | Block B compatibility check PASS                                            | Block B | `VERIFIED` | local check                                                           |
| EVID-002 | env         | Node.js `24.21.0`, Yarn `1.22.22`                                           | Block B | `VERIFIED` | `node -v`, `yarn -v`                                                  |
| EVID-003 | repo        | Только `yarn.lock`, `package-lock.json` отсутствует                         | Block B | `VERIFIED` | repo state                                                            |
| EVID-004 | audit       | Block B production audit: 0 vulnerabilities                                 | Block B | `VERIFIED` | `yarn audit --groups dependencies`                                    |
| EVID-005 | quality     | Stage 2 format / lint / type-check / build PASS                             | Stage 2 | `VERIFIED` | local gate                                                            |
| EVID-006 | test        | Stage 2 unit baseline PASS                                                  | Stage 2 | `VERIFIED` | `yarn test:run`                                                       |
| EVID-007 | e2e         | Stage 2 Playwright smoke PASS                                               | Stage 2 | `VERIFIED` | `yarn test:e2e`                                                       |
| EVID-008 | code        | Types and static data artifacts                                             | Stage 3 | `DONE`     | `types/index.ts`, `lib/data/*`                                        |
| EVID-009 | code/test   | Config, dates, phone, uuid artifacts and tests                              | Stage 3 | `VERIFIED` | `lib/config.ts`, `lib/dates.ts`, `lib/phone.ts`, `lib/uuid.ts`, tests |
| EVID-010 | code/test   | Pricing artifact and tests                                                  | Stage 3 | `VERIFIED` | `lib/pricing.ts`, `tests/unit/pricing.test.ts`                        |
| EVID-011 | code/test   | DB artifact and tests                                                       | Stage 3 | `VERIFIED` | `lib/db.ts`, `tests/unit/db.test.ts`                                  |
| EVID-012 | code/test   | Spam / antispam artifact and tests                                          | Stage 3 | `VERIFIED` | `lib/spam.ts`, `tests/unit/spam.test.ts`                              |
| EVID-013 | code/test   | Security, request-body, logger artifacts and tests                          | Stage 3 | `VERIFIED` | `lib/security.ts`, `lib/request-body.ts`, `lib/logger.ts`, tests      |
| EVID-014 | code/test   | Validation artifact and tests                                               | Stage 3 | `VERIFIED` | `lib/validation/booking.ts`, `tests/unit/validation-booking.test.ts`  |
| EVID-015 | code/test   | Email artifact and tests                                                    | Stage 3 | `VERIFIED` | `lib/email.ts`, `tests/unit/email.test.ts`                            |
| EVID-016 | code/test   | Booking validation contract tests                                           | Stage 3 | `VERIFIED` | `tests/unit/validation-booking.test.ts`                               |
| EVID-017 | quality     | Stage 3 packages 1–6 format / lint / type-check / build PASS                | Stage 3 | `VERIFIED` | local gate                                                            |
| EVID-018 | code        | Informational calculator artifact                                           | Stage 3 | `DONE`     | `components/widgets/CottageCalculator.tsx`                            |
| EVID-019 | test        | Stage 3 checkpoint unit baseline: 13 files / 124 tests                      | Stage 3 | `VERIFIED` | `yarn test:run`                                                       |
| EVID-020 | quality     | Stage 3 checkpoint quality gate                                             | Stage 3 | `VERIFIED` | format / lint / type-check / build                                    |
| EVID-021 | audit       | Stage 3 checkpoint production audit                                         | Stage 3 | `VERIFIED` | `yarn audit --groups dependencies`                                    |
| EVID-022 | repo        | Stage 3 checkpoint git status                                               | Stage 3 | `VERIFIED` | `git status --short`                                                  |
| EVID-023 | docs        | Historical Stage 3 revision `plan.10.4.2F-r1`, later merged into the canonical plan | Stage 3 | `DONE` | git history, master plan |
| EVID-024 | test/manual | Calculator isolation grep/manual checks                                     | Stage 3 | `VERIFIED` | code review, grep contracts                                           |
| EVID-025 | git         | `feat(stage-3): add booking API route`                                      | Stage 3 | `DONE`     | git                                                                   |
| EVID-026 | git         | `feat(stage-3): add health API route`                                       | Stage 3 | `DONE`     | git                                                                   |
| EVID-027 | git         | `test(stage-3): add API route contracts`                                    | Stage 3 | `DONE`     | git                                                                   |
| EVID-028 | test        | Unit gate: 15 files / 137 tests, ALL PASS                                   | Stage 3 | `VERIFIED` | `yarn test:run`                                                       |
| EVID-029 | quality     | format / lint / type-check / build PASS                                     | Stage 3 | `VERIFIED` | local gate                                                            |
| EVID-030 | e2e         | Baseline Playwright smoke PASS after Stage 3 API routes                     | Stage 3 | `VERIFIED` | `yarn test:e2e`                                                       |
| EVID-031 | audit       | `yarn audit --groups dependencies`: 0 vulnerabilities                       | Stage 3 | `VERIFIED` | `yarn audit`                                                          |
| EVID-032 | audit       | `yarn audit`: 5 moderate dev-only minimatch advisories accepted per DEC-022 | Stage 3 | `VERIFIED` | `yarn audit`                                                          |
| EVID-033 | repo        | `git status --short` clean after Stage 3 commits                            | Stage 3 | `VERIFIED` | git                                                                   |
| EVID-034 | docs        | Stage 3 closure retained in canonical master plan and control journal; r1 superseded | Stage 3 | `DONE` | docs commit |
| EVID-035 | assets      | 239 runtime image files (~36.23 MiB) in `public/images/`; archive delivery policy documented | Stage 4 | `VERIFIED` | Git tree, inventory |
| EVID-036 | code        | Home page and `/cottages` implemented with responsive UI, theme controls and current image assets | Stage 4 | `VERIFIED` | `app/page.tsx`, `app/cottages/page.tsx`, components |
| EVID-037 | e2e         | 8 Playwright checks including one selected Hero image request for all 4 theme/viewport variants | Stage 4/6 | `VERIFIED` | `yarn test:e2e` |
| EVID-038 | quality     | Format, lint, type-check, 138 unit tests, 8 E2E tests and production build pass after image/Hero changes | Stage 4/6 | `VERIFIED` | local gate |
| EVID-039 | docs        | Revision r1 merged into master plan; control journal reflects Stage 4 state and image delivery decision | Stage 4 | `VERIFIED` | docs |
| EVID-040 | git         | Four atomic Stage 4 commits recorded in §24.1 | Stage 4 | `VERIFIED` | git log |
| EVID-041 | assets      | All 239 files ≤500,000 B, gallery max side ≤1600px; 38 over-budget files reduced; inventory 36.23 MiB | Stage 6 | `VERIFIED` | image inventory, sharp metadata, `tests/unit/image-budget.test.ts` |
| EVID-042 | browser     | Production Hero downloads one selected AVIF per theme/viewport: 40,350–101,495 B; all below network budget | Stage 6 | `VERIFIED` | Playwright network capture, E2E |
| EVID-043 | performance | Simulated 4G LCP is 4.6–5.9s, fails ≤2.5s; seven font files total ~883 KiB dominate transfer | Stage 6 | `OPEN` | CDP network emulation |
| EVID-044 | quality     | Format, lint, type-check, 138 unit tests, 8 E2E tests and production build pass | Stage 6 | `VERIFIED` | local gate |
| EVID-045 | git         | Four atomic Stage 6 commits recorded in §24.2 | Stage 6 | `VERIFIED` | git log |
| EVID-046 | quality     | Stage 4 completion gate: format/lint/type/build, 20 unit files / 165 tests, serial E2E 34/34, full and production audit 0 | Stage 4 | `VERIFIED` | local gate 2026-12-18 |
| EVID-047 | code/test   | Booking API structured errors handled for all declared codes, including HTTP 5xx; malformed/network fallback safe | Stage 4 | `VERIFIED` | `components/widgets/BookingForm.tsx`, `tests/e2e/booking.integration.spec.ts` |
| EVID-048 | audit       | Approved dev-toolchain security updates; full audit and production audit now 0 advisories | Stage 4 | `VERIFIED` | `package.json`, `yarn.lock`, `yarn audit` |
| EVID-049 | repo        | Worktree has 72 modified/untracked entries; pre-existing WIP preserved, no broad staging/commit performed | Stage 4 | `OPEN` | `git status --short --untracked-files=all` |

---

## 19. Launch blocker register

| ID        | Блокер                                                        | Связанные CL/RISK  | Влияние         | Статус | Требуемое действие                      |
| --------- | ------------------------------------------------------------- | ------------------ | --------------- | ------ | --------------------------------------- |
| BLOCK-001 | Provisional prices are not final                              | CL-001, CL-006     | Business/legal  | `OPEN` | Получить финальные цены от заказчика    |
| BLOCK-002 | Deposit return conditions are not final                       | CL-002             | Legal/UX        | `OPEN` | Получить условия возврата залога        |
| BLOCK-003 | Deposits for chan/tent/SUP are not final                      | CL-003             | Business/legal  | `OPEN` | Уточнить залог для услуг                |
| BLOCK-004 | Legal consent text and operator details are missing           | CL-004             | Legal/privacy   | `OPEN` | Получить юридический текст и реквизиты  |
| BLOCK-005 | Real contacts, MAX, VK, review links, coordinates are missing | CL-005             | Business/UX     | `OPEN` | Получить реальные данные                |
| BLOCK-006 | Hero image rights/license are not fixed                       | CL-007             | Legal/marketing | `OPEN` | Зафиксировать права на изображения      |
| BLOCK-007 | Внешний image delivery process to `shared/images` не определён | CL-008             | Deploy          | `RESOLVED` | Runtime-ассеты версионируются в GitHub и входят в `git archive` (DEC-024) |
| BLOCK-008 | Email deliverability to Inbox is not verified                 | CL-013, RISK-601   | Lead loss       | `OPEN` | SPF/DKIM/DMARC, inbox tests             |
| BLOCK-009 | Production CSP/security headers are not finalized             | CL-011             | Security        | `OPEN` | Stage 6/7 hardening                     |
| BLOCK-010 | Rate limit behavior under NAT/shared IP is not tuned          | CL-012             | UX              | `OPEN` | Stage 7 monitoring/tuning               |
| BLOCK-011 | Legacy redirect coverage is not tested                        | RISK-019, TASK-325 | SEO             | `OPEN` | Stage 5 tests                           |
| BLOCK-012 | Booking form UI is not implemented                            | Stage 4            | Product         | `RESOLVED` | TASK-406/407/408/411 and EVID-046/047 |
| BLOCK-013 | Public launch content contains TODO placeholders              | Stage 8            | Business/legal  | `OPEN` | Replace placeholders before go-live     |

Публичный запуск запрещён, пока любой `BLOCK-*` имеет статус `OPEN`, если владелец проекта явно не примет риск.

---

## 20. Stage 3 deferred items

| Item                                    | Причина                                                        | Куда перенесено           | Evidence / решение        |
| --------------------------------------- | -------------------------------------------------------------- | ------------------------- | ------------------------- |
| Visual booking form UI                  | Stage 3 scope был API/data/calculator, не полный UI            | Stage 4                   | DEC-007, DEC-023          |
| Full API/form e2e                       | Нет visual формы для стабильного e2e                           | Stage 4/6                 | DEC-023, CL-028, TASK-326 |
| Legacy redirect final tests             | Нужны routing/middleware/Nginx behavior                        | Stage 5                   | TASK-325, RISK-019        |
| Live SMTP validation                    | Нужны prod credentials и inbox checks                          | Stage 7/8                 | RISK-003, CL-013          |
| Hero LCP on simulated 4G                  | Hero request budget passes, full LCP is 4.6–5.9s vs ≤2.5s       | Stage 6                   | RISK-503, EVID-043         |
| Remaining Stage 6 gates                 | Lighthouse/axe, headers, SMTP dry-run and redirects remain open | Stage 6                   | Stage 6 checklist         |
| Toolchain update for minimatch advisory | Не ломать accepted lint baseline внутри Stage 3/4 без approval | Separate toolchain change | DEC-022                   |

---

## 21. Stage 4 handoff notes

| Пункт                                                                      | Зачем                                                          | Ожидание                                                                                                                                                                                     |
| -------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/booking` стабилен и должен использоваться booking form UI            | Форма не должна дублировать серверную валидацию/антиспам/email | Stage 4 отправляет только поля, принимаемые `bookingSchema`, плюс `idempotencyKey`                                                                                                           |
| Форма не должна отправлять calculator snapshot                             | Сохранить архитектурный инвариант изоляции калькулятора        | Zod `.strict()` и API tests отклоняют неизвестные расчётные поля                                                                                                                             |
| Honeypot field должен оставаться скрытым от пользователей                  | Боты не должны понимать, что поле анти-спам                    | Бот получает fake success `ZG-REJECTED`, пользователь не видит поле                                                                                                                          |
| Клиент должен обрабатывать все API error codes                             | Корректный UX при разных сбоях                                 | UI различает `validation_error`, `duplicate_request`, `too_many_requests`, `email_send_failed`, `invalid_json`, `payload_too_large`, `unsupported_media_type`, `forbidden`, `internal_error` |
| `/api/health` доступен для deploy smoke checks                             | Ops-проверка без деталей                                       | Stage 7 использует endpoint для PM2/Nginx/uptime checks                                                                                                                                      |
| Dev-only minimatch advisories приняты                                      | Не ломать зафиксированный toolchain                            | Stage 4 не обновляет ESLint/typescript-eslint без отдельного approval                                                                                                                        |
| Полноценные API/form e2e добавляются, когда существует visual booking form | Stage 3 не имел UI формы                                       | Stage 4/6 добавляет e2e для формы, honeypot, validation errors, success/duplicate/too-many requests                                                                                          |
| Калькулятор можно встраивать в `/cottages` и страницы коттеджей            | Layout-контракт уже зафиксирован                               | Использовать `initialCottageId` и `variant` без изменения расчётной логики                                                                                                                   |
| Данные сайта уже в `lib/data/*`                                            | UI не должен хардкодить продукты                               | Страницы читают справочники                                                                                                                                                                  |
| Готовые runtime-изображения хранятся в GitHub `public/images/`              | Нет отдельной доставки и симлинков                             | `git archive` переносит их в каждый release; текущий inventory ≤500,000 B, новые ассеты сохраняют те же dimension/size caps                                                                    |
| Launch blockers остаются открытыми                                         | Публичный запуск ещё невозможен                                | Stage 8 должен закрыть BLOCK register                                                                                                                                                        |

---

## 22. Stage 4 progress and remaining plan

Stage 4 UI implementation and verification gate were run on `2026-12-18`. TASK-403…411 artifacts are present in the current worktree; full route and booking checks pass. Closure remains `IN_PROGRESS` until only the requested Stage 4 changes are committed separately and the pre-existing unrelated WIP is reconciled by its owner; no unrelated files were reset or committed.

| Package | Content | Status | Evidence |
| --- | --- | --- | --- |
| 1–2 | Home and `/cottages` catalog | DONE / VERIFIED | Earlier atomic history; EVID-036/037 |
| 3 | Cottage detail pages and gallery/calculator | IMPLEMENTED / VERIFIED | `app/cottages/[slug]/page.tsx`; E2E in `tests/e2e/smoke.spec.ts` |
| 4 | Services catalog/detail/gallery/CTA | IMPLEMENTED / VERIFIED | `app/services/*`; smoke E2E |
| 5 | Guest info, contacts, holiday prices, rules, privacy | IMPLEMENTED / VERIFIED | `app/{guest-info,contacts,holiday-prices,rules,privacy}/page.tsx`; smoke E2E |
| 6–7 | Booking UI/API integration and error handling | IMPLEMENTED / VERIFIED | `components/widgets/BookingForm.tsx`; integration E2E |
| 8 | Stage 4 quality gate | PASS on current worktree | 20 unit files / 165 tests; 34/34 serial E2E; format/lint/type-check/build; audits 0 |

| ID | Task | Status |
| --- | --- | --- |
| TASK-401 | Реализовать главную страницу | `DONE / VERIFIED` (EVID-036) |
| TASK-402 | Реализовать каталог коттеджей | `DONE / VERIFIED` (EVID-036) |
| TASK-403 | Реализовать страницы коттеджей | `DONE / VERIFIED` (`0373fb3`) |
| TASK-404 | Реализовать услуги и страницы услуг | `DONE / VERIFIED` (`0373fb3`) |
| TASK-405 | Реализовать инфостраницы | `DONE / VERIFIED` (`0373fb3`) |
| TASK-406 | Реализовать booking form (фактический путь `components/widgets/BookingForm.tsx`) | `DONE / VERIFIED` (`0373fb3`) |
| TASK-407 | Интегрировать форму с `/api/booking` | `DONE / VERIFIED` (`0373fb3`) |
| TASK-408 | Реализовать client-side handling всех API error codes | `DONE / VERIFIED` (`0373fb3`, `dae6ae5`); структурированные 4xx/5xx коды, включая `email_send_failed`, проверены; malformed/network fallback отдельно |
| TASK-409 | Реализовать 404/500 pages | `DONE / VERIFIED` (`0373fb3`; 404 E2E; 500 fallback verified by code review) |
| TASK-410 | Добавить Stage 4 E2E baseline для новых страниц | `DONE / VERIFIED` (`dae6ae5`; 34 E2E total) |
| TASK-411 | Добавить form/API E2E после появления visual формы | `DONE / VERIFIED` (`dae6ae5`; 6 integration tests) |

Примечание: 500 error boundary существует (`app/error.tsx`, `app/global-error.tsx`); автоматизированный runtime-trigger для серверной 500-страницы в этом прогоне не добавлялся, поэтому Stage 4 500 evidence — проверка реализации, не runtime E2E.

---

## 23. Current operational summary

```txt
Stage 3: DONE / VERIFIED
Stage 4: IN_PROGRESS (TASK-401/411 implementation verified; implementation, tests, security fixes committed; docs commit and clean worktree closure pending)
Ready for Stage 4: YES (implementation and quality gate complete)
Production readiness: NOT READY
Public launch readiness: NOT READY
Blocking issues for Stage 4: reconcile preserved user WIP, complete docs commit, then confirm clean status
Blocking issues for public launch: YES
Pending CHG count: 0
Threshold for v10.4.3: not reached
Current focus: preserve unrelated WIP, reconcile worktree, and record final clean-tree/docs closure
```

---

## 24. Commit record for Stage 3 closure

Ожидаемая/фактическая серия коммитов Этапа 3:

```txt
feat(stage-3): add domain types and static data
feat(stage-3): add server utilities
feat(stage-3): add sqlite antispam and idempotency
feat(stage-3): add security request logger and email primitives
feat(stage-3): add booking validation schema
feat(stage-3): add informational cottage calculator
feat(stage-3): add booking API route
feat(stage-3): add health API route
test(stage-3): add API route contracts
docs(stage-3): record Stage 3 gate closure and accepted audit risk
```

Примечание:

- Точные сообщения ранних коммитов могут отличаться, если они уже были сделаны иначе.
- Для evidence важны фактические git-коммиты и пройденные gate-проверки.
- Последний docs-коммит закрывает операционный контур Этапа 3.

### 24.1 Stage 4 atomic commit record

Ветка: `kodik/stage-4-ui-control`.

| Слой | Commit message |
| --- | --- |
| Runtime-ассеты (ранее) | `feat(stage-4): add git-tracked runtime image assets` |
| Home + catalog (ранее) | `feat(stage-4): implement homepage and cottages catalog` |
| E2E home/catalog (ранее) | `test(stage-4): cover homepage and cottages interactions` |
| Документация (ранее) | `docs(stage-4): merge plan revision and update control journal` |
| Остальные страницы + booking UI | `0373fb3 feat(stage-4): implement remaining pages and booking UI` |
| Booking/page tests | `dae6ae5 test(stage-4): cover page and booking flows` |
| Approved dev dependency security fix | `e6db9c4 fix(stage-4): resolve dev dependency audit advisories` |
| Обновление плана и контрольного журнала | pending clean-tree reconciliation

Коммиты создаются по отдельным слоям; финальные сообщения и порядок проверяются в `git log`.

Реализационные, тестовые и разрешённые security изменения Stage 4 зафиксированы раздельными commits, отражёнными выше. До создания docs-коммита и финального `DONE / VERIFIED` требуется reconciliation сохранившихся сторонних worktree изменений; их не сбрасывать и не коммитить как Stage 4.

### 24.2 Stage 4 completion worktree gate (2026-12-18)

| Проверка | Результат |
| --- | --- |
| Node / Yarn | `v24.21.0` / `1.22.22` |
| `yarn install --frozen-lockfile` | PASS |
| `yarn format:check` | PASS |
| `yarn lint` | PASS |
| `yarn type-check` | PASS |
| `yarn test:run` | PASS — 20 files / 165 tests |
| `yarn build` | PASS — App Router routes built |
| `yarn test:e2e --workers=1` | PASS — 34/34 |
| `yarn audit` | PASS — 0 vulnerabilities after approved dev dependency security fix |
| `yarn audit --groups dependencies` | PASS — 0 vulnerabilities |
| `git diff --check` | PASS |
| `git status --short` | NOT CLEAN — user WIP remains after scoped commits; preserved, not reset or committed wholesale |

Полный audit изначально показал 18 dev-tree advisories; по отдельному согласованию пользователя обновлены `vite` и resolutions для `cross-spawn`, `minimatch`, `semver`. Повторные full и production audits оба дают ноль. Отдельные implementation/test/security commits созданы и записаны в §24.1. Этап остаётся `IN_PROGRESS` до reconciliation пользовательского WIP, docs-коммита и clean-tree closure; `DONE / VERIFIED` не заявляется.

### 24.3 Stage 6 image/Hero budget commit record

Ветка: `kodik/stage-6-image-budget`.

| Слой | Commit message |
| --- | --- |
| Оптимизированные изображения | `perf(stage-6): optimize runtime images to size budget` |
| Hero preload/priority | `perf(stage-6): preload selected hero variant` |
| E2E сетевого budget | `test(stage-6): guard hero image requests` |
| Stage 6 отчёт и журнал | `docs(stage-6): record image and hero budget results` |

---

## 25. Final Stage 3 verdict

Этап 3 считается завершённым, потому что:

1. Все пакеты 1–9 выполнены.
2. API `/api/booking` реализован как композиция протестированных примитивов.
3. API `/api/health` реализован и не раскрывает внутренние детали.
4. Калькулятор изолирован от формы/API/email.
5. Zod strict защищает API от calculator snapshot.
6. Antispam / idempotency / duplicate / honeypot контракты покрыты тестами.
7. Email контракт соответствует плану.
8. Unit baseline расширен до 15 файлов / 137 тестов и проходит полностью.
9. Build, lint, type-check, format проходят.
10. E2E baseline не сломан.
11. Production dependency audit чистый.
12. Overall audit dev-only risk принят и задокументирован.
13. Git status чистый после коммитов.
14. Ревизия плана и журнал контроля обновлены.

Итог:

```txt
Stage 3: DONE / VERIFIED
Stage 4: IN_PROGRESS
Ready for Stage 4: YES (stage started)
```

Конец журнала контроля этапов `control.v10.4.2.2-r1`.
````
