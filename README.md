# Ahmad Fajar Muharam — Portfolio (Next.js)

Next.js (App Router) version of the portfolio.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Where to edit

- `app/data.js`: projects, experience, capabilities, and contact links
- `app/page.js`: page layout
- `app/globals.css`: colors (moss green palette is at the top, in `:root`) and styling
- `app/layout.js`: fonts and page metadata

Project banners load from framerusercontent.com. To host them yourself, download the images
into `public/` and change the paths in `app/data.js`.
