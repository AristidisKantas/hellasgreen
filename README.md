# Hellas Green – hellas-green.gr

Στατικό, γρήγορο site σε [Astro](https://astro.build). Ελληνικό, mobile-first, χωρίς CMS και βάση δεδομένων.

> **Για AI / νέο developer:** διαβάστε πρώτα το [`AGENTS.md`](AGENTS.md) – έχει όλο το context
> (επιχείρηση, αποφάσεις, κατάσταση, ανοιχτά θέματα). Η λίστα φωτογραφιών είναι στο [`PHOTOS.md`](PHOTOS.md).

## Εντολές
| Εντολή | Τι κάνει |
|---|---|
| `npm install` | εγκατάσταση εξαρτήσεων |
| `npm run dev` | τοπικός server στο http://localhost:4321 |
| `npm run build` | χτίσιμο στο `dist/` (οι εικόνες γίνονται WebP αυτόματα) |
| `npm run preview` | προβολή του τελικού build |
| `npm run photos:import` | εισαγωγή φωτογραφιών από το `photos-inbox/` |
| `npm run photos:list` | ανανέωση του `PHOTOS.md` |

## Πώς προσθέτω φωτογραφίες (χωρίς κώδικα)
1. Ονομάστε κάθε αρχείο με το **id** της θέσης του (π.χ. `ph-team.jpg`, `svc-pruning.jpg`). Τα ids είναι στο `PHOTOS.md`.
2. Ρίξτε τα στον φάκελο `photos-inbox/` (πλήρες μέγεθος DSLR, jpg/png/webp).
3. `npm run photos:import`
4. `git add -A && git commit -m "Add photos" && git push`

Νέες φωτογραφίες για το gallery: `gallery-8.jpg`, `gallery-9.jpg`, … (εμφανίζονται αυτόματα στα «Έργα»).

## Πού βρίσκονται τα πράγματα
- `src/data/site.ts` – τηλέφωνα, email, διεύθυνση, ώρες, μενού, κλειδί Web3Forms
- `src/data/services.ts` – οι 7 υπηρεσίες (κείμενα, φωτογραφίες) → μία σελίδα η καθεμία
- `src/data/photos.ts` – κάθε θέση φωτογραφίας (id, τίτλος, alt, οδηγία λήψης)
- `src/assets/photos/` – τα αρχεία των φωτογραφιών
- `src/pages/` – οι σελίδες · `src/styles/global.css` – χρώματα και εμφάνιση (`--orange` = `#FE9300` του λογοτύπου)

## Φόρμα επικοινωνίας
Στέλνει μέσω [Web3Forms](https://web3forms.com) (κλειδί στο `src/data/site.ts`, `web3formsKey`).
Τα αιτήματα έρχονται με email στη διεύθυνση που χρησιμοποιήθηκε για το κλειδί. Για άλλον παραλήπτη φτιάξτε νέο κλειδί και αντικαταστήστε το.

## Deploy (Netlify) και μεταφορά του domain από τη Webnode
1. Το repo είναι συνδεδεμένο με το Netlify· κάθε `git push` στο `main` χτίζει και δημοσιεύει το site (ρυθμίσεις στο `netlify.toml`).
2. Domain: στο Netlify → Domain management προσθέστε το `www.hellas-green.gr` και στον registrar αλλάξτε τα DNS
   (CNAME `www` → η διεύθυνση `*.netlify.app` που δίνει το Netlify, και το apex όπως υποδεικνύει το Netlify).
   Κάντε το μόνο όταν το νέο site έχει εγκριθεί, γιατί αντικαθιστά το live site.
3. Ακυρώστε/υποβαθμίστε το πλάνο της Webnode **μετά** που το νέο site είναι live. Το domain να μένει εγγεγραμμένο ξεχωριστά από τη Webnode.
