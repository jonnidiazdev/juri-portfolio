# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary user is Jon: one person tracking his own holdings, typically on a phone or laptop, to know where he stands today. There is no household-shared portfolio and no intended multi-tenant audience.

## Product Purpose

El Juri-Portfolio is a personal web app to see true net worth now across crypto, Argentine market assets, plazo fijo, and efectivo — in ARS and USD using the dólar type the user chooses — then add, edit, hide, or delete holdings. A session succeeds when the totals and mix are trustworthy enough to act on (or leave alone). Historical evolution (snapshots, flows, charts) exists as a supporting view, not the main job.

## Positioning

It is a private Argentina-shaped portfolio, not a generic broker dashboard or a marketed SaaS. What a neighboring product could not truthfully copy without the same setup: one list that mixes IOL-quoted Argentine assets, CoinGecko crypto, cash/accounts, and plazo fijo, converted with the user's chosen dólar (oficial, blue, MEP, CCL, mayorista, cripto, tarjeta), with IOL credentials staying in the browser and quotes going through this app's proxy.

## Operating Context

- Sign in with Google (Firebase Auth). Holdings and prefs sync to Firestore when configured; otherwise they stay in the browser (`useLocalStorageState`).
- IOL username/password are entered in Settings, stored locally, and used via the Express/Vite proxy (`npm run dev:full` for live Argentine quotes). Session expiry opens Settings again.
- Two routes: **Activos** (`/`) for today's holdings; **Evolución** (`/evolucion`) for snapshot history.
- Quotes refresh on an interval (about one minute). Hide-values is available for looking at the screen in public.
- User-facing copy is Spanish. Asset types: crypto, acción, CEDEAR, bono, letra, obligación negociable, plazo fijo, efectivo.

## Capabilities and Constraints

- Confirmed: CRUD on holdings; multi-currency totals and P/L; seven Argentine dólar quotes; IOL quotes for mercado AR; CoinGecko for crypto; plazo fijo accrual; efectivo/cuentas; optional cloud sync; Google gate; hide values; evolution snapshots and charts.
- Constraints: IOL credentials stay in the browser; quotes go through the app proxy and are not sent to third parties. App access stays Google-signed-in. This is a private personal tool, not a marketed multi-tenant SaaS.
- Stack is already decided in the repo (React 19, Vite 7, Tailwind 4, TanStack Query, Firebase, Express IOL proxy). Do not treat it as greenfield.
- Undecided: whether hide-values is a first-class product requirement beyond the feature already shipping; whether others will ever get their own portfolios.

## Brand Commitments

Product name: **El Juri-Portfolio**. Voice and UI copy: Spanish, second person where the product speaks to the owner (`tu portfolio`). No licensed brand system or third-party identity to honor.

## Evidence on Hand

Live quote sources: InvertirOnline (via proxy), CoinGecko, DolarAPI. No public testimonials, case studies, or marketing claims. Future work must not invent customers, benchmarks, or “used by” proof.

## Product Principles

1. **Net worth now, in Argentina's FX.** Totals must be readable in ARS and USD under the dólar the owner actually uses.
2. **One private book.** The product serves one person's holdings; it is not a productized multi-user offering.
3. **Credentials stay local.** Broker login never leaves the owner's browser except to this app's own proxy.
4. **Speak the owner's language.** Spanish copy and Argentine instrument names (CEDEAR, plazo fijo, MEP, CCL) are product truth, not decoration.
5. **Trust over theater.** A session is successful when the numbers are believable enough to act; charts and chrome are supporting.
