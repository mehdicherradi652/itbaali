# ITBAALI

Modern printing & advertising platform for Morocco — inspired by VistaPrint.

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 4**
- **Supabase** (PostgreSQL, Auth, Storage)
- **next-intl** (Arabic, French, English)

## Core pages

| Route | Description |
|-------|-------------|
| `/fr` | Home (hero, featured products, trust badges) |
| `/fr/products` | Product catalog |
| `/fr/products/[slug]` | Product detail + add to cart |
| `/fr/cart` | Shopping cart |
| `/fr/quote` | Online quote request |

Locales: `ar`, `fr` (default), `en`

## Quick start

### 1. Install dependencies

```bash
cd C:\Users\mehdi\Projects\itbaali
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Without Supabase configured, the app runs in **demo mode** with fallback product data and quote references generated locally.

### 3. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/fr`.

### 4. Supabase setup (optional)

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/migrations/001_initial_schema.sql` in the SQL editor
3. Add your URL and anon key to `.env.local`

### 5. Deploy to Vercel

1. Push to GitHub
2. Import project in [vercel.com](https://vercel.com)
3. Add environment variables
4. Deploy
5. Point your domain (e.g. `itbaali.ma`) to Vercel

## User flow

```
Home → Catalog → Product → Cart → Quote → WhatsApp
```

## Project structure

```
src/
├── app/[locale]/     # Localized pages
├── app/api/quotes/   # Quote submission API
├── components/       # UI + feature components
├── lib/              # Supabase, i18n, products, validations
├── stores/           # Zustand cart store
messages/             # ar.json, fr.json, en.json
supabase/migrations/  # Database schema + seed
```
