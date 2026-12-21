# AGENTS.md – Hellas Green website: full project context

Read this first. It is written so that an AI assistant (or a new developer) can pick the project up with no other
context. Last updated: 2026-12-17. If you change something that this file describes, **update this file in the same commit**.

## 1. What this is
A rebuild of **https://www.hellas-green.gr**, the website of **HELLAS GREEN Ο.Ε.**, a small landscaping / tree-work
contractor in **Ελικίστρα, Πάτρα (26500), Αχαΐα, Greece**. The old site was a 4-page Webnode brochure site
(Αρχική, ΕΞΟΠΛΙΣΜΟΣ, Σχετικά με εμάς, Επικοινωνία) with thin content, no calls to action, a generic title ("hellas-green"),
no local SEO and unlabeled images. The goal of the rebuild: **fast, modern, mobile-first, makes customers want to call**.

- **Language:** Greek only (`<html lang="el">`). All user-facing copy is Greek. Code, comments and this file are English
  (a few docs for the owner, e.g. `PHOTOS.md`, are Greek on purpose).
- **Person giving instructions ("the owner" in this file):** the person building the site for the business (Greek speaker).
  Answer in Greek unless asked otherwise.
- **Business people:** Σταύρος Κουτσούκος (manages the Ο.Ε.; in tree work since 2002, first as a sole proprietor) and
  Αλέξιος Κουτσούκος (construction-machinery operator), and Βασίλειος Τερζής (υπεύθυνος έργων / project manager;
  photo `ph-vasilis`). Job titles on the site (owner, 2026-12-21): Σταύρος = "Υπεύθυνος έργων", Αλέξιος = "Υπεύθυνος έργων · Χειριστής μηχανημάτων έργου", Βασίλειος = "Υπεύθυνος έργων" (the word "Διαχειριστής" is no longer shown).
  The chipping service uses the owner's term "κλαδοτεμαχιστής" while the equipment page still says "κλαδοθρυμματιστής" (old-site wording) – unresolved. Homepage hero photo = `ph-alexios`. The company was founded in 2017 and is registered in the Γ.Ε.ΜΗ. (number 141242316000, shown in the footer via `site.gemi`).
- **Contact data** (single source: `src/data/site.ts`): phones 694 600 8986 and 697 889 0881, email
  info@hellas-green.gr (changed from stauroskoutsouk@gmail.com on 2026-12-21; the contact form still delivers to the Gmail address, see §7), hours Mon–Sun 08:00–21:00, address Ελικίστρα, 26500 Πάτρα.
- **Services (7) – FIXED by the owner (2026-12-21); never add services/capabilities that are not in this list (e.g. transport of rubble, tree felling, building works were removed):** κλάδεμα υψηλών δέντρων · συντήρηση έργων πρασίνου · αποψιλώσεις χώρων · μίσθωση μηχανημάτων ·
  διαμόρφωση χώρων / χωματουργικά · καθαρισμοί οικοπέδων και κοινόχρηστων χώρων · θρυμματισμός κλαδιών.
- **Equipment (from the old site):** φορτηγά, γερανοφόρο, καλαθοφόρα, JCB, τρακτέρ, αυτοκινούμενος κλαδοθρυμματιστής,
  αυτοκινούμενοι καταστροφείς κλαδιών. Public-sector work: green-space design/maintenance/supervision/pruning, collection of
  waste/rubble/bulky items, restoration of uncontrolled dump sites, building works; "contracts delivered fully and on time
  for many public bodies".

## 2. Status (2026-12-17)
| Item | State |
|---|---|
| Site code | Built, 14 pages, builds clean |
| GitHub | https://github.com/AristidisKantas/hellasgreen (branch `main`) – owner pushes/authenticates |
| Hosting | **Netlify**, preview at https://dynamic-cucurucho-fcfbe6.netlify.app/ – auto-deploys on push to `main` |
| Domain `hellas-green.gr` | **Not switched yet.** Still points to the old Webnode site. Registrar unknown (owner must say) |
| Contact form | **Web3Forms** (works by email); owner must still do a real test send |
| Photos | 25 final (DSLR) + 8 temporary (from old site) + 11 missing placeholders, as of 2026-12-21 (owner supplied `HGSite.zip`; some slots, e.g. `ph-contact`, will deliberately never be filled). See `PHOTOS.md` |
| Copy | Written by the AI in Greek; **not yet proof-read by the owner/business** |
| Business cards | Designed 2026-12-17 in `print/` (front white/logo, back green/contact + QR). Not printed yet; QR → www.hellas-green.gr, which is still the old Webnode site until DNS is switched |
| Domain facts | Registrar **INSTRA M. ΕΠΕ** (grdomains@instra.com, +30 2311180200); created 2021-04-04, **expires 2027-04-03**; nameservers ns1/ns2.register.it; MX still `imap.mail.webnode.com` (check for @hellas-green.gr mailboxes before cancelling Webnode). Owner has no Webnode login yet |

### Open questions / things the owner must confirm
- "Από το 2002" (experience) vs "ιδρύθηκε το 2017" (company): the old site used both. The new site says experience since 2002, company founded 2017.
- Service area is written as "Πάτρα & Αχαΐα" – confirm.
- Machinery rental: copy deliberately does **not** claim "with operator" or give prices – confirm terms.
- The 3 "how we work" steps on the homepage are generic wording written by the AI.
- Names under photos: only Stavros/Alexios are named, from the old About text and file names. Other people in photos are not captioned.
- The Γ.Ε.ΜΗ. registration is mentioned in the footer and once in the About story, but intentionally **not** on the homepage (owner's request).

## 3. Stack and commands
Astro 5 (static output), plain CSS, no UI framework, no CMS, no database. Font: Manrope Variable (self-hosted via
`@fontsource-variable/manrope`, includes Greek). Images: Astro `<Image>` + `sharp` → WebP + srcset at build time.
Sitemap via `@astrojs/sitemap`. Node ≥ 22 (the scripts import `.ts` directly using Node's type stripping).

| Command | Purpose |
|---|---|
| `npm install` | install |
| `npm run dev` | dev server http://localhost:4321 |
| `npm run build` | build to `dist/` |
| `npm run preview` | serve the build |
| `npm run photos:import` | import photos from `photos-inbox/` (see §6) |
| `npm run photos:list` | regenerate `PHOTOS.md` |
| `npm run photos:reframe` | local-only crop tool at http://localhost:4500 (see §6); writes `src/data/focus.json` |

Pinned deliberately to `astro ^5` (a newer major exists; not tested). `npm audit` reports vulnerabilities that are in
Astro's build tooling, not in the served site; not addressed.

## 4. Structure
```
src/data/site.ts        phones, email, address, hours, menu, Web3Forms key  ← edit contact data here only
src/data/services.ts    the 7 services (text, bullets, photo ids, SEO title/description) → /ypiresies/<slug>/
src/data/photos.ts      registry of EVERY photo slot (id, title, alt, kind, brief, where)
src/assets/photos/      photo files (processed by Astro at build)
src/lib/photo.ts        photo lookup (+ drop-in override by filename, see §6)
src/components/         Header, Footer, MobileBar (sticky call/quote bar on phones), CtaBand, Photo, Icon
src/layouts/Base.astro  <head>, SEO, Open Graph, JSON-LD LocalBusiness, scroll-reveal script
src/pages/              index, ypiresies/index, ypiresies/[slug], exoplismos, erga, schetika-me-emas, epikoinonia, 404
src/styles/global.css   all styling + design tokens
public/                 favicons, og-image.jpg, robots.txt
scripts/                photos-list.mjs, import-photos.mjs (used); prep_images.py, fetch_old.py, contact_sheet.py,
                        preview.py, logo_color.py (one-off Python helpers used during the initial build, need Pillow)
netlify.toml            build, caching and security headers, apex→www redirect
print/                  business cards (85x55 mm + 3 mm bleed): build-cards.mjs → business-cards/*.html/.pdf/.png; see print/README.md
```
URLs kept identical to the old site so existing links keep working: `/exoplismos/`, `/schetika-me-emas/`, `/epikoinonia/`.
New: `/ypiresies/…`, `/erga/`.

### Adding / changing things
- **New service:** add an object to `services.ts` (needs `photo` and `detailPhoto` ids that exist in `photos.ts`). The page,
  cards, footer link, form dropdown and sitemap all follow automatically.
- **New page:** add `src/pages/<name>.astro` using `Base`; add to `nav` in `site.ts` if it needs a menu entry.
- **Contact details:** only in `site.ts` (the footer, header, JSON-LD, form and pages read from it).

## 5. Design system
- **Brand:** orange is the **primary** colour – exactly the logo orange `#FE9300` (`--orange`). **Secondary:** greens
  (`--green-900 #0f3d24`, `--green-800 #14532d`, tints `--green-100/50`). Background: white.
- Orange on white fails contrast for text → text in orange uses `--orange-ink #9a5200`; orange **buttons** use dark text
  (`#1f1300`). Don't put white text on `--orange`.
- Logo: `src/assets/photos/logo.png` (transparent, orange). Works on white and on dark green (footer).
- Look: rounded cards, large photos, generous whitespace, soft shadows. Mobile-first; sticky mobile call bar; breakpoints at 760/900/960px.
- Scroll-reveal via `[data-reveal]` + IntersectionObserver; content stays visible without JS and with reduced motion.
- Placeholders (missing photos) are **hidden on the site** since 2026-12-21 (owner's request: show nothing until the photos arrive).
  `showPlaceholders` in `src/lib/photo.ts` (default `false`) brings back the dashed boxes that show the title of the photo to be taken.
  Pages handle the empty slot themselves (`/erga/` skips the tile, service pages drop the 2-column layout, `/epikoinonia/` skips the block via `hasPhoto()`).
  A slot appears automatically once a file named after its id is added.
- Accessibility: skip link, visible focus (orange), alt text from the registry, `aria-current` on nav.

## 6. Photo system (important)
Every photo slot is one entry in `src/data/photos.ts`: `kind` is `final` | `temporary` | `placeholder`.
`PHOTOS.md` is the **auto-generated catalogue** (what is placed, what is temporary, what is missing, exact filename to give,
shooting brief, where it appears). Regenerate with `npm run photos:list`.

**Dropping in photos requires no code:**
1. Name each file after the slot id (`ph-team.jpg`, `svc-pruning.jpg`, `ph-before-after-1.jpg`; case and `_`/`-` don't matter).
2. Put them in `photos-inbox/` (full-size DSLR JPEGs are fine; HEIC is not supported).
3. `npm run photos:import` → resizes to max 2400 px (mozjpeg q85, EXIF-rotated) into `src/assets/photos/<id>.jpg`,
   moves originals to `photos-inbox/imported/` (git-ignored), regenerates `PHOTOS.md`. Unknown names are reported, not lost.
4. Commit and push. `gallery-8.jpg`, `gallery-9.jpg`, … are appended to `/erga/` automatically.

Mechanism: `src/lib/photo.ts` first looks for a file named exactly `<id>.(jpg|jpeg|png|webp)` in `src/assets/photos/`; if
present it **overrides** the registry entry (so the placeholder disappears and `kind` becomes final). The registry still supplies
alt text/captions. To give an override a better alt text, edit its registry entry. Never commit originals from the DSLR (14 MB each).

**Reframing (crop focus):** `src/data/focus.json` maps photo id → CSS `object-position` (e.g. `"stavros-portrait": "50% 40%"`).
`<Photo>` uses it in preference to the page's `position` prop, so one value applies everywhere the photo shows. Edit it by hand or with
`npm run photos:reframe` (`scripts/reframe.mjs`, a tiny Node server bound to 127.0.0.1; not part of the published site). Higher
second percentage = subject appears higher in the frame. If a photo looks wrongly cropped, change focus.json, not the page markup.

Provenance of the current files: 4 DSLR photos supplied by the owner (tractor mowing → hero, two portraits of Stavros,
Volvo loader). The 23 `tmp-*.jpg` came from the old Webnode site (CDN `*.clvaw-cdnwnd.com`; ~47 photos were downloaded and
the best ones kept) – they are phone-quality and meant to be replaced. The owner's own DSLR set is being shot over time.

## 7. Contact form
- `src/pages/epikoinonia.astro`, form `#quote-form`, posts JSON with `fetch` to **Web3Forms** (`https://api.web3forms.com/submit`)
  and shows an inline thank-you message; on failure shows an error with the phone number. Without JS it posts to the same
  endpoint normally (Web3Forms shows its own thank-you page).
- Access key is in `src/data/site.ts` (`web3formsKey`). It is **public by design** (only allows sending to the inbox it was
  created for). Requests arrive at stauroskoutsouk@gmail.com. To change the recipient, create a new key for the new address.
- Spam: hidden `botcheck` checkbox honeypot (Web3Forms feature). Email field is optional; phone is required (Greek customers phone first).
- `?ypiresia=<service title>` pre-selects the dropdown (used by the "Ζητήστε προσφορά" button on service pages).
- **History / do not redo:** the first version used **Netlify Forms** (`data-netlify`); on this Netlify site the Forms feature
  was not available (no Forms section in the dashboard) and the POST returned an empty 404. Replaced by Web3Forms.
  The owner considered sending mail from a Netlify Function via Gmail SMTP and **decided to keep Web3Forms** (2026-12-17).
  Don't re-introduce Netlify Forms or a catch-all `/* → /404/` redirect (Netlify already serves `404.html`).

## 8. SEO / performance
- Unique `<title>` and meta description per page, mentioning Πάτρα/Αχαΐα; canonical URL; Open Graph + Twitter card (`public/og-image.jpg`).
- JSON-LD `HomeAndConstructionBusiness` in `Base.astro` (name, phones, email, address, hours, areaServed, foundingDate 2017).
- `sitemap-index.xml` + `robots.txt` (points to https://www.hellas-green.gr/…).
- Static HTML, hashed assets cached 1 year (`netlify.toml`), WebP + responsive srcset, lazy images (hero eager + `fetchpriority=high`),
  self-hosted font loaded with unicode-range subsets. Measured on the preview deploy: ~580 KB transferred for the homepage.
  No formal Lighthouse run recorded yet.
- **Analytics + cookie consent (2026-12-21):** Google Analytics 4, measurement ID `G-RWD76GXQXZ` (owner-supplied; it is a GA4 `G-` ID,
  so it uses `gtag/js`, NOT `gtm.js`). It is loaded **only after the visitor clicks "Αποδοχή"** in the cookie banner (`Base.astro`:
  inline loader `hgLoadAnalytics` in `<head>`, banner + script before `</body>`, styles `.cookie-banner` in `global.css`). Choice is kept in
  `localStorage` key `hg-cookies` (`granted`/`denied`); footer link "Ρυθμίσεις cookies" (`data-cookie-settings`) reopens the banner. "Απόρριψη" after a
  prior accept reloads the page so GA stops. An earlier GTM container `GTM-5C8NGLZP` was offered by the owner but not installed (don't run both).
  There is no privacy-policy page yet.
- No fake claims: no invented testimonials, ratings, numbers, prices or certifications. Keep it that way; only state what the business confirmed.

## 9. Deployment and domain migration
- Netlify builds with `npm run build`, publishes `dist/` (config in `netlify.toml`). `NODE_VERSION=22`.
- `netlify.toml` also redirects `https://hellas-green.gr/*` → `https://www.hellas-green.gr/*` (301) and adds security headers.
- **Domain switch is a pending, user-approved step.** Plan: add `www.hellas-green.gr` in Netlify → Domain management, then change
  DNS at the registrar (CNAME `www` → the Netlify target, apex per Netlify instructions). Keep the domain registration separate from
  Webnode; cancel/downgrade Webnode only **after** the new site is live. This replaces the live site – do it only when the owner says so.
  Before that, ask the owner where the domain is registered.
- After going live: submit `sitemap-index.xml` in Google Search Console, update the Google Business Profile link if one exists,
  and re-check that the three old URLs resolve.

## 10. Working conventions / gotchas
- **Git:** repo-local identity is "Aristidis Kantas" `<AristidisKantas@users.noreply.github.com>` (the global identity on the
  owner's PC is a work email – don't use it here). Line-ending warnings (LF→CRLF) on Windows are harmless. The AI can commit; the
  **owner pushes / authenticates** (a push from the owner's own shell works; token auth). Commit messages in English, imperative.
- **Shell:** Bash tool is Git Bash – use `/c/Users/...` paths, not `C:\...`. `curl` is blocked in the AI environment; use scripts or the browser tool.
- Python helpers in `scripts/` need Pillow and are one-off; day-to-day tooling is Node (`sharp`).
- Don't commit `dist/`, `node_modules/`, `.astro/`, or anything in `photos-inbox/` (git-ignored).
- Owner preference: plain, concise explanations in Greek; say what is verified vs. inferred; never claim something works if it wasn't tested
  (e.g. the live form was not test-sent by the AI to avoid emailing the client).

## 11. Verification checklist before telling the owner "done"
1. `npm run build` passes with 0 errors.
2. Open the pages locally/preview; no broken images (note: lazy images load on scroll); no horizontal scroll at 390px width.
3. Placeholders show their titles; `PHOTOS.md` is regenerated.
4. Contact form: a real test send from the live URL arrives by email (owner does this).
5. After DNS switch: `https://www.hellas-green.gr/`, `/exoplismos/`, `/schetika-me-emas/`, `/epikoinonia/` return 200; apex redirects to www.

## 12. Backlog / ideas (not done)
- Replace temporary photos with DSLR ones (see `PHOTOS.md`); add before/after pairs and drone shots.
- Owner proof-read of all Greek copy; confirm the open questions in §2.
- Lighthouse run on the live domain; fix anything < 90.
- Google Business Profile + Search Console; optional English version; optional Viber/WhatsApp click-to-chat button
  (would need the business's chat number).
- Optional: own email sending via a Netlify Function + Gmail app password (rejected for now, see §7).
