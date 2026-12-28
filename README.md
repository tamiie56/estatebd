# EstateBD

Real estate website and management panels. This is a client demo: there is no backend, and data is saved in the browser.

## Run

    npm install
    npm run dev       # development
    npm run build     # production build in dist/
    npm run format    # tidy the code with Prettier

## Demo login

Password for every account: `demo123`

admin@ , sales@ , accounts@ , engineer@ , manager@ , client@estatebd.com

"Demo roles" (bottom right) switches panels and resets the data.

## Folders

- `src/pages` screens, grouped by role
- `src/components` shared parts (`public` for the website, `shared` across panels)
- `src/context` app state
- `src/lib` price formatting and saved data
- `src/data` demo data, photos and Bangla text

## Hosting

`vercel.json` (Vercel) and `public/_redirects` (Netlify) stop page refresh from showing 404.
