# Sv Closures — Business Website

A professional, mobile-responsive B2B website for **Sv Closures** (closures & sealing
solutions manufacturer, Hyderabad). Built with **React + Vite** and React Router.

> Aurora Industry Internship Programme · Batch 2025-26
> Team: Shiva Balaji · Shiramsetti Sri Pushpak · Silam Madhusudhan Reddy

---

## Tech stack
| Layer | Choice |
|------|--------|
| Frontend | React 18 + Vite 5 |
| Routing | react-router-dom v6 |
| Styling | Hand-written CSS + design tokens (no UI framework, fast loads) |
| Contact form | Formspree |
| Hosting | Netlify |

## Pages
Home · About · Products/Services · Manufacturing Capabilities · Gallery · Contact (+ 404)

---

## Getting started
```bash
npm install      # install dependencies
npm run dev      # local dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

---

## ⚙️ Before going live — fill in real content

All editable content lives in **one file**: [`src/data/siteConfig.js`](src/data/siteConfig.js).
Search for `TODO` and replace every placeholder with the real brief from the client POC:

1. **Company details** — phone, email, address, WhatsApp number, founded year.
2. **Formspree** — create a form at <https://formspree.io>, copy the form ID, set
   `company.formspreeId`. The contact form will not actually send until this is set
   (it shows a helpful message instead of faking success).
3. **Google Maps** — set `company.mapsQuery` to the real address/place name.
4. **Products** — replace the placeholder `products` array with real products,
   descriptions and specs (evaluation weights this 30% — no placeholder content).
5. **Certifications** — confirm with POC; remove any not actually held.
6. **Photos** — the site currently uses license-clear Unsplash stock photos,
   defined in the `images` object in `siteConfig.js`. Replace each URL with Sv
   Closures' own factory, product and team photos (paste hosted URLs, or drop
   files in `public/gallery/` and reference them as `/gallery/your-file.jpg`).
   The `<Thumb>` component automatically falls back to a gradient motif if any
   image is missing, so the layout never breaks.
7. **Logo & brand colours** — swap the inline logo in `Navbar.jsx`/`Footer.jsx`
   and adjust the CSS variables in `src/styles/global.css` (`:root`).

---

## Deploy to Netlify
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- SPA routing is handled by `netlify.toml` + `public/_redirects`.

Connect the repo on Netlify (or drag-drop the `dist/` folder) and it goes live.

---

## Accessibility & performance
- Semantic HTML, skip-link, keyboard-focus styles, `prefers-reduced-motion` support.
- No heavy image payloads (SVG/gradient placeholders) — sub-3s loads out of the box;
  optimise real photos (WebP, sized) before shipping.
