# CredFolio v1

Premium student resume and portfolio builder for Indian school students.

## Run locally
```bash
npm install
cp .env.example .env
npm run dev
```

## Supabase
Run `supabase/schema.sql` in Supabase SQL Editor. Then add your Supabase URL and anon key to `.env`.

## Gemini
The app calls `/api/gemini`, a Vercel serverless function. Add `GEMINI_API_KEY` in Vercel environment variables. Do not use `VITE_` for Gemini.

## Deploy
Import this repo in Vercel and set:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `GEMINI_API_KEY`

## Included
- Supabase Auth
- RLS SQL schema
- dark black emerald theme
- landing page
- parallax reveal scroll
- dashboard
- Dock quick actions
- Staggered menu style landing nav
- achievement vault
- project tracker
- resume builder
- browser Save as PDF
- Gemini writing assistant route
- public portfolio route `/u/:username`
