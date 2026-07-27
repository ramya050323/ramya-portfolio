# Portfolio Website

A dark, futuristic developer portfolio built with React, Vite, and Tailwind CSS. Animated particle-network background, custom cursor, scroll reveals, and a working contact form — deployable to Vercel with no manually-maintained server.

## Tech stack

- React 18 + Vite 5
- Tailwind CSS 3
- Lucide React (icons)
- Framer Motion is listed as a dependency for any animation you want to add beyond the current CSS/IntersectionObserver-based reveals (the current build doesn't require it, so it won't bloat your bundle if unused)
- One Vercel serverless function (`api/contact.js`) for the contact form — no database, no server to maintain

## Project structure

```
├── api/
│   └── contact.js          # Serverless function that emails contact form submissions via Resend
├── public/
│   ├── favicon.svg
│   └── resume.pdf          # PLACEHOLDER — replace with your real resume
├── src/
│   ├── components/
│   │   ├── background/     # NetworkCanvas, CustomCursor
│   │   ├── layout/          # Nav
│   │   ├── sections/        # Hero, Skills, Projects, Experience, Education, Credentials, Contact, ContactForm
│   │   └── ui/               # Reveal, CornerFrame, SectionTitle, Button — shared building blocks
│   ├── data/
│   │   └── portfolio.js    # ALL editable content lives here
│   ├── hooks/                # useFonts, useReveal, useActiveSection
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Editing your content

Everything text-based — your name, bio, skills, projects, experience, education, certifications, achievements, and contact links — lives in **`src/data/portfolio.js`**. You don't need to touch any component file to update the site's content.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build      # production build to dist/
npm run preview    # serve the production build locally
```

## Setting up the contact form (required for it to actually send email)

The Contact section includes a real form that POSTs to `/api/contact`, a Vercel serverless function that sends mail through [Resend](https://resend.com) (they have a free tier that's plenty for a portfolio site).

1. Create a free Resend account and, ideally, verify a sending domain (or use their `onboarding@resend.dev` test address while you get started).
2. Create an API key in the Resend dashboard.
3. Copy `.env.example` to `.env` locally and fill in:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` — the inbox that should receive messages
   - `CONTACT_FROM_EMAIL` — defaults to `onboarding@resend.dev` if you skip it
4. When you deploy to Vercel, add the same three variables under **Project Settings → Environment Variables**.

The form will show a clear error message instead of a fake "sent!" confirmation if these aren't configured yet.

## Replacing the placeholder resume

`public/resume.pdf` is currently a placeholder PDF stating it needs to be replaced. Swap in your real resume at that exact path and filename — the Hero section's Resume button already links to `/resume.pdf`.

## Deploying to Vercel

1. Create a new GitHub repository and push this project to it.
2. In Vercel, click **Add New → Project** and import that repository.
3. Vercel auto-detects the Vite/React framework preset — no changes needed. If asked manually:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add the three environment variables from the contact-form section above (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) under **Environment Variables**, if you want the contact form to work in production.
5. Click **Deploy**. Vercel automatically picks up `api/contact.js` as a serverless function — no `vercel.json` is needed for this project.

## Content items to verify

The uploaded source file's content didn't fully match this account's profile — please double-check before this goes live:

- **Name/contact mismatch:** The site currently uses "Ramya S." with email `ramyasubramani0503@gmail.com`, phone `+91 90438 71503`, and location "Pollachi, Tamil Nadu" — as they appeared in the uploaded file. If this isn't the correct identity/contact info for the site owner, update `PROFILE` and `SOCIAL` in `src/data/portfolio.js`.
- **Project links:** No individual GitHub repo or live-demo URLs were provided, so every project's "Code" button currently points at the GitHub *profile* (not a specific repo), and no "Live Demo" buttons are shown. Add `githubUrl` / `liveUrl` per project in `src/data/portfolio.js` if you have the real links.
- **Certification credential links:** None were provided, so "Verify credential" links are hidden. Add a `credentialUrl` per certification if you have one.
- **OG/social preview image:** `index.html` references `/og-image.png`, which doesn't exist yet — add a 1200×630 image at `public/og-image.png` for nicer link previews on social/Slack/etc. (not required for the site to function).
- **LinkedIn URL discrepancy:** the display text says `linkedin.com/in/ramyasubramanie` but the actual link target is `.../in/ramyasubramani-5423a8293` — this was kept as-is from the source file; verify it points where you want.

## Production checklist

- [x] `npm install` succeeds
- [x] `npm run build` succeeds with no errors
- [x] `npm run dev` and `npm run preview` both serve correctly
- [x] ESLint passes with no errors
- [x] No secrets in client-side code (Resend key is read server-side only, inside `api/contact.js`)
- [x] Animations clean up their event listeners / `requestAnimationFrame` calls on unmount
- [x] `prefers-reduced-motion` disables the custom cursor and reduces canvas motion
- [x] Custom cursor is disabled on touch/coarse-pointer devices and never hides the system cursor when unavailable
- [x] Responsive from 320px up through large desktop
- [x] Keyboard-navigable with visible focus states; skip-to-content link included
- [ ] Replace `public/resume.pdf` with your real resume
- [ ] Confirm the name/contact details in "Content items to verify" above
- [ ] Set the three Resend environment variables (locally and in Vercel) if you want the contact form to send real email
- [ ] Add `public/og-image.png` for social link previews
