# PayMexAlfa

Plataforma institucional privada **Pay Mex Alfa**: 13 motores cuantitativos de ultra-baja latencia (Rust + C++) presentados al CEO y al Head of Quant de BitInvestment.io para evaluación, piloto y adquisición.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Lucide · Supabase (Postgres + RLS) · Vercel.

## Estructura

```
app/
  layout.tsx            Layout raíz, fuentes, metadata (noindex)
  page.tsx              Página principal (server component, carga catálogo)
  actions.ts            Server action: inserta deal_inquiries (Zod + honeypot + rate limit)
  globals.css           Tema "Institutional Dark Terminal"
  icon.svg
  access/
    page.tsx            Pantalla de código VIP
    actions.ts          Verifica ACCESS_CODE y emite cookie httpOnly
components/
  TopBar.tsx            Navegación + ticker
  Hero.tsx              Mensaje ejecutivo + 3 modalidades de negocio
  Playbook.tsx          Playbook de Adquisición & Sinergia Institucional (Land & Expand)
  LatencySimulator.tsx  Comparador latencia ~15 ms vs ~35 µs e impacto PnL en bps
  StartupCatalog.tsx    Catálogo filtrable por Nivel 1/2/3
  StartupDrawer.tsx     Drawer técnico: arquitectura, modelo matemático, integración, ARR
  ZeroCustody.tsx       Modelo API keys sin retiro + Performance Fee sobre High-Water Mark
  SpinOffCalculator.tsx Economía del Spin-Off B2B
  DealBuilder.tsx       Deal Builder conectado a Supabase
  PilotSelection.tsx    Estado compartido de motores seleccionados para el piloto
  AccessForm.tsx, SectionHeader.tsx, Footer.tsx
lib/
  supabase.ts           Cliente Supabase (anon key, acotado por RLS)
  startups-data.ts      Fuente única de las 13 startups (UI + seed SQL)
  startups.ts           Carga desde Supabase con fallback al seed local
  latency.ts            Modelo del simulador
  hwm.ts                High-Water Mark y economía del Spin-Off
  deal-schema.ts        Validación Zod del Deal Builder
  access.ts, rate-limit.ts, format.ts
proxy.ts                Gate VIP opcional (ACCESS_CODE)
supabase/schema.sql     Tablas, RLS y seed de las 13 startups (generado)
scripts/generate-schema.mts  Regenera supabase/schema.sql desde lib/startups-data.ts
tests/                  Vitest
```

## Variables de entorno

| Variable | Requerida | Uso |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Para Data Room | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Para Data Room | Anon key pública (protegida por RLS) |
| `ACCESS_CODE` | No | Si se define, toda la plataforma exige este código VIP |

Sin variables de Supabase la página funciona con el catálogo local; el Deal Builder muestra que el Data Room no está conectado.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # Vitest
npm run lint       # tsc --noEmit
npm run build
npm run db:schema  # regenera supabase/schema.sql tras editar lib/startups-data.ts
```

## Guía rápida: producción en menos de 15 minutos

1. **Crear proyecto Supabase.** En supabase.com → New project. Copie `Project URL` y `anon public key` desde Project Settings → API.
2. **Correr el SQL.** Supabase → SQL Editor → New query → pegue `supabase/schema.sql` completo → Run. Verifique en Table Editor: `startups` con 13 filas y `deal_inquiries` vacía. El script es idempotente.
3. **Subir a GitHub.** `git push` de este repositorio (ya contiene todo el código).
4. **Publicar en Vercel.** vercel.com → Add New → Project → importe `PayMexAlfa` (nombre de proyecto `paymexalfa`). En Environment Variables agregue `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y, opcionalmente, `ACCESS_CODE`. Deploy. Si ya existe el proyecto, agregue las variables en Settings → Environment Variables y haga Redeploy.

Las solicitudes del Deal Builder se leen en Supabase → Table Editor → `deal_inquiries` (la anon key no puede leerlas).
