# Hirable FE client

Nuxt frontend of the Hirable app. It needs the [Hirable API](../api) running. Authentication is Laravel Sanctum
SPA (session cookie), so the frontend and the API must share the same top-level domain (`localhost` locally).

## Setup

Copy the env file and adjust it if needed.

```bash
cp .env.example .env
```

| Variable | Meaning |
|---|---|
| `APP_ENV` | `local` enables Nuxt devtools and the `/components` page, `production` disables them |
| `APP_URL` | URL of this frontend |
| `APP_LOCALE` | default locale (`en` or `cs`) |
| `API_BASE_URL` | API URL used by the browser (`http://localhost`) |
| `API_SERVER_BASE_URL` | API URL used by the SSR server: `http://host.docker.internal` in Docker, `http://localhost` without Docker |
| `SESSION_COOKIE` | name of the API session cookie (`SESSION_COOKIE` in the API `.env`) |
| `PORT`, `HOST` | dev server port and host |

### Development in Docker

```bash
docker compose up
```

The app runs at [http://localhost:3000](http://localhost:3000). The `dev` target of the `Dockerfile` installs
dependencies and runs `npm run dev`, the project folder is mounted into the container.

### Development without Docker

Requires Node `^22.22 || ^24.15 || >=26`. Set `API_SERVER_BASE_URL=http://localhost` in `.env`.

```bash
npm install
npm run dev
```

### Production build

The `production` target of the `Dockerfile` builds the app with `APP_ENV=production` and runs the Nitro server
(`node .output/server/index.mjs`) on port 3000. The `.env` file is not part of the image. Runtime config of the
built app is overridden only by `NUXT_`-prefixed variables.

```bash
docker build --target production -t hirable-web .
docker run --rm -p 3000:3000 \
    -e NUXT_PUBLIC_API_BASE_URL=http://localhost \
    -e NUXT_API_SERVER_BASE_URL=http://host.docker.internal \
    hirable-web
```

Without Docker: `APP_ENV=production npm run build` and `node .output/server/index.mjs`.

## Commands

```bash
npm run dev          # dev server
npm run build        # production build
npm run lint         # ESLint (lint:fix to fix)
npm run typecheck    # vue-tsc type check
npm run knip         # unused files, exports and dependencies
npm run test         # Vitest
```

## z-index list

| Depth | Objects                        |
|-------|--------------------------------|
| 10    | table loader                   |
| 20    | table head, table foot         |
| 30    | badge indicators               |
| 40    | sticky navbar                  |
| 50    | sidebars (notification + menu) |
| 100   | modal windows                  |
| 125   | selects, dropdowns, tooltips   |
| 150   | toast messages                 |

## Order of definitions in `setup` tag

1. Imports
2. `definePageMeta()` (if page)
3. `defineProps()`
4. `defineEmits()`
5. composables (`usei18n()`, `useAuth()`, ...)
6. `useAsyncData()`
7. `useHead()` (if page)
8. refs
9. template refs
10. computed properties
11. methods
12. watchers
13. lifecycle events (`onMounted()`, `onBeforeDestroy()`, ...)
14. `defineExpose()`