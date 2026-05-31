# Vitraun VTO Quickstart — Next.js

Example with **Next.js App Router** and `@vitraun/webar` in a Client Component.

## Prerequisites

- Node.js ≥ 20
- Public keys from the Vitraun panel

## Setup

```bash
cp .env.example .env.local
# Edit .env.local with your keys and local Vitraun ports
npm install
```

All runtime values come from `.env.local` (or `.env`) only — there are no hardcoded credentials in source files.

Use `NEXT_PUBLIC_*` variables for public keys only — never put backend secrets in them.

## Run

```bash
npm run dev
```

Open `http://localhost:3005`.

## Local Vitraun stack (CORS)

With `NEXT_PUBLIC_TRYON_ENV=local`, the widget calls embed-init at  
`https://app.local.vitraun.com:{NEXT_PUBLIC_TRYON_API_PORT}/v1/public/virtual-tryon-embed-init`.

Your page origin (`http://localhost:3005`) must be listed in **`CORS_ORIGINS`** on the Vitraun admin-api, for example:

```env
CORS_ORIGINS="...,http://localhost:3005,..."
```

Restart admin-api after changing `CORS_ORIGINS`. The origin must match exactly (scheme, host, and port).

Alternative: serve the quickstart from an origin already on the allowlist (e.g. `https://demo.local.vitraun.com:3005` via `/etc/hosts` + local HTTPS).

## Highlights

- `'use client'` in `src/components/product-try-on.tsx`
- Widget is **not** rendered in a Server Component
- `<vitraun-vto>` mounts **client-only** after hydration (avoids SSR mismatch with Web Components)
- `subscribeVitraunVTOEvents` with cleanup on unmount
- CDN alternative: load `widget.min.js` via `next/script` in the layout

## Next steps

- Use Route Handlers on the server to validate cart (without exposing secrets to the client)
- Connect `src/cart/handle-vitraun-cart-event.ts` to your Storefront API
