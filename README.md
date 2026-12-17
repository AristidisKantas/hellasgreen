# Hellas Green – hellas-green.gr

Static, fast site built with [Astro](https://astro.build). Greek, mobile-first, no CMS, no database.

## Commands
| Command | What it does |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | local dev server on http://localhost:4321 |
| `npm run build` | build to `dist/` (images are converted to WebP automatically) |
| `npm run preview` | serve the built site |
| `npm run shotlist` | regenerate `SHOTLIST.md` (photos still to be taken) |

## Where things are
- `src/data/site.ts` – phones, email, address, hours, menu
- `src/data/services.ts` – the 7 services (text, bullets, photos) → one page each
- `src/data/photos.ts` – **every photo on the site**. Placeholders live here
- `src/assets/photos/` – photo files (drop new ones here)
- `src/pages/` – pages. URLs `/exoplismos/`, `/schetika-me-emas/`, `/epikoinonia/` are the same as the old Webnode site
- `src/styles/global.css` – colours (`--orange` = logo orange `#FE9300`, greens) and layout
- `SHOTLIST.md` – what to photograph, and where each photo goes

## Replacing a placeholder with a real photo
1. Put the file in `src/assets/photos/` (any size – it is resized at build time)
2. In `src/data/photos.ts` set `file: 'name.jpg'` and `kind: 'final'` for that id
3. Push → the site rebuilds

## Deploy (Netlify) and move the domain off Webnode
1. Push this folder to a GitHub repo and import it in Netlify (build `npm run build`, publish `dist` – already in `netlify.toml`).
2. Contact form: it sends through [Web3Forms](https://web3forms.com) (key in `src/data/site.ts`, `web3formsKey`). Requests arrive by email at the address that was used to create the key. To change the recipient, create a new key for the new address and replace it.
3. Domain: add `www.hellas-green.gr` in Netlify → Domain management, then at the domain registrar change the DNS records
   (CNAME `www` → the `*.netlify.app` address Netlify shows, and the apex/`@` record as Netlify instructs). Do this only when the new site is approved, because it switches the live site.
4. Cancel / downgrade the Webnode plan **after** the new site is live – and keep the domain registration separate from Webnode.
