МАСТЕР-ПЛАН «ЗЕЛЁНАЯ ГОРКА» V1 — РЕВИЗИЯ `r1`  
Дополнение к `v10.4.2 FINAL MERGED`

Версия ревизии: `plan.10.4.2F-r1`  
Дата: `2026-11-04`  
Дата amendments: `2026-11-04`  
Базовый нормативный документ: `v10.4.2 FINAL MERGED` (остаётся источником правды)  
Операционный контроль: `control.v10.4.2.2-r1`  
Статус: ACTIVE / ADDENDUM TO FINAL MERGED / AMENDED AFTER STAGE 3 GATE

---

## 0. Назначение и правила применения ревизии

Настоящий документ — аддендум к `v10.4.2 FINAL MERGED`. Он не заменяет базовый план, а вносит в него только подтверждённые изменения и фиксирует промежуточный статус реализации.

Правила применения:

1. Базовый `plan.10.4.2F.md` остаётся нормативным источником правды по продукту, архитектуре, UI, данным, API, email, SEO и инфраструктуре.
2. Разделы настоящей ревизии с пометкой `[ЗАМЕНИТЬ]` заменяют одноимённые разделы базового плана.
3. Разделы с пометкой `[ДОБАВИТЬ]` включаются в базовый план как новые подразделы с указанными номерами.
4. Разделы с пометкой `[СТАТУС]` являются операционной пометкой и дублируют данные журнала контроля; нормативной силы сверх журнала не имеют.
5. Настоящая ревизия дополнена после прохождения финального gate Этапа 3.
6. Этап 3 фиксируется как `DONE / VERIFIED`.
7. Любое последующее изменение, выходящее за рамки настоящей ревизии, оформляется через `CHG` в журнале и требует новой ревизии или выпуска `v10.4.3` при достижении порога.

Пост-гейт статус:

- Этап 3 закрыт как `DONE / VERIFIED`.
- Пакеты 1–9 Этапа 3 выполнены.
- Реализованы и проверены:
  - доменные типы;
  - статические данные;
  - server utilities;
  - SQLite antispam / idempotency;
  - security / request-body / logger / email;
  - Zod validation;
  - informational calculator;
  - `/api/booking`;
  - `/api/health`;
  - API route contracts;
  - финальный gate.
- Финальный gate Этапа 3 пройден:
  - unit: `15 файлов / 137 тестов`, ALL PASS;
  - format / lint / type-check / build: PASS;
  - e2e baseline: PASS;
  - production audit: `0 vulnerabilities`;
  - overall audit: `5 moderate dev-only advisories accepted`;
  - git status: clean после коммитов Этапа 3.

---

## 1. Сводка изменений

| #   | Секция базового плана                                              | Тип          | Что изменено                                                                                                                                                                     | Основание                            |
| --- | ------------------------------------------------------------------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 1   | Таблица статусов этапов                                            | `[ЗАМЕНИТЬ]` | Этап 3: `IN_PROGRESS` → `DONE / VERIFIED`; пакеты 1–9 выполнены; финальный gate пройден                                                                                          | Реализация Этапа 3, EVID-008…034     |
| 2   | §15.1 «Текущий baseline»                                           | `[ЗАМЕНИТЬ]` | Unit-baseline расширен с `13 файлов / 124 тестов` до `15 файлов / 137 тестов`; добавлены API route contracts                                                                     | EVID-019, EVID-027, EVID-028         |
| 3   | §9.4 / Appendix E — тип `SpecialPeriod`                            | `[ЗАМЕНИТЬ]` | Добавлено нормативное поле `cottageIds: string[]`; описана семантика фильтрации спец-периодов по коттеджам                                                                       | CHG-006 / DEC-014 / CL-021 / DEV-005 |
| 4   | §8 «Калькулятор» — изоляция и layout-контракт                      | `[ДОБАВИТЬ]` | Зафиксирован layout-контракт пропсов `initialCottageId`, `variant`; подтверждена изоляция на уровне кода                                                                         | TASK-318 / EVID-024                  |
| 5   | Appendix — «Технические уроки Этапа 3»                             | `[ДОБАВИТЬ]` | Добавлены уроки по `no-control-regex`, `preserve-caught-error`, маске телефона, unused-переменной, `.env.example`, API composition и audit risk                                  | CHG-007, CHG-008, DEC-015…023        |
| 6   | Новый раздел — «Фактические артефакты Этапа 3 (handoff в Stage 4)» | `[ДОБАВИТЬ]` | Полный список созданных файлов `lib/*`, `types`, `components/widgets`, `app/api/*`, `tests/unit` с назначением                                                                   | EVID-008…034                         |
| 7   | §11 «Email» — контракт письма                                      | `[СТАТУС]`   | Подтверждено реализацией и тестами: отсутствие расчётных полей, `text/plain`, экранирование, `CONSENT_VERSION`, маскированный телефон в subject, soft warning `guests > 30`      | EVID-015                             |
| 8   | §10 / §13 «Антиспам, SQLite, идемпотентность»                      | `[СТАТУС]`   | Подтверждено реализацией и тестами: канонический HMAC-fingerprint, TTL-матрица, `BEGIN IMMEDIATE`, stale-pending, error-cleanup, отсутствие PII в БД                             | EVID-012                             |
| 9   | §12 «SEO / legacy redirects» — данные редиректов                   | `[СТАТУС]`   | Нормативный набор из 37 URL + catch-all зафиксирован в `lib/data/legacy-redirects.ts`; финальные redirect-тесты — зона Этапа 5                                                   | TASK-305, TASK-325 OPEN              |
| 10  | §9.19 / §9.21 API error taxonomy                                   | `[УТОЧНИТЬ]` | Неверный JSON возвращается как `invalid_json`, отдельно от Zod `validation_error`; для непредвиденных серверных/конфиговых/DB-ошибок добавлен fallback `internal_error`          | DEC-020 / DEV-007                    |
| 11  | Health endpoint                                                    | `[УТОЧНИТЬ]` | `/api/health` выполняет внутреннюю SQLite read-проверку, но наружу возвращает только `{ ok: true }` или `{ ok: false }` с 503; внутренние детали не раскрываются                 | DEC-021                              |
| 12  | Audit gate                                                         | `[СТАТУС]`   | Приняты 5 moderate dev-only advisories в `minimatch` через ESLint / typescript-eslint transitive dependencies при условии `yarn audit --groups dependencies = 0 vulnerabilities` | DEC-022                              |
| 13  | E2E scope                                                          | `[СТАТУС]`   | Полноценные e2e tests для API/booking отложены до Stage 4/6, потому что visual booking form UI ещё не реализован; Stage 3 закрыт через route-level unit contracts и baseline e2e | DEC-023                              |

Примечание по пп. 7–9 и 12–13: это не изменения нормативного текста базового плана, а подтверждение, что реализация соответствует плану или операционные решения, зафиксированные в журнале контроля.

---

## 2. `[ЗАМЕНИТЬ]` Таблица статусов этапов

Заменяет строку Этапа 3 в таблице дорожной карты базового плана. Остальные строки не изменяются.

| Этап    | Название                                 | Статус          | Кратко                                                                                                                                                                                                                                                                                |
| ------- | ---------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Block B | Проверка совместимости стека             | DONE            | Подтверждены Node.js 24.21.0, Yarn 1.22.22, Next 16, React 19, TypeScript 5.9, Tailwind 4, better-sqlite3, Nodemailer, Zod 4, Vitest 5, Playwright, ESLint flat config workaround, audit.                                                                                             |
| 2       | Новый проект и core UI baseline          | DONE            | Чистый проект, стек, layout, тема, шрифты, токены, UI-kit, базовые тесты. История атомарна.                                                                                                                                                                                           |
| 3       | Данные, калькулятор, форма, API          | DONE / VERIFIED | Пакеты 1–9 DONE: типы, справочники данных, config/dates/phone/pricing/uuid, SQLite-антиспам, security/request-body/logger/email, Zod-валидация, информационный калькулятор, `/api/booking`, `/api/health`, финальный gate: unit API contracts, e2e baseline, audit, clean git status. |
| 4       | UI страниц                               | PENDING         | Главная, каталог, страницы коттеджей/услуг, инфостраницы, ошибки.                                                                                                                                                                                                                     |
| 5       | SEO / Schema / legacy redirects          | PENDING         | Metadata, sitemap, robots, Schema.org, редиректы.                                                                                                                                                                                                                                     |
| 6       | Тесты, audit, hero budget, accessibility | PENDING         | Lighthouse, axe, hero budget, security headers, SMTP dry-run, redirect coverage.                                                                                                                                                                                                      |
| 7       | Деплой и smoke test                      | PENDING         | Atomic deploy, PM2, Nginx, SSL, prod checks.                                                                                                                                                                                                                                          |
| 8       | Наполнение и публичный запуск            | PENDING         | Замена launch-blocker заглушек, финальные проверки, go-live.                                                                                                                                                                                                                          |

Детальная разбивка по пакетам и CHK-статусы — в `control.v10.4.2.2-r1` §2.2, §5.6.

---

## 3. §15.1 «Текущий baseline»

Заменяет раздел 15.1 базового плана целиком.

```txt
(ревизия `r1`, amended 2026-11-04 after Stage 3 gate)
Unit (Vitest, `node` environment): 15 файлов, 137 тестов, ALL PASS.
```

| Файл                                    |  Тестов | Покрытый контракт                                                                                                                                                                                                                               |
| --------------------------------------- | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/unit/cn.test.ts`                 |       3 | Склейка truthy class names; отбрасывание falsy/nullish; пустая строка при отсутствии классов.                                                                                                                                                   |
| `tests/unit/config.test.ts`             |       5 | Инварианты таймаутов/TTL: `SMTP_TOTAL < PENDING_STALE`, `DUPLICATE_PENDING ≤ PENDING_STALE`, `DUPLICATE > DUPLICATE_PENDING`, `IDEMPOTENCY > PENDING_STALE`.                                                                                    |
| `tests/unit/dates.test.ts`              |      10 | Парсинг `YYYY-MM-DD`; UTC-арифметика; «сегодня/завтра» по `Asia/Yekaterinburg` через `Intl`; rollover на 19:00 UTC; ночи; выходные; запрет заезда в прошлое.                                                                                    |
| `tests/unit/phone.test.ts`              |       3 | Нормализация `+7/8/7/городской → +7XXXXXXXXXX`; отклонение невалидных; валидация нормализованного.                                                                                                                                              |
| `tests/unit/pricing.test.ts`            |      10 | Мульти-коттеджность; будни/выходные; скидка 10% (2+ ночи или день рождения, не суммируется); предоплата `ceil(total/3/1000)*1000`; залог; спец-период только warning; фильтрация mock в prod; отсутствие связи с формой.                        |
| `tests/unit/uuid.test.ts`               |       3 | Валидность UUID; формат `bookingId ZG-YYMMDD-XXXXXX` по Екатеринбургу; отклонение невалидного UUID.                                                                                                                                             |
| `tests/unit/db.test.ts`                 |       4 | Создание parent directory; WAL; read/write; схема `idempotency` / `duplicates`.                                                                                                                                                                 |
| `tests/unit/spam.test.ts`               |      20 | Honeypot не пишет в БД; канонический payload и HMAC; idempotency pending/success/replay; duplicate pending/success и TTL-ротация; stale-pending перезахват; ROLLBACK без ложного pending; error-cleanup только текущего ключа; cleanup expired. |
| `tests/unit/security.test.ts`           |       8 | `Sec-Fetch-Site → Origin → Referer → block`; same-origin OK; evil domain FAIL; invalid URL block.                                                                                                                                               |
| `tests/unit/request-body.test.ts`       |       9 | `application/json` (+charset) OK; не-JSON → 415; >64 KB → 413; invalid/empty/missing JSON → 400.                                                                                                                                                |
| `tests/unit/logger.test.ts`             |       5 | Маска `+7 XXX ***-**-YY`; redaction ФИО/email/comment; sanitization unsafe event; сохранение уже замаскированного.                                                                                                                              |
| `tests/unit/email.test.ts`              |       9 | Экранирование HTML; subject с маской телефона; отсутствие расчётных полей/лейблов; soft warning `guests > 30`; dry-run без транспорта; `sendMail` в non-dry-run; `smtp_timeout`.                                                                |
| `tests/unit/validation-booking.test.ts` |      35 | Zod `.strict()` отклоняет calculator-поля; нормализация fullName/email/phone/objectIds/control-chars; hard-validation дат/ночей/guests/comment/consent/idempotencyKey; honeypot detection.                                                      |
| `tests/unit/api-booking-route.test.ts`  |      11 | HTTP pipeline `/api/booking`: method, content-type, origin, body limit, invalid JSON, Zod validation, honeypot fake success, idempotency replay, duplicate request, email failure, success response.                                            |
| `tests/unit/api-health-route.test.ts`   |       2 | Health contract: SQLite available returns `200 { ok: true }`; SQLite unavailable returns `503 { ok: false }` without internal details.                                                                                                          |
| **Итого**                               | **137** | **ALL PASS**                                                                                                                                                                                                                                    |

E2E (Playwright): baseline Этапа 2 сохранён и пройден после добавления API routes.

Дополнительные gate-проверки Этапа 3:

| Проверка                            | Результат                               | Зачем                 | Ожидание                                                  |
| ----------------------------------- | --------------------------------------- | --------------------- | --------------------------------------------------------- |
| `yarn format` / `yarn format:check` | PASS                                    | Единый стиль          | Нет drift по форматированию                               |
| `yarn lint`                         | PASS                                    | Статический контроль  | Нет ESLint-нарушений                                      |
| `yarn type-check`                   | PASS                                    | Типовые контракты     | API, типы и утилиты согласованы                           |
| `yarn test:run`                     | PASS, 15 files / 137 tests              | Защита контрактов     | Все unit-контракты, включая API routes, зелёные           |
| `yarn build`                        | PASS                                    | Сборка Next.js        | App Router собирает `/api/booking` и `/api/health`        |
| `yarn test:e2e`                     | PASS, baseline smoke                    | Регресс UI/роутинга   | Stage 2 baseline не сломан                                |
| `yarn audit --groups dependencies`  | PASS, 0 vulnerabilities                 | Production security   | В runtime-зависимостях нет известных уязвимостей          |
| `yarn audit`                        | 5 moderate dev-only advisories accepted | Общий security review | Проблемы только в dev lint-chain, production group чистый |
| `git status --short`                | clean                                   | Воспроизводимость     | Нет незакоммиченных изменений Этапа 3                     |

---

## 4. `[ЗАМЕНИТЬ]` §9.4 / Appendix E — тип `SpecialPeriod`

В тип `SpecialPeriod` добавляется нормативное поле:

```ts
cottageIds: string[];
```

Семантика:

- `cottageIds` определяет, к каким коттеджам применяется специальный период.
- Если спец-период глобальный, он должен явно перечислять применимые коттеджи или использовать согласованное соглашение фильтрации в `lib/pricing`.
- Расчёт не должен применять спец-период к коттеджу, которого нет в `cottageIds`.
- Поле нужно для корректной работы мульти-коттеджного калькулятора и будущих страниц коттеджей.

Зачем:

- Устранить неоднозначность применения праздничных/специальных тарифов к конкретным объектам.
- Предотвратить ложные расчёты, когда спец-период применяется ко всем коттеджам без оснований.

Ожидание:

- `lib/pricing` фильтрует спец-периоды по `cottageIds`.
- Unit-тесты подтверждают, что mock/праздничные данные не попадают в prod-расчёт некорректно.
- Калькулятор остаётся информационным и не передаёт расчётные поля в форму/API/email.

Основание: `CHG-006`, `DEC-014`, `CL-021`, `DEV-005`.

---

## 5. `[ДОБАВИТЬ]` §8.x — Калькулятор: layout-контракт и изоляция

Добавляется как подраздел §8.x в базовый план.

### 5.1. Layout-контракт

Компонент `components/widgets/CottageCalculator.tsx` поддерживает пропсы:

```ts
initialCottageId?: string;
variant?: "default" | "compact" | "page";
```

Правила:

- На общей странице каталога калькулятор может размещаться после списка коттеджей.
- На странице конкретного коттеджа калькулятор может предвыбирать текущий коттедж через `initialCottageId`.
- Variant не меняет расчётную логику, только layout/плотность отображения.

Зачем:

- Дать Stage 4 стабильный контракт встраивания калькулятора в страницы.
- Избежать дублирования логики и разных поведениях на разных страницах.

Ожидание:

- Калькулятор можно использовать на `/cottages` и на страницах коттеджей без изменения внутренней логики.
- Предвыбор коттеджа не ломает isolation от формы/API/email.

### 5.2. Изоляция

Калькулятор является информационным инструментом.

Запрещено:

- передавать snapshot расчёта в форму;
- отправлять calculated fields в `/api/booking`;
- использовать расчётные поля в email;
- связывать состояние калькулятора с Zustand/Form state/API payload;
- добавлять в `bookingSchema` поля total/prepayment/deposit/discount и т.п.

Разрешено:

- показывать пользователю ориентировочную стоимость;
- использовать те же справочники данных, что и сайт;
- отображать disclaimer, что расчёт информационный и окончательную стоимость подтверждает менеджер.

Зачем:

- Сохранить архитектурный инвариант: калькулятор не является источником финансовой оферты.
- Предотвратить попадание расчётных данных в заявку и письмо.

Ожидание:

- Zod `.strict()` отклоняет calculator-поля.
- Email-контракт не содержит расчётных полей.
- API route tests подтверждают отклонение неизвестных полей.
- Grep/manual checks подтверждают отсутствие импортов calculator state в form/API/email pipeline.

Основание: `TASK-318`, `EVID-018`, `EVID-024`.

---

## 6. `[ДОБАВИТЬ]` Appendix F — Технические уроки Этапа 3

| Урок                                          | Описание                                                                                                | Зачем                                                       | Ожидание                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| `no-control-regex` → `codePointAt()`          | ESLint блокирует regex с control characters. Для stripping control chars использован `codePointAt()`.   | Пройти lint без отключения правила                          | Нормализация строк остаётся безопасной и тестируемой                       |
| `preserve-caught-error` → `{ cause }`         | При ре-throw нового Error нужно сохранять исходную ошибку через `cause`.                                | Сохранить диагностику и пройти ESLint                       | Ошибки SMTP/DB не теряют первоначальный контекст                           |
| Маска телефона в logger                       | Был лишний пробел в формате маски. Исправлено на `+7 XXX ***-**-YY`.                                    | Единообразие логов и email subject                          | Логи и subject используют одинаковую маску                                 |
| Unused helper в клиентском компоненте         | `formatDateDisplay` была неиспользуемой и ломала lint. Удалена.                                         | Чистота client bundle и lint                                | Калькулятор не содержит мёртвого кода                                      |
| `.env.example` опечатка                       | `IDEMPOTENCY_TTL_MS=86400000s` исправлено на `86400000`.                                                | Машиночитаемость примера конфигурации                       | Новая среда копирует `.env.example` без ручного исправления                |
| API composition                               | `/api/booking` собран как композиция уже протестированных примитивов, а не как монолитная логика.       | Снижение риска регрессий                                    | Route тонкий, контракты проверяются unit-тестами примитивов и route tests  |
| `invalid_json` отдельно от `validation_error` | Ошибка парсинга JSON не должна маскироваться под Zod-валидацию.                                         | Точная диагностика клиента и логов                          | Клиент и monitoring различают malformed body и semantic validation failure |
| `internal_error` fallback                     | Неизвестные серверные/конфиговые/DB ошибки не должны возвращаться как `email_send_failed`.              | Корректная HTTP-семантика                                   | Клиент получает `500 internal_error` без раскрытия деталей                 |
| Health без утечек                             | `/api/health` проверяет SQLite внутренне, но наружу возвращает только ok/not ok.                        | Безопасный monitoring                                       | Деплой-проверка работает, внутренние пути/ошибки не раскрываются           |
| Dev-only audit risk                           | `minimatch` advisory находится в ESLint/typescript-eslint chain и не влияет на production dependencies. | Не ломать зафиксированный toolchain ради zero overall audit | Production audit чистый, dev risk принят и задокументирован                |

---

## 7. `[ДОБАВИТЬ]` Раздел «Фактические артефакты Этапа 3 (handoff Stage 4)»

Операционный слой. Дублирует `control.v10.4.2.2-r1` §5.4/§5.14. Назначение — чтобы Stage 4 не пересоздавал и не конфликтовал с существующими файлами.

### 7.1. Типы

| Файл             | Назначение                                                                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `types/index.ts` | Доменные типы: `BookingRequest`, `BookingResponse`, `BookingSuccessResponse`, `BookingErrorCode`, `ValidationFieldError`, `SpecialPeriod`, `CalculatorResult`, `Money`, `DateISO`, коттеджи, услуги, данные сайта и т.п. |

Важно:

- Публичные контракты не используют `any`.
- API и форма должны опираться на одни и те же типы.
- `BookingErrorCode` включает `internal_error` как fallback для непредвиденных серверных ошибок.

### 7.2. Статические данные

| Файл                           | Назначение                                                               |
| ------------------------------ | ------------------------------------------------------------------------ |
| `lib/data/cottages.ts`         | Каталог коттеджей, цены, вместимость, особенности, изображения/заглушки. |
| `lib/data/services.ts`         | Услуги и дополнительные сервисы.                                         |
| `lib/data/holiday-prices.ts`   | Специальные/праздничные периоды, включая `cottageIds`.                   |
| `lib/data/faq.ts`              | FAQ-данные.                                                              |
| `lib/data/tips.ts`             | Советы гостям.                                                           |
| `lib/data/payment-methods.ts`  | Способы оплаты.                                                          |
| `lib/data/rules.ts`            | Правила проживания.                                                      |
| `lib/data/ratings.ts`          | Рейтинги/отзывы, если используются в V1.                                 |
| `lib/data/legacy-redirects.ts` | Нормативный набор legacy URL и catch-all для Этапа 5.                    |
| `lib/data/site.ts`             | Общие данные сайта, уже существующие из Stage 2.                         |
| `lib/data/navigation.ts`       | Навигация, уже существующая из Stage 2.                                  |

Зачем:

- Stage 4 должен использовать готовые данные, а не дублировать их в компонентах.

Ожидание:

- Страницы и виджеты читают данные из `lib/data/*`.
- Продуктовые изменения данных вносятся в справочники, а не в UI-компоненты.

### 7.3. Server utilities

| Файл                        | Назначение                                                                                                                  |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `lib/config.ts`             | Чтение и валидация конфигурации, TTL/timeout инварианты, `assertBookingRuntimeConfig`, `consentVersion`, `duplicateSecret`. |
| `lib/dates.ts`              | Дата-логика, часовой пояс `Asia/Yekaterinburg`, rollover, ночи, проверка прошлого.                                          |
| `lib/phone.ts`              | Нормализация и валидация телефона.                                                                                          |
| `lib/pricing.ts`            | Чистый информационный расчёт, изолированный от формы/API/email.                                                             |
| `lib/uuid.ts`               | UUID, `generateBookingId`, `HONEYPOT_BOOKING_ID`.                                                                           |
| `lib/db.ts`                 | SQLite bootstrap, WAL, parent directory, схема `idempotency` / `duplicates`.                                                |
| `lib/spam.ts`               | Honeypot detection, canonical fingerprint, HMAC, antispam locks, idempotency replay, pending/stale/cleanup.                 |
| `lib/security.ts`           | Origin verification через `Sec-Fetch-Site`, `Origin`, `Referer`.                                                            |
| `lib/request-body.ts`       | Content-type check, body limit, safe JSON reading.                                                                          |
| `lib/logger.ts`             | Structured logging, PII redaction, phone masking.                                                                           |
| `lib/email.ts`              | Nodemailer transport, dry-run, HTML escaping, booking email builder/sender.                                                 |
| `lib/validation/booking.ts` | Zod `.strict()` schema, normalization, hard validation, honeypot detection.                                                 |

Зачем:

- API route должен быть тонкой композицией, а не местом реализации всей логики.

Ожидание:

- Stage 4 форма вызывает `/api/booking`, не дублируя серверную логику.
- Любые изменения контракта вносятся в примитивы и тесты, а не только в route.

### 7.4. Компоненты

| Файл                                       | Назначение                                                        |
| ------------------------------------------ | ----------------------------------------------------------------- |
| `components/widgets/CottageCalculator.tsx` | Client-компонент; layout-контракт §5.1; изоляция §5.2; a11y §5.3. |

Зачем:

- Дать Stage 4 готовый информационный калькулятор.

Ожидание:

- Калькулятор встраивается в страницы без связи с booking form state.

### 7.5. API routes

#### 7.5.1. `app/api/booking/route.ts`

Назначение:

- Основной pipeline приёма заявки.

Порядок обработки:

```txt
method → runtime/config guard → content-type → origin → body limit / safe JSON → Zod validation → honeypot → duplicate fingerprint → SQLite antispam/idempotency → email → bookkeeping success → response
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

Важные инварианты:

- PII не пишется в SQLite antispam БД.
- PII не логируется в открытом виде.
- Calculator fields не принимаются благодаря Zod `.strict()`.
- Honeypot не должен вызывать email или antispam write.
- Email failure не должен оставлять ложный success duplicate.
- Success bookkeeping failure после отправленного письма не должен превращать успех в ошибку для пользователя; логируется как bookkeeping failure.

#### 7.5.2. `app/api/health/route.ts`

Назначение:

- Deploy/monitoring endpoint.

Поведение:

| Сценарий      |  HTTP | Тело            | Зачем                     | Ожидание                               |
| ------------- | ----: | --------------- | ------------------------- | -------------------------------------- |
| БД доступна   | `200` | `{ ok: true }`  | Smoke test деплоя         | PM2/Nginx/uptime проверяют живость     |
| БД недоступна | `503` | `{ ok: false }` | Мониторинг видит проблему | Внутренние пути/ошибки не раскрываются |

Инварианты:

- Внутренняя SQLite read-проверка допускается.
- Ответ не должен содержать stack trace, file path, SQL error, env var name или PII.

### 7.6. Итог пакетов 7–9 Этапа 3

| Пакет | Файл/артефакт                                                                                                                                                                                                                          | Статус          | Зачем                                     | Ожидание                                                            |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ----------------------------------------- | ------------------------------------------------------------------- |
| 7     | `app/api/booking/route.ts` — полный pipeline: method → content-type → body → origin → JSON → Zod → honeypot → antispam → email → bookkeeping; HTTP-коды по таблице §9.21 базового плана с уточнением `invalid_json` и `internal_error` | DONE / VERIFIED | Закрыть серверный приём заявки            | `/api/booking` стабилен и готов к интеграции формы в Stage 4        |
| 8     | `app/api/health/route.ts` — returns `{ ok: true }` при доступной SQLite; returns `{ ok: false }` с 503 при недоступной SQLite; внутренние детали не раскрываются                                                                       | DONE / VERIFIED | Обеспечить deploy smoke test              | Monitoring может проверять приложение без утечек                    |
| 9     | Финальный gate: `yarn test:e2e`, `yarn audit --groups dependencies`, `yarn audit`, `git status --short` clean                                                                                                                          | DONE / VERIFIED | Подтвердить качество и безопасность этапа | Все проверки зелёные, dev-only audit risk принят и задокументирован |

### 7.7. Финальный gate Этапа 3 — результаты

| Проверка                           | Результат                                     | Зачем                       | Ожидание                                                  |
| ---------------------------------- | --------------------------------------------- | --------------------------- | --------------------------------------------------------- |
| `yarn format` / `format:check`     | PASS                                          | Единый стиль                | Нет drift по форматированию                               |
| `yarn lint`                        | PASS                                          | Статический контроль        | Нет ESLint-нарушений                                      |
| `yarn type-check`                  | PASS                                          | Типовые контракты           | API и типы согласованы                                    |
| `yarn test:run`                    | PASS, 15 files / 137 tests                    | Защита контрактов           | Все unit-контракты, включая API routes, зелёные           |
| `yarn build`                       | PASS                                          | Сборка Next.js              | App Router собирает `/api/booking` и `/api/health`        |
| `yarn test:e2e`                    | PASS, baseline smoke                          | Регресс UI/роутинга         | Stage 2 baseline не сломан                                |
| `yarn audit --groups dependencies` | PASS, 0 vulnerabilities                       | Production security         | В runtime-зависимостях нет известных уязвимостей          |
| `yarn audit`                       | 5 moderate dev-only advisories accepted       | Общий security review       | Проблемы только в dev lint-chain, production group чистый |
| `yarn why minimatch`               | dev-only через ESLint/typescript-eslint chain | Подтверждение области риска | `minimatch` не входит в production dependency group       |
| `git status --short`               | clean                                         | Воспроизводимость           | Нет незакоммиченных изменений Этапа 3                     |

### 7.8. Accepted dev-only audit risk

Дата: `2026-11-04`

`yarn audit --groups dependencies`:

```txt
0 vulnerabilities
```

`yarn audit`:

```txt
5 moderate advisories
```

Advisory:

```txt
minimatch has potential denial of service via globparts amplification
Patched in: >=11.0.1
```

Affected dependency paths:

```txt
eslint > minimatch
eslint > @eslint/config-array > minimatch
typescript-eslint > @typescript-eslint/utils > @typescript-eslint/typescript-estree > minimatch
typescript-eslint > @typescript-eslint/eslint-plugin > @typescript-eslint/type-utils > @typescript-eslint/typescript-estree > minimatch
typescript-eslint > @typescript-eslint/eslint-plugin > @typescript-eslint/type-utils > @typescript-eslint/utils > @typescript-eslint/typescript-estree > minimatch
```

Classification:

- devDependencies only;
- not present in production dependency group;
- not included in Next.js runtime bundle;
- risk limited to local/CI linting with controlled glob patterns.

Decision:

- Accepted for Stage 3 close.

Follow-up:

- Monitor upstream ESLint / typescript-eslint releases with patched `minimatch >= 11.0.1`.
- Do not force dependency resolutions during Stage 3 unless separately approved as toolchain change.
- Не менять lint toolchain внутри Stage 4 без отдельного решения.

Основание: `DEC-022`, `CL-027`, `EVID-031`, `EVID-032`.

### 7.9. Handoff notes для Stage 4

| Пункт                                                                      | Зачем                                                          | Ожидание                                                                                                                                                                                     |
| -------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/booking` стабилен и должен использоваться booking form UI            | Форма не должна дублировать серверную валидацию/антиспам/email | Stage 4 отправляет только поля, принимаемые `bookingSchema`, плюс `idempotencyKey`                                                                                                           |
| Форма не должна отправлять calculator snapshot                             | Сохранить архитектурный изоляции калькулятора                  | Zod `.strict()` и API tests отклоняют неизвестные расчётные поля                                                                                                                             |
| Honeypot field должен оставаться скрытым от пользователей                  | Боты не должны понимать, что поле анти-спам                    | Бот получает fake success `ZG-REJECTED`, пользователь не видит поле                                                                                                                          |
| Клиент должен обрабатывать все API error codes                             | Корректный UX при разных сбоях                                 | UI различает `validation_error`, `duplicate_request`, `too_many_requests`, `email_send_failed`, `invalid_json`, `payload_too_large`, `unsupported_media_type`, `forbidden`, `internal_error` |
| `/api/health` доступен для deploy smoke checks                             | Ops-проверка без раскрытия деталей                             | Stage 7 использует endpoint для PM2/Nginx/uptime checks                                                                                                                                      |
| Dev-only minimatch advisories приняты                                      | Не ломать зафиксированный toolchain                            | Stage 4 не обновляет ESLint/typescript-eslint без отдельного approval                                                                                                                        |
| Полноценные API/form e2e добавляются, когда существует visual booking form | Stage 3 не имел UI формы                                       | Stage 4/6 добавляет e2e для формы, honeypot, validation errors, success/duplicate/too-many requests                                                                                          |

---

## 8. `[СТАТУС]` Подтверждение соответствия реализации базовому плану

| Область                             | Статус                               | Подтверждение                                                                                                                                                                                |
| ----------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Email                               | CONFIRMED                            | Отсутствие расчётных полей, `text/plain`, экранирование, `CONSENT_VERSION`, маскированный телефон в subject, soft warning `guests > 30` покрыты `tests/unit/email.test.ts` и API route tests |
| Антиспам / SQLite / идемпотентность | CONFIRMED                            | Канонический HMAC-fingerprint, TTL-матрица, `BEGIN IMMEDIATE`, stale-pending, error-cleanup, отсутствие PII в БД покрыты `tests/unit/spam.test.ts`, `tests/unit/db.test.ts`, API route tests |
| Legacy redirects                    | DATA READY                           | Нормативный набор зафиксирован в `lib/data/legacy-redirects.ts`; финальные redirect-тесты — зона Этапа 5                                                                                     |
| Calculator isolation                | CONFIRMED                            | Zod strict, email tests, grep/manual checks, API route tests подтверждают отсутствие calculator snapshot в форме/API/email                                                                   |
| API contract                        | CONFIRMED WITH CLARIFICATION         | Реализован pipeline из базового плана; уточнены `invalid_json` и `internal_error` как диагностические/fallback коды                                                                          |
| Health contract                     | CONFIRMED                            | Внутренняя SQLite проверка без раскрытия деталей                                                                                                                                             |
| Security audit                      | PRODUCTION CLEAN / DEV RISK ACCEPTED | Production dependencies 0 vulnerabilities; dev-only `minimatch` advisories приняты                                                                                                           |

---

## 9. Правила дальнейшего изменения и порог `v10.4.3`

Любая попытка изменить перечисленное сверх настоящей ревизии требует нового `CHG` в журнале и, при достижении порога, выпуска `v10.4.3`.

Порог для новой версии мастер-плана:

Выпускать `v10.4.3` или приложение, если:

- изменились продуктовые данные, которые используются в расчётах;
- изменился API контракт;
- изменился email контракт;
- изменились SEO/redirect правила;
- изменилась архитектура хранения/обработки PII;
- изменились launch blockers или go/no-go критерии;
- накоплено достаточно `CHG` с статусом `PENDING` / `IMPLEMENTED`, требующих нормативного переноса.

Текущий статус порога:

```txt
Pending CHG count: 3
Threshold for v10.4.3: not reached
```

Примечание:

- `DEC-020…023`, `CL-025…028`, `DEV-007`, `EVID-025…034` фиксируются как операционные решения и доказательства Этапа 3.
- Они не выпускают новую мажорную версию плана автоматически.
- При следующей синхронизации мастер-плана эти пункты могут быть перенесены в базовый документ как уточнения, если владелец плана решит закрепить их нормативно.

---

## 10. Сверка с `control.v10.4.2.2-r1`

| Позиция ревизии                               | Подтверждение в `control.v10.4.2.2-r1`                |
| --------------------------------------------- | ----------------------------------------------------- |
| Этап 3 DONE / VERIFIED, пакеты 1–9 DONE       | §2.1, §2.2, §5.1, §5.4                                |
| 137 unit / 15 files                           | §2.3, EVID-019, EVID-027, EVID-028                    |
| SpecialPeriod.cottageIds                      | §5.6 CHK-325, DEC-014, CL-021, DEV-005, CHG-006       |
| Layout-контракт + изоляция калькулятора       | §5.6 CHK-400…408, EVID-018/024                        |
| `no-control-regex → codePointAt`              | DEC-015, CL-022, DEV-001, CHG-007                     |
| `preserve-caught-error → { cause }`           | DEC-016, CL-023, DEV-002, CHG-008                     |
| Маска телефона, unused-хелпер, `.env.example` | DEC-017/018/019, DEV-003/004/006                      |
| Email/антиспам/redirects — статус, не правка  | §5.6 CHK-349/360…368/380…387/400…408, CHK-324         |
| Booking API route                             | TASK-319 DONE, EVID-025, EVID-027, EVID-028           |
| Health API route                              | TASK-320 DONE, EVID-026, EVID-028                     |
| Final gate Stage 3                            | TASK-327 DONE, CHK-440…447, CHK-457…460, EVID-028…033 |
| `invalid_json` / `internal_error`             | DEC-020, CL-025, DEV-007                              |
| Health без утечек                             | DEC-021, CL-026                                       |
| Accepted dev-only audit risk                  | DEC-022, CL-027, EVID-031…032                         |
| API/form e2e deferred                         | DEC-023, CL-028, TASK-326 DEFERRED                    |
| Порог v10.4.3 не достигнут (3 CHG pending)    | §13                                                   |

Сверка полная: все внесённые в ревизию изменения имеют основание в журнале; ни одно нормативное утверждение базового плана не отменено без `CHG`.

Конец ревизии `plan.10.4.2F-r1`.
