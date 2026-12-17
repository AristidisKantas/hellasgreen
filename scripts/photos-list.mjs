// Generates PHOTOS.md: which photos are in the site and which are still missing.
//   npm run photos:list
// Status is read from the real files in src/assets/photos, so it is always current.
import { readdirSync, writeFileSync } from 'node:fs';
import { photos } from '../src/data/photos.ts';

const dir = new URL('../src/assets/photos/', import.meta.url);
const files = readdirSync(dir);
const EXTS = ['jpg', 'jpeg', 'png', 'webp'];
const overrideFor = (id) => files.find((f) => EXTS.some((e) => f.toLowerCase() === `${id}.${e}`));

const rows = Object.entries(photos).map(([id, p]) => {
  const ov = overrideFor(id);
  const status = ov ? 'final' : p.kind === 'placeholder' ? 'missing' : p.kind; // final | temporary | missing
  return { id, p, status, file: ov ?? p.file };
});
const missing = rows.filter((r) => r.status === 'missing');
const temp = rows.filter((r) => r.status === 'temporary');
const final = rows.filter((r) => r.status === 'final');

const registeredFiles = new Set(rows.map((r) => r.file).filter(Boolean));
const extras = files.filter((f) => /^gallery-\d+\./i.test(f) && !photos[f.replace(/\.[^.]+$/, '')]);
const unused = files.filter(
  (f) => f !== 'logo.png' && !registeredFiles.has(f) && !extras.includes(f),
);

const esc = (s = '') => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const fname = (id) => `\`${id}.jpg\``;

let md = `# Φωτογραφίες – τι υπάρχει και τι λείπει

> Αυτό το αρχείο **δημιουργείται αυτόματα** από \`src/data/photos.ts\` και τα πραγματικά αρχεία στο \`src/assets/photos/\`.
> Μην το επεξεργάζεστε με το χέρι· τρέξτε \`npm run photos:list\` (γίνεται και αυτόματα στο \`npm run photos:import\`).

**Σύνοψη:** ${final.length} τελικές · ${temp.length} προσωρινές (να αντικατασταθούν) · ${missing.length} λείπουν (placeholder)${extras.length ? ` · ${extras.length} επιπλέον στο gallery` : ''}

## Πώς προσθέτω φωτογραφίες (χωρίς κώδικα)

1. **Ονομάστε** κάθε αρχείο με το **id** της θέσης του, όπως φαίνεται στους πίνακες παρακάτω.
   Π.χ. \`ph-team.jpg\`, \`svc-pruning.jpg\`, \`ph-before-after-1.jpg\`. Κεφαλαία/πεζά και \`_\` ή \`-\` δεν πειράζουν.
2. **Ρίξτε** τα αρχεία στον φάκελο \`photos-inbox/\` (δεκτά: jpg, jpeg, png, webp – όχι HEIC, εξαγάγετέ τα σε JPG).
   Μπορούν να είναι στο πλήρες μέγεθος της DSLR.
3. Τρέξτε \`npm run photos:import\`. Μικραίνει τις φωτογραφίες (max 2400px, σωστός προσανατολισμός),
   τις βάζει στο \`src/assets/photos/\`, ενημερώνει αυτό το αρχείο και μετακινεί τα πρωτότυπα στο \`photos-inbox/imported/\`.
4. \`git add -A && git commit -m "Add photos" && git push\` – το Netlify ξαναχτίζει το site.

**Νέες φωτογραφίες για το gallery «Έργα»:** ονομάστε τες \`gallery-8.jpg\`, \`gallery-9.jpg\`, … (συνεχίστε την αρίθμηση)
και εμφανίζονται αυτόματα στο τέλος του gallery.

Όταν υπάρχει αρχείο με το id μιας θέσης, **κερδίζει πάντα** την παλιά προσωρινή φωτογραφία, και το placeholder εξαφανίζεται.

**Συμβουλές λήψης:** χρυσή ώρα (πρωί/απόγευμα), καθαρά οχήματα, στολές Hellas Green, οριζόντιες για banners και κάθετες για πορτρέτα.
Οι φωτογραφίες κόβονται αυτόματα στο κάδρο κάθε θέσης (cover), άρα κρατήστε το κύριο θέμα στο κέντρο.
Φωτογραφίστε στο μέγιστο μέγεθος (JPEG, πλάτος ≥ 3000px).

---

## Α. Λείπουν – θέσεις με placeholder (${missing.length})
Στο site εμφανίζονται ως διακεκομμένα πλαίσια με τον τίτλο.

| Όνομα αρχείου που δίνετε | Τίτλος | Πού εμφανίζεται | Οδηγία λήψης |
|---|---|---|---|
${missing.map((r) => `| ${fname(r.id)} | ${esc(r.p.title)} | ${esc(r.p.where)} | ${esc(r.p.brief)} |`).join('\n')}

## Β. Προσωρινές – δουλεύουν, αλλά να αντικατασταθούν με DSLR (${temp.length})
Προέρχονται από το παλιό site (φωτογραφίες κινητού).

| Όνομα αρχείου που δίνετε | Τι δείχνει τώρα | Τρέχον αρχείο | Πού εμφανίζεται | Οδηγία για την καλύτερη λήψη |
|---|---|---|---|---|
${temp.map((r) => `| ${fname(r.id)} | ${esc(r.p.title)} | \`${r.file}\` | ${esc(r.p.where)} | ${esc(r.p.brief ?? '— (απλά gallery, προαιρετικό)')} |`).join('\n')}

## Γ. Τελικές – σε χρήση (${final.length})

| Id | Αρχείο | Τι δείχνει | Πού εμφανίζεται |
|---|---|---|---|
${final.map((r) => `| \`${r.id}\` | \`${r.file}\` | ${esc(r.p.title)} | ${esc(r.p.where)} |`).join('\n')}
${
  extras.length
    ? `\n## Δ. Επιπλέον φωτογραφίες gallery (χωρίς καταχώριση στο registry)\n\n${extras.map((f) => `- \`${f}\``).join('\n')}\n`
    : ''
}${
  unused.length
    ? `\n## Αχρησιμοποίητα αρχεία στο \`src/assets/photos/\`\n\n${unused.map((f) => `- \`${f}\``).join('\n')}\n`
    : ''
}
## Άλλα γραφικά (δεν είναι φωτογραφίες)
- \`src/assets/photos/logo.png\` – λογότυπο (πορτοκαλί #FE9300, διαφανές φόντο). Πηγή: \`hellasgreen_logo.PNG\` του Σταύρου.
- \`public/favicon.ico\`, \`icon-192.png\`, \`icon-512.png\`, \`apple-touch-icon.png\` – από το φύλλο του λογοτύπου.
- \`public/og-image.jpg\` – εικόνα που φαίνεται όταν μοιράζεται ο σύνδεσμος (Facebook/Viber). Αναπαράγεται με \`scripts/prep_images.py\` (χρειάζεται Python + Pillow και τα αρχικά αρχεία).
`;

writeFileSync(new URL('../PHOTOS.md', import.meta.url), md);
console.log(`PHOTOS.md: ${final.length} final, ${temp.length} temporary, ${missing.length} missing${extras.length ? `, ${extras.length} extra gallery` : ''}`);
