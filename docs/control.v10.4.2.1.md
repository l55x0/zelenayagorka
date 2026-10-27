Ниже — второй документ: **операционный журнал контроля этапов, уточнений, решений, отклонений и приёмки**. Он предназначен работать вместе с `v10.4.2 FINAL MERGED` как управляющий слой поверх нормативного плана.

````markdown
# ЖУРНАЛ КОНТРОЛЯ ЭТАПОВ РЕАЛИЗАЦИИ

## Проект: «Зелёная Горка» — информационный сайт V1

### Версия документа: `control.v10.4.2.1`

### Дата фиксации: `2026-10-21`

### Нормативный план: `v10.4.2 FINAL MERGED`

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
> **Настоящий документ — оперативный источник правды по статусу, решениям, уточнениям, отклонениям и приёмке.**

Если в коде, тестах, конфиге или UX появляется решение, которое не описано в мастер-плане, оно должно быть сначала зафиксировано здесь как `DEC`, `CL`, `CHG` или `DEV`, а уже затем реализовано или исправлено.

---

## 1. Правила работы с документом

### 1.1. Иерархия документов

Приоритет источников:

1. `v10.4.2 FINAL MERGED` — основной нормативный план.
2. Настоящий `control.v10.4.2.1` — операционный контроль.
3. Фактическое состояние репозитория, коммиты, тесты, CI/CD, deploy-артефакты.
4. Старые версии планов: только как исторический контекст.

Правило конфликта:

- если мастер-план и код расходятся — код не считается правильным автоматически;
- сначала фиксируется `DEV` или `CL`;
- затем принимается решение: исправить код или оформить изменение плана через `CHG`.

---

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

---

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
````

ID не переиспользуются. Записи не удаляются, только меняют статус.

---

### 1.4. Статусы записей

#### Статусы этапов

| Статус        | Значение                           |
| ------------- | ---------------------------------- |
| `DONE`        | этап завершён                      |
| `VERIFIED`    | этап завершён и проверен           |
| `NEXT`        | следующий этап                     |
| `IN_PROGRESS` | этап начат                         |
| `PENDING`     | этап ещё не начат                  |
| `BLOCKED`     | этап заблокирован                  |
| `PARTIAL`     | часть выполнена, остаток перенесён |

#### Статусы задач и чек-листов

| Статус        | Значение      |
| ------------- | ------------- |
| `OPEN`        | не сделано    |
| `IN_PROGRESS` | делается      |
| `DONE`        | сделано       |
| `VERIFIED`    | проверено     |
| `N/A`         | не применимо  |
| `BLOCKED`     | заблокировано |

#### Статусы уточнений, решений, изменений

| Статус        | Значение                     |
| ------------- | ---------------------------- |
| `PROPOSED`    | предложено, не утверждено    |
| `APPROVED`    | утверждено                   |
| `REJECTED`    | отклонено                    |
| `IMPLEMENTED` | реализовано                  |
| `VERIFIED`    | проверено                    |
| `DEFERRED`    | отложено                     |
| `SUPERSEDED`  | заменено более новой записью |

#### Статусы отклонений

| Статус                 | Значение                       |
| ---------------------- | ------------------------------ |
| `DETECTED`             | обнаружено                     |
| `TRIAGED`              | рассмотрено                    |
| `ACCEPTED`             | принято как допустимое         |
| `FIX_REQUIRED`         | требует исправления            |
| `FIXED`                | исправлено                     |
| `PLAN_UPDATE_REQUIRED` | требует изменения мастер-плана |

---

### 1.5. Procedure: как вести этап

Перед началом этапа:

1. открыть секцию этапа в настоящем документе;
2. заполнить `Entry Criteria`;
3. убедиться, что все `BLOCK` предыдущего этапа закрыты или осознанно перенесены;
4. зафиксировать стартовую ветку/коммит/дату;
5. при необходимости добавить `TASK` декомпозицию.

Во время этапа:

1. все неожиданные находки записывать как `CL`;
2. все управленческие/технические решения записывать как `DEC`;
3. все отступления от плана записывать как `DEV`;
4. все постоянные изменения плана оформлять как `CHG`;
5. все доказательства прикреплять как `EVID`.

После этапа:

1. заполнить `Exit Criteria`;
2. прогнать обязательные команды gate;
3. зафиксировать коммиты/теги/артефакты;
4. вынести вердикт: `DONE`, `PARTIAL`, `BLOCKED`;
5. передать следующий этап через `Handoff Notes`.

---

## 2. Текущий контрольный срез на `2026-10-21`

### 2.1. Общий статус проекта

| Параметр                          | Значение                                                        |
| --------------------------------- | --------------------------------------------------------------- |
| Нормативный план                  | `v10.4.2 FINAL MERGED`                                          |
| Контрольный документ              | `control.v10.4.2.1`                                             |
| Текущий разрешённый этап          | `Этап 3`                                                        |
| Stage 2                           | `DONE / VERIFIED`                                               |
| Block B                           | `DONE / PASS`                                                   |
| Ready for Stage 3                 | `YES`                                                           |
| Blocking issues for Stage 3       | `NONE`                                                          |
| Blocking issues for public launch | `YES`, см. `BLOCK` register                                     |
| Production readiness              | `NOT READY`                                                     |
| Current focus                     | данные, калькулятор, форма/API, антиспам, email, unit contracts |

---

### 2.2. Статус этапов

| Этап    | Название                                               |                     Статус | Gate    | Доказательства                      | Комментарий                                                                           |
| ------- | ------------------------------------------------------ | -------------------------: | ------- | ----------------------------------- | ------------------------------------------------------------------------------------- |
| 0       | Подготовка среды, бренд-ассеты, hero-медиа, git/vscode | `DONE / PARTIAL BY DESIGN` | PASS    | локальная среда, SVG, шрифты        | Крупные растровые hero-изображения намеренно не в git; доставка через `shared/images` |
| 1       | Сведение продуктовых и архитектурных решений           |                     `DONE` | PASS    | `v10.4 FINAL`, `v10.4.1`, `v10.4.2` | Решения зафиксированы                                                                 |
| 1.5     | UI-merged RC2                                          |                     `DONE` | PASS    | `v10.4 FINAL`                       | UI-детали сохранены и восстановлены                                                   |
| Block B | Проверка совместимости стека                           |                     `DONE` | PASS    | `block-b-report-20261020-132837.md` | Yarn 1.22.22, Node 24.21.0, ESLint workaround                                         |
| 2       | Новый проект и core UI baseline                        |          `DONE / VERIFIED` | PASS    | атомарные `stage-2` коммиты         | Layout, тема, шрифты, токены, UI-kit, baseline tests                                  |
| 3       | Данные, калькулятор, форма, API                        |                     `NEXT` | PENDING | —                                   | Следующий этап                                                                        |
| 4       | UI страниц                                             |                  `PENDING` | PENDING | —                                   | Зависит от Stage 3                                                                    |
| 5       | SEO / Schema / legacy redirects                        |                  `PENDING` | PENDING | —                                   | Зависит от Stage 4                                                                    |
| 6       | Тесты, audit, hero budget, accessibility               |                  `PENDING` | PENDING | —                                   | Зависит от Stage 4/5                                                                  |
| 7       | Деплой и smoke test                                    |                  `PENDING` | PENDING | —                                   | Зависит от Stage 6 и infra readiness                                                  |
| 8       | Наполнение и публичный запуск                          |                  `PENDING` | PENDING | —                                   | Требует закрытия launch blockers                                                      |

---

### 2.3. Ключевые артефакты на текущий момент

| ID         | Тип         | Описание                                               | Статус     |
| ---------- | ----------- | ------------------------------------------------------ | ---------- |
| `EVID-001` | artifact    | `block-b-report-20261020-132837.md`                    | `DONE`     |
| `EVID-002` | git history | атомарная серия коммитов `stage-2`                     | `DONE`     |
| `EVID-003` | plan        | `v10.4.2 FINAL MERGED`                                 | `ACTIVE`   |
| `EVID-004` | control     | настоящий документ `control.v10.4.2.1`                 | `ACTIVE`   |
| `EVID-005` | repo state  | Stage 2 baseline: layout, theme, fonts, tokens, UI-kit | `VERIFIED` |

---

## 3. Универсальные gate-правила для всех этапов

### 3.1. Entry Criteria — когда этап можно начинать

Этап можно начинать, если:

1. предыдущий этап имеет статус `DONE` или `VERIFIED`;
2. нет открытых `BLOCK` критичности `High` для текущего этапа;
3. нормативный план содержит достаточную спецификацию;
4. окружение соответствует зафиксированному стеку;
5. репозиторий в чистом состоянии или WIP явно изолирован;
6. есть понятная декомпозиция на коммиты/задачи;
7. есть минимальный набор тестов или план их добавления;
8. все временные заглушки помечены как `TODO` / `mock` / `dev-only`.

---

### 3.2. Exit Criteria — когда этап можно закрыть

Этап закрывается, если:

1. все declared deliverables выполнены;
2. обязательные команды gate прошли;
3. нет незафиксированных отклонений от плана;
4. все новые решения записаны как `DEC`;
5. все найденные недоопределённости записаны как `CL`;
6. все отклонения записаны как `DEV` и имеют статус;
7. доказательства приложены как `EVID`;
8. handoff notes для следующего этапа заполнены;
9. production launch blockers, если появились, внесены в `BLOCK` register.

---

### 3.3. Обязательные команды gate для этапов разработки

Базовый gate:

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

Дополнительно для этапов с API/email/антиспамом:

```bash
EMAIL_DRY_RUN=true yarn test:run
```

и ручная/автоматическая проверка dry-run письма.

---

## 4. Этап 2 — Closure record

### 4.1. Статус

```text
Stage 2: DONE / VERIFIED
Ready for Stage 3: YES
```

### 4.2. Что было сделано

- чистый проект на Next.js 16 App Router;
- React 19;
- TypeScript 5.9;
- Tailwind CSS 4 CSS-first;
- Yarn 1.22.22;
- единственный lockfile `yarn.lock`;
- удаление boilerplate `create-next-app`;
- канонический `.gitignore`;
- ESLint flat config без прямого `eslint-config-next`;
- Prettier с `prettier-plugin-tailwindcss`;
- self-hosted Inter/Montserrat;
- design tokens;
- inline anti-FOUC theme script;
- Header;
- MobileSheet;
- Footer;
- SkipLink;
- ThemeSwitcher;
- LogoMonogram / LogoWordmark;
- UI-kit baseline;
- базовые `lib/data/site.ts` и `lib/data/navigation.ts`;
- unit-тест `cn`;
- e2e smoke;
- production audit 0 vulnerabilities.

### 4.3. Фактические коммиты

```text
chore(stage-2): remove create-next-app boilerplate and normalize gitignore
chore(stage-2): lock toolchain and baseline configs
feat(stage-2): add design tokens and self-hosted fonts
feat(stage-2): add core layout and ui kit
test(stage-2): add baseline smoke tests
fix(stage-2): allow loopback dev origins so e2e hydrates
chore(stage-2): remove leftover scaffold README
```

### 4.4. Принятые процедурные изменения

| ID        | Тип      | Описание                                                                                                             | Статус                   |
| --------- | -------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `DEC-001` | decision | Для Stage 2 и далее использовать атомарные коммиты по слоям вместо одного большого коммита                           | `APPROVED / IMPLEMENTED` |
| `DEC-002` | decision | `eslint-config-next@16` не используется напрямую в финальной ESLint конфигурации до отдельной проверки совместимости | `APPROVED / IMPLEMENTED` |
| `DEC-003` | decision | `next/font/local` не использует `subsets`                                                                            | `APPROVED / IMPLEMENTED` |
| `DEC-004` | decision | `vitest.config.mts` используется вместо `vitest.config.ts`                                                           | `APPROVED / IMPLEMENTED` |
| `DEC-005` | decision | `allowedDevOrigins` добавлен для корректной работы Playwright/e2e в dev                                              | `APPROVED / IMPLEMENTED` |
| `DEC-006` | decision | результат `next build` по `tsconfig.json` принимается как канон, ручная перезапись не выполняется без причины        | `APPROVED / IMPLEMENTED` |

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

## 5. Этап 3 — Контрольный лист

## 5.1. Название

```text
Этап 3. Данные, калькулятор, форма/API, антиспам, email, unit contracts
```

## 5.2. Цель этапа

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

## 5.3. Scope этапа

### Входит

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
tests/unit/*
```

### Не входит полностью, но может иметь заглушку/контракт

```text
полноценный UI страницы /booking
полноценный UI всех страниц
Hero
Lightbox
SEO metadata в полном объёме
legacy redirects runtime
deploy
production email enablement
```

### Важное уточнение по границе Stage 3 / Stage 4

| ID        | Тип      | Описание                                                                                                                                                                                                                                                                                                                          | Статус     |
| --------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `DEC-007` | decision | Stage 3 обязан реализовать контракт формы, валидацию, API, калькулятор и email. Полноценный visual UI страницы `/booking` и всех страниц относится к Stage 4. Если в Stage 3 создаётся страница `/booking`, она может быть минимальной/заглушечной, но не должна нарушать контракт: без calculator snapshot, без расчёта в письме | `APPROVED` |

---

## 5.4. Entry Criteria для Stage 3

| ID        | Проверка                                         |     Статус | Комментарий |
| --------- | ------------------------------------------------ | ---------: | ----------- |
| `CHK-301` | Stage 2 закрыт как `DONE / VERIFIED`             | `VERIFIED` | —           |
| `CHK-302` | Node.js 24.21.0                                  | `VERIFIED` | —           |
| `CHK-303` | Yarn 1.22.22                                     | `VERIFIED` | —           |
| `CHK-304` | `yarn.lock` единственный lockfile                | `VERIFIED` | —           |
| `CHK-305` | baseline dependencies соответствуют `v10.4.2`    | `VERIFIED` | —           |
| `CHK-306` | ESLint flat config workaround активен            | `VERIFIED` | —           |
| `CHK-307` | inline theme script работает                     | `VERIFIED` | —           |
| `CHK-308` | self-hosted fonts работают без `subsets`         | `VERIFIED` | —           |
| `CHK-309` | unit baseline зелёный                            | `VERIFIED` | —           |
| `CHK-310` | e2e baseline зелёный                             | `VERIFIED` | —           |
| `CHK-311` | production audit 0 vulnerabilities               | `VERIFIED` | —           |
| `CHK-312` | мастер-план `v10.4.2` самодостаточен для Stage 3 | `VERIFIED` | —           |
| `CHK-313` | нет High blockers для Stage 3                    | `VERIFIED` | —           |

Итог:

```text
Stage 3 Entry: PASS
```

---

## 5.5. Выходные критерии Stage 3

Stage 3 считается закрытым, если выполнены все пункты.

### Данные и типы

| ID        | Критерий                                                                                                                                                                           | Статус |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `CHK-320` | `types/index.ts` содержит типы для Cottage, Service, SpecialPeriod, CalculatorInput, CalculatorResult, BookingRequest, BookingResponse, ValidationFieldError, LegacyRedirect и др. | `OPEN` |
| `CHK-321` | `lib/data/cottages.ts` содержит 4 коттеджа с ценами, залогами, slug, названиями                                                                                                    | `OPEN` |
| `CHK-322` | `lib/data/services.ts` содержит услуги `banya-1`, `banya-2`, `chan`, `besedka`, `palatka`, `sup-board`                                                                             | `OPEN` |
| `CHK-323` | `lib/data/holiday-prices.ts` поддерживает спец-периоды и mock policy                                                                                                               | `OPEN` |
| `CHK-324` | `lib/data/legacy-redirects.ts` содержит карту редиректов и catch-all последним                                                                                                     | `OPEN` |
| `CHK-325` | все моки/заглушки явно помечены как dev/test или TODO                                                                                                                              | `OPEN` |

### Утилиты

| ID        | Критерий                                                              | Статус |
| --------- | --------------------------------------------------------------------- | ------ |
| `CHK-330` | `lib/dates.ts` корректно работает с `Asia/Yekaterinburg` через `Intl` | `OPEN` |
| `CHK-331` | `lib/dates.ts` не содержит хардкод `UTC+5` в бизнес-логике            | `OPEN` |
| `CHK-332` | `lib/phone.ts` нормализует российские номера в `+7XXXXXXXXXX`         | `OPEN` |
| `CHK-333` | `lib/pricing.ts` реализует формулы калькулятора                       | `OPEN` |
| `CHK-334` | `lib/uuid.ts` генерирует валидные UUID                                | `OPEN` |
| `CHK-335` | `lib/config.ts` валидирует/экспортирует env-контракты                 | `OPEN` |

### Антиспам и SQLite

| ID        | Критерий                                                           | Статус |
| --------- | ------------------------------------------------------------------ | ------ |
| `CHK-340` | `lib/db.ts` создаёт/открывает SQLite с WAL и busy_timeout          | `OPEN` |
| `CHK-341` | idempotency таблица реализована                                    | `OPEN` |
| `CHK-342` | duplicates таблица реализована                                     | `OPEN` |
| `CHK-343` | cleanup expired выполняется на запросах                            | `OPEN` |
| `CHK-344` | `BEGIN IMMEDIATE` используется для атомарной блокировки            | `OPEN` |
| `CHK-345` | pending stale policy работает                                      | `OPEN` |
| `CHK-346` | duplicate TTL policy работает                                      | `OPEN` |
| `CHK-347` | PII не хранится в SQLite                                           | `OPEN` |
| `CHK-348` | HMAC fingerprint использует каноническую сериализацию из `v10.4.2` | `OPEN` |

### Security и logging

| ID        | Критерий                                                       | Статус |
| --------- | -------------------------------------------------------------- | ------ |
| `CHK-350` | `verifyOrigin` реализован согласно плану                       | `OPEN` |
| `CHK-351` | `Sec-Fetch-Site`, `Origin`, `Referer` fallback покрыты тестами | `OPEN` |
| `CHK-352` | отсутствие заголовков блокирует запрос                         | `OPEN` |
| `CHK-353` | body limit 64 KB реализован                                    | `OPEN` |
| `CHK-354` | `lib/logger.ts` маскирует PII                                  | `OPEN` |
| `CHK-355` | `console.log(req.body)` запрещён и отсутствует в коде          | `OPEN` |

### Email

| ID        | Критерий                                        | Статус |
| --------- | ----------------------------------------------- | ------ |
| `CHK-360` | Nodemailer transport конфигурируется из env     | `OPEN` |
| `CHK-361` | SMTP timeouts соответствуют контракту           | `OPEN` |
| `CHK-362` | total timeout меньше `PENDING_STALE_MS`         | `OPEN` |
| `CHK-363` | retries = 0                                     | `OPEN` |
| `CHK-364` | письмо содержит только данные пользователя      | `OPEN` |
| `CHK-365` | письмо не содержит calculator snapshot / расчёт | `OPEN` |
| `CHK-366` | `text/plain` обязателен                         | `OPEN` |
| `CHK-367` | HTML простой, без внешних картинок/трекеров     | `OPEN` |
| `CHK-368` | пользовательские данные экранируются            | `OPEN` |
| `CHK-369` | `EMAIL_DRY_RUN=true` работает в dev             | `OPEN` |
| `CHK-370` | bookkeeping failure policy реализована          | `OPEN` |

### Форма/API контракт

| ID        | Критерий                                                                             | Статус |
| --------- | ------------------------------------------------------------------------------------ | ------ |
| `CHK-380` | Zod-схема включает только разрешённые поля                                           | `OPEN` |
| `CHK-381` | Zod-схема использует `.strict()`                                                     | `OPEN` |
| `CHK-382` | `calculatorSnapshot`, `subtotal`, `total`, `discount`, `prepay`, `deposit` запрещены | `OPEN` |
| `CHK-383` | honeypot `website` обрабатывается как fake success                                   | `OPEN` |
| `CHK-384` | idempotencyKey обязателен и валидируется как UUID                                    | `OPEN` |
| `CHK-385` | server hard validation дат, гостей, телефона, email, ФИО, согласия реализована       | `OPEN` |
| `CHK-386` | HTTP-ответы соответствуют таблице из `v10.4.2`                                       | `OPEN` |
| `CHK-387` | `bookingId` генерируется в формате `ZG-YYMMDD-XXXXXX`                                | `OPEN` |
| `CHK-388` | honeypot возвращает `ZG-REJECTED`                                                    | `OPEN` |
| `CHK-389` | consent version включается в письмо                                                  | `OPEN` |

### Калькулятор

| ID        | Критерий                                                      | Статус |
| --------- | ------------------------------------------------------------- | ------ |
| `CHK-390` | `CottageCalculator.tsx` реализован как informational widget   | `OPEN` |
| `CHK-391` | поддерживает выбор нескольких коттеджей                       | `OPEN` |
| `CHK-392` | не связан с формой/API/email                                  | `OPEN` |
| `CHK-393` | считает ночи через `Asia/Yekaterinburg`                       | `OPEN` |
| `CHK-394` | будни: вс–чт, выходные: пт–сб                                 | `OPEN` |
| `CHK-395` | скидка 10% при `nights >= 2` или `birthday`                   | `OPEN` |
| `CHK-396` | скидка не суммируется                                         | `OPEN` |
| `CHK-397` | предоплата = `ceil(total / 3 / 1000) * 1000`                  | `OPEN` |
| `CHK-398` | залог суммируется по выбранным коттеджам                      | `OPEN` |
| `CHK-399` | спец-периоды показывают warning и ссылку на `/holiday-prices` | `OPEN` |
| `CHK-400` | спец-тарифы не применяются автоматически в V1                 | `OPEN` |
| `CHK-401` | MOCK-периоды не влияют на production public price             | `OPEN` |
| `CHK-402` | дисклеймер присутствует в UI                                  | `OPEN` |
| `CHK-403` | `aria-live="polite"` для изменения итога                      | `OPEN` |

### API routes

| ID        | Критерий                                                          | Статус |
| --------- | ----------------------------------------------------------------- | ------ |
| `CHK-410` | `/api/booking` реализован                                         | `OPEN` |
| `CHK-411` | `/api/health` реализован                                          | `OPEN` |
| `CHK-412` | `/api/booking` принимает только POST JSON                         | `OPEN` |
| `CHK-413` | pipeline обработки соответствует `v10.4.2`                        | `OPEN` |
| `CHK-414` | error cleanup удаляет только pending lock текущего idempotencyKey | `OPEN` |

### Тесты

| ID        | Критерий                                      | Статус |
| --------- | --------------------------------------------- | ------ |
| `CHK-420` | unit tests для dates                          | `OPEN` |
| `CHK-421` | unit tests для phone                          | `OPEN` |
| `CHK-422` | unit tests для pricing/calculator             | `OPEN` |
| `CHK-423` | unit tests для spam/idempotency/duplicate/TTL | `OPEN` |
| `CHK-424` | unit tests для db/WAL/cleanup/atomicity       | `OPEN` |
| `CHK-425` | unit tests для security/verifyOrigin          | `OPEN` |
| `CHK-426` | unit tests для config contracts               | `OPEN` |
| `CHK-427` | unit tests для validation/booking             | `OPEN` |
| `CHK-428` | unit tests для email template/no calculation  | `OPEN` |
| `CHK-429` | unit tests для legacy redirects data          | `OPEN` |
| `CHK-430` | e2e baseline не сломан                        | `OPEN` |

### Gate команды

| ID        | Проверка                                               | Статус |
| --------- | ------------------------------------------------------ | ------ |
| `CHK-440` | `yarn format:check` PASS                               | `OPEN` |
| `CHK-441` | `yarn lint` PASS                                       | `OPEN` |
| `CHK-442` | `yarn type-check` PASS                                 | `OPEN` |
| `CHK-443` | `yarn test:run` PASS                                   | `OPEN` |
| `CHK-444` | `yarn build` PASS                                      | `OPEN` |
| `CHK-445` | `yarn test:e2e` PASS                                   | `OPEN` |
| `CHK-446` | `yarn audit --groups dependencies` = 0 vulnerabilities | `OPEN` |
| `CHK-447` | `git status --short` clean после коммитов              | `OPEN` |

---

## 5.6. Рекомендуемая декомпозиция коммитов Stage 3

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

Дополнительно, если будет создаваться минимальная страница `/booking`:

```text
feat(stage-3): add minimal booking page contract stub
```

Но visual UI формы лучше держать в Stage 4, если это не мешает тестированию API.

---

## 5.7. Обязательные уточнения, которые нужно проверить во время Stage 3

| ID       | Вопрос                                                        |                Блокирует Stage 3? | Действие                                                            |
| -------- | ------------------------------------------------------------- | --------------------------------: | ------------------------------------------------------------------- |
| `CL-301` | Являются ли цены коттеджей и услуг финальными для V1?         |                               Нет | использовать как provisional data, не подавать как публичную оферту |
| `CL-302` | Каковы точные условия возврата залога для коттеджей?          |        Нет для dev, да для launch | внести в `/rules` позже                                             |
| `CL-303` | Взимается ли залог для чана, палатки, SUP-борда?              |        Нет для dev, да для launch | оставить TODO/уточнение менеджера                                   |
| `CL-304` | Юридически корректен ли текст согласия и реквизиты оператора? |        Нет для dev, да для launch | launch blocker                                                      |
| `CL-305` | Реальные телефоны, MAX, VK, ссылки на отзывы, координаты      |        Нет для dev, да для launch | launch blocker                                                      |
| `CL-306` | Реальные праздничные цены                                     |        Нет для dev, да для launch | MOCK только dev/test                                                |
| `CL-307` | Права на AI Hero изображения                                  |    Нет для Stage 3, да для launch | зафиксировать промпты/модель/лицензию                               |
| `CL-308` | Фактическое поведение Next.js 16 с hash в redirects           |   Нет для Stage 3, да для Stage 5 | проверить на Stage 5                                                |
| `CL-309` | Trailing slash behavior                                       |   Нет для Stage 3, да для Stage 5 | проверить на Stage 5                                                |
| `CL-310` | Точный CSP без поломки hydration                              | Нет для Stage 3, да для Stage 6/7 | зафиксировать позже                                                 |
| `CL-311` | Rate limit при shared IP/NAT                                  |      Нет для Stage 3, да для prod | мониторить после deploy                                             |
| `CL-312` | Попадание письма в Inbox                                      |    Нет для dry-run, да для launch | проверить на Stage 7/8                                              |

---

## 5.8. Риски Stage 3

| ID         | Риск                                                           | Влияние                        | Митигация                                              | Статус |
| ---------- | -------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------ | ------ |
| `RISK-301` | SMTP таймаут после фактической отправки                        | дубль письма                   | total timeout, retries=0, bookkeeping success policy   | `OPEN` |
| `RISK-302` | Ложный duplicate при исправлении опечатки                      | UX                             | fingerprint включает fullName/email, TTL 30 минут      | `OPEN` |
| `RISK-303` | PII в логах                                                    | 152-ФЗ риск                    | logger redaction, запрет `console.log(req.body)`       | `OPEN` |
| `RISK-304` | Калькулятор случайно связан с формой                           | архитектурный риск             | тесты: no calculator snapshot, no calculation in email | `OPEN` |
| `RISK-305` | MOCK-праздничные цены попадут в prod                           | репутационный/юридический риск | `isMock`, dev/test only, prod text                     | `OPEN` |
| `RISK-306` | SQLite pending lock останется после краха                      | ложный duplicate               | stale pending policy, cleanup                          | `OPEN` |
| `RISK-307` | Error cleanup удалит чужой pending lock                        | конкуренция/безопасность       | удалять только по текущему idempotencyKey              | `OPEN` |
| `RISK-308` | Zod `.strict()` пропустит лишние поля из-за неправильной схемы | контракт API                   | unit tests на forbidden fields                         | `OPEN` |
| `RISK-309` | Телефон нормализуется некорректно для городских номеров        | валидация                      | тесты форматов +7/8/7/city                             | `OPEN` |
| `RISK-310` | Дата checkIn пройдёт валидацию из-за timezone ошибки           | бизнес-логика                  | Intl Asia/Yekaterinburg tests                          | `OPEN` |

---

## 5.9. Stage 3 Handoff Notes — шаблон заполнения после этапа

```text
Stage 3 status:
Completed deliverables:
Deferred items:
New decisions:
New clarifications:
Deviations:
Test results:
Commits/tags:
Known issues for Stage 4:
Launch blockers added:
Ready for Stage 4: YES/NO
```

Заполняется по факту завершения Stage 3.

---

## 6. Этап 4 — Контрольный лист

## 6.1. Название

```text
Этап 4. UI страниц
```

## 6.2. Цель

Реализовать пользовательский интерфейс всех страниц V1 поверх domain-слоя Stage 3.

## 6.3. Scope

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
- форма `/booking`;
- Hero;
- Lightbox;
- Tabs;
- MobileSheet финальный;
- Footer финальный;
- общие инфостраницы с TOC;
- страницы ошибок 404/500.

## 6.4. Entry Criteria

| ID        | Проверка                             | Статус    |
| --------- | ------------------------------------ | --------- |
| `CHK-450` | Stage 3 закрыт как `DONE / VERIFIED` | `PENDING` |
| `CHK-451` | данные коттеджей/услуг доступны      | `PENDING` |
| `CHK-452` | калькулятор реализован и изолирован  | `PENDING` |
| `CHK-453` | API контракт стабилен                | `PENDING` |
| `CHK-454` | UI-kit достаточен для страниц        | `PENDING` |
| `CHK-455` | тема, шрифты, токены работают        | `PENDING` |
| `CHK-456` | нет High blockers для UI             | `PENDING` |

## 6.5. Exit Criteria

| ID        | Критерий                                                     | Статус |
| --------- | ------------------------------------------------------------ | ------ |
| `CHK-460` | все страницы V1 рендерятся                                   | `OPEN` |
| `CHK-461` | Hero соответствует спецификации `v10.4.2`                    | `OPEN` |
| `CHK-462` | Lightbox соответствует спецификации                          | `OPEN` |
| `CHK-463` | TOC на инфостраницах соответствует спецификации              | `OPEN` |
| `CHK-464` | форма `/booking` не содержит калькулятор                     | `OPEN` |
| `CHK-465` | карточка `additional-services` имеет Sparkles и подзаголовок | `OPEN` |
| `CHK-466` | RatingCard отдельный блок после SeasonAdvantages             | `OPEN` |
| `CHK-467` | страницы ошибок 404/500 соответствуют плану                  | `OPEN` |
| `CHK-468` | доступность baseline пройдена                                | `OPEN` |
| `CHK-469` | e2e UI scenarios добавлены/проходят                          | `OPEN` |
| `CHK-470` | visual check на ширинах 375/390/768/1024/1440/1920           | `OPEN` |
| `CHK-471` | reduced motion проверен                                      | `OPEN` |
| `CHK-472` | keyboard navigation проверена                                | `OPEN` |

## 6.6. Ключевые риски Stage 4

| ID         | Риск                                         | Митигация                               |
| ---------- | -------------------------------------------- | --------------------------------------- |
| `RISK-401` | Hero превысит network budget                 | измерять рано, не ждать Stage 6         |
| `RISK-402` | Lightbox сломает focus management            | e2e и manual keyboard tests             |
| `RISK-403` | TOC active state будет нестабилен            | IntersectionObserver tests/manual check |
| `RISK-404` | UI формы начнёт передавать calculator данные | контрактные тесты и code review         |
| `RISK-405` | мобильная шапка получит запрещённые элементы | UI baseline checks                      |
| `RISK-406` | тёмная тема Hero потеряет контраст           | manual AA check                         |

---

## 7. Этап 5 — Контрольный лист

## 7.1. Название

```text
Этап 5. SEO, Schema, legacy redirects, sitemap, robots
```

## 7.2. Scope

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
- 404 page SEO behavior.

## 7.3. Entry Criteria

| ID        | Проверка                                              | Статус    |
| --------- | ----------------------------------------------------- | --------- |
| `CHK-500` | Stage 4 закрыт                                        | `PENDING` |
| `CHK-501` | финальные маршруты стабильны                          | `PENDING` |
| `CHK-502` | fixture старых 38 URL доступен                        | `PENDING` |
| `CHK-503` | данные для Schema частично доступны или помечены TODO | `PENDING` |

## 7.4. Exit Criteria

| ID        | Критерий                                                  | Статус |
| --------- | --------------------------------------------------------- | ------ |
| `CHK-510` | все старые URL из sitemap, кроме `/`, покрыты редиректами | `OPEN` |
| `CHK-511` | catch-all `/obekty/:path*` стоит последним                | `OPEN` |
| `CHK-512` | `/` не редиректится                                       | `OPEN` |
| `CHK-513` | anchor fallback работает или зафиксирован как issue       | `OPEN` |
| `CHK-514` | trailing slash behavior проверен                          | `OPEN` |
| `CHK-515` | UTM не сохраняется в new canonical URL                    | `OPEN` |
| `CHK-516` | новый sitemap включает только разрешённые маршруты        | `OPEN` |
| `CHK-517` | `/booking` has `noindex, follow`                          | `OPEN` |
| `CHK-518` | `/api/` excluded via robots                               | `OPEN` |
| `CHK-519` | FAQPage schema только на `/guest-info#faq`                | `OPEN` |
| `CHK-520` | нет `AggregateRating`                                     | `OPEN` |
| `CHK-521` | metadataBase корректен                                    | `OPEN` |
| `CHK-522` | OG/Twitter/canonical проверены                            | `OPEN` |

## 7.5. Ключевые уточнения Stage 5

| ID       | Вопрос                                                              | Статус               |
| -------- | ------------------------------------------------------------------- | -------------------- |
| `CL-501` | Next.js 16 надёжно сохраняет hash в redirects?                      | `OPEN`               |
| `CL-502` | Нужны ли Nginx rewrite для trailing slash?                          | `OPEN`               |
| `CL-503` | Какие финальные address/telephone/geo для Schema?                   | `BLOCKED FOR LAUNCH` |
| `CL-504` | Нужен ли `BreadcrumbList` на всех страницах или только где уместно? | `OPEN`               |

---

## 8. Этап 6 — Контрольный лист

## 8.1. Название

```text
Этап 6. Тесты, audit, Hero budget, accessibility, security headers
```

## 8.2. Scope

- расширение unit/e2e;
- Lighthouse;
- axe/pa11y или equivalent;
- Hero network budget;
- security headers check;
- SMTP dry-run;
- redirect coverage;
- production audit;
- UI baseline regression checks.

## 8.3. Entry Criteria

| ID        | Проверка                           | Статус    |
| --------- | ---------------------------------- | --------- |
| `CHK-600` | Stage 4 и Stage 5 закрыты          | `PENDING` |
| `CHK-601` | все страницы доступны локально     | `PENDING` |
| `CHK-602` | Hero ассеты доступны для измерения | `PENDING` |
| `CHK-603` | SMTP dry-run настроен              | `PENDING` |

## 8.4. Exit Criteria

| ID        | Критерий                                                | Статус |
| --------- | ------------------------------------------------------- | ------ |
| `CHK-610` | Lighthouse Performance ≥90 или зафиксировано отклонение | `OPEN` |
| `CHK-611` | Accessibility ≥90                                       | `OPEN` |
| `CHK-612` | Best Practices ≥90                                      | `OPEN` |
| `CHK-613` | SEO ≥90                                                 | `OPEN` |
| `CHK-614` | Hero network budget пройден                             | `OPEN` |
| `CHK-615` | axe/pa11y critical issues = 0                           | `OPEN` |
| `CHK-616` | security headers проверены                              | `OPEN` |
| `CHK-617` | redirect coverage полный                                | `OPEN` |
| `CHK-618` | production audit 0 vulnerabilities                      | `OPEN` |
| `CHK-619` | SMTP dry-run письмо корректно                           | `OPEN` |
| `CHK-620` | UI baseline regression checks пройдены                  | `OPEN` |

## 8.5. Ключевые метрики Hero budget

| Метрика                      |                        Цель |
| ---------------------------- | --------------------------: |
| LCP                          | ≤ 2.5s на симулированном 4G |
| CLS                          |                           0 |
| Hero SVG overlay             |        ≤ 30 KB uncompressed |
| Desktop base images суммарно |                    ≤ 800 KB |
| Mobile base images суммарно  |                    ≤ 500 KB |
| Desktop hero light/dark WebP |               ≤ 400 KB each |
| Desktop hero light/dark AVIF |               ≤ 250 KB each |
| Mobile hero light/dark WebP  |               ≤ 250 KB each |
| Mobile hero light/dark AVIF  |               ≤ 180 KB each |

Если бюджет не пройден — Stage 6 не закрывается без официального `DEV`/`DEC`.

---

## 9. Этап 7 — Контрольный лист

## 9.1. Название

```text
Этап 7. Деплой и smoke test
```

## 9.2. Scope

- Ubuntu 24.04;
- Node.js 24.21.0;
- Yarn 1.22.22;
- atomic deploy;
- shared/images;
- PM2;
- Nginx;
- SSL;
- health check;
- smoke test;
- rollback test.

## 9.3. Entry Criteria

| ID        | Проверка                             | Статус    |
| --------- | ------------------------------------ | --------- |
| `CHK-700` | Stage 6 закрыт                       | `PENDING` |
| `CHK-701` | VPS доступен                         | `PENDING` |
| `CHK-702` | DNS направлен на сервер              | `PENDING` |
| `CHK-703` | SSL можно выпустить                  | `PENDING` |
| `CHK-704` | `.env.production` подготовлен        | `PENDING` |
| `CHK-705` | `DUPLICATE_SECRET` сгенерирован      | `PENDING` |
| `CHK-706` | images доставлены в `shared/images`  | `PENDING` |
| `CHK-707` | SMTP credentials работают            | `PENDING` |
| `CHK-708` | production email policy подтверждена | `PENDING` |

## 9.4. Exit Criteria

| ID        | Критерий                       | Статус |
| --------- | ------------------------------ | ------ |
| `CHK-710` | atomic deploy успешен          | `OPEN` |
| `CHK-711` | rollback проверен              | `OPEN` |
| `CHK-712` | PM2 one fork instance работает | `OPEN` |
| `CHK-713` | Nginx proxies correctly        | `OPEN` |
| `CHK-714` | SSL работает                   | `OPEN` |
| `CHK-715` | `/api/health` returns 200      | `OPEN` |
| `CHK-716` | главная открывается            | `OPEN` |
| `CHK-717` | коттедж открывается            | `OPEN` |
| `CHK-718` | услуга открывается             | `OPEN` |
| `CHK-719` | booking dry-run работает       | `OPEN` |
| `CHK-720` | legacy redirect работает       | `OPEN` |
| `CHK-721` | theme работает                 | `OPEN` |
| `CHK-722` | Sheet работает                 | `OPEN` |
| `CHK-723` | calculator работает            | `OPEN` |
| `CHK-724` | lightbox работает              | `OPEN` |
| `CHK-725` | info pages работают            | `OPEN` |
| `CHK-726` | security headers применены     | `OPEN` |
| `CHK-727` | images через симлинки отдаются | `OPEN` |
| `CHK-728` | SQLite prod path работает      | `OPEN` |
| `CHK-729` | PII не попадает в логи         | `OPEN` |

## 9.5. Обязательные prod checks

```bash
node -v
yarn -v
pm2 status
curl -fsS http://127.0.0.1:3000/api/health
curl -I https://zelenayagorka.pro
nginx -t
systemctl status nginx
```

Проверить:

- `/api/health`;
- SSL;
- HTTP/2;
- security headers;
- cache static;
- image symlink;
- SQLite file permissions;
- PM2 logs без PII.

---

## 10. Этап 8 — Контрольный лист

## 10.1. Название

```text
Этап 8. Наполнение и публичный запуск
```

## 10.2. Scope

- замена всех launch blocker заглушек;
- реальные телефоны;
- реальная MAX ссылка;
- реквизиты оператора ПДн;
- реальные тексты;
- реальные изображения;
- OG image;
- реальные праздничные цены, если актуальны;
- финальный email test;
- финальный SEO check;
- включение HSTS;
- подключение uptime monitoring.

## 10.3. Entry Criteria

| ID        | Проверка                                                             | Статус    |
| --------- | -------------------------------------------------------------------- | --------- |
| `CHK-800` | Stage 7 закрыт                                                       | `PENDING` |
| `CHK-801` | все launch blockers получены от заказчика                            | `PENDING` |
| `CHK-802` | юридический текст согласия подтверждён                               | `PENDING` |
| `CHK-803` | реквизиты оператора ПДн получены                                     | `PENDING` |
| `CHK-804` | реальные изображения переданы и оптимизированы                       | `PENDING` |
| `CHK-805` | OG image готов                                                       | `PENDING` |
| `CHK-806` | MAX ссылка реальна                                                   | `PENDING` |
| `CHK-807` | телефоны подтверждены                                                | `PENDING` |
| `CHK-808` | ссылки на отзывы подтверждены                                        | `PENDING` |
| `CHK-809` | координаты и точка на Яндекс.Картах подтверждены                     | `PENDING` |
| `CHK-810` | праздничные цены подтверждены или страница содержит корректный текст | `PENDING` |

## 10.4. Exit Criteria / Go-Live Checklist

| ID        | Критерий                                     | Статус |
| --------- | -------------------------------------------- | ------ |
| `CHK-820` | нет `TODO` в публичных текстах               | `OPEN` |
| `CHK-821` | нет mock данных на проде                     | `OPEN` |
| `CHK-822` | реальная MAX ссылка везде                    | `OPEN` |
| `CHK-823` | реальные телефоны везде                      | `OPEN` |
| `CHK-824` | `/privacy` содержит реквизиты оператора      | `OPEN` |
| `CHK-825` | согласие юридически корректно                | `OPEN` |
| `CHK-826` | OG image проверен в Telegram/WhatsApp/VK/ОК  | `OPEN` |
| `CHK-827` | favicon/apple-touch/icon-512 работают        | `OPEN` |
| `CHK-828` | Schema.org корректна                         | `OPEN` |
| `CHK-829` | sitemap/robots корректны                     | `OPEN` |
| `CHK-830` | все legacy redirects проверены на проде      | `OPEN` |
| `CHK-831` | письмо приходит в Inbox                      | `OPEN` |
| `CHK-832` | HSTS включён                                 | `OPEN` |
| `CHK-833` | uptime monitoring подключён                  | `OPEN` |
| `CHK-834` | backup SQLite/Server подтверждён             | `OPEN` |
| `CHK-835` | rollback plan подтверждён                    | `OPEN` |
| `CHK-836` | final security headers проверены             | `OPEN` |
| `CHK-837` | final Lighthouse/axe checks пройдены         | `OPEN` |
| `CHK-838` | Hero network budget пройден на проде/staging | `OPEN` |
| `CHK-839` | публичный запуск одобрен                     | `OPEN` |

---

## 11. Журнал решений `DEC`

Ниже — уже принятые решения, обязательные для дальнейшей реализации.

| ID        | Дата       | Этап        | Решение                                                                                                | Статус                | Влияние              |
| --------- | ---------- | ----------- | ------------------------------------------------------------------------------------------------------ | --------------------- | -------------------- | -------- |
| `DEC-001` | 2026-10-21 | Stage 2+    | Использовать атомарные коммиты по слоям вместо одного большого коммита этапа                           | `IMPLEMENTED`         | процедура git        |
| `DEC-002` | 2026-10-20 | Block B     | Не использовать `eslint-config-next@16` напрямую в финальной ESLint конфигурации до отдельной проверки | `IMPLEMENTED`         | lint config          |
| `DEC-003` | 2026-10-21 | Stage 2     | `next/font/local` не принимает `subsets`                                                               | `IMPLEMENTED`         | fonts                |
| `DEC-004` | 2026-10-21 | Stage 2     | Использовать `vitest.config.mts`                                                                       | `IMPLEMENTED`         | tests                |
| `DEC-005` | 2026-10-21 | Stage 2     | Добавить `allowedDevOrigins` для Playwright/e2e                                                        | `IMPLEMENTED`         | dev/e2e              |
| `DEC-006` | 2026-10-21 | Stage 2     | Принимать build-изменения `tsconfig.json` как канон                                                    | `IMPLEMENTED`         | typescript           |
| `DEC-007` | 2026-10-21 | Stage 3     | Stage 3 реализует контракт формы/API, а не обязательный полный visual UI `/booking`                    | `APPROVED`            | scope                |
| `DEC-008` | 2026-10-21 | Merged plan | Объединить `v10.4 FINAL` и `v10.4.1` в самодостаточный `v10.4.2 FINAL MERGED`                          | `IMPLEMENTED`         | documentation        |
| `DEC-009` | 2026-10-21 | Stage 3     | Формат `bookingId`: `ZG-YYMMDD-XXXXXX`, honeypot: `ZG-REJECTED`                                        | `APPROVED`            | API/email/UI         |
| `DEC-010` | 2026-10-21 | Stage 3     | Версия согласия: `2026-10-21-v1`, включается в письмо, не входит в duplicate fingerprint               | `APPROVED`            | email/legal/antispan |
| `DEC-011` | 2026-10-21 | Stage 3     | Каноническая сериализация duplicate fingerprint через `                                                | `-разделённый payload | `APPROVED`           | antispan |
| `DEC-012` | 2026-10-21 | Stage 3     | `components/forms` остаётся отдельной папкой для form-компонентов                                      | `APPROVED`            | structure            |
| `DEC-013` | 2026-10-21 | Stage 5     | `middleware.ts` обязателен для www → apex canonical redirect                                           | `APPROVED`            | routing              |
| `DEC-014` | 2026-10-21 | Stage 8     | Публичный запуск невозможен при наличии непроверенных mock-данных в production                         | `APPROVED`            | launch policy        |

---

## 12. Журнал уточнений `CL`

Этот журнал заполняется до, во время и после этапов. Каждая запись должна иметь: источник, влияние, статус, действие.

| ID       | Дата       | Этап      | Уточнение / вопрос                                                                        |                         Блокирует? | Статус     | Действие                                                                                           |
| -------- | ---------- | --------- | ----------------------------------------------------------------------------------------- | ---------------------------------: | ---------- | -------------------------------------------------------------------------------------------------- | --- |
| `CL-001` | 2026-10-21 | Stage 3   | Цены коттеджей и услуг taken from previous plan; нужно финальное подтверждение заказчиком |         Нет для dev, да для launch | `OPEN`     | использовать как provisional, не оферта                                                            |
| `CL-002` | 2026-10-21 | Stage 8   | Точные условия возврата залога для коттеджей                                              |                      Да для launch | `OPEN`     | запросить у заказчика, внести в `/rules`                                                           |
| `CL-003` | 2026-10-21 | Stage 8   | Залог для чана, палатки, SUP-борда                                                        |                      Да для launch | `OPEN`     | запросить, обновить services/rules                                                                 |
| `CL-004` | 2026-10-21 | Stage 8   | Юридический текст согласия и реквизиты оператора ПДн                                      |                      Да для launch | `OPEN`     | запросить, обновить `/privacy` и consent                                                           |
| `CL-005` | 2026-10-21 | Stage 8   | Реальные телефоны, MAX, VK, ссылки на отзывы, координаты                                  |                      Да для launch | `OPEN`     | запросить, заменить заглушки                                                                       |
| `CL-006` | 2026-10-21 | Stage 8   | Реальные праздничные цены и условия                                                       | Да для launch, если сезон актуален | `OPEN`     | запросить или оставить корректный текст «уточняйте у менеджера»                                    |
| `CL-007` | 2026-10-21 | Stage 4/8 | Права на AI Hero изображения: модель, промпты, лицензия, коммерческое использование       |                      Да для launch | `OPEN`     | зафиксировать artifacts и license                                                                  |
| `CL-008` | 2026-10-21 | Stage 7   | Фактический процесс доставки изображений в `shared/images`                                |                      Да для deploy | `OPEN`     | определить rsync/artifact/manual process                                                           |
| `CL-009` | 2026-10-21 | Stage 5   | Next.js 16 сохраняет ли hash в redirects                                                  |    Нет для Stage 3, да для Stage 5 | `OPEN`     | тест на Stage 5, fallback `?scroll=`                                                               |
| `CL-010` | 2026-10-21 | Stage 5   | Trailing slash behavior для старых URL                                                    |                     Да для Stage 5 | `OPEN`     | Nginx normalization или дополнительные редиректы                                                   |
| `CL-011` | 2026-10-21 | Stage 6/7 | Точный CSP, не ломающий Next hydration, fonts, images, API                                |              Да для prod hardening | `OPEN`     | проверить на Stage 6/7                                                                             |
| `CL-012` | 2026-10-21 | Stage 7   | Rate limit при shared IP/NAT может давать ложные 429                                      |                     Да для prod UX | `OPEN`     | мониторинг, при необходимости adjust                                                               |
| `CL-013` | 2026-10-21 | Stage 7/8 | Попадание письма в Inbox, а не Spam/Promotions                                            |                      Да для launch | `OPEN`     | SPF/DKIM/DMARC, тест Gmail/Yandex/Mail.ru                                                          |
| `CL-014` | 2026-10-21 | Stage 3   | Нужен ли минимальный UI `/booking` в Stage 3 для e2e dry-run                              |                                Нет | `RESOLVED` | можно сделать stub или перенести visual UI в Stage 4, но API контракт обязателен в Stage 3         |
| `CL-015` | 2026-10-21 | Stage 3   | Как обрабатывать `additional-services` в objectIds                                        |                                Нет | `RESOLVED` | валидный objectId, не участвует в калькуляторе, менеджер уточняет стоимость                        |
| `CL-016` | 2026-10-21 | Stage 3   | Входит ли `consentVersion` в duplicate fingerprint                                        |                                Нет | `RESOLVED` | не входит, но включается в письмо                                                                  |
| `CL-017` | 2026-10-21 | Stage 3   | Как сериализовать boolean и arrays в fingerprint                                          |                                Нет | `RESOLVED` | `birthday ? "1" : "0"`, `sortedObjectIds.join(",")`, payload join `                                | `   |
| `CL-018` | 2026-10-21 | Stage 3   | Можно ли логировать полный `bookingId`                                                    |                                Нет | `RESOLVED` | да, если он не содержит PII                                                                        |
| `CL-019` | 2026-10-21 | Stage 3   | Что делать, если SMTP success, но SQLite update failed                                    |                                Нет | `RESOLVED` | возвращать success, логировать `bookkeeping_failure`, не просить повтор                            |
| `CL-020` | 2026-10-21 | Stage 6   | Какие именно страницы обязательны для Lighthouse baseline                                 |                     Да для приёмки | `OPEN`     | минимум: `/`, `/cottages`, `/cottages/[slug]`, `/services`, `/booking`, `/guest-info`, `/contacts` |

---

## 13. Журнал изменений плана `CHG`

Изменения, которые должны стать частью новой версии мастер-плана, фиксируются здесь.

| ID        | Дата       | Основание                       | Изменение                                                                                                            | Статус        | Куда перенести         |
| --------- | ---------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------- | ---------------------- |
| `CHG-001` | 2026-10-21 | merge `v10.4 FINAL` + `v10.4.1` | Создан самодостаточный `v10.4.2 FINAL MERGED`                                                                        | `IMPLEMENTED` | master plan            |
| `CHG-002` | 2026-10-21 | Stage 2 closure                 | Процедура коммитов: атомарные коммиты по слоям                                                                       | `IMPLEMENTED` | master plan section 4  |
| `CHG-003` | 2026-10-21 | Stage 2 lessons                 | Технические уроки fonts/ESLint/Vitest/Playwright/tsconfig                                                            | `IMPLEMENTED` | master plan appendices |
| `CHG-004` | 2026-10-21 | merged gap analysis             | Добавлены нормативные уточнения: bookingId, consent version, fingerprint serialization, middleware, components/forms | `IMPLEMENTED` | master plan appendix E |
| `CHG-005` | 2026-10-21 | control doc                     | Введён операционный документ `control.v10.4.2.1`                                                                     | `ACTIVE`      | repo docs              |

Правило:

> Если `CHG` получает статус `IMPLEMENTED`, он должен быть отражён в следующей версии мастер-плана или в приложении к нему. Нельзя держать постоянные изменения только в журнале контроля.

---

## 14. Журнал отклонений `DEV`

Отклонение — это любое расхождение между планом и фактической реализацией, процессом или данными.

| ID  | Дата | Этап | Описание отклонения                        | Критичность | Статус  | Решение |
| --- | ---- | ---- | ------------------------------------------ | ----------- | ------- | ------- |
| —   | —    | —    | Пока нет активных отклонений после Stage 2 | —           | `EMPTY` | —       |

Шаблон новой записи:

```text
ID: DEV-001
Date:
Stage:
Detected by:
Description:
Plan reference:
Impact:
Severity: Low / Medium / High / Critical
Root cause:
Temporary workaround:
Required action:
Status: DETECTED / TRIAGED / ACCEPTED / FIX_REQUIRED / FIXED / PLAN_UPDATE_REQUIRED
Owner:
Evidence:
```

Критичность:

| Severity   | Значение                                              |
| ---------- | ----------------------------------------------------- |
| `Low`      | косметика/документация, не влияет на контракт         |
| `Medium`   | влияет на UX/поддержку/тесты, но не блокирует этап    |
| `High`     | блокирует закрытие этапа или создаёт риск продакшена  |
| `Critical` | блокирует запуск, безопасность, legal, data integrity |

---

## 15. Журнал рисков `RISK`

### 15.1. Активные риски проекта

| ID         | Риск                                                 | Этап появления | Влияние                                | Вероятность         | Митигация                                                | Владелец   | Статус       |
| ---------- | ---------------------------------------------------- | -------------- | -------------------------------------- | ------------------- | -------------------------------------------------------- | ---------- | ------------ |
| `RISK-001` | Next.js 16 не сохраняет hash в redirects             | Stage 5        | SEO/UX якорей                          | Средняя             | fallback `?scroll=`, canonical чистый, tests             | dev        | `OPEN`       |
| `RISK-002` | Trailing slash ломает legacy redirects               | Stage 5        | 404 на старых URL                      | Средняя             | Nginx normalization или дополнительные редиректы         | dev/ops    | `OPEN`       |
| `RISK-003` | SMTP таймаут после фактической отправки              | Stage 3        | дубль письма                           | Низкая/средняя      | total timeout, retries=0, bookkeeping success policy     | dev        | `OPEN`       |
| `RISK-004` | Ложный duplicate при исправлении опечатки            | Stage 3        | UX                                     | Средняя             | fingerprint включает fullName/email, TTL 30 минут        | dev        | `OPEN`       |
| `RISK-005` | Shared IP / NAT rate limit                           | Stage 7        | ложные 429                             | Средняя             | 10r/h burst=10, мониторинг, adjust при необходимости     | ops        | `OPEN`       |
| `RISK-006` | MOCK праздничные цены на проде                       | Stage 3/8      | юридический/репутационный риск         | Средняя             | dev/test only, prod text, launch gate                    | dev/owner  | `OPEN`       |
| `RISK-007` | Изображения не в git                                 | Stage 4/7      | потеря/рассинхрон                      | Средняя             | shared/images, rsync/artifact, backup, deploy check      | ops        | `OPEN`       |
| `RISK-008` | Кэш изображений 24h                                  | Stage 7        | пользователи видят старое после замены | Низкая              | стабильные имена, cache policy, versioned filenames в V2 | ops        | `OPEN`       |
| `RISK-009` | Отсутствие мониторинга                               | Stage 7        | сайт лежит незаметно                   | Высокая             | /api/health, uptime check, PM2, disk, SSL expiry         | ops        | `OPEN`       |
| `RISK-010` | PII в логах                                          | Stage 3        | 152-ФЗ риск                            | Средняя             | logger redaction, запрет console.log(req.body)           | dev        | `OPEN`       |
| `RISK-011` | Недостаток данных заказчика                          | Stage 8        | блокирует запуск                       | Высокая             | launch blocker matrix, заглушки только dev               | owner      | `OPEN`       |
| `RISK-012` | AI Hero права                                        | Stage 4/8      | юридический риск                       | Средняя             | зафиксировать промпты, модель, лицензию                  | owner/dev  | `OPEN`       |
| `RISK-013` | Fallback ESLint config не покрывает все Next-правила | Stage 2+       | снижение lint-защиты                   | Низкая              | TS, build, e2e, manual checks, точечные правила          | dev        | `MONITORING` |
| `RISK-014` | Hero network budget не пройден                       | Stage 6        | performance приёмка                    | Средняя             | ранние измерения, оптимизация WebP/AVIF, SVG budget      | dev/design | `OPEN`       |
| `RISK-015` | Email уходит в Spam                                  | Stage 7/8      | потеря заявок                          | Средняя             | SPF/DKIM/DMARC, Inbox tests, warmup при необходимости    | ops/owner  | `OPEN`       |
| `RISK-016` | Конкуренция SQLite при нескольких процессах          | Stage 3/7      | deadlock/lost update                   | Низкая при one fork | PM2 1 instance, WAL, busy_timeout, tests                 | dev/ops    | `OPEN`       |
| `RISK-017` | Ошибка в formula calculator                          | Stage 3        | неверные ожидания пользователя         | Средняя             | unit tests, disclaimer, no API transmission              | dev        | `OPEN`       |
| `RISK-018` | Форма случайно начнёт отправлять calculator snapshot | Stage 3/4      | архитектурный регресс                  | Низкая              | Zod strict, tests, code review                           | dev        | `OPEN`       |
| `RISK-019` | Legacy redirect coverage неполный                    | Stage 5        | SEO loss / 404                         | Средняя             | fixture 38 URLs, tests, monitoring                       | dev        | `OPEN`       |
| `RISK-020` | Production env secrets missing/weak                  | Stage 7        | deploy failure/security                | Средняя             | fail-fast, secret rotation, chmod 600                    | ops        | `OPEN`       |

---

## 16. Журнал блокировок `BLOCK`

### 16.1. Блокировки для Stage 3

```text
NONE
```

### 16.2. Блокировки для Stage 4

Ожидаются после Stage 3. На данный момент активных нет.

### 16.3. Блокировки для Stage 5

| ID          | Блокировка                                       | Влияние             | Статус                       |
| ----------- | ------------------------------------------------ | ------------------- | ---------------------------- |
| `BLOCK-501` | Нужно поведение Next.js 16 с hash/trailing slash | точность редиректов | `OPEN`, проверяется на этапе |

### 16.4. Блокировки для Stage 6

| ID          | Блокировка                                             | Влияние         | Статус |
| ----------- | ------------------------------------------------------ | --------------- | ------ |
| `BLOCK-601` | Нужны финальные Hero изображения в production-качестве | network budget  | `OPEN` |
| `BLOCK-602` | Нужен staging/prod-like environment для Lighthouse     | точность метрик | `OPEN` |

### 16.5. Блокировки для Stage 7

| ID          | Блокировка                  | Влияние  | Статус    |
| ----------- | --------------------------- | -------- | --------- |
| `BLOCK-701` | VPS/DNS/SSL/SMTP readiness  | deploy   | `PENDING` |
| `BLOCK-702` | production images delivery  | UI/media | `PENDING` |
| `BLOCK-703` | `.env.production` и secrets | runtime  | `PENDING` |

### 16.6. Блокировки для публичного запуска Stage 8

| ID          | Блокировка                                          | Влияние            | Приоритет       | Статус |
| ----------- | --------------------------------------------------- | ------------------ | --------------- | ------ |
| `BLOCK-801` | координаты и точка на Яндекс.Картах                 | SEO/контакты/карты | Высокий         | `OPEN` |
| `BLOCK-802` | реальная MAX ссылка                                 | связь              | Высокий         | `OPEN` |
| `BLOCK-803` | подтверждённые телефоны                             | связь              | Высокий         | `OPEN` |
| `BLOCK-804` | ссылки на отзывы 2ГИС/Фламп/Яндекс                  | RatingCard         | Высокий         | `OPEN` |
| `BLOCK-805` | реквизиты оператора ПДн                             | legal              | Средний/высокий | `OPEN` |
| `BLOCK-806` | юридически корректный текст согласия                | legal              | Высокий         | `OPEN` |
| `BLOCK-807` | финальные тексты правил/ограничений                 | product/legal      | Высокий         | `OPEN` |
| `BLOCK-808` | реальные изображения коттеджей/услуг                | UI/trust           | Высокий         | `OPEN` |
| `BLOCK-809` | OG image 1200×630                                   | sharing/SEO        | Высокий         | `OPEN` |
| `BLOCK-810` | финальные праздничные цены или корректный prod text | pricing            | Средний         | `OPEN` |
| `BLOCK-811` | подтверждение email Inbox                           | заявки             | Высокий         | `OPEN` |
| `BLOCK-812` | права на AI Hero                                    | legal              | Средний         | `OPEN` |
| `BLOCK-813` | uptime monitoring                                   | ops                | Средний         | `OPEN` |
| `BLOCK-814` | backup/rollback verified                            | ops                | Высокий         | `OPEN` |

---

## 17. Журнал доказательств `EVID`

| ID         | Тип     | Описание                            | Этап    | Статус     | Ссылка/loc                         |
| ---------- | ------- | ----------------------------------- | ------- | ---------- | ---------------------------------- |
| `EVID-001` | report  | `block-b-report-20261020-132837.md` | Block B | `DONE`     | repo/artifact                      |
| `EVID-002` | git     | атомарные `stage-2` коммиты         | Stage 2 | `DONE`     | git history                        |
| `EVID-003` | plan    | `v10.4.2 FINAL MERGED`              | All     | `ACTIVE`   | docs                               |
| `EVID-004` | control | `control.v10.4.2.1`                 | All     | `ACTIVE`   | docs                               |
| `EVID-005` | test    | Stage 2 unit/e2e baseline PASS      | Stage 2 | `VERIFIED` | CI/local gate                      |
| `EVID-006` | audit   | production audit 0 vulnerabilities  | Stage 2 | `VERIFIED` | `yarn audit --groups dependencies` |

Правило:

> Любое закрытие этапа должно иметь минимум один `EVID`: коммит, отчёт, лог теста, скрин, конфиг, деплой-артефакт.

---

## 18. Шаблоны записей

### 18.1. Шаблон решения `DEC`

```text
ID: DEC-XXX
Date: YYYY-MM-DD
Stage:
Title:
Context:
Decision:
Alternatives considered:
Impact:
Status: APPROVED / REJECTED / DEFERRED / SUPERSEDED
Owner:
Related plan section:
Evidence:
```

### 18.2. Шаблон уточнения `CL`

```text
ID: CL-XXX
Date: YYYY-MM-DD
Stage:
Question:
Source:
Affects:
Blocks stage? YES/NO
Blocks launch? YES/NO
Current assumption:
Required action:
Status: OPEN / RESOLVED / DEFERRED / SUPERSEDED
Owner:
Resolution:
```

### 18.3. Шаблон изменения плана `CHG`

```text
ID: CHG-XXX
Date: YYYY-MM-DD
Trigger: DEC/CL/DEV/RISK/Audit
Summary:
Detailed change:
Plan sections affected:
Backward compatibility:
Migration/action:
Status: PROPOSED / APPROVED / IMPLEMENTED / REJECTED
Target plan version:
Owner:
```

### 18.4. Шаблон отклонения `DEV`

```text
ID: DEV-XXX
Date: YYYY-MM-DD
Stage:
Detected by:
Description:
Plan reference:
Actual behavior:
Expected behavior:
Impact:
Severity: Low / Medium / High / Critical
Root cause:
Temporary workaround:
Required action:
Status: DETECTED / TRIAGED / ACCEPTED / FIX_REQUIRED / FIXED / PLAN_UPDATE_REQUIRED
Owner:
Evidence:
Resolution:
```

### 18.5. Шаблон риска `RISK`

```text
ID: RISK-XXX
Date: YYYY-MM-DD
Stage:
Risk:
Impact:
Probability: Low / Medium / High
Mitigation:
Trigger/early warning:
Owner:
Status: OPEN / MONITORING / MITIGATED / REALIZED / CLOSED
Review date:
```

### 18.6. Шаблон Stage Gate Report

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

## 19. Операционные чек-листы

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

---

### 19.2. Перед началом этапа

1. прочитать соответствующий раздел мастер-плана;
2. открыть секцию этапа в этом журнале;
3. проверить Entry Criteria;
4. убедиться, что нет новых `BLOCK` High/Critical;
5. создать ветку, если используется branch flow;
6. зафиксировать стартовый коммит;
7. при необходимости добавить `TASK` декомпозицию.

Пример веток:

```text
stage-3/domain-data
stage-3/calculator
stage-3/antispam-db
stage-3/email-api
stage-4/home-hero
stage-5/seo-redirects
stage-6/quality-audit
stage-7/deploy
```

Но можно работать и в одной ветке этапа, если коммиты атомарные.

---

### 19.3. Во время этапа

Каждая находка должна попасть в один из журналов:

| Находка                            | Куда писать |
| ---------------------------------- | ----------- |
| «А вот тут непонятно, как считать» | `CL`        |
| «Решили делать так»                | `DEC`       |
| «План нужно изменить навсегда»     | `CHG`       |
| «Сделали не как в плане»           | `DEV`       |
| «Может сломаться потом»            | `RISK`      |
| «Не можем запустить/продолжить»    | `BLOCK`     |
| «Есть доказательство выполнения»   | `EVID`      |

---

### 19.4. После этапа

1. прогнать gate команды;
2. заполнить Exit Criteria;
3. обновить статусы `CHK`;
4. закрыть/обновить `DEV`, `CL`, `RISK`;
5. добавить `EVID`;
6. написать Handoff Notes;
7. установить статус этапа;
8. при необходимости создать `CHG` для переноса в мастер-план.

---

## 20. Правила обработки находок во время Stage 3

Stage 3 — первый этап с реальной бизнес-логикой, поэтому вероятны находки. Правила:

### 20.1. Если найдена ошибка в формуле калькулятора

1. записать `DEV` или `CL`;
2. не «исправлять тихо»;
3. если изменение меняет нормативную формулу — оформить `CHG`;
4. добавить unit test на регрессию.

### 20.2. Если API принимает лишнее поле

1. критично;
2. записать `DEV` severity High;
3. исправить Zod `.strict()`;
4. добавить test: forbidden field → 400.

### 20.3. Если письмо содержит расчёт

1. критично;
2. записать `DEV` severity Critical;
3. удалить расчётные поля;
4. добавить test: email body must not contain subtotal/total/discount/prepay/deposit.

### 20.4. Если SQLite хранит PII

1. критично;
2. записать `DEV` severity Critical;
3. удалить PII;
4. оставить только HMAC fingerprint, idempotency key, status, bookingId, minimal response json.

### 20.5. Если логируется полный телефон/email/ФИО

1. критично;
2. записать `DEV` severity Critical;
3. включить maskPII;
4. добавить test/logging review.

### 20.6. Если MOCK-данные могут попасть в prod

1. high;
2. проверить `isMock`, env gate, build-time/runtime guard;
3. добавить test/prod policy;
4. при необходимости `CHG`.

### 20.7. Если Next.js/библиотека ведёт себя не как ожидалось

1. записать `CL`;
2. сделать минимальный repro test;
3. решить: workaround, upgrade, fallback, plan change;
4. оформить `DEC` и при необходимости `CHG`.

---

## 21. Контрольные вопросы для Stage 3 перед закрытием

Ответы должны быть зафиксированы в Gate Report.

1. Все ли данные коттеджей и услуг соответствуют `v10.4.2`?
2. Все ли цены помечены как provisional, если не подтверждены заказчиком?
3. Калькулятор действительно изолирован от формы/API/email?
4. API отклоняет любые расчётные поля?
5. Письмо не содержит расчёт?
6. SQLite не хранит PII?
7. Логи маскируют PII?
8. Idempotency и duplicate fingerprint работают по канонической сериализации?
9. Pending locks не остаются ложно после ошибки письма?
10. Stale pending перезахватывается?
11. SMTP total timeout меньше pending stale?
12. Bookkeeping failure policy возвращает success при SMTP success?
13. `bookingId` имеет фиксированный формат?
14. Consent version попадает в письмо?
15. Honeypot возвращает fake success и не пишет в SQLite?
16. Origin check блокирует отсутствие заголовков?
17. Body limit 64 KB работает?
18. Zod `.strict()` работает?
19. Unit tests покрывают все контракты?
20. E2E baseline не сломан?
21. Production audit 0 vulnerabilities?
22. Все коммиты атомарные и с префиксом `stage-3`?
23. Все отклонения оформлены?
24. Все новые решения внесены в `DEC`?
25. Есть ли Handoff notes для Stage 4?

---

## 22. Контрольные вопросы для Stage 4 перед закрытием

1. Все ли страницы соответствуют структуре из `v10.4.2`?
2. Hero реализован по спецификации, включая LCP/class rules?
3. Hero network budget предварительно измерен?
4. Lightbox имеет focus-trap, scroll-lock, inert, swipe, counter, category badge?
5. MobileSheet не содержит запрещённых элементов в header?
6. Header mobile не имеет кнопки «Забронировать» и ThemeSwitcher?
7. Footer содержит required items?
8. Инфостраницы имеют TOC desktop / chips mobile?
9. Страницы ошибок не раскрывают internals?
10. Форма `/booking` не содержит калькулятор?
11. Карточка `additional-services` имеет Sparkles и подзаголовок?
12. RatingCard отдельный блок после SeasonAdvantages?
13. Доступность: labels, aria, focus, keyboard, contrast?
14. Reduced motion проверен?
15. Visual check на всех ширинах пройден?
16. E2E UI сценарии добавлены?
17. Нет регресса Stage 2/3 контрактов?

---

## 23. Контрольные вопросы для Stage 5 перед закрытием

1. Все 38 старых URL учтены в fixture?
2. `/` не редиректится?
3. Все 37 URL покрыты?
4. Catch-all последний?
5. Индивидуальные редиректы корректны?
6. Групповые редиректы ведут на `/services`?
7. Hash работает или включён fallback?
8. Trailing slash проверен?
9. UTM отбрасывается?
10. Новый sitemap включает только нужные маршруты?
11. `/booking` noindex, follow?
12. `/api/` disallowed?
13. FAQPage только на `/guest-info#faq`?
14. Нет AggregateRating?
15. Metadata/canonical/OG/Twitter корректны?
16. Schema.org имеет корректный тип для LodgingBusiness/Service?
17. Redirect tests зелёные?

---

## 24. Контрольные вопросы для Stage 6 перед закрытием

1. Lighthouse цели достигнуты?
2. Hero budget пройден?
3. axe/pa11y critical = 0?
4. Keyboard navigation пройдена?
5. Reduced motion пройден?
6. Contrast AA пройден?
7. Security headers проверены?
8. CSP не ломает hydration/fonts/images/API?
9. SMTP dry-run письмо корректно?
10. Redirect coverage пройден?
11. Production audit 0 vulnerabilities?
12. UI baseline regression checks пройдены?
13. Все отклонения по метрикам оформлены?

---

## 25. Контрольные вопросы для Stage 7 перед закрытием

1. Atomic deploy работает?
2. Rollback проверен?
3. PM2 one fork instance?
4. Nginx HTTP/2 корректен?
5. SSL работает?
6. Health check 200?
7. Images через shared/images работают?
8. SQLite prod path работает?
9. `.env.production` права 600?
10. Secrets не в git?
11. Логи не содержат PII?
12. Smoke test всех ключевых сценариев пройден?
13. Legacy redirects работают на проде?
14. Email dry-run/real test policy ясна?
15. Monitoring/backup plan определён?

---

## 26. Контрольные вопросы для Stage 8 перед публичным запуском

1. Все launch blockers закрыты?
2. Нет mock/dev-only данных на проде?
3. Нет TODO в публичных текстах?
4. Реальные контакты везде?
5. Реальная MAX ссылка?
6. Реквизиты оператора ПДн?
7. Юридическое согласие?
8. Реальные изображения?
9. OG image проверен?
10. Schema.org финальная?
11. Sitemap/robots финальные?
12. Email приходит в Inbox?
13. HSTS включён?
14. Uptime monitoring подключён?
15. Backup подтверждён?
16. Rollback подтверждён?
17. Финальный security/a11y/performance review пройден?
18. Заказчик подтвердил запуск?

---

## 27. Реестр задач Stage 3 —初始 decompositions

Ниже — рекомендуемая декомпозиция. Статусы обновляются по мере работы.

| ID         | Задача                                                        | Зависимости                                                | Статус | Коммит                                                               |
| ---------- | ------------------------------------------------------------- | ---------------------------------------------------------- | ------ | -------------------------------------------------------------------- |
| `TASK-301` | Создать/обновить `types/index.ts`                             | —                                                          | `OPEN` | `feat(stage-3): add core domain types and static data`               |
| `TASK-302` | Добавить `lib/data/cottages.ts`                               | `TASK-301`                                                 | `OPEN` | `feat(stage-3): add core domain types and static data`               |
| `TASK-303` | Добавить `lib/data/services.ts`                               | `TASK-301`                                                 | `OPEN` | `feat(stage-3): add core domain types and static data`               |
| `TASK-304` | Добавить `lib/data/holiday-prices.ts` с mock policy           | `TASK-301`                                                 | `OPEN` | `feat(stage-3): add core domain types and static data`               |
| `TASK-305` | Добавить faq/tips/payment/rules/ratings/legacy-redirects data | `TASK-301`                                                 | `OPEN` | `feat(stage-3): add core domain types and static data`               |
| `TASK-306` | Реализовать `lib/dates.ts`                                    | —                                                          | `OPEN` | `feat(stage-3): add config, dates, phone, pricing, uuid utilities`   |
| `TASK-307` | Реализовать `lib/phone.ts`                                    | —                                                          | `OPEN` | `feat(stage-3): add config, dates, phone, pricing, uuid utilities`   |
| `TASK-308` | Реализовать `lib/pricing.ts`                                  | `TASK-302`, `TASK-304`, `TASK-306`                         | `OPEN` | `feat(stage-3): add config, dates, phone, pricing, uuid utilities`   |
| `TASK-309` | Реализовать `lib/uuid.ts` и `lib/config.ts`                   | —                                                          | `OPEN` | `feat(stage-3): add config, dates, phone, pricing, uuid utilities`   |
| `TASK-310` | Реализовать `lib/db.ts` SQLite schema/pragmas                 | —                                                          | `OPEN` | `feat(stage-3): add sqlite antispam and idempotency layer`           |
| `TASK-311` | Реализовать `lib/spam.ts` idempotency/duplicate/HMAC          | `TASK-309`, `TASK-310`                                     | `OPEN` | `feat(stage-3): add sqlite antispam and idempotency layer`           |
| `TASK-312` | Реализовать `lib/security.ts` verifyOrigin                    | —                                                          | `OPEN` | `feat(stage-3): add security, request-body, logger, email transport` |
| `TASK-313` | Реализовать `lib/request-body.ts` limit 64KB                  | —                                                          | `OPEN` | `feat(stage-3): add security, request-body, logger, email transport` |
| `TASK-314` | Реализовать `lib/logger.ts` maskPII                           | —                                                          | `OPEN` | `feat(stage-3): add security, request-body, logger, email transport` |
| `TASK-315` | Реализовать `lib/email.ts` template/transport/dry-run         | `TASK-309`                                                 | `OPEN` | `feat(stage-3): add security, request-body, logger, email transport` |
| `TASK-316` | Реализовать `lib/validation/booking.ts` Zod strict            | `TASK-301`                                                 | `OPEN` | `feat(stage-3): add booking validation schema`                       |
| `TASK-317` | Реализовать `CottageCalculator.tsx`                           | `TASK-308`                                                 | `OPEN` | `feat(stage-3): add informational cottage calculator`                |
| `TASK-318` | Реализовать `/api/booking`                                    | `TASK-311`, `TASK-312`, `TASK-313`, `TASK-315`, `TASK-316` | `OPEN` | `feat(stage-3): add booking API route`                               |
| `TASK-319` | Реализовать `/api/health`                                     | `TASK-310`                                                 | `OPEN` | `feat(stage-3): add health API route`                                |
| `TASK-320` | Unit tests dates/phone/pricing                                | `TASK-306`–`TASK-308`                                      | `OPEN` | `test(stage-3): add unit contracts...`                               |
| `TASK-321` | Unit tests spam/db/security/config                            | `TASK-310`–`TASK-314`                                      | `OPEN` | `test(stage-3): add unit contracts...`                               |
| `TASK-322` | Unit tests validation/email no calculation                    | `TASK-315`, `TASK-316`                                     | `OPEN` | `test(stage-3): add unit contracts...`                               |
| `TASK-323` | Unit tests legacy redirects data                              | `TASK-305`                                                 | `OPEN` | `test(stage-3): add unit contracts...`                               |
| `TASK-324` | Прогнать полный gate                                          | все                                                        | `OPEN` | —                                                                    |

---

## 28. Правила переноса уточнений в мастер-план

Когда `CL` получает статус `RESOLVED`, нужно определить тип результата:

| Результат                                | Действие                                                 |
| ---------------------------------------- | -------------------------------------------------------- |
| Просто подтверждение существующего плана | обновить статус `CL`, ничего в план не переносить        |
| Новое постоянное правило/значение        | создать `CHG`, перенести в следующую версию мастер-плана |
| Временный workaround                     | создать `DEC`, при необходимости `DEV`, не менять план   |
| Исправление ошибки в плане               | создать `CHG`, выпустить patch/minor версию плана        |
| Изменение продукта/архитектуры           | создать `CHG`, требует явного approval                   |
| Отклонение, которое принято              | создать `DEV` status `ACCEPTED`, при необходимости `CHG` |

Порог для новой версии мастер-плана:

Выпускать `v10.4.3` или приложение, если:

1. изменились продуктовые данные, которые используются в расчётах;
2. изменился API контракт;
3. изменился email контракт;
4. изменился UI контракт, влияющий на приёмку;
5. изменились SEO/redirect правила;
6. изменились инфраструктурные/деплой правила;
7. принято решение, которое обязаны знать все участники;
8. накопилось более 5 активных `CHG` pending.

Мелкие операционные детали можно держать в журнале контроля, пока они не станут нормативными.

---

## 29. Текущий backlog уточнений, требующих внимания до/во время Stage 3

Эти пункты не блокируют старт Stage 3, но их нужно держать под контролем.

| ID       | Тема                      | Почему важно                         | Когда решить                        |
| -------- | ------------------------- | ------------------------------------ | ----------------------------------- |
| `CL-001` | подтверждение цен         | калькулятор показывает суммы         | до Stage 8, в dev можно provisional |
| `CL-002` | залог коттеджей           | правила и калькулятор                | до Stage 8                          |
| `CL-003` | залог услуг               | services/rules                       | до Stage 8                          |
| `CL-017` | fingerprint serialization | уже решено, но нужно покрыть тестами | Stage 3                             |
| `CL-019` | bookkeeping failure       | уже решено, но нужно реализовать     | Stage 3                             |
| `CL-007` | AI Hero rights            | legal                                | до Stage 8                          |
| `CL-008` | images delivery process   | deploy                               | до Stage 7                          |
| `CL-011` | CSP exact                 | security/prod                        | до Stage 7                          |
| `CL-013` | email inbox               | conversion                           | до Stage 8                          |

---

## 30. Recommended immediate actions

Сразу после принятия этого журнала:

1. зафиксировать документ в репозитории, например:

```text
docs/control.stages.v10.4.2.md
```

2. добавить ссылку на него в мастер-план или в README проекта;
3. начать Stage 3 с коммита:

```text
chore(docs): add stage control journal v10.4.2.1
```

4. затем двигаться по декомпозиции `TASK-301` → `TASK-324`;
5. по мере работы заполнять `CL`, `DEC`, `DEV`, `EVID`;
6. по завершении Stage 3 заполнить Gate Report и обновить статус этапа.

---

## 31. Итоговое состояние на момент создания документа

```text
Master plan: v10.4.2 FINAL MERGED
Control document: control.v10.4.2.1
Current stage: Stage 3 NEXT
Stage 2: DONE / VERIFIED
Block B: DONE / PASS
Ready for Stage 3: YES
Stage 3 blockers: NONE
Public launch blockers: PRESENT, tracked in BLOCK register
Operational rule: все уточнения, решения, отклонения и доказательства фиксируются в этом журнале до изменения кода или сразу при обнаружении
```

---

## 32. Appendix: быстрый чек-лист Stage 3 для ежедневной работы

```text
[ ] Данные коттеджей добавлены/соответствуют плану
[ ] Данные услуг добавлены/соответствуют плану
[ ] Спец-периоды имеют mock policy
[ ] Типы строгие, без any в публичных контрактах
[ ] Даты через Asia/Yekaterinburg
[ ] Телефон нормализуется корректно
[ ] Формулы калькулятора покрыты тестами
[ ] Калькулятор не связан с формой/API/email
[ ] Zod strict отклоняет calculatorSnapshot и расчётные поля
[ ] Honeypot fake success
[ ] Origin check блокирует missing headers
[ ] Body limit 64 KB
[ ] Logger masks PII
[ ] SQLite не хранит PII
[ ] Idempotency success returns saved response
[ ] Pending stale re-acquire works
[ ] Duplicate TTL works
[ ] Error cleanup removes only current pending lock
[ ] Email template has no calculation
[ ] Email has consent version
[ ] bookingId format correct
[ ] SMTP total timeout contract passes
[ ] Bookkeeping failure policy implemented
[ ] Unit tests green
[ ] Build green
[ ] Lint green
[ ] Type-check green
[ ] E2E baseline green
[ ] Audit production green
[ ] Commits atomic and stage-3 prefixed
[ ] All new CL/DEC/DEV/EVID recorded
```

---

## 33. Appendix: быстрый чек-лист закрытия любого этапа

```text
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

**Конец журнала контроля этапов `control.v10.4.2.1`.**

```

```
