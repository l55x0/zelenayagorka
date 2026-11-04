---
# ЖУРНАЛ КОНТРОЛЯ ЭТАПОВ РЕАЛИЗАЦИИ

## Проект: «Зелёная Горка» — информационный сайт V1

### Версия документа: `control.v10.4.2.2-r1`

### Дата фиксации: `2026-11-04`

### Нормативный план: `v10.4.2 FINAL MERGED`

### Предыдущая версия: `control.v10.4.2.1` (2026-10-21)

### Статус: ACTIVE / OPERATIONAL CONTROL DOCUMENT
---

## 0. Назначение документа

Настоящий документ — это **операционный контрольный слой** над мастер-планом `v10.4.2 FINAL MERGED`.

Он нужен для:

1. контроля прохождения этапов реализации;
2. фиксации входных и выходных критериев каждого этапа;
3. записи уточнений, найденных до, во время и после реализации;
4. фиксации решений, меняющих или уточняющих план;
5. регистрации отклонений от плана;
6. хранения доказательств приёмки: коммиты, отчёты, тесты, логи, артефакты;
7. управления рисками и launch blockers;
8. подготовки controlled handoff между этапами;
9. предотвращения «тихого дрейфа» архитектуры, UI, данных, API, email и SEO.

Важно:

> **`v10.4.2 FINAL MERGED` — нормативный источник правды по продукту, архитектуре, UI, данным, API, email, SEO и инфраструктуре.**
>
> **Настоящий документ — оперативный источник правды по статусу, решениям, уточнениям, отклонениям и приёмке.**

Если в коде, тестах, конфиге или UX появляется решение, которое не описано в мастер-плане, оно должно быть сначала зафиксировано здесь как `DEC`, `CL`, `CHG` или `DEV`, а уже затем реализовано или исправлено.

---

## 0.1. Примечание ревизии `r1`

Ревизия `control.v10.4.2.2-r1` исправляет пять расхождений базовой `r0`-версии этой ревизии:

| #   | Исправление                                                                                                                                                                               |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Число unit-тестов приведено к факту: `spam` = 20, `validation-booking` = 35, итого **124 / 13 файлов** (подтверждено прогоном `89 passed` до validation).                                 |
| 2   | `CHK-350…355` возвращены блоку **security** согласно `control.v10.4.2.1`; антиспам/fingerprint переведены в свободный диапазон `CHK-340…349`. Соблюдено правило «ID не переиспользуются». |
| 3   | Восстановлены глобальные `RISK-018`, `RISK-019`, `RISK-020` в реестре §11.                                                                                                                |
| 4   | Статусы `DEC-017…019` исправлены с недопустимого `FIXED` на `VERIFIED`; фиксы остаются в `DEV-003/004/006` со статусом `FIXED`.                                                           |
| 5   | Убрано выдуманное имя коммита Пакета 9; формулировка заменена на «финальный gate (e2e + audit)».                                                                                          |

---

## 1. Правила работы с документом

### 1.1. Иерархия документов

Приоритет источников:

1. `v10.4.2 FINAL MERGED` — основной нормативный план.
2. Настоящий `control.v10.4.2.2-r1` — операционный контроль.
3. Фактическое состояние репозитория, коммиты, тесты, CI/CD, deploy-артефакты.
4. Старые версии планов: только как исторический контекст.

Правило конфликта:

- если мастер-план и код расходятся — код не считается правильным автоматически;
- сначала фиксируется `DEV` или `CL`;
- затем принимается решение: исправить код или оформить изменение плана через `CHG`.

### 1.2. Что фиксируется в мастер-плане, а что — в журнале контроля

#### В мастер-план фиксируется:

- продуктовые решения;
- архитектурные инварианты;
- UI-спецификации;
- правила калькулятора;
- контракт формы и API;
- контракт письма;
- SEO и редиректы;
- инфраструктура и деплой;
- приёмочные критерии;
- нормативные данные, если они стали постоянными.

#### В журнал контроля фиксируется:

- статус этапа;
- входные/выходные gate;
- найденные уточнения;
- временные решения;
- отклонения;
- риски;
- доказательства выполнения;
- коммиты и артефакты;
- изменения, ожидающие переноса в мастер-план;
- launch blockers;
- go/no-go по этапам и запуску.

### 1.3. Идентификаторы записей

Все важные записи должны иметь ID.

| Префикс | Тип записи      | Назначение                                  |
| ------- | --------------- | ------------------------------------------- |
| `STAGE` | этап            | контроль этапа                              |
| `CHK`   | чек-лист        | проверка входа/выхода                       |
| `DEC`   | решение         | принятое управленческое/техническое решение |
| `CL`    | уточнение       | вопрос, недоопределённость, новое знание    |
| `CHG`   | изменение плана | постоянное изменение нормативного плана     |
| `DEV`   | отклонение      | код/процесс отклоняется от плана            |
| `RISK`  | риск            | потенциальная проблема                      |
| `BLOCK` | блокировка      | то, что мешает продолжить или запустить     |
| `EVID`  | доказательство  | коммит, отчёт, лог, скрин, тест, артефакт   |
| `TASK`  | задача          | рабочая единица внутри этапа                |

Формат ID:

```text
DEC-001
CL-014
DEV-003
EVID-021
```

ID не переиспользуются. Записи не удаляются, только меняют статус.

> **Правило неповторяемости CHK (закреплено ревизией r1):** диапазоны `CHK-350…355` (security) и `CHK-440…447` (gate) зарезервированы согласно `control.v10.4.2.1` и не могут быть заняты иными проверками. Новые проверки Этапа 3 размещаются в свободных диапазонах `CHK-320…349`, `CHK-360…439`.

### 1.4. Статусы записей

**Этапов:**

| Статус      | Значение                           |
| ----------- | ---------------------------------- |
| DONE        | этап завершён                      |
| VERIFIED    | этап завершён и проверен           |
| NEXT        | следующий этап                     |
| IN_PROGRESS | этап начат                         |
| PENDING     | этап ещё не начат                  |
| BLOCKED     | этап заблокирован                  |
| PARTIAL     | часть выполнена, остаток перенесён |

**CHK:**

| Статус      | Значение      |
| ----------- | ------------- |
| OPEN        | не сделано    |
| IN_PROGRESS | делается      |
| DONE        | сделано       |
| VERIFIED    | проверено     |
| N/A         | не применимо  |
| BLOCKED     | заблокировано |

**CL, DEC, CHG:**

| Статус      | Значение                     |
| ----------- | ---------------------------- |
| PROPOSED    | предложено, не утверждено    |
| APPROVED    | утверждено                   |
| REJECTED    | отклонено                    |
| IMPLEMENTED | реализовано                  |
| VERIFIED    | проверено                    |
| DEFERRED    | отложено                     |
| SUPERSEDED  | заменено более новой записью |

**DEV:**

| Статус               | Значение                       |
| -------------------- | ------------------------------ |
| DETECTED             | обнаружено                     |
| TRIAGED              | рассмотрено                    |
| ACCEPTED             | принято как допустимое         |
| FIX_REQUIRED         | требует исправления            |
| FIXED                | исправлено                     |
| PLAN_UPDATE_REQUIRED | требует изменения мастер-плана |

---

## 2. Текущий контрольный срез на `2026-11-04`

### 2.1. Общий статус проекта

| Параметр                          | Значение                                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Нормативный план                  | v10.4.2 FINAL MERGED                                                                                                                                   |
| Контрольный документ              | control.v10.4.2.2-r1                                                                                                                                   |
| Текущий этап                      | **Этап 3 — IN_PROGRESS**                                                                                                                               |
| Stage 2                           | DONE / VERIFIED                                                                                                                                        |
| Block B                           | DONE / PASS                                                                                                                                            |
| Ready for Stage 3                 | YES                                                                                                                                                    |
| Stage 3 progress                  | **Пакеты 1–6 закрыты (types, data, utils, sqlite, security, email, validation, calculator). Остались пакеты 7–9: API routes, health, финальный gate.** |
| Blocking issues for Stage 3       | NONE                                                                                                                                                   |
| Blocking issues for public launch | YES, см. BLOCK register                                                                                                                                |
| Production readiness              | NOT READY                                                                                                                                              |
| Current focus                     | booking API route, health API route, финальный gate Этапа 3                                                                                            |

### 2.2. Прогресс Этапа 3 по пакетам

| Пакет                                    | Коммит / артефакт                                                      | Статус      |
| ---------------------------------------- | ---------------------------------------------------------------------- | ----------- |
| 1. Типы и данные                         | `feat(stage-3): add core domain types and static data`                 | DONE        |
| 2. Config, dates, phone, pricing, uuid   | `feat(stage-3): add config, dates, phone, pricing, uuid utilities`     | DONE        |
| 2B. Unit-тесты core utilities            | `test(stage-3): add unit contracts for core utilities`                 | DONE        |
| 3. SQLite, антиспам, идемпотентность     | `feat(stage-3): add sqlite antispam and idempotency layer`             | DONE        |
| 3B. Unit-тесты SQLite/антиспам           | `test(stage-3): add sqlite antispam contracts`                         | DONE        |
| 4. Security, request-body, logger, email | `feat(stage-3): add security, request-body, logger, email transport`   | DONE        |
| 4-fix. Phone mask format                 | `fix(stage-3): correct phone mask format in logger`                    | DONE        |
| 4B. Unit-тесты security/email/logger     | `test(stage-3): add security, request-body, logger, email contracts`   | DONE        |
| 5. Booking validation schema             | `feat(stage-3): add booking validation schema`                         | DONE        |
| 5B. Unit-тесты validation                | `test(stage-3): add booking validation contracts`                      | DONE        |
| 6. Informational cottage calculator      | `feat(stage-3): add informational cottage calculator`                  | DONE        |
| 7. Booking API route                     | `feat(stage-3): add booking API route`                                 | **PENDING** |
| 8. Health API route                      | `feat(stage-3): add health API route`                                  | **PENDING** |
| 9. Финальный gate                        | прогон `yarn test:e2e` + `yarn audit` (отдельного feature-коммита нет) | **PENDING** |

### 2.3. Сводка unit-тестов на `2026-11-04` (после Пакета 6)

```
Test Files  13 passed (13)
Tests       124 passed (124)
```

| Файл                                  | Тестов  | Статус       |
| ------------------------------------- | ------- | ------------ |
| tests/unit/cn.test.ts                 | 3       | PASS         |
| tests/unit/config.test.ts             | 5       | PASS         |
| tests/unit/dates.test.ts              | 10      | PASS         |
| tests/unit/phone.test.ts              | 3       | PASS         |
| tests/unit/pricing.test.ts            | 10      | PASS         |
| tests/unit/uuid.test.ts               | 3       | PASS         |
| tests/unit/db.test.ts                 | 4       | PASS         |
| tests/unit/spam.test.ts               | 20      | PASS         |
| tests/unit/security.test.ts           | 8       | PASS         |
| tests/unit/request-body.test.ts       | 9       | PASS         |
| tests/unit/logger.test.ts             | 5       | PASS         |
| tests/unit/email.test.ts              | 9       | PASS         |
| tests/unit/validation-booking.test.ts | 35      | PASS         |
| **Итого**                             | **124** | **ALL PASS** |

> Контрольная точка: прогон после Пакета 4B дал `89 passed` (без validation). Добавление `validation-booking` (35) даёт `89 + 35 = 124`. Число подтверждено фактическим выводом `yarn test:run`.

---

## 3. Gate команды

### 3.1. Базовый gate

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

```
node -v => v24.21.0
yarn -v => 1.22.22
все проверки => PASS
production audit => 0 vulnerabilities
git status => working tree clean
```

### 3.2. Дополнительно для этапов с API/email/антиспамом

```bash
EMAIL_DRY_RUN=true yarn test:run
```

и ручная/автоматическая проверка dry-run письма.

### 3.3. Статус gate на `2026-11-04`

| Проверка                         | Статус                                    |
| -------------------------------- | ----------------------------------------- |
| node -v                          | VERIFIED (v24.21.0)                       |
| yarn -v                          | VERIFIED (1.22.22)                        |
| yarn.lock единственный lockfile  | VERIFIED                                  |
| package-lock.json отсутствует    | VERIFIED                                  |
| yarn format:check                | PASS                                      |
| yarn lint                        | PASS                                      |
| yarn type-check                  | PASS                                      |
| yarn test:run                    | PASS (124 tests, 13 files)                |
| yarn build                       | PASS                                      |
| yarn test:e2e                    | PENDING (нужно прогнать после API routes) |
| yarn audit --groups dependencies | PENDING (на финальном gate)               |
| yarn audit                       | PENDING                                   |
| git status --short               | CLEAN (после коммитов пакетов 1–6)        |

---

## 4. Этап 2 — Closure record

### 4.1. Статус

Stage 2: **DONE / VERIFIED**

Ready for Stage 3: **YES**

### 4.2. Deliverables

- Новый проект Next.js 16 + React 19 + TypeScript 5.9 + Tailwind 4
- Layout: Header, Footer, MobileSheet, SkipLink
- Тема: light/dark, inline script без FOUC
- Шрифты: self-hosted Montserrat + Inter, без subsets
- Токены: палитра, типографика, spacing, radii, shadows
- UI-kit: Button, Input, Select, Checkbox, Card, SectionTitle, Badge, Tabs, Dialog
- Логотип: LogoMonogram, LogoWordmark
- Данные: site.ts, navigation.ts
- Утилита: cn.ts
- Unit-тест: cn.test.ts
- E2E smoke: theme, sheet, baseline
- Production audit: 0 vulnerabilities
- Атомарная серия коммитов `stage-2`

### 4.3. Decisions

| ID      | Описание                                         | Статус      |
| ------- | ------------------------------------------------ | ----------- |
| DEC-001 | Атомарные коммиты по слоям                       | IMPLEMENTED |
| DEC-002 | Не использовать `eslint-config-next@16` напрямую | IMPLEMENTED |
| DEC-003 | `next/font/local` не принимает `subsets`         | IMPLEMENTED |
| DEC-004 | Использовать `vitest.config.mts`                 | IMPLEMENTED |
| DEC-005 | `allowedDevOrigins` для Playwright/e2e           | IMPLEMENTED |
| DEC-006 | Build-изменения `tsconfig.json` как канон        | IMPLEMENTED |

### 4.4. Evidence

| ID       | Тип         | Описание                                               | Статус   |
| -------- | ----------- | ------------------------------------------------------ | -------- |
| EVID-001 | artifact    | block-b-report-20261020-132837.md                      | DONE     |
| EVID-002 | git history | атомарная серия коммитов stage-2                       | DONE     |
| EVID-003 | plan        | v10.4.2 FINAL MERGED                                   | ACTIVE   |
| EVID-004 | control     | control.v10.4.2.1 → control.v10.4.2.2-r1               | ACTIVE   |
| EVID-005 | repo state  | Stage 2 baseline: layout, theme, fonts, tokens, UI-kit | VERIFIED |
| EVID-006 | test        | Stage 2 unit/e2e baseline PASS                         | VERIFIED |
| EVID-007 | audit       | production audit 0 vulnerabilities                     | VERIFIED |

### 4.5. Handoff в Stage 3

Передать в Stage 3:

- использовать тот же стек и конфиги;
- не ломать Stage 2 baseline;
- сохранять атомарные коммиты;
- перед e2e останавливать ручной `yarn dev`;
- не использовать `subsets` в local fonts;
- не возвращать `eslint-config-next` без отдельного compatibility check;
- все новые domain-модели выносить в `types/index.ts` и `lib/data/*`;
- все расчёты держать изолированно от API/email.

---

## 5. Этап 3 — Данные, калькулятор, форма/API, антиспам, email, unit contracts

### 5.1. Название

Этап 3. Данные, калькулятор, форма/API, антиспам, email, unit contracts.

### 5.2. Цель этапа

Реализовать продуктивное ядро V1 без полноценного UI всех страниц:

- справочники данных;
- типы;
- утилиты дат, телефона, цен, UUID;
- SQLite антиспам;
- идемпотентность и duplicate protection;
- security helpers;
- email transport и шаблон письма;
- Zod-валидацию формы;
- информационный калькулятор;
- API `/api/booking`;
- API `/api/health`;
- unit-тесты контрактов.

### 5.3. Entry Criteria

| ID      | Критерий                                    | Статус                           |
| ------- | ------------------------------------------- | -------------------------------- |
| CHK-301 | Stage 2 закрыт как DONE / VERIFIED          | VERIFIED                         |
| CHK-302 | Node.js 24.21.0                             | VERIFIED                         |
| CHK-303 | Yarn 1.22.22                                | VERIFIED                         |
| CHK-304 | yarn.lock единственный lockfile             | VERIFIED                         |
| CHK-305 | baseline dependencies соответствуют v10.4.2 | VERIFIED                         |
| CHK-306 | ESLint flat config workaround активен       | VERIFIED                         |
| CHK-307 | inline theme script работает                | VERIFIED                         |
| CHK-308 | self-hosted fonts работают без subsets      | VERIFIED                         |
| CHK-309 | unit baseline зелёный                       | VERIFIED                         |
| CHK-310 | e2e baseline зелёный                        | VERIFIED                         |
| CHK-311 | production audit 0 vulnerabilities          | VERIFIED                         |
| CHK-312 | Нет активных BLOCK High/Critical            | VERIFIED                         |
| CHK-313 | Стартовый коммит зафиксирован               | VERIFIED (`ab311bb` / `0271db1`) |

**Entry Criteria: ALL PASS**

### 5.4. Delivered (на `2026-11-04`)

#### 5.4.1. Типы и данные (Пакет 1)

| Файл                           | Назначение                                                                                                                                                    | Статус |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `types/index.ts`               | Доменные типы: Cottage, Service, SpecialPeriod, BookingRequest, CalculatorInput/Result, LegacyRedirect, ValidationFieldError, BookingResponse, HealthResponse | DONE   |
| `lib/data/cottages.ts`         | 4 коттеджа, цены, залоги, helper-функции                                                                                                                      | DONE   |
| `lib/data/services.ts`         | 6 услуг, SUP без публичной цены, `additionalServicesId`                                                                                                       | DONE   |
| `lib/data/holiday-prices.ts`   | SpecialPeriod с `cottageIds`, mock-периоды, `getEffectiveSpecialPeriods()`                                                                                    | DONE   |
| `lib/data/faq.ts`              | FAQ items с TODO                                                                                                                                              | DONE   |
| `lib/data/tips.ts`             | Tips с TODO                                                                                                                                                   | DONE   |
| `lib/data/payment-methods.ts`  | Payment methods с TODO                                                                                                                                        | DONE   |
| `lib/data/rules.ts`            | Rule sections с TODO                                                                                                                                          | DONE   |
| `lib/data/ratings.ts`          | Rating links из site.ts                                                                                                                                       | DONE   |
| `lib/data/legacy-redirects.ts` | 37 URL + catch-all, `isLegacyRedirectSourceUnique()`                                                                                                          | DONE   |

#### 5.4.2. Core utilities (Пакет 2)

| Файл             | Назначение                                                                                                   | Статус |
| ---------------- | ------------------------------------------------------------------------------------------------------------ | ------ |
| `.env.example`   | Исправлена опечатка `86400000s` → `86400000`                                                                 | DONE   |
| `lib/config.ts`  | Env parsing, contract validation, `assertBookingRuntimeConfig()`                                             | DONE   |
| `lib/dates.ts`   | Asia/Yekaterinburg, parseDateISO, getNights, isWeekendNight, isCheckInAllowed, forEachNight                  | DONE   |
| `lib/phone.ts`   | normalizeRussianPhone, isValidRussianPhone                                                                   | DONE   |
| `lib/pricing.ts` | calculatePreliminaryPrice: multi-cottage, weekday/weekend, discount, prepay, deposit, special period warning | DONE   |
| `lib/uuid.ts`    | generateUuid, isValidUuid, generateBookingId (ZG-YYMMDD-XXXXXX), HONEYPOT_BOOKING_ID                         | DONE   |

#### 5.4.3. SQLite антиспам (Пакет 3)

| Файл          | Назначение                                                                                                                                                                 | Статус |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `lib/db.ts`   | createDatabase, getDatabase, closeDatabase, WAL, busy_timeout, foreign_keys, schema                                                                                        | DONE   |
| `lib/spam.ts` | Canonical fingerprint, HMAC-SHA256, acquireAntispamLocks, markAntispamSuccess, releaseAntispamPending, cleanupExpiredAntispam, runInImmediateTransaction, isHoneypotFilled | DONE   |

#### 5.4.4. Security, request-body, logger, email (Пакет 4)

| Файл                  | Назначение                                                                                                           | Статус |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | ------ |
| `lib/security.ts`     | verifyOriginHeaders, verifyOrigin: Sec-Fetch-Site → Origin → Referer → block                                         | DONE   |
| `lib/request-body.ts` | isApplicationJson, readJsonBody: 64 KB limit, invalid JSON, empty body                                               | DONE   |
| `lib/logger.ts`       | maskPhoneForLog, safe logger with PII redaction, event/context sanitization                                          | DONE   |
| `lib/email.ts`        | escapeHtml, buildBookingEmailMessage, sendBookingEmail: dry-run, SMTP timeout, no calculator fields, consent version | DONE   |

#### 5.4.5. Booking validation (Пакет 5)

| Файл                        | Назначение                                                                                                                          | Статус |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `lib/validation/booking.ts` | bookingSchema (Zod 4 `.strict()`), validateBookingRequest: normalization, hard validation, honeypot detection, no calculator fields | DONE   |

#### 5.4.6. Informational calculator (Пакет 6)

| Файл                                       | Назначение                                                                                                                                                         | Статус |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| `components/widgets/CottageCalculator.tsx` | Client-компонент: multi-cottage selection, dates, birthday, result with aria-live, special period warning, disclaimer, layout-контракт (initialCottageId, variant) | DONE   |

#### 5.4.7. Unit-тесты

| Файл                                    | Тестов  | Статус       |
| --------------------------------------- | ------- | ------------ |
| `tests/unit/config.test.ts`             | 5       | DONE         |
| `tests/unit/dates.test.ts`              | 10      | DONE         |
| `tests/unit/phone.test.ts`              | 3       | DONE         |
| `tests/unit/pricing.test.ts`            | 10      | DONE         |
| `tests/unit/uuid.test.ts`               | 3       | DONE         |
| `tests/unit/db.test.ts`                 | 4       | DONE         |
| `tests/unit/spam.test.ts`               | 20      | DONE         |
| `tests/unit/security.test.ts`           | 8       | DONE         |
| `tests/unit/request-body.test.ts`       | 9       | DONE         |
| `tests/unit/logger.test.ts`             | 5       | DONE         |
| `tests/unit/email.test.ts`              | 9       | DONE         |
| `tests/unit/validation-booking.test.ts` | 35      | DONE         |
| **Итого**                               | **124** | **ALL PASS** |

### 5.5. Deferred (осталось на Этапе 3)

| Пакет                     | Файлы                      | Статус  |
| ------------------------- | -------------------------- | ------- |
| 7. Booking API route      | `app/api/booking/route.ts` | PENDING |
| 8. Health API route       | `app/api/health/route.ts`  | PENDING |
| 9. Финальные тесты и gate | e2e, audit, полный gate    | PENDING |

> Примечание: `CottageCalculator.tsx` — client-компонент; unit-покрытие в `node`-environment для него не предусмотрено. Его поведение фиксируется через чистые функции `lib/pricing` (10 тестов) и isolation-checks (grep). Полноценные компонентные/e2e-тесты калькулятора — зона Этапа 4/6.

### 5.6. CHK статусы Этапа 3

> Нумерация приведена в соответствие с правилом неповторяемости (см. §0.1, §1.3). `CHK-350…355` закреплены за security, как в `control.v10.4.2.1`.

#### Данные и типы

| ID      | Критерий                                                 | Статус         |
| ------- | -------------------------------------------------------- | -------------- |
| CHK-320 | Данные коттеджей добавлены/соответствуют плану           | DONE           |
| CHK-321 | Данные услуг добавлены/соответствуют плану               | DONE           |
| CHK-322 | Спец-периоды имеют mock policy (`isMock`, dev/test only) | DONE           |
| CHK-323 | Типы строгие, без `any` в публичных контрактах           | DONE           |
| CHK-324 | Legacy redirects покрывают 37 URL + catch-all последним  | DONE           |
| CHK-325 | `SpecialPeriod` включает `cottageIds`                    | DONE (DEC-014) |

#### Утилиты

| ID      | Критерий                                                                                                                                    | Статус |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| CHK-330 | Даты через Asia/Yekaterinburg, без хардкода UTC+5                                                                                           | DONE   |
| CHK-331 | Телефон нормализуется корректно (+7/8/7/city)                                                                                               | DONE   |
| CHK-332 | Формулы калькулятора покрыты тестами                                                                                                        | DONE   |
| CHK-333 | Config contracts: SMTP_TOTAL < PENDING_STALE, DUPLICATE_PENDING ≤ PENDING_STALE, DUPLICATE > DUPLICATE_PENDING, IDEMPOTENCY > PENDING_STALE | DONE   |
| CHK-334 | `bookingId` формат `ZG-YYMMDD-XXXXXX` по Екатеринбургу                                                                                      | DONE   |
| CHK-335 | `HONEYPOT_BOOKING_ID = "ZG-REJECTED"`                                                                                                       | DONE   |
| CHK-336 | UUID генерация через Web Crypto                                                                                                             | DONE   |

#### SQLite / антиспам / fingerprint

| ID      | Критерий                                                                       | Статус                                                                                                                                                                               |
| ------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CHK-340 | SQLite: WAL, busy_timeout=5000, foreign_keys=ON                                | DONE                                                                                                                                                                                 |
| CHK-341 | SQLite: schema idempotency + duplicates                                        | DONE                                                                                                                                                                                 |
| CHK-342 | SQLite: parent directory creation для file-backed                              | DONE                                                                                                                                                                                 |
| CHK-343 | Idempotency: pending → success → replay                                        | DONE                                                                                                                                                                                 |
| CHK-344 | Duplicate: pending → success → TTL rotation                                    | DONE                                                                                                                                                                                 |
| CHK-345 | Stale pending перезахватывается после PENDING_STALE_MS                         | DONE                                                                                                                                                                                 |
| CHK-346 | Error cleanup удаляет только pending lock текущего idempotencyKey + acquiredAt | DONE                                                                                                                                                                                 |
| CHK-347 | ROLLBACK не оставляет ложный pending; BEGIN IMMEDIATE атомарность              | DONE                                                                                                                                                                                 |
| CHK-348 | Honeypot не пишет в SQLite; cleanup expired на каждый запрос                   | DONE                                                                                                                                                                                 |
| CHK-349 | Canonical fingerprint: `                                                       | `-payload, HMAC-SHA256; ВКЛЮЧАЕТ phone/objectIds/checkIn/checkOut/guests/birthday/fullName/email; НЕ ВКЛЮЧАЕТ comment/idempotencyKey/consentVersion/calculator; SQLite не хранит PII | DONE |

#### Security (номера сохранены согласно control.v10.4.2.1)

| ID      | Критерий                                                                      | Статус |
| ------- | ----------------------------------------------------------------------------- | ------ |
| CHK-350 | verifyOrigin: Sec-Fetch-Site → Origin → Referer → block                       | DONE   |
| CHK-351 | Sec-Fetch-Site, Origin, Referer fallback покрыты тестами                      | DONE   |
| CHK-352 | Отсутствие заголовков → block; same-origin OK, evil domain FAIL               | DONE   |
| CHK-353 | Body limit 64 KB; invalid JSON → 400, non-JSON content-type → 415             | DONE   |
| CHK-354 | Logger masks PII: телефон `+7 999 ***-**-67`, ФИО/email/comment не логируются | DONE   |
| CHK-355 | Запрет `console.log(req.body)` (logger не имеет такого метода)                | DONE   |

#### Email

| ID      | Критерий                                                                                    | Статус                                          |
| ------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| CHK-360 | Nodemailer transport конфигурируется из env                                                 | DONE                                            |
| CHK-361 | SMTP timeouts соответствуют контракту; total timeout < PENDING_STALE_MS                     | DONE                                            |
| CHK-362 | retries = 0 (pool: false, maxConnections: 1, один sendMail)                                 | DONE                                            |
| CHK-363 | Письмо содержит только данные пользователя; НЕ содержит calculator snapshot / расчёт        | DONE (tests)                                    |
| CHK-364 | text/plain обязателен; HTML простой, без внешних картинок/трекеров                          | DONE                                            |
| CHK-365 | Пользовательские данные экранируются                                                        | DONE (tests)                                    |
| CHK-366 | EMAIL_DRY_RUN=true работает в dev                                                           | DONE (tests)                                    |
| CHK-367 | Bookkeeping failure policy: SMTP success + SQLite fail → success, лог `bookkeeping_failure` | DONE (spam.ts; финальная проверка на API route) |
| CHK-368 | Consent version в письме; subject с маскированным телефоном; soft warning guests > 30       | DONE (tests)                                    |

#### Validation

| ID      | Критерий                                                                                                                                                  | Статус       |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| CHK-380 | Zod `.strict()` отклоняет calculatorSnapshot, subtotal, total, discountAmount, estimatedPrepay, depositTotal, warnings, breakdown, applicableSpecialRules | DONE (tests) |
| CHK-381 | Схема включает только: fullName, objectIds, checkIn, checkOut, guests, phone, email, comment, birthday, consent, website, idempotencyKey                  | DONE         |
| CHK-382 | Honeypot `website` ожидается пустым                                                                                                                       | DONE         |
| CHK-383 | `idempotencyKey` — валидный UUID                                                                                                                          | DONE (tests) |
| CHK-384 | `consent` — `z.literal(true)`, не предзаполнен                                                                                                            | DONE         |
| CHK-385 | Нормализация: fullName collapse, email lowercase, phone +7, objectIds sort/dedupe, control chars strip                                                    | DONE (tests) |
| CHK-386 | Hard validation: dates, nights ≤ 365, checkIn ≥ tomorrow, guests 1–100, comment ≤ 1000                                                                    | DONE (tests) |
| CHK-387 | Unknown objectId → error; duplicate objectIds → error                                                                                                     | DONE (tests) |

#### Calculator

| ID      | Критерий                                                                                                                             | Статус                  |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| CHK-400 | Калькулятор изолирован от формы/API/email                                                                                            | DONE (isolation checks) |
| CHK-401 | Не импортирует lib/validation, lib/spam, lib/email, lib/security, lib/request-body, lib/logger, react-hook-form, @hookform/resolvers | DONE                    |
| CHK-402 | Не вызывает fetch, не содержит `<form>`                                                                                              | DONE                    |
| CHK-403 | Дисклеймер присутствует в UI                                                                                                         | DONE                    |
| CHK-404 | `aria-live="polite"` для изменения итога                                                                                             | DONE                    |
| CHK-405 | Multi-cottage selection                                                                                                              | DONE (tests)            |
| CHK-406 | Special period warning + ссылка `/holiday-prices`                                                                                    | DONE (tests)            |
| CHK-407 | Layout-контракт: `initialCottageId`, `variant`                                                                                       | DONE                    |
| CHK-408 | Предоплата подписана «ориентировочно»; бейдж скидки при `discountRate > 0`                                                           | DONE                    |

#### API routes

| ID      | Критерий                                                                          | Статус                                                      |
| ------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| CHK-410 | `/api/booking` реализован                                                         | **OPEN**                                                    |
| CHK-411 | `/api/health` реализован                                                          | **OPEN**                                                    |
| CHK-412 | `/api/booking` принимает только POST JSON                                         | **OPEN**                                                    |
| CHK-413 | Pipeline обработки соответствует v10.4.2                                          | **OPEN**                                                    |
| CHK-414 | Error cleanup удаляет только pending lock текущего idempotencyKey (на уровне API) | **OPEN** (реализовано в spam.ts, финальная проверка на API) |

#### Финальный gate

| ID      | Критерий                                             | Статус                    |
| ------- | ---------------------------------------------------- | ------------------------- |
| CHK-440 | yarn format:check PASS                               | DONE (текущий)            |
| CHK-441 | yarn lint PASS                                       | DONE (текущий)            |
| CHK-442 | yarn type-check PASS                                 | DONE (текущий)            |
| CHK-443 | yarn test:run PASS                                   | DONE (текущий, 124 tests) |
| CHK-444 | yarn build PASS                                      | DONE (текущий)            |
| CHK-445 | yarn test:e2e PASS                                   | **PENDING**               |
| CHK-446 | yarn audit --groups dependencies = 0 vulnerabilities | **PENDING**               |
| CHK-447 | git status --short clean после коммитов              | DONE (текущий)            |

### 5.7. Новые решения (DEC), принятые на Этапе 3

| ID      | Дата       | Этап    | Решение                                                                                                                                                                             | Статус                | Влияние                        |
| ------- | ---------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------ |
| DEC-007 | 2026-10-21 | Stage 3 | Stage 3 реализует контракт формы/API, а не обязательный полный visual UI `/booking`                                                                                                 | APPROVED              | scope                          |
| DEC-009 | 2026-10-21 | Stage 3 | Формат `bookingId`: `ZG-YYMMDD-XXXXXX`, honeypot: `ZG-REJECTED`                                                                                                                     | APPROVED              | API/email/UI                   |
| DEC-010 | 2026-10-21 | Stage 3 | Версия согласия: `2026-10-21-v1`, включается в письмо, не входит в duplicate fingerprint                                                                                            | APPROVED              | email/legal/antispam           |
| DEC-011 | 2026-10-21 | Stage 3 | Каноническая сериализация duplicate fingerprint через `                                                                                                                             | `-разделённый payload | APPROVED                       | antispam |
| DEC-012 | 2026-10-21 | Stage 3 | `components/forms` остаётся отдельной папкой для form-компонентов                                                                                                                   | APPROVED              | structure                      |
| DEC-013 | 2026-10-21 | Stage 5 | `middleware.ts` обязателен для www → apex canonical redirect                                                                                                                        | APPROVED              | routing                        |
| DEC-014 | 2026-11-04 | Stage 3 | Тип `SpecialPeriod` дополнен полем `cottageIds: string[]` для фильтрации спец-периодов по коттеджам в калькуляторе. Продуктовая логика не изменена, закрыта неоднозначность модели. | IMPLEMENTED           | types, pricing, holiday-prices |
| DEC-015 | 2026-11-04 | Stage 3 | ESLint `no-control-regex` обходится заменой regex на явную проверку кодовых точек через `codePointAt()` в `stripControlChars()`. Поведение идентично.                               | VERIFIED              | validation/booking.ts          |
| DEC-016 | 2026-11-04 | Stage 3 | ESLint `preserve-caught-error` требует `cause` при выбрасывании нового Error в catch. В `email.ts` добавлен `{ cause: error }` к `smtp_send_failed`.                                | VERIFIED              | email.ts                       |
| DEC-017 | 2026-11-04 | Stage 3 | Баг в `maskPhoneForLog()`: лишний пробел (`***-**- 67`). Исправлен шаблон. Контракт маски: `+7 XXX ***-**-YY`.                                                                      | VERIFIED              | logger.ts, email.ts            |
| DEC-018 | 2026-11-04 | Stage 3 | Неиспользуемая функция `formatDateDisplay` удалена из `CottageCalculator.tsx` для прохождения ESLint `no-unused-vars`.                                                              | VERIFIED              | CottageCalculator.tsx          |
| DEC-019 | 2026-11-04 | Stage 3 | `.env.example`: опечатка `IDEMPOTENCY_TTL_MS=86400000s` исправлена на `86400000`.                                                                                                   | VERIFIED              | .env.example                   |

### 5.8. Уточнения (CL), открытые/закрытые на Этапе 3

| ID     | Дата       | Этап    | Уточнение / вопрос                                                                                                                                      | Блокирует?                 | Статус   | Действие                                                            |
| ------ | ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | -------- | ------------------------------------------------------------------- |
| CL-001 | 2026-10-21 | Stage 3 | Цены коттеджей и услуг taken from previous plan; нужно финальное подтверждение заказчиком                                                               | Нет для dev, да для launch | OPEN     | использовать как provisional, не оферта                             |
| CL-014 | 2026-10-21 | Stage 3 | Нужен ли минимальный UI `/booking` в Stage 3 для e2e dry-run                                                                                            | Нет                        | RESOLVED | API контракт обязателен, visual UI в Stage 4                        |
| CL-015 | 2026-10-21 | Stage 3 | Как обрабатывать `additional-services` в objectIds                                                                                                      | Нет                        | RESOLVED | валидный objectId, не в калькуляторе                                |
| CL-016 | 2026-10-21 | Stage 3 | Входит ли `consentVersion` в duplicate fingerprint                                                                                                      | Нет                        | RESOLVED | не входит, включается в письмо                                      |
| CL-017 | 2026-10-21 | Stage 3 | Как сериализовать boolean и arrays в fingerprint                                                                                                        | Нет                        | RESOLVED | `birthday ? "1" : "0"`, `sortedObjectIds.join(",")`, payload join ` | `   |
| CL-018 | 2026-10-21 | Stage 3 | Можно ли логировать полный `bookingId`                                                                                                                  | Нет                        | RESOLVED | да, если не содержит PII                                            |
| CL-019 | 2026-10-21 | Stage 3 | Что делать, если SMTP success, но SQLite update failed                                                                                                  | Нет                        | RESOLVED | возвращать success, логировать `bookkeeping_failure`                |
| CL-021 | 2026-11-04 | Stage 3 | Тип `SpecialPeriod` в плане не содержал явного поля принадлежности коттеджам, хотя текст плана говорит «Спец-периоды принадлежат конкретным коттеджам». | Нет                        | RESOLVED | Добавлено `cottageIds` (DEC-014, CHG-006)                           |
| CL-022 | 2026-11-04 | Stage 3 | ESLint `no-control-regex` блокирует regex для stripping control characters.                                                                             | Нет                        | RESOLVED | codePointAt() (DEC-015, CHG-007)                                    |
| CL-023 | 2026-11-04 | Stage 3 | ESLint `preserve-caught-error` требует `cause` при ре-throw.                                                                                            | Нет                        | RESOLVED | `{ cause: error }` (DEC-016, CHG-008)                               |
| CL-024 | 2026-11-04 | Stage 3 | Баг форматирования в `maskPhoneForLog()`: `.replace(" -", "-")` не срабатывал, т.к. в строке было `"- "`.                                               | Нет                        | RESOLVED | Исправлен шаблон (DEC-017)                                          |

### 5.9. Отклонения (DEV)

| ID      | Дата       | Этап    | Описание отклонения                                                                                                     | Критичность | Статус   | Решение                  |
| ------- | ---------- | ------- | ----------------------------------------------------------------------------------------------------------------------- | ----------- | -------- | ------------------------ |
| DEV-001 | 2026-11-04 | Stage 3 | `no-control-regex`: план подразумевал regex для stripping control chars, ESLint блокирует. Заменено на `codePointAt()`. | Low         | ACCEPTED | DEC-015, CHG-007         |
| DEV-002 | 2026-11-04 | Stage 3 | `preserve-caught-error`: план не упоминал `cause` при ре-throw. Добавлен для прохождения lint.                          | Low         | ACCEPTED | DEC-016, CHG-008         |
| DEV-003 | 2026-11-04 | Stage 3 | Баг `maskPhoneForLog()`: лишний пробел. План указывал формат `+7 999 ***-**-21`.                                        | Low         | FIXED    | DEC-017                  |
| DEV-004 | 2026-11-04 | Stage 3 | Unused `formatDateDisplay` в калькуляторе.                                                                              | Low         | FIXED    | DEC-018                  |
| DEV-005 | 2026-11-04 | Stage 3 | `SpecialPeriod` дополнен `cottageIds`. План не содержал явного поля.                                                    | Low         | ACCEPTED | DEC-014, CL-021, CHG-006 |
| DEV-006 | 2026-11-04 | Stage 3 | `.env.example` опечатка `86400000s`.                                                                                    | Low         | FIXED    | DEC-019                  |

### 5.10. Риски (RISK), обновлённые на Этапе 3

| ID       | Риск                                                    | Влияние                        | Митигация                                              | Статус                                                                      |
| -------- | ------------------------------------------------------- | ------------------------------ | ------------------------------------------------------ | --------------------------------------------------------------------------- |
| RISK-301 | SMTP таймаут после фактической отправки                 | дубль письма                   | total timeout, retries=0, bookkeeping success policy   | OPEN (нужен API route для финальной проверки)                               |
| RISK-302 | Ложный duplicate при исправлении опечатки               | UX                             | fingerprint включает fullName/email, TTL 30 минут      | MITIGATED (spam tests покрывают TTL rotation)                               |
| RISK-303 | PII в логах                                             | 152-ФЗ риск                    | logger redaction, запрет console.log(req.body)         | MITIGATED (logger tests)                                                    |
| RISK-304 | Калькулятор случайно связан с формой                    | архитектурный риск             | тесты: no calculator snapshot, no calculation in email | MITIGATED (isolation checks + email tests)                                  |
| RISK-305 | MOCK-праздничные цены попадут в prod                    | репутационный/юридический риск | isMock, dev/test only, prod text                       | MITIGATED (pricing tests: `getEffectiveSpecialPeriods(true)` filters mocks) |
| RISK-306 | SQLite pending lock останется после краха               | ложный duplicate               | stale pending policy, cleanup                          | MITIGATED (spam tests: stale pending re-acquire)                            |
| RISK-307 | Error cleanup удалит чужой pending lock                 | конкуренция/безопасность       | удалять только по текущему idempotencyKey + acquiredAt | MITIGATED (spam tests: error cleanup removes only current)                  |
| RISK-308 | Zod .strict() пропустит лишние поля                     | контракт API                   | unit tests на forbidden fields                         | MITIGATED (validation tests: calculatorSnapshot, subtotal rejected)         |
| RISK-309 | Телефон нормализуется некорректно для городских номеров | валидация                      | тесты форматов +7/8/7/city                             | MITIGATED (phone tests: +73431234567 accepted)                              |
| RISK-310 | Дата checkIn пройдёт валидацию из-за timezone ошибки    | бизнес-логика                  | Intl Asia/Yekaterinburg tests                          | MITIGATED (dates tests: timezone rollover at 19:00 UTC → 22nd)              |

### 5.11. Доказательства (EVID) Этапа 3

| ID       | Тип        | Описание                                                                                                       | Статус   |
| -------- | ---------- | -------------------------------------------------------------------------------------------------------------- | -------- |
| EVID-008 | git        | `feat(stage-3): add core domain types and static data`                                                         | DONE     |
| EVID-009 | git        | `feat(stage-3): add config, dates, phone, pricing, uuid utilities`                                             | DONE     |
| EVID-010 | git        | `test(stage-3): add unit contracts for core utilities`                                                         | DONE     |
| EVID-011 | git        | `feat(stage-3): add sqlite antispam and idempotency layer`                                                     | DONE     |
| EVID-012 | git        | `test(stage-3): add sqlite antispam contracts`                                                                 | DONE     |
| EVID-013 | git        | `feat(stage-3): add security, request-body, logger, email transport`                                           | DONE     |
| EVID-014 | git        | `fix(stage-3): correct phone mask format in logger`                                                            | DONE     |
| EVID-015 | git        | `test(stage-3): add security, request-body, logger, email contracts`                                           | DONE     |
| EVID-016 | git        | `feat(stage-3): add booking validation schema`                                                                 | DONE     |
| EVID-017 | git        | `test(stage-3): add booking validation contracts`                                                              | DONE     |
| EVID-018 | git        | `feat(stage-3): add informational cottage calculator`                                                          | DONE     |
| EVID-019 | test       | Unit gate: 124 tests, 13 files, ALL PASS                                                                       | VERIFIED |
| EVID-020 | build      | `yarn build` PASS                                                                                              | VERIFIED |
| EVID-021 | lint       | `yarn lint` PASS                                                                                               | VERIFIED |
| EVID-022 | type-check | `yarn type-check` PASS                                                                                         | VERIFIED |
| EVID-023 | format     | `yarn format:check` PASS                                                                                       | VERIFIED |
| EVID-024 | isolation  | Calculator isolation: no validation/spam/email/security/request-body/logger/react-hook-form/fetch/form imports | VERIFIED |

### 5.12. TASK статусы Этапа 3

| ID       | Задача                                                                | Зависимости                            | Статус   | Коммит/EVID |
| -------- | --------------------------------------------------------------------- | -------------------------------------- | -------- | ----------- |
| TASK-301 | types/index.ts                                                        | —                                      | DONE     | EVID-008    |
| TASK-302 | lib/data/cottages.ts                                                  | TASK-301                               | DONE     | EVID-008    |
| TASK-303 | lib/data/services.ts                                                  | TASK-301                               | DONE     | EVID-008    |
| TASK-304 | lib/data/holiday-prices.ts                                            | TASK-301                               | DONE     | EVID-008    |
| TASK-305 | lib/data/faq, tips, payment-methods, rules, ratings, legacy-redirects | TASK-301                               | DONE     | EVID-008    |
| TASK-306 | lib/config.ts                                                         | TASK-301                               | DONE     | EVID-009    |
| TASK-307 | lib/dates.ts                                                          | TASK-301                               | DONE     | EVID-009    |
| TASK-308 | lib/phone.ts                                                          | TASK-301                               | DONE     | EVID-009    |
| TASK-309 | lib/pricing.ts                                                        | TASK-301, 302, 304, 307                | DONE     | EVID-009    |
| TASK-310 | lib/uuid.ts                                                           | TASK-301, 307                          | DONE     | EVID-009    |
| TASK-311 | lib/db.ts                                                             | TASK-306                               | DONE     | EVID-011    |
| TASK-312 | lib/spam.ts                                                           | TASK-306, 311                          | DONE     | EVID-011    |
| TASK-313 | lib/security.ts                                                       | TASK-306                               | DONE     | EVID-013    |
| TASK-314 | lib/request-body.ts                                                   | —                                      | DONE     | EVID-013    |
| TASK-315 | lib/logger.ts                                                         | TASK-308                               | DONE     | EVID-013    |
| TASK-316 | lib/email.ts                                                          | TASK-306, 307, 308, 315                | DONE     | EVID-013    |
| TASK-317 | lib/validation/booking.ts                                             | TASK-301, 302, 303, 307, 308, 310      | DONE     | EVID-016    |
| TASK-318 | components/widgets/CottageCalculator.tsx                              | TASK-301, 302, 304, 307, 309           | DONE     | EVID-018    |
| TASK-319 | app/api/booking/route.ts                                              | TASK-311, 312, 313, 314, 315, 316, 317 | **OPEN** | —           |
| TASK-320 | app/api/health/route.ts                                               | TASK-311                               | **OPEN** | —           |
| TASK-321 | Unit tests dates/phone/pricing/uuid/config                            | TASK-306–310                           | DONE     | EVID-010    |
| TASK-322 | Unit tests spam/db                                                    | TASK-311, 312                          | DONE     | EVID-012    |
| TASK-323 | Unit tests security/request-body/logger/email                         | TASK-313–316                           | DONE     | EVID-015    |
| TASK-324 | Unit tests validation/booking                                         | TASK-317                               | DONE     | EVID-017    |
| TASK-325 | Unit tests legacy redirects data                                      | TASK-305                               | **OPEN** | —           |
| TASK-326 | E2E tests API/booking                                                 | TASK-319                               | **OPEN** | —           |
| TASK-327 | Финальный gate Этапа 3                                                | все                                    | **OPEN** | —           |

### 5.13. Чек-лист закрытия Этапа 3

```
[x] Данные коттеджей добавлены/соответствуют плану
[x] Данные услуг добавлены/соответствуют плану
[x] Спец-периоды имеют mock policy
[x] Типы строгие, без any в публичных контрактах
[x] Даты через Asia/Yekaterinburg
[x] Телефон нормализуется корректно
[x] Формулы калькулятора покрыты тестами
[x] Калькулятор не связан с формой/API/email
[x] Zod strict отклоняет calculatorSnapshot и расчётные поля
[x] Honeypot fake success
[x] Origin check блокирует missing headers
[x] Body limit 64 KB
[x] Logger masks PII
[x] SQLite не хранит PII
[x] Idempotency success returns saved response
[x] Pending stale re-acquire works
[x] Duplicate TTL works
[x] Error cleanup removes only current pending lock
[x] Email template has no calculation
[x] Email has consent version
[x] bookingId format correct
[x] SMTP total timeout contract passes
[~] Bookkeeping failure policy implemented (в spam.ts, финальная проверка на API)
[x] Unit tests green (124 / 13 files)
[x] Build green
[x] Lint green
[x] Type-check green
[ ] E2E baseline green
[ ] Audit production green
[~] Commits atomic and stage-3 prefixed (пакеты 1-6 done, 7-9 pending)
[~] All new CL/DEC/DEV/EVID recorded (обновлено в r1)
[ ] /api/booking реализован
[ ] /api/health реализован
[ ] API pipeline соответствует v10.4.2
[ ] Финальный gate: yarn test:e2e, yarn audit, git status clean
```

### 5.14. Handoff notes для Stage 4

Передать в Stage 4:

- все domain-типы и данные доступны из `types/index.ts` и `lib/data/*`;
- калькулятор `CottageCalculator` готов к интеграции в `/cottages` и `/cottages/[slug]`;
- layout-контракт: `initialCottageId`, `variant: 'section' | 'sidebar'`;
- валидация `bookingSchema` готова для `@hookform/resolvers/zod`;
- API `/api/booking` будет готов после Пакета 7;
- email transport готов, dry-run работает;
- антиспам/идемпотентность готовы;
- не ломать изоляцию калькулятора от формы/API;
- форма `/booking` не должна передавать calculator fields;
- письмо не должно содержать расчёт;
- все цены provisional до подтверждения заказчиком (CL-001).

---

## 6. Этап 4 — UI страниц

### 6.1. Название

Этап 4. UI страниц.

### 6.2. Цель

Реализовать пользовательский интерфейс всех страниц V1 поверх domain-слоя Stage 3.

### 6.3. Статус

PENDING

### 6.4. Entry Criteria

| ID      | Критерий                            | Статус                    |
| ------- | ----------------------------------- | ------------------------- |
| CHK-450 | Stage 3 закрыт как DONE / VERIFIED  | PENDING                   |
| CHK-451 | данные коттеджей/услуг доступны     | DONE (EVID-008)           |
| CHK-452 | калькулятор реализован и изолирован | DONE (EVID-018, EVID-024) |
| CHK-453 | API контракт стабилен               | PENDING (нужен Пакет 7)   |
| CHK-454 | UI-kit достаточен для страниц       | DONE (Stage 2)            |
| CHK-455 | тема, шрифты, токены работают       | DONE (Stage 2)            |
| CHK-456 | нет High blockers для UI            | PENDING                   |

### 6.5. Ключевые риски Stage 4

| ID       | Риск                                         | Митигация                               |
| -------- | -------------------------------------------- | --------------------------------------- |
| RISK-401 | Hero превысит network budget                 | измерять рано, не ждать Stage 6         |
| RISK-402 | Lightbox сломает focus management            | e2e и manual keyboard tests             |
| RISK-403 | TOC active state будет нестабилен            | IntersectionObserver tests/manual check |
| RISK-404 | UI формы начнёт передавать calculator данные | контрактные тесты и code review         |
| RISK-405 | мобильная шапка получит запрещённые элементы | UI baseline checks                      |
| RISK-406 | тёмная тема Hero потеряет контраст           | manual AA check                         |

---

## 7. Этап 5 — SEO / Schema / legacy redirects

### 7.1. Статус

PENDING

### 7.2. Ключевые проверки

| ID      | Проверка                                      | Статус                                        |
| ------- | --------------------------------------------- | --------------------------------------------- |
| CHK-500 | Все 38 старых URL учтены в fixture            | PENDING                                       |
| CHK-501 | `/` не редиректится                           | PENDING                                       |
| CHK-502 | Все 37 URL покрыты                            | PENDING (данные готовы в legacy-redirects.ts) |
| CHK-503 | Catch-all последний                           | PENDING (данные готовы)                       |
| CHK-504 | Индивидуальные редиректы корректны            | PENDING (данные готовы)                       |
| CHK-505 | Групповые редиректы ведут на `/services`      | PENDING (данные готовы)                       |
| CHK-506 | Hash работает или включён fallback            | PENDING (CL-009)                              |
| CHK-507 | Trailing slash проверен                       | PENDING (CL-010)                              |
| CHK-508 | UTM отбрасывается                             | PENDING                                       |
| CHK-509 | Новый sitemap включает только нужные маршруты | PENDING                                       |
| CHK-510 | `/booking` noindex, follow                    | PENDING                                       |
| CHK-511 | `/api/` disallowed                            | PENDING                                       |
| CHK-512 | FAQPage только на `/guest-info#faq`           | PENDING                                       |
| CHK-513 | Нет AggregateRating                           | PENDING                                       |
| CHK-514 | Metadata/canonical/OG/Twitter корректны       | PENDING                                       |
| CHK-515 | Schema.org имеет корректный тип               | PENDING                                       |
| CHK-516 | Redirect tests зелёные                        | PENDING                                       |

---

## 8. Этап 6 — Тесты, audit, hero budget, accessibility

### 8.1. Статус

PENDING

### 8.2. Ключевые проверки

| ID      | Проверка                                 | Статус           |
| ------- | ---------------------------------------- | ---------------- |
| CHK-600 | Stage 4 и Stage 5 закрыты                | PENDING          |
| CHK-601 | все страницы доступны локально           | PENDING          |
| CHK-602 | Hero ассеты доступны для измерения       | PENDING          |
| CHK-603 | SMTP dry-run настроен                    | PENDING          |
| CHK-610 | Lighthouse цели достигнуты               | PENDING          |
| CHK-611 | Hero budget пройден                      | PENDING          |
| CHK-612 | axe/pa11y critical = 0                   | PENDING          |
| CHK-613 | Keyboard navigation пройдена             | PENDING          |
| CHK-614 | Reduced motion пройден                   | PENDING          |
| CHK-615 | Contrast AA пройден                      | PENDING          |
| CHK-616 | Security headers проверены               | PENDING          |
| CHK-617 | CSP не ломает hydration/fonts/images/API | PENDING (CL-011) |
| CHK-618 | SMTP dry-run письмо корректно            | PENDING          |
| CHK-619 | Redirect coverage пройден                | PENDING          |
| CHK-620 | Production audit 0 vulnerabilities       | PENDING          |
| CHK-621 | UI baseline regression checks пройдены   | PENDING          |
| CHK-622 | Все отклонения по метрикам оформлены     | PENDING          |

---

## 9. Этап 7 — Деплой и smoke test

### 9.1. Статус

PENDING

### 9.2. Ключевые проверки

| ID      | Проверка                       | Статус  |
| ------- | ------------------------------ | ------- |
| CHK-710 | atomic deploy успешен          | PENDING |
| CHK-711 | rollback проверен              | PENDING |
| CHK-712 | PM2 one fork instance работает | PENDING |
| CHK-713 | Nginx proxies correctly        | PENDING |
| CHK-714 | SSL работает                   | PENDING |
| CHK-715 | /api/health returns 200        | PENDING |
| CHK-716 | главная открывается            | PENDING |
| CHK-717 | коттедж открывается            | PENDING |
| CHK-718 | услуга открывается             | PENDING |
| CHK-719 | booking dry-run работает       | PENDING |
| CHK-720 | legacy redirect работает       | PENDING |
| CHK-721 | theme работает                 | PENDING |
| CHK-722 | Sheet работает                 | PENDING |
| CHK-723 | calculator работает            | PENDING |
| CHK-724 | lightbox работает              | PENDING |
| CHK-725 | info pages работают            | PENDING |
| CHK-726 | security headers применены     | PENDING |
| CHK-727 | images через симлинки отдаются | PENDING |

### 9.5. Обязательные prod checks

```bash
node -v
yarn -v
pm2 status
curl -fsS http://127.0.0.1:3000/api/health
curl -I https://zelenayagorka.pro
nginx -t
systemctl status nginx
```

Проверить: `/api/health`; SSL; HTTP/2; security headers; cache static; image symlink; SQLite file permissions; PM2 logs без PII.

---

## 10. Этап 8 — Контрольный лист

### 10.1. Название

Этап 8. Наполнение и публичный запуск.

### 10.2. Статус

PENDING

### 10.3. Launch blockers

| ID      | Проверка                                                             | Статус           |
| ------- | -------------------------------------------------------------------- | ---------------- |
| CHK-800 | Stage 7 закрыт                                                       | PENDING          |
| CHK-801 | все launch blockers получены от заказчика                            | PENDING          |
| CHK-802 | юридический текст согласия подтверждён                               | PENDING (CL-004) |
| CHK-803 | реквизиты оператора ПДн получены                                     | PENDING (CL-004) |
| CHK-804 | реальные изображения переданы и оптимизированы                       | PENDING (CL-005) |
| CHK-805 | OG image готов                                                       | PENDING          |
| CHK-806 | MAX ссылка реальна                                                   | PENDING (CL-005) |
| CHK-807 | телефоны подтверждены                                                | PENDING (CL-005) |
| CHK-808 | ссылки на отзывы подтверждены                                        | PENDING (CL-005) |
| CHK-809 | координаты и точка на Яндекс.Картах подтверждены                     | PENDING (CL-005) |
| CHK-810 | праздничные цены подтверждены или страница содержит корректный текст | PENDING (CL-006) |

---

## 11. Реестр рисков (обновлённый, полный)

| ID       | Риск                                                 | Этап появления | Влияние                                | Вероятность         | Митигация                                                          | Владелец   | Статус                                                                            |
| -------- | ---------------------------------------------------- | -------------- | -------------------------------------- | ------------------- | ------------------------------------------------------------------ | ---------- | --------------------------------------------------------------------------------- |
| RISK-001 | Next.js 16 не сохраняет hash в redirects             | Stage 5        | SEO/UX якорей                          | Средняя             | fallback ?scroll=, canonical чистый, tests                         | dev        | OPEN                                                                              |
| RISK-002 | Trailing slash ломает legacy redirects               | Stage 5        | 404 на старых URL                      | Средняя             | Nginx normalization или дополнительные редиректы                   | dev/ops    | OPEN                                                                              |
| RISK-003 | SMTP таймаут после фактической отправки              | Stage 3        | дубль письма                           | Низкая/средняя      | total timeout, retries=0, bookkeeping success policy               | dev        | OPEN (нужен API)                                                                  |
| RISK-004 | Ложный duplicate при исправлении опечатки            | Stage 3        | UX                                     | Средняя             | fingerprint включает fullName/email, TTL 30 минут                  | dev        | MITIGATED (tests)                                                                 |
| RISK-005 | Shared IP / NAT rate limit                           | Stage 7        | ложные 429                             | Средняя             | 10r/h burst=10, мониторинг, adjust при необходимости               | ops        | OPEN                                                                              |
| RISK-006 | MOCK праздничные цены на проде                       | Stage 3/8      | юридический/репутационный риск         | Средняя             | dev/test only, prod text, launch gate                              | dev/owner  | MITIGATED (tests)                                                                 |
| RISK-007 | Изображения не в git                                 | Stage 4/7      | потеря/рассинхрон                      | Средняя             | shared/images, rsync/artifact, backup, deploy check                | ops        | OPEN                                                                              |
| RISK-008 | Кэш изображений 24h                                  | Stage 7        | пользователи видят старое после замены | Низкая              | стабильные имена, cache policy, versioned filenames в V2           | ops        | OPEN                                                                              |
| RISK-009 | Отсутствие мониторинга                               | Stage 7        | сайт лежит незаметно                   | Высокая             | /api/health, uptime check, PM2, disk, SSL expiry                   | ops        | OPEN                                                                              |
| RISK-010 | PII в логах                                          | Stage 3        | 152-ФЗ риск                            | Средняя             | logger redaction, запрет console.log(req.body)                     | dev        | MITIGATED (tests)                                                                 |
| RISK-011 | Недостаток данных заказчика                          | Stage 8        | блокирует запуск                       | Высокая             | launch blocker matrix, заглушки только dev                         | owner      | OPEN                                                                              |
| RISK-012 | AI Hero права                                        | Stage 4/8      | юридический риск                       | Средняя             | зафиксировать промпты, модель, лицензию                            | owner/dev  | OPEN                                                                              |
| RISK-013 | Fallback ESLint config не покрывает все Next-правила | Stage 2+       | снижение lint-защиты                   | Низкая              | TS, build, e2e, manual checks, точечные правила                    | dev        | MONITORING                                                                        |
| RISK-014 | Hero network budget не пройден                       | Stage 6        | performance приёмка                    | Средняя             | ранние измерения, оптимизация WebP/AVIF, SVG budget                | dev/design | OPEN                                                                              |
| RISK-015 | Email уходит в Spam                                  | Stage 7/8      | потеря заявок                          | Средняя             | SPF/DKIM/DMARC, Inbox tests, warmup при необходимости              | ops/owner  | OPEN                                                                              |
| RISK-016 | Конкуренция SQLite при нескольких процессах          | Stage 3/7      | deadlock/lost update                   | Низкая при one fork | PM2 1 instance, WAL, busy_timeout, tests                           | dev/ops    | MITIGATED (tests)                                                                 |
| RISK-017 | Ошибка в formula calculator                          | Stage 3        | неверные ожидания пользователя         | Средняя             | unit tests, disclaimer, no API transmission                        | dev        | MITIGATED (tests)                                                                 |
| RISK-018 | Форма случайно начнёт отправлять calculator snapshot | Stage 3/4      | архитектурный регресс                  | Низкая              | Zod strict, tests, code review                                     | dev        | PARTIAL (Zod strict + isolation tests done; финальная проверка на API route OPEN) |
| RISK-019 | Legacy redirect coverage неполный                    | Stage 5        | SEO loss / 404                         | Средняя             | fixture 38 URLs, tests, monitoring                                 | dev        | OPEN (данные готовы в legacy-redirects.ts; tests TASK-325 OPEN)                   |
| RISK-020 | Production env secrets missing/weak                  | Stage 7        | deploy failure/security                | Средняя             | fail-fast (assertBookingRuntimeConfig), secret rotation, chmod 600 | ops        | OPEN (контракты готовы; финальная проверка на deploy OPEN)                        |

---

## 12. Реестр отклонений (DEV)

| ID      | Дата       | Этап    | Описание отклонения                              | Критичность | Статус   | Решение          |
| ------- | ---------- | ------- | ------------------------------------------------ | ----------- | -------- | ---------------- |
| DEV-001 | 2026-11-04 | Stage 3 | no-control-regex: заменён regex на codePointAt() | Low         | ACCEPTED | DEC-015, CHG-007 |
| DEV-002 | 2026-11-04 | Stage 3 | preserve-caught-error: добавлен cause            | Low         | ACCEPTED | DEC-016, CHG-008 |
| DEV-003 | 2026-11-04 | Stage 3 | maskPhoneForLog: лишний пробел                   | Low         | FIXED    | DEC-017          |
| DEV-004 | 2026-11-04 | Stage 3 | unused formatDateDisplay                         | Low         | FIXED    | DEC-018          |
| DEV-005 | 2026-11-04 | Stage 3 | SpecialPeriod дополнен cottageIds                | Low         | ACCEPTED | DEC-014, CHG-006 |
| DEV-006 | 2026-11-04 | Stage 3 | .env.example опечатка 86400000s                  | Low         | FIXED    | DEC-019          |

---

## 13. Изменения плана (CHG)

| ID      | Дата       | Основание                          | Изменение                                                                                                                                                                                                                                                | Статус      | Куда перенести                  |
| ------- | ---------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------------------------------- |
| CHG-001 | 2026-10-21 | merge v10.4 FINAL + v10.4.1        | Создан самодостаточный v10.4.2 FINAL MERGED                                                                                                                                                                                                              | IMPLEMENTED | master plan                     |
| CHG-002 | 2026-10-21 | Stage 2 closure                    | Процедура коммитов: атомарные коммиты по слоям                                                                                                                                                                                                           | IMPLEMENTED | master plan section 4           |
| CHG-003 | 2026-10-21 | Stage 2 lessons                    | Технические уроки fonts/ESLint/Vitest/Playwright/tsconfig                                                                                                                                                                                                | IMPLEMENTED | master plan appendices          |
| CHG-004 | 2026-10-21 | merged gap analysis                | Добавлены нормативные уточнения: bookingId, consent version, fingerprint serialization, middleware, components/forms                                                                                                                                     | IMPLEMENTED | master plan appendix E          |
| CHG-005 | 2026-10-21 | control doc                        | Введён операционный документ control.v10.4.2.1                                                                                                                                                                                                           | ACTIVE      | repo docs                       |
| CHG-006 | 2026-11-04 | Stage 3 DEV-005 / CL-021 / DEC-014 | Тип `SpecialPeriod` дополнен полем `cottageIds: string[]`. В мастер-плане тип не содержал явного поля принадлежности коттеджам, хотя текст плана говорит «Спец-периоды принадлежат конкретным коттеджам». Поле необходимо для фильтрации в калькуляторе. | PENDING     | master plan section 9.4 / types |
| CHG-007 | 2026-11-04 | Stage 3 DEV-001 / DEC-015          | Техническое примечание: ESLint `no-control-regex` требует обхода через `codePointAt()` вместо regex для stripping control characters.                                                                                                                    | PENDING     | master plan appendices          |
| CHG-008 | 2026-11-04 | Stage 3 DEV-002 / DEC-016          | Техническое примечание: ESLint `preserve-caught-error` требует `{ cause: error }` при ре-throw.                                                                                                                                                          | PENDING     | master plan appendices          |

Правило:

> Если `CHG` получает статус `IMPLEMENTED`, он должен быть отражён в следующей версии мастер-плана или в приложении к нему. Нельзя держать постоянные изменения только в журнале контроля.

Порог для новой версии мастер-плана:

Выпускать `v10.4.3` или приложение, если:

- изменились продуктовые данные, которые используются в расчётах;
- изменился API контракт;
- изменился email контракт;
- изменился UI контракт, влияющий на приёмку;
- изменились SEO/redirect правила;
- изменились инфраструктурные/деплой правила;
- принято решение, которое обязаны знать все участники;
- накопилось более 5 активных `CHG` pending.

**Текущий статус: 3 новых CHG pending (CHG-006, CHG-007, CHG-008). Порог не достигнут. Перенос в план — после закрытия Этапа 3.**

---

## 14. Реестр блокировок (BLOCK)

| ID  | Описание                            | Этап    | Критичность | Статус |
| --- | ----------------------------------- | ------- | ----------- | ------ |
| —   | Активных блокировок для Stage 3 нет | Stage 3 | —           | EMPTY  |

Launch blockers (для Stage 8, не блокируют Stage 3):

| ID        | Описание                                                          | Статус |
| --------- | ----------------------------------------------------------------- | ------ |
| BLOCK-001 | Финальные цены от заказчика (CL-001)                              | OPEN   |
| BLOCK-002 | Условия возврата залога (CL-002)                                  | OPEN   |
| BLOCK-003 | Залог для чана/палатки/SUP (CL-003)                               | OPEN   |
| BLOCK-004 | Юридический текст согласия, реквизиты оператора ПДн (CL-004)      | OPEN   |
| BLOCK-005 | Реальные телефоны, MAX, VK, ссылки на отзывы, координаты (CL-005) | OPEN   |
| BLOCK-006 | Реальные праздничные цены (CL-006)                                | OPEN   |
| BLOCK-007 | Права на AI Hero (CL-007)                                         | OPEN   |
| BLOCK-008 | Процесс доставки изображений (CL-008)                             | OPEN   |

---

## 15. Реестр уточнений (CL) — полный

| ID     | Дата       | Этап      | Уточнение / вопрос                                         | Блокирует?                      | Статус   | Действие                                                                             |
| ------ | ---------- | --------- | ---------------------------------------------------------- | ------------------------------- | -------- | ------------------------------------------------------------------------------------ |
| CL-001 | 2026-10-21 | Stage 3   | Цены коттеджей и услуг — provisional                       | Нет для dev, да для launch      | OPEN     | использовать как provisional, не оферта                                              |
| CL-002 | 2026-10-21 | Stage 8   | Точные условия возврата залога для коттеджей               | Да для launch                   | OPEN     | запросить у заказчика, внести в /rules                                               |
| CL-003 | 2026-10-21 | Stage 8   | Залог для чана, палатки, SUP-борда                         | Да для launch                   | OPEN     | запросить, обновить services/rules                                                   |
| CL-004 | 2026-10-21 | Stage 8   | Юридический текст согласия и реквизиты оператора ПДн       | Да для launch                   | OPEN     | запросить, обновить /privacy и consent                                               |
| CL-005 | 2026-10-21 | Stage 8   | Реальные телефоны, MAX, VK, ссылки на отзывы, координаты   | Да для launch                   | OPEN     | запросить                                                                            |
| CL-006 | 2026-10-21 | Stage 8   | Реальные праздничные цены                                  | Да для launch                   | OPEN     | MOCK только dev/test                                                                 |
| CL-007 | 2026-10-21 | Stage 8   | Права на AI Hero изображения                               | Да для launch                   | OPEN     | зафиксировать artifacts и license                                                    |
| CL-008 | 2026-10-21 | Stage 7   | Фактический процесс доставки изображений в shared/images   | Да для deploy                   | OPEN     | определить rsync/artifact/manual process                                             |
| CL-009 | 2026-10-21 | Stage 5   | Next.js 16 сохраняет ли hash в redirects                   | Нет для Stage 3, да для Stage 5 | OPEN     | тест на Stage 5, fallback ?scroll=                                                   |
| CL-010 | 2026-10-21 | Stage 5   | Trailing slash behavior для старых URL                     | Да для Stage 5                  | OPEN     | Nginx normalization или дополнительные редиректы                                     |
| CL-011 | 2026-10-21 | Stage 6/7 | Точный CSP, не ломающий Next hydration, fonts, images, API | Да для prod hardening           | OPEN     | проверить на Stage 6/7                                                               |
| CL-012 | 2026-10-21 | Stage 7   | Rate limit при shared IP/NAT может давать ложные 429       | Да для prod UX                  | OPEN     | мониторинг, при необходимости adjust                                                 |
| CL-013 | 2026-10-21 | Stage 7/8 | Попадание письма в Inbox, а не Spam/Promotions             | Да для launch                   | OPEN     | SPF/DKIM/DMARC, тест Gmail/Yandex/Mail.ru                                            |
| CL-014 | 2026-10-21 | Stage 3   | Нужен ли минимальный UI /booking в Stage 3 для e2e dry-run | Нет                             | RESOLVED | API контракт обязателен, visual UI в Stage 4                                         |
| CL-015 | 2026-10-21 | Stage 3   | Как обрабатывать additional-services в objectIds           | Нет                             | RESOLVED | валидный objectId, не в калькуляторе                                                 |
| CL-016 | 2026-10-21 | Stage 3   | Входит ли consentVersion в duplicate fingerprint           | Нет                             | RESOLVED | не входит, включается в письмо                                                       |
| CL-017 | 2026-10-21 | Stage 3   | Как сериализовать boolean и arrays в fingerprint           | Нет                             | RESOLVED | birthday ? "1" : "0", sortedObjectIds.join(","), payload join                        |
| CL-018 | 2026-10-21 | Stage 3   | Можно ли логировать полный bookingId                       | Нет                             | RESOLVED | да, если не содержит PII                                                             |
| CL-019 | 2026-10-21 | Stage 3   | Что делать, если SMTP success, но SQLite update failed     | Нет                             | RESOLVED | возвращать success, логировать bookkeeping_failure                                   |
| CL-020 | 2026-10-21 | Stage 6   | Какие именно страницы обязательны для Lighthouse baseline  | Да для приёмки                  | OPEN     | минимум: /, /cottages, /cottages/[slug], /services, /booking, /guest-info, /contacts |
| CL-021 | 2026-11-04 | Stage 3   | SpecialPeriod не имел cottageIds                           | Нет                             | RESOLVED | DEC-014, CHG-006                                                                     |
| CL-022 | 2026-11-04 | Stage 3   | no-control-regex блокирует regex для control chars         | Нет                             | RESOLVED | DEC-015, CHG-007                                                                     |
| CL-023 | 2026-11-04 | Stage 3   | preserve-caught-error требует cause                        | Нет                             | RESOLVED | DEC-016, CHG-008                                                                     |
| CL-024 | 2026-11-04 | Stage 3   | maskPhoneForLog баг форматирования                         | Нет                             | RESOLVED | DEC-017                                                                              |

---

## 16. Реестр решений (DEC) — полный

| ID      | Дата       | Этап        | Решение                                                            | Статус               | Влияние              |
| ------- | ---------- | ----------- | ------------------------------------------------------------------ | -------------------- | -------------------- |
| DEC-001 | 2026-10-21 | Stage 2+    | Атомарные коммиты по слоям                                         | IMPLEMENTED          | git procedure        |
| DEC-002 | 2026-10-20 | Block B     | Не использовать eslint-config-next@16 напрямую                     | IMPLEMENTED          | lint config          |
| DEC-003 | 2026-10-21 | Stage 2     | next/font/local не принимает subsets                               | IMPLEMENTED          | fonts                |
| DEC-004 | 2026-10-21 | Stage 2     | Использовать vitest.config.mts                                     | IMPLEMENTED          | tests                |
| DEC-005 | 2026-10-21 | Stage 2     | allowedDevOrigins для Playwright/e2e                               | IMPLEMENTED          | dev/e2e              |
| DEC-006 | 2026-10-21 | Stage 2     | Build-изменения tsconfig.json как канон                            | IMPLEMENTED          | typescript           |
| DEC-007 | 2026-10-21 | Stage 3     | Stage 3 реализует контракт формы/API, не полный visual UI /booking | APPROVED             | scope                |
| DEC-008 | 2026-10-21 | Merged plan | Объединить v10.4 FINAL и v10.4.1 в v10.4.2 FINAL MERGED            | IMPLEMENTED          | documentation        |
| DEC-009 | 2026-10-21 | Stage 3     | bookingId: ZG-YYMMDD-XXXXXX, honeypot: ZG-REJECTED                 | APPROVED             | API/email/UI         |
| DEC-010 | 2026-10-21 | Stage 3     | Consent version: 2026-10-21-v1, в письмо, не в fingerprint         | APPROVED             | email/legal/antispam |
| DEC-011 | 2026-10-21 | Stage 3     | Canonical fingerprint:                                             | -разделённый payload | APPROVED             | antispam |
| DEC-012 | 2026-10-21 | Stage 3     | components/forms — отдельная папка                                 | APPROVED             | structure            |
| DEC-013 | 2026-10-21 | Stage 5     | middleware.ts обязателен для www → apex                            | APPROVED             | routing              |
| DEC-014 | 2026-11-04 | Stage 3     | SpecialPeriod дополнен cottageIds: string[]                        | IMPLEMENTED          | types, pricing       |
| DEC-015 | 2026-11-04 | Stage 3     | no-control-regex обход через codePointAt()                         | VERIFIED             | validation           |
| DEC-016 | 2026-11-04 | Stage 3     | preserve-caught-error: добавлен cause                              | VERIFIED             | email                |
| DEC-017 | 2026-11-04 | Stage 3     | maskPhoneForLog: исправлен формат (убран лишний пробел)            | VERIFIED             | logger, email        |
| DEC-018 | 2026-11-04 | Stage 3     | Unused formatDateDisplay удалена из калькулятора                   | VERIFIED             | calculator           |
| DEC-019 | 2026-11-04 | Stage 3     | .env.example: исправлена опечатка 86400000s                        | VERIFIED             | config               |

---

## 17. Реестр доказательств (EVID) — полный

| ID       | Тип        | Описание                                                           | Этап    | Статус   | Ссылка/loc    |
| -------- | ---------- | ------------------------------------------------------------------ | ------- | -------- | ------------- |
| EVID-001 | report     | block-b-report-20261020-132837.md                                  | Block B | DONE     | repo/artifact |
| EVID-002 | git        | атомарная серия коммитов stage-2                                   | Stage 2 | DONE     | git history   |
| EVID-003 | plan       | v10.4.2 FINAL MERGED                                               | All     | ACTIVE   | docs          |
| EVID-004 | control    | control.v10.4.2.2-r1                                               | All     | ACTIVE   | repo docs     |
| EVID-005 | test       | Stage 2 unit/e2e baseline PASS                                     | Stage 2 | VERIFIED | CI/local gate |
| EVID-006 | audit      | production audit 0 vulnerabilities                                 | Stage 2 | VERIFIED | yarn audit    |
| EVID-007 | repo state | Stage 2 baseline                                                   | Stage 2 | VERIFIED | repo          |
| EVID-008 | git        | feat(stage-3): add core domain types and static data               | Stage 3 | DONE     | git           |
| EVID-009 | git        | feat(stage-3): add config, dates, phone, pricing, uuid utilities   | Stage 3 | DONE     | git           |
| EVID-010 | git        | test(stage-3): add unit contracts for core utilities               | Stage 3 | DONE     | git           |
| EVID-011 | git        | feat(stage-3): add sqlite antispam and idempotency layer           | Stage 3 | DONE     | git           |
| EVID-012 | git        | test(stage-3): add sqlite antispam contracts                       | Stage 3 | DONE     | git           |
| EVID-013 | git        | feat(stage-3): add security, request-body, logger, email transport | Stage 3 | DONE     | git           |
| EVID-014 | git        | fix(stage-3): correct phone mask format in logger                  | Stage 3 | DONE     | git           |
| EVID-015 | git        | test(stage-3): add security, request-body, logger, email contracts | Stage 3 | DONE     | git           |
| EVID-016 | git        | feat(stage-3): add booking validation schema                       | Stage 3 | DONE     | git           |
| EVID-017 | git        | test(stage-3): add booking validation contracts                    | Stage 3 | DONE     | git           |
| EVID-018 | git        | feat(stage-3): add informational cottage calculator                | Stage 3 | DONE     | git           |
| EVID-019 | test       | Unit gate: 124 tests, 13 files, ALL PASS                           | Stage 3 | VERIFIED | yarn test:run |
| EVID-020 | build      | yarn build PASS                                                    | Stage 3 | VERIFIED | next build    |
| EVID-021 | lint       | yarn lint PASS                                                     | Stage 3 | VERIFIED | eslint        |
| EVID-022 | type-check | yarn type-check PASS                                               | Stage 3 | VERIFIED | tsc           |
| EVID-023 | format     | yarn format:check PASS                                             | Stage 3 | VERIFIED | prettier      |
| EVID-024 | isolation  | Calculator isolation verified                                      | Stage 3 | VERIFIED | grep checks   |

---

## 18. Декомпозиция задач (TASK) — полный

| ID       | Задача                                                                | Зависимости                            | Статус   | Коммит/EVID |
| -------- | --------------------------------------------------------------------- | -------------------------------------- | -------- | ----------- |
| TASK-301 | types/index.ts                                                        | —                                      | DONE     | EVID-008    |
| TASK-302 | lib/data/cottages.ts                                                  | TASK-301                               | DONE     | EVID-008    |
| TASK-303 | lib/data/services.ts                                                  | TASK-301                               | DONE     | EVID-008    |
| TASK-304 | lib/data/holiday-prices.ts                                            | TASK-301                               | DONE     | EVID-008    |
| TASK-305 | lib/data/faq, tips, payment-methods, rules, ratings, legacy-redirects | TASK-301                               | DONE     | EVID-008    |
| TASK-306 | lib/config.ts                                                         | TASK-301                               | DONE     | EVID-009    |
| TASK-307 | lib/dates.ts                                                          | TASK-301                               | DONE     | EVID-009    |
| TASK-308 | lib/phone.ts                                                          | TASK-301                               | DONE     | EVID-009    |
| TASK-309 | lib/pricing.ts                                                        | TASK-301, 302, 304, 307                | DONE     | EVID-009    |
| TASK-310 | lib/uuid.ts                                                           | TASK-301, 307                          | DONE     | EVID-009    |
| TASK-311 | lib/db.ts                                                             | TASK-306                               | DONE     | EVID-011    |
| TASK-312 | lib/spam.ts                                                           | TASK-306, 311                          | DONE     | EVID-011    |
| TASK-313 | lib/security.ts                                                       | TASK-306                               | DONE     | EVID-013    |
| TASK-314 | lib/request-body.ts                                                   | —                                      | DONE     | EVID-013    |
| TASK-315 | lib/logger.ts                                                         | TASK-308                               | DONE     | EVID-013    |
| TASK-316 | lib/email.ts                                                          | TASK-306, 307, 308, 315                | DONE     | EVID-013    |
| TASK-317 | lib/validation/booking.ts                                             | TASK-301, 302, 303, 307, 308, 310      | DONE     | EVID-016    |
| TASK-318 | components/widgets/CottageCalculator.tsx                              | TASK-301, 302, 304, 307, 309           | DONE     | EVID-018    |
| TASK-319 | app/api/booking/route.ts                                              | TASK-311, 312, 313, 314, 315, 316, 317 | **OPEN** | —           |
| TASK-320 | app/api/health/route.ts                                               | TASK-311                               | **OPEN** | —           |
| TASK-321 | Unit tests dates/phone/pricing/uuid/config                            | TASK-306–310                           | DONE     | EVID-010    |
| TASK-322 | Unit tests spam/db                                                    | TASK-311, 312                          | DONE     | EVID-012    |
| TASK-323 | Unit tests security/request-body/logger/email                         | TASK-313–316                           | DONE     | EVID-015    |
| TASK-324 | Unit tests validation/booking                                         | TASK-317                               | DONE     | EVID-017    |
| TASK-325 | Unit tests legacy redirects data                                      | TASK-305                               | **OPEN** | —           |
| TASK-326 | E2E tests API/booking                                                 | TASK-319                               | **OPEN** | —           |
| TASK-327 | Финальный gate Этапа 3                                                | все                                    | **OPEN** | —           |

---

## 19. Процедура работы

### 19.1. Перед каждым коммитом

```bash
yarn format
yarn lint
yarn type-check
yarn test:run
yarn build
```

Если затронуты e2e/UI/тема/роутинг:

```bash
pkill -f "next dev" || true
yarn test:e2e
```

Перед коммитом:

```bash
git status --short
git diff --staged
```

Правило:

> Не коммитить, если есть незафиксированное отклонение от плана без `DEV`/`DEC`.

### 19.2. Перед этапом

- прочитать соответствующий раздел мастер-плана;
- открыть секцию этапа в этом журнале;
- проверить Entry Criteria;
- убедиться, что нет новых `BLOCK` High/Critical;
- создать ветку, если используется branch flow;
- зафиксировать стартовый коммит;
- при необходимости добавить `TASK` декомпозицию.

### 19.3. Во время этапа

Все находки должны попасть в один из журналов:

| Находка                            | Куда писать |
| ---------------------------------- | ----------- |
| «А вот тут непонятно, как считать» | CL          |
| «Решили делать так»                | DEC         |
| «План нужно изменить навсегда»     | CHG         |
| «Сделали не как в плане»           | DEV         |
| «Может сломаться потом»            | RISK        |
| «Не можем запустить/продолжить»    | BLOCK       |
| «Есть доказательство выполнения»   | EVID        |

### 19.4. После этапа

- прогнать gate команды;
- заполнить Exit Criteria;
- обновить статусы `CHK`;
- закрыть/обновить `DEV`, `CL`, `RISK`;
- добавить `EVID`;
- написать Handoff Notes;
- установить статус этапа;
- при необходимости создать `CHG` для переноса в мастер-план.

---

## 20. Шаблон closure record этапа

```text
Stage:
Date:
Status: DONE / PARTIAL / BLOCKED / VERIFIED
Entry criteria:
- ...
Delivered:
- ...
Deferred:
- ...
Tests:
- yarn format:check:
- yarn lint:
- yarn type-check:
- yarn test:run:
- yarn build:
- yarn test:e2e:
- yarn audit --groups dependencies:
- yarn audit:
- git status:
Decisions made:
- DEC-...
Clarifications opened:
- CL-...
Deviations:
- DEV-...
Risks updated:
- RISK-...
Evidence:
- EVID-...
Handoff notes:
- ...
Ready for next stage: YES / NO
```

---

## 21. Шаблон Stage 3 closure record (для заполнения по завершении)

```text
Stage: 3
Date: TBD
Status: PENDING
Entry criteria: ALL PASS (см. 5.3)
Delivered:
- Пакеты 1-6: DONE (см. 5.4)
- Пакет 7: /api/booking — PENDING
- Пакет 8: /api/health — PENDING
- Пакет 9: финальные тесты/gate — PENDING
Deferred:
- Visual UI /booking → Stage 4 (DEC-007)
Tests:
- yarn format:check: PASS (текущий)
- yarn lint: PASS (текущий)
- yarn type-check: PASS (текущий)
- yarn test:run: PASS (текущий, 124 tests / 13 files)
- yarn build: PASS (текущий)
- yarn test:e2e: PENDING
- yarn audit --groups dependencies: PENDING
- yarn audit: PENDING
- git status: CLEAN (текущий)
Decisions made:
- DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019
Clarifications opened:
- CL-021, CL-022, CL-023, CL-024 (all RESOLVED)
Deviations:
- DEV-001 – DEV-006 (all ACCEPTED or FIXED)
Risks updated:
- RISK-302..310 → MITIGATED
- RISK-301 → OPEN (нужен API)
- RISK-018 → PARTIAL, RISK-019/020 → OPEN
Evidence:
- EVID-008 – EVID-024
Handoff notes:
- см. 5.14
Ready for next stage: PENDING
```

---

## 22. Вопросы для Gate Report Этапа 3

Ответы должны быть зафиксированы в Gate Report.

| #   | Вопрос                                                                     | Статус                                                   |
| --- | -------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1   | Все ли данные коттеджей и услуг соответствуют v10.4.2?                     | YES (provisional, CL-001)                                |
| 2   | Все ли цены помечены как provisional, если не подтверждены заказчиком?     | YES (TODO в descriptions)                                |
| 3   | Калькулятор действительно изолирован от формы/API/email?                   | YES (EVID-024)                                           |
| 4   | API отклоняет любые расчётные поля?                                        | PENDING (нужен API route; Zod strict уже покрыт тестами) |
| 5   | Письмо не содержит расчёт?                                                 | YES (EVID-015, email tests)                              |
| 6   | SQLite не хранит PII?                                                      | YES (EVID-012, spam tests)                               |
| 7   | Логи маскируют PII?                                                        | YES (EVID-015, logger tests)                             |
| 8   | Idempotency и duplicate fingerprint работают по канонической сериализации? | YES (EVID-012)                                           |
| 9   | Pending locks не остаются ложно после ошибки письма?                       | YES (EVID-012, error cleanup tests)                      |
| 10  | Stale pending перезахватывается?                                           | YES (EVID-012)                                           |
| 11  | SMTP total timeout меньше pending stale?                                   | YES (EVID-010, config contracts)                         |
| 12  | Bookkeeping failure policy возвращает success при SMTP success?            | PENDING (нужен API route)                                |
| 13  | bookingId имеет фиксированный формат?                                      | YES (EVID-010)                                           |
| 14  | Consent version попадает в письмо?                                         | YES (EVID-015)                                           |
| 15  | Honeypot возвращает fake success и не пишет в SQLite?                      | YES (EVID-012)                                           |
| 16  | Origin check блокирует отсутствие заголовков?                              | YES (EVID-015)                                           |
| 17  | Body limit 64 KB работает?                                                 | YES (EVID-015)                                           |
| 18  | Zod .strict() работает?                                                    | YES (EVID-017)                                           |
| 19  | Unit tests покрывают все контракты?                                        | YES (124 tests / 13 files)                               |
| 20  | E2E baseline не сломан?                                                    | PENDING                                                  |
| 21  | Production audit 0 vulnerabilities?                                        | PENDING                                                  |
| 22  | Все коммиты атомарные и с префиксом stage-3?                               | YES (EVID-008 – EVID-018)                                |
| 23  | Все отклонения оформлены?                                                  | YES (DEV-001 – DEV-006)                                  |
| 24  | Все новые решения внесены в DEC?                                           | YES (DEC-014 – DEC-019)                                  |
| 25  | Есть ли Handoff notes для Stage 4?                                         | YES (5.14)                                               |

---

## 23. Метрики производительности (для Stage 6)

| Метрика                      | Цель                        |
| ---------------------------- | --------------------------- |
| LCP                          | ≤ 2.5s на симулированном 4G |
| CLS                          | 0                           |
| Hero SVG overlay             | ≤ 30 KB uncompressed        |
| Desktop base images суммарно | ≤ 800 KB                    |
| Mobile base images суммарно  | ≤ 500 KB                    |
| Desktop hero light/dark WebP | ≤ 400 KB each               |
| Desktop hero light/dark AVIF | ≤ 250 KB each               |
| Mobile hero light/dark WebP  | ≤ 250 KB each               |
| Mobile hero light/dark AVIF  | ≤ 180 KB each               |

Если бюджет не пройден — Stage 6 не закрывается без официального `DEV`/`DEC`.

---

## 24. Правила закрытия любого этапа

```
[ ] Entry criteria были PASS
[ ] Scope выполнен или отклонения оформлены
[ ] Все CHK обновлены
[ ] Все DEC записаны
[ ] Все CL записаны
[ ] Все DEV записаны и имеют статус
[ ] Все RISK обновлены
[ ] Все BLOCK обновлены
[ ] Все EVID приложены
[ ] Gate команды пройдены
[ ] Handoff notes заполнены
[ ] Статус этапа обновлён
[ ] Готовность следующего этапа оценена
```

---

Конец журнала контроля этапов `control.v10.4.2.2-r1`.

---
