# CLAUDE.md

This file guides Claude Code when working in this repository.

## Project

Hirable web: the Nuxt frontend of an AI-assisted recruitment SaaS (an ATS) built as a diploma thesis project. It
covers registration and invitations, company and user profiles, positions (create/edit with AI prefill, an approval
process, external approval), the candidate pipeline (a kanban with actions, shares, evaluations, AI score and AI
interview structures with scorecards), candidates, notifications, and the public apply form for applicants.

The backend is a separate Laravel repository (`../api`). Authentication is Laravel Sanctum SPA (session cookie +
`XSRF-TOKEN`), so the frontend and API must share a top-level domain.

Stack: Nuxt 4 (SSR, Vite) + Vue 3 `<script setup lang="ts">`, TypeScript 6, Tailwind CSS 4 (`@tailwindcss/vite`,
`@tailwindcss/forms`), `@headlessui/vue`, `@heroicons/vue`, `@nuxtjs/i18n` 10 (en, cs), `ofetch`, lodash, moment,
`@fontsource-variable/figtree` (self-hosted font), `@popperjs/core`, `sortablejs` (drag & drop through the `useSortable` composable), `@cssninja/nuxt-toaster`. Node 26 LTS (Docker; Nuxt requires
`^22.22 || ^24.15 || >=26`). Tests: Vitest + `@nuxt/test-utils`.

The project keeps the Nuxt 3 root directory structure (no `app/` directory), which Nuxt 4 detects automatically.
`useAsyncData` keeps deep reactivity project-wide (`experimental.defaults.useAsyncData.deep`) because components mutate
fetched data in place. TypeScript is pinned to `~6.0` because `typescript-eslint` does not support TypeScript 7 yet.

## Commands

```bash
npm run dev          # dev server (localhost:3000), also via `docker compose up` (Dockerfile target `dev`)
npm run build        # production build
npm run lint         # ESLint: code quality, formatting (stylistic), type-aware rules, i18n checks
npm run lint:fix
npm run typecheck    # vue-tsc type check
npm run knip         # unused files, exports and dependencies
npm run test         # Vitest (projects: unit = tests/unit, Node; nuxt = tests/nuxt, Nuxt environment)
npx vitest run tests/unit/functions/common.test.ts   # one test file
```

Run only the tests affected by a change (the edited test files and the tests covering the changed code). Run the
whole suite (`npm run test`) only when a larger set is really needed.

Git hooks (`simple-git-hooks`, installed by `npm install`): pre-commit runs `eslint --fix` on staged files
(`lint-staged`), pre-push runs tests and knip. After changing hooks in `package.json`, run `npm run prepare`.

The `production` target of the `Dockerfile` builds with `APP_ENV=production` and runs `node .output/server/index.mjs`
(`docker build --target production -t hirable-web .`). Runtime config of a production build is overridden at runtime only by `NUXT_`-prefixed env variables
(e.g. `NUXT_API_SERVER_BASE_URL`, `NUXT_PUBLIC_API_BASE_URL`).

Env (`.env.example`): `API_BASE_URL` is the API URL from the browser. `API_SERVER_BASE_URL` is the API URL from the
SSR server (`http://host.docker.internal` when running in Docker). Also `APP_URL`, `APP_ENV`, `APP_LOCALE`,
`SESSION_COOKIE`. All are exposed through `runtimeConfig` in `nuxt.config.ts`.

## Verification

Every change (feature, bug fix, refactor) must be verified before it is considered done or committed. All of these
commands must pass without any error or warning:

```bash
npm run lint      # ESLint: 0 errors, 0 warnings
npm run typecheck # vue-tsc: 0 errors
npm run knip      # no unused files, exports or dependencies
npx vitest run <affected test files>  # tests covering the change pass (npm run test when the change is broad)
npm run build     # production build succeeds
```

In addition:

- New or changed logic gets a test (`tests/unit` or `tests/nuxt`). A bug fix gets a regression test that fails without
  the fix.
- UI changes are checked in the running app (`npm run dev`) in both locales (en, cs).
- Never make a check pass by silencing it (`eslint-disable`, knip ignore, skipped or deleted test). Fix the cause, or
  ask when the check itself seems wrong.

## Architecture

Nuxt auto-imports `components/`, `composables/` and `utils/`. Components are named by path
(`components/position/candidate/ShareModal.vue` → `<PositionCandidateShareModal>`).

### API layer (`repositories/`)

- `repositories/Client.ts` wraps `ofetch` `$fetch.raw`. It picks the server or public base URL depending on
  `import.meta.server`, and adds `Accept: application/json`, `X-Requested-With` and `Accept-Language` (from the
  `_locale` cookie). For mutating methods it fetches the CSRF cookie via `/api/auth/csrf` and sends `X-XSRF-TOKEN`. On
  SSR it forwards `Origin` and the session cookie. `FormData` with PATCH/PUT/DELETE is spoofed as POST + `_method`.
  The client does not catch errors.
- One folder per API resource (`repositories/position/`):
  - `XRepositoryInterface.ts`: the method signatures, returning `Promise<Response<'json', XResponse>>`
  - `XRepository.ts`: `class XRepository extends Repository implements XRepositoryInterface`, using
    `this.client.get/post/patch/delete<'json', XResponse>(uri, { query, data })`
  - `inputs.ts`: request payload types (`StoreData`, `UpdateData`, ...)
  - `responses.ts`: `JsonResponse<RESPONSE_CODE.SUCCESS, { position: PositionShow }>` types
- Shared response resource interfaces (the mirror of API Resources: `PositionShow`, `PositionList`,
  `PositionCandidate`, `PaginatedResource<T>`, ...) live in `repositories/resources.ts`. Generic error responses live
  in `repositories/responses.ts`.
- A new repository must be registered in `plugins/api.ts` and in `ApiInterface` (`types/plugins/api.types.ts`).
- Use it in components through `const api = useApi()` and read data as `response._data!.data.<key>`.
- The API envelope is `{ code: RESPONSE_CODE, message?, data? }`. `RESPONSE_CODE` and the other enums in
  `types/enums.ts` mirror the backend PHP enums. Keep them in sync when the API changes.
- Files are sent as `FormData`. `$dataCollector.collect(obj)` (`plugins/dataCollector.client.ts`) turns nested
  objects and arrays into `key[0][sub]` fields and booleans into `1`/`0`.

### Error handling

- Wrap API calls in `handle(() => api.x.y(...))` from `utils/helpers.ts`. It returns `{ success, result | error }`,
  and unhandled errors go to `error/ErrorHandler.ts`, which shows a toast and handles `UNAUTHENTICATED` (redirect to
  login), `UNAUTHORIZED`, `GUEST_ONLY` and `TOO_MANY_ATTEMPTS`. An optional second callback handles specific errors;
  return `true` when it handled the error. `handleThrow()` rethrows. Use `isJsonResponseError(e, RESPONSE_CODE.X)` to
  check API error codes.
- Forms use `<CommonForm :id :handler v-slot="{ isLoading, firstError }">` with a `FormHandler`
  (`{ onSubmit(form, event), onError?(response, form, event) }`). `INVALID_CONTENT` responses are mapped to field
  errors automatically (`useForm`), and inputs get `:error="firstError('field')"`. Pass `firstError('field', true)`
  for array fields.
- Page data loads with `await useAsyncData(key, () => api....then(r => r._data!.data.x))`. If `error.value` is set,
  `throw createError({...error.value, fatal: true})`.

### Auth, middleware, policies

- `useAuth()` keeps the logged-in user in `useState('user')` plus an `_auth` cookie flag. `plugins/auth.server.ts`
  loads `api.auth.me()` on SSR. `useAuth<true>()` types `user` as non-null.
- Route middleware is set in `definePageMeta({ layout: 'app', middleware: 'auth' })`. The middlewares are `auth`,
  `guest`, and `companyRole(ROLE.X)`. The layouts are `app` (authenticated shell with navbar, sidebars and
  notifications) and `default` (public pages).
- `policies/*Policy.ts` are client-side copies of the backend Laravel policies, used only for showing and hiding UI.
  Access them with `usePolicy().position.update(position)`. When a backend policy changes, update the matching
  frontend policy. Register new ones in `plugins/policy.ts` and `types/plugins/policy.types.ts`.

### Other building blocks

- `components/common/*`: UI primitives (`Button`, `Modal`, `Table`, `Dropdown`, `Badge`, `Alert`, `Spinner`,
  `AsyncData`, ...). `components/form/*`: inputs (`Input`, `Select`, `SearchSelect`, `MultiSelect`,
  `SearchMultiSelect`, `FileUpload`, `Tags`, `Slider`, ...). `components/dataGrid/*`: a server-driven grid backed by
  the API `Grid` module (column settings and pagination). `/components` is a dev-only showcase page (blocked in
  production by `server/middleware/debug-routes.ts`).
- Select data sources are factory functions in `functions/`: `createClassifierOptionLoader(CLASSIFIER_TYPE.X)`
  (classifiers = backend code lists) and `createCompanyUsersSearcher()` / `createPositionUsersSearcher()`
  (`functions/search.ts`). Domain helpers are in `functions/position.ts`, `functions/action.ts`, and so on.
- Modals are opened imperatively: the parent holds `useTemplateRef<XModalExpose>('ref')` and calls `.open(item)`.
  The modal implements `defineExpose<XModalExpose>({ open, close })`, with the `Expose` interface in
  `types/components/<same path>/<name>.types.ts`. Children report changes with `emit('update', ...)`.
- Composables: `useApi`, `useAuth`, `useForm`, `usePolicy`, `useToaster` (`success/error/warning({ title: 'i18n.key' })`,
  `commonError()`), `useFormatter`, `useMoment`, `useModalConfirm`, `usePoll`, `useInfiniteScroll`, `useRouteParam`
  / `useRouteQuery` (typed, computed route params). Component-specific composables live in
  `composables/components/...` and are re-exported from `composables/useComponents.ts`.
- Front-end tunables live in `config/*.ts` (`positionCandidateConfig.maxIdleDays`, ...). App-wide `$api`, `$policy`,
  `$toaster`, `$formatter`, `$dataCollector` and `$moment` are typed in `types/nuxt-app.d.ts`.
- Nested detail pages (`pages/positions/[id].vue` + `pages/positions/[id]/*.vue`) load the parent entity once and
  pass it down as a `position` prop to `<NuxtPage>`. Child pages emit `update` with the new entity.

## Coding principles

- Before writing new code, read the surrounding code and reuse what exists: `components/common/*` and
  `components/form/*`, composables, `utils/helpers.ts`, `functions/*`, repositories and types in
  `repositories/resources.ts` / `types/`. Do not create a new component, helper or type when an existing one fits.
- Follow DRY, KISS, SOLID and YAGNI: no duplicated logic, the simplest solution that works, small single-purpose
  components and functions, nothing built "for the future".
- Code must be self-descriptive. Comments are forbidden, except in edge cases where the reason cannot be read from the
  code itself (a framework bug workaround, a non-obvious business rule). Directives for tools (`// @ts-expect-error`
  with a reason, `eslint-disable` with a reason) are allowed. A comment never restates what the code does and never
  references tasks, PRs or removed code (that is what git history is for).
- Use descriptive names for variables, refs, functions and parameters (`positionCandidate`, not `pc`;
  `isDeleting`, not `flag`).
- Stay in the scope of the current task. When you find a bug or another problem that is not part of it, do not fix it
  right away: note it and report it after the current work is done (what, where, impact, suggested fix), then let the
  user decide. Do not refactor code you are not otherwise touching unless asked.

### Evolving conventions

The codebase contains legacy patterns that have not been refactored yet, and they are sometimes still the majority.
Do not pick a pattern only because most existing code uses it.

- Existing code that does not follow a convention set in this file stays as it is, even when you work nearby, until the
  user explicitly asks to bring it in line. Only the code you write or change follows the convention.
- New components, composables and functions follow the newest agreed convention (this file, `eslint.config.mjs`), even
  when the surrounding code does not. A small edit inside an existing legacy block may keep that block's style.
- For competing patterns that are not documented, the one introduced later is preferred:
  `git log --reverse -S '<pattern>' --format='%ad %h %s' --date=short -- . ':!package-lock.json' | head -1`. If still
  unclear, ask.
- If an existing helper, composable or component lacks an option you need, add it as an optional parameter or prop
  instead of duplicating it or falling back to an older pattern.
- When a new convention is agreed on (e.g. in code review), add it to this file (and to `eslint.config.mjs` when a rule
  can enforce it).

## Conventions

- **Order inside `<script setup>`** (from README): 1. imports, 2. `definePageMeta()`, 3. `defineProps()`,
  4. `defineEmits()`, 5. composables, 6. `useAsyncData()`, 7. `useHead()`, 8. refs, 9. template refs, 10. computed,
  11. methods (`function` declarations), 12. watchers, 13. lifecycle hooks, 14. `defineExpose()`.
- `<template>` comes first, then `<script setup lang="ts">`. Use `import type` for types, typed `defineProps<{...}>()`
  with `withDefaults`, and typed `defineEmits<{ (e: 'update', x: T): void }>()`.
- Component prop and type definitions shared outside a component go in `types/components/...`. Composable types go
  in `types/composables/...` and plugin types in `types/plugins/...`.
- Enums are TypeScript `enum`s in `types/enums.ts`, named in UPPER_SNAKE_CASE (`POSITION_STATE.OPENED`).
- Code style is enforced by ESLint stylistic (Nuxt defaults): 2-space indent everywhere, single quotes, no
  semicolons, trailing commas in multiline literals, spaces inside braces (`{ a }`). Run `npm run lint:fix` instead of
  formatting by hand. `!` non-null assertions are used on known API data.
- Intentional fire-and-forget promises are marked with `void` (`void loadData()`), otherwise `await` them.
- Compare strings with enums through `isEnumValue()` from `functions/common.ts`.
- Lint exceptions are configured in `eslint.config.mjs` (e.g. `hirable/i18n-placeholders` for placeholder pages of
  unfinished features, remove the file from the list when the feature is done). Inline `eslint-disable` only with a
  reason after `--`.
- **Tests**: pure functions go to `tests/unit/<same path>.test.ts`, components, composables and anything using Nuxt
  auto-imports go to `tests/nuxt/<same path>.test.ts` (mount components with `mountSuspended`).
- **i18n**: every UI string goes through `$t('...')` / `useI18n().t`. Update both `i18n/locales/en.json` and
  `i18n/locales/cs.json` (ESLint checks missing keys in either). The top-level keys are `common`, `error`, `tooltip`, `model`, `form`, `layout`, `component`,
  `page`, `toast`, `modal`, `notification`. Toast titles are passed as translation keys. Locale strategy is
  `no_prefix` with the `_locale` cookie.
- **Design ("Harbor")**: dark only, no light mode, no `dark:` variants. All colours, radii, shadows and text sizes are
  semantic tokens in `@theme` in `assets/css/tailwind.css`. Use only them (`bg-surface`, `text-muted`, `border-line`,
  `rounded-control`, ...), never palette classes (`gray-*`, `red-*`), `bg-white` or hex values. Layers go `canvas` →
  `panel` → `surface` → `raised`, inputs are recessed (`canvas` background, never the colour of the card), floating elements use `overlay` with `border-strong`. `primary` is a fill with
  `text-on-solid`, `accent` is for text, icons and focus. Status colours are text on a 15% tint (`bg-danger/15
  text-danger`), always together with an icon or text. `bg-paper` (white) is only for user content (file previews and uploaded images).
- **CSS utilities** (`assets/css/tailwind.css`): `field-control` (+ `-sm`, `-error`) for inputs, `floating-panel` for
  menus, `touch-target` (element at least 44px on mobile) and `touch-area` (44px tap area without changing the size).
  Focus is a global outline, do not style it per component.
- Section headings use `<CommonSectionTitle :title :icon>`, field errors and hints `<FormMessage :error :hint>`.
- **Tailwind 4**: use utility classes and responsive `lg:` variants, following existing components. Respect the z-index
  scale in `README.md` (table loader 10, table head 20, badges 30, navbar 40, sidebars 50, modals 100,
  dropdowns/selects/tooltips 125, toasts 150).
- Icons come from `@heroicons/vue/24/outline`. Icons of sections, candidate actions and priorities are mapped in
  `config/icons.ts`. No emoji in the UI or translations (except the 💙 in the footer). Tooltips use the `v-tooltip` directive.

## Git

- Branches: `feature/hir-<ticket>-<slug>`, `chore/<slug>`, `mm/<slug>`. Merged into `master` via PRs.
- Commit messages: Conventional Commits (`feat: ...`, `chore: ...`).
