## Copilot Instructions — Nabung

### Project Context
**Nabung** is a mobile-first personal finance Vue 3 app. All development must adhere to the iOS-first design philosophy described in the PRD.

### Tech Stack
- **Vue 3** with `<script setup>` + Composition API
- **TypeScript** — strict types for all stores, API payloads, and components
- **Tailwind CSS v3** — utility-first, no custom CSS unless unavoidable
- **Pinia** — one store per domain (transactions, budgets, savings, wallets, categories)
- **Vue Router 4** — nested routes under `AppShell`
- **Mock-first API** — all API calls go through `src/lib/api.ts` (no real backend)

### Coding Conventions
- All new views go in `src/views/<module>/`
- All new components go in `src/components/<domain>/`
- Use `formatCurrency()` from `src/lib/utils.ts` for all monetary values
- Bottom sheets use the `sheet` transition pattern; modals use the `modal` transition
- Use `Teleport to="body"` for all overlays (sheets, modals)
- Never use inline styles for colors — use Tailwind classes or CSS variables
- All form inputs must have inline validation using the `errors` ref pattern

### Design Rules
- Max width: `max-w-md` (430px) — content is always centered
- Bottom nav bar height: 56px + safe-area-inset
- FAB (Floating Action Button) for quick transaction entry — always visible on main views
- Use `rounded-ios`, `rounded-ios-lg`, `shadow-ios-card` custom Tailwind tokens
- Colors: `income → text-emerald-600`, `expense → text-red-500`, `transfer → text-indigo-600`

### Adding New Features
1. Add TypeScript types to `src/types/index.ts`
2. Add mock data to `src/mocks/data.ts` or `src/mocks/categories.ts`
3. Add API method to `src/lib/api.ts`
4. Create/update the relevant Pinia store
5. Build the Vue component/view
6. Register routes in `src/router/index.ts`
