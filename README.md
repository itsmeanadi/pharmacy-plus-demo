# Pharmacy Plus Demo (Category 2)

A Next.js (App Router) + TypeScript + Tailwind CSS + Supabase-ready pharmacy website with a searchable medicine catalogue and protected staff admin dashboard, built according to `Pharmacy Plus.md`.

## Demo Mode vs Production Supabase Mode

- **Demo Mode (Zero Setup):** Runs immediately without environment variables using a seeded pharmacy catalogue and a protected demo admin session (`admin@yourpharmacy.in` / `demo-password-123`).
- **Production Mode (Supabase):** Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` or Vercel, and apply `supabase/migrations/001_initial_schema.sql` to enable PostgreSQL + Row Level Security + Supabase Auth.

## Customising for a Shopkeeper

Update `src/lib/pharmacy.ts` and replace `public/images/shop-front.jpg` and `public/images/pharmacist-owner.jpg`.

## Commands

```bash
npm install
npm run dev
npm run build
npm start
```
# pharmacy-plus-demo
