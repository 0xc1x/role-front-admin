# role-front-admin

Admin SPA de **Role** — panel de administración construido con TanStack Start + Query + Form + Table.

## Arquitectura e implementación

La guía operativa completa (capa API, features, TanStack best practices, fases de trabajo y contratos con `role-api` / `role-commons`) está en:

**[IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)**

## Stack

| Capa | Librería |
|------|----------|
| Framework | TanStack Start (React 19) |
| Routing | TanStack Router (file-based) |
| Server state | TanStack Query |
| Forms | TanStack Form |
| Tables | TanStack Table |
| Styles | Tailwind CSS 4 + shadcn/Base UI |
| HTTP client | `fetch` nativo |
| Tipos compartidos | `@0xc1x/role-commons` |
| Lint / Format | Biome |
| Tests | Vitest + Playwright |

## Requisitos

- Node.js >= 20
- `role-api` corriendo (ver su README para setup)
- `role-commons` linkeado (via `npm link` o `file:`)

## Variables de entorno

| Variable | Default | Requerida |
|----------|---------|-----------|
| `VITE_API_URL` | `http://localhost:4001/api/v1` | No |

Copia `.env.example` a `.env` y ajusta si tu API corre en otro puerto.

## Scripts

```bash
npm run dev           # Desarrollo (puerto 3000)
npm run build         # Build producción
npm run test          # Tests unitarios (Vitest)
npm run check         # Lint + formato (Biome)
npm run format        # Formatear código
npm run lint          # Solo lint
npm run generate-routes  # Regenerar route tree
```

## Tests

### Unitarios (Vitest)

```bash
npm test
```

### E2E (Playwright) — opcional

Requiere credenciales de test configuradas en `.env`:

```
PLAYWRIGHT_BASE_URL=http://localhost:3000
PLAYWRIGHT_ADMIN_EMAIL=admin@example.com
PLAYWRIGHT_ADMIN_PASSWORD=password123
```

```bash
npx playwright test
```

Si no hay credenciales, los tests se saltan automáticamente con un mensaje explicativo.

## Estructura de carpetas

```
src/
├── app/                     # Entry point del SPA
├── components/
│   ├── data-table/          # Componentes reutilizables de tabla
│   ├── layout/              # Layout principal (sidebar, header)
│   └── ui/                  # shadcn primitives
├── config/
│   ├── env.ts               # Validación de env vars con Zod
│   ├── navigation.ts        # Datos de navegación del sidebar
│   └── query-client.ts      # Factory de QueryClient
├── features/
│   ├── auth/                # Auth feature (api, queries, forms)
│   └── categories/          # Categories feature (api, queries, forms, tables, components)
├── lib/
│   ├── api/                 # HTTP client, errors, helpers
│   └── utils.ts             # Utilidades genéricas
└── routes/                  # TanStack Router file-based routes
    ├── __root.tsx
    ├── _layout.tsx
    ├── _layout.home.tsx
    ├── _layout.categorias.tsx
    ├── index.tsx
    ├── login.tsx
    └── signup.tsx
```

## Features

Cada feature sigue la misma estructura:

```
features/<name>/
├── api/           # Funciones de API (llamadas HTTP)
├── queries/       # TanStack Query keys + queryOptions + hooks
├── forms/         # TanStack Form components
├── tables/        # TanStack Table columns + DataTable
└── components/    # Componentes de UI específicos del feature
```
