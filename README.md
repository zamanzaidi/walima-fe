# Dawat-E-Walima — Wedding Invitation Website

An elegant, interactive digital wedding invitation for the Zaidi family Walima celebration (June 2026).

## Features

- Smooth scrolling (Lenis)
- Scroll-triggered fade-in animations (Framer Motion)
- Parallax hero with gold ribbon
- Live countdown to Walima (12 June 2026)
- Programme with **Save the Date** (`.ics`) and Google Calendar links
- Embedded Google Maps for Shaz Mahal, Sainthal, Bareilly
- RSVP form (Netlify Forms ready)
- Bilingual English + Urdu section (RTL)

## Local development

```bash
cd walima-invitation
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Netlify

1. Push this folder to GitHub (or drag the project into Netlify).
2. In Netlify: **Add new site** → **Import from Git** (or deploy manually).
3. Build settings (auto-detected from `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. After deploy, enable **Forms** in the Netlify dashboard for RSVP submissions.
5. Optional: add a custom domain in Site settings.

### Manual Netlify deploy

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

## Deploy to Lovable

1. Create a new project on [Lovable](https://lovable.dev).
2. Upload this folder or connect your Git repo.
3. Lovable supports Vite + React — use build command `npm run build` and output `dist`.
4. Or paste the project; ensure `package.json` scripts match above.

## Project structure

```
src/
  components/   # UI sections
  data/         # Invitation copy from cards
  hooks/        # Countdown timer
  utils/        # Calendar helpers
```

## Customize

- Edit copy in `src/data/invitation.ts`
- Update map query in `VENUE.mapsQuery` if needed
- Phone numbers and hosts are in the same file

---

*With best compliments from all relatives & friends.*
