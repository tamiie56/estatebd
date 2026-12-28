# EstateBD

Real estate website with role-based management panels. **This is a client demo:** there is no backend, and all data is saved in the browser.

## Tech

React 18, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion

## Run

Needs Node 20 or newer.

    npm install
    npm run dev       # development
    npm run build     # type check and production build in dist/
    npm run preview   # open the production build
    npm run format    # tidy the code with Prettier

## Website

Home, Projects, Project details, Ongoing, Ready Flats, Landowner/JV, About, Contact, Book a Visit and Sign in. Light/dark theme and English/Bangla switch (not every page is translated).

## Panels

| Panel | Path | Main work | Demo email |
| --- | --- | --- | --- |
| Admin | `/admin` | Dashboard, land, projects and units, legal, HR, suppliers, SMS log, settings | admin@estatebd.com |
| Sales | `/sales` | Leads, unit hold, booking, commission | sales@estatebd.com |
| Accounts | `/accounts` | Dues, receipts, cheques, cancellation, P&L | accounts@estatebd.com |
| Engineer | `/engineer` | Site progress, procurement, suppliers | engineer@estatebd.com |
| Property Manager | `/property-manager` | Handover, rentals, maintenance | manager@estatebd.com |
| Client | `/client` | Property, payments, documents, tickets | client@estatebd.com |

Password for every demo account: `demo123`

The **Demo roles** button (bottom right, on every page) switches panels without signing in. It also has **Reset demo data**.

## Folders

- `src/pages` screens, grouped by role
- `src/layouts` dashboard sidebar and header
- `src/components` shared parts (`public` for the website, `shared` across panels)
- `src/context` app state
- `src/lib` price formatting and saved data
- `src/data` demo data, photo links and Bangla text
- `public` logos and page videos

## Photos and videos

Photos and the desktop home video load from Pexels, so they need internet. Links are in `src/data/photos.ts`. Page banner videos are in `public/videos`.

## Hosting

`vercel.json` (Vercel) and `public/_redirects` (Netlify) stop page refresh from showing 404.

## Before real use

- Add a backend and database. Data is not shared between devices.
- Replace the login system. Passwords are stored as plain text.
- Remove the Demo roles button. Anyone can open the Admin panel with it.
