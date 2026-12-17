// Generates the business-card HTML files (front + back) in print/business-cards/.
//   node print/build-cards.mjs
// Then they are rendered to PDF/PNG (see print/README.md).
// Card = 85 x 55 mm trim + 3 mm bleed on every side → page 91 x 61 mm.
import { mkdirSync, writeFileSync } from 'node:fs';
import QRCode from 'qrcode';
import { site } from '../src/data/site.ts';

const out = new URL('./business-cards/', import.meta.url);
mkdirSync(out, { recursive: true });

// ── Editable: one HTML/PDF is produced per entry ─────────────────────────────
const people = [
  { slug: 'stavros-koutsoukos', name: 'Σταύρος Κουτσούκος', title: 'Διαχειριστής' },
  { slug: 'company', name: null, title: null }, // no personal name
];
const URL_FOR_QR = 'https://www.hellas-green.gr';
const services = 'Κλάδεμα υψηλών δέντρων · Συντήρηση πρασίνου · Αποψιλώσεις · Χωματουργικά · Μίσθωση μηχανημάτων';
// ─────────────────────────────────────────────────────────────────────────────

const qr = await QRCode.toString(URL_FOR_QR, {
  type: 'svg',
  margin: 0,
  errorCorrectionLevel: 'M',
  color: { dark: '#0f3d24', light: '#00000000' },
});

const ico = {
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
};
const icon = (n) =>
  `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ico[n]}</svg>`;

const page = ({ name, title }) => `<!doctype html>
<html lang="el"><head><meta charset="utf-8">
<title>Hellas Green – κάρτα${name ? ' – ' + name : ''}</title>
<style>
@font-face{font-family:Manrope;font-weight:200 800;src:url(/node_modules/@fontsource-variable/manrope/files/manrope-greek-wght-normal.woff2) format('woff2');unicode-range:U+0370-03FF,U+1F00-1FFF}
@font-face{font-family:Manrope;font-weight:200 800;src:url(/node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
:root{--orange:#fe9300;--g950:#0b2f1b;--g900:#0f3d24;--g800:#14532d;--g700:#1b6b3a;--g100:#e6f2ea;--g50:#f3f9f5}
@page{size:91mm 61mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{font-family:Manrope,system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.card{position:relative;width:91mm;height:61mm;overflow:hidden;page-break-after:always;break-after:page}
.card:last-child{page-break-after:auto;break-after:auto}
/* safe area: 3 mm bleed + 3 mm margin = 6 mm from the page edge */

/* ───── FRONT ───── */
.front{background:#fff}
.front .blob1{position:absolute;right:-16mm;top:-20mm;width:56mm;height:56mm;border-radius:50%;background:var(--g100)}
.front .blob2{position:absolute;right:6mm;bottom:-14mm;width:34mm;height:34mm;border-radius:50%;background:var(--g50)}
.front .bar{position:absolute;left:0;right:0;bottom:0;height:12.5mm;background:var(--g900)}
.front .bar::before{content:"";position:absolute;left:0;top:-1.3mm;width:34mm;height:1.3mm;background:var(--orange)}
.front .logo{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:56mm;height:auto}
.front .tag{position:absolute;left:0;right:0;bottom:6.6mm;text-align:center;color:#fff;font-weight:700;font-size:6pt;letter-spacing:.42em;text-indent:.42em;line-height:1}

/* ───── BACK ───── */
.back{background:linear-gradient(135deg,var(--g900),var(--g800));color:#e9f4ed}
.back .blob{position:absolute;right:-18mm;top:-18mm;width:50mm;height:50mm;border-radius:50%;background:rgba(255,255,255,.05)}
.back .accent{position:absolute;left:6mm;top:6mm;width:9mm;height:1.1mm;background:var(--orange);border-radius:1mm}
.back .who{position:absolute;left:6mm;top:9.2mm}
.back .who b{display:block;font-size:11pt;font-weight:800;color:#fff;letter-spacing:-.01em;line-height:1.15}
.back .who span{display:block;margin-top:.9mm;font-size:6.6pt;font-weight:700;color:var(--orange);letter-spacing:.14em;text-transform:uppercase}
.back .co{position:absolute;left:6mm;top:9.2mm;font-size:12.5pt;font-weight:800;color:#fff;line-height:1.15}
.back .co small{display:block;margin-top:.9mm;font-size:6.6pt;font-weight:700;color:var(--orange);letter-spacing:.14em;text-transform:uppercase}
.back ul{position:absolute;left:6mm;top:23.2mm;list-style:none;font-size:7pt;line-height:1;font-weight:600;color:#fff}
.back li{display:flex;align-items:center;gap:1.7mm;margin-bottom:1.95mm;white-space:nowrap}
.back .i{flex:none;width:3.1mm;height:3.1mm;color:var(--orange)}
.back .qr{position:absolute;right:6mm;top:9mm;width:21mm;background:#fff;border-radius:2mm;padding:2mm 2mm 1.2mm;text-align:center}
.back .qr svg{display:block;width:100%;height:auto}
.back .qr span{display:block;margin-top:.9mm;font-size:4.4pt;font-weight:800;color:var(--g900);letter-spacing:.02em}
.back .svc{position:absolute;left:6mm;right:6mm;bottom:6mm;padding-top:1.6mm;border-top:.2mm solid rgba(255,255,255,.22);font-size:4.9pt;line-height:1.35;color:#c8dccf;font-weight:600;text-wrap:balance}

/* ───── on-screen preview only ───── */
@media screen{
  body{background:#d9e3dc;padding:16px;display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start}
  .card{box-shadow:0 4px 20px rgba(0,0,0,.25);zoom:1.9}
  /* red = trim line (3 mm), green = safe area (6 mm). Screen only – never printed. */
  .card::before{content:"";position:absolute;inset:3mm;border:.15mm dashed rgba(255,0,80,.8);pointer-events:none;z-index:9}
  .card::after{content:"";position:absolute;inset:6mm;border:.15mm dashed rgba(0,200,80,.8);pointer-events:none;z-index:9}
}
</style></head><body>

<section class="card front">
  <div class="blob1"></div><div class="blob2"></div>
  <img class="logo" src="/src/assets/photos/logo.png" alt="Hellas Green">
  <div class="bar"></div>
  <div class="tag">ΕΡΓΑ ΠΡΑΣΙΝΟΥ</div>
</section>

<section class="card back">
  <div class="blob"></div>
  <div class="accent"></div>
  ${name ? `<div class="who"><b>${name}</b><span>${title}</span></div>` : `<div class="co">Hellas Green<small>Έργα πρασίνου</small></div>`}
  <ul>
    <li>${icon('phone')}<span>${site.phones.map((p) => p.display).join(' &nbsp;·&nbsp; ')}</span></li>
    <li>${icon('mail')}<span>${site.email}</span></li>
    <li>${icon('globe')}<span>www.hellas-green.gr</span></li>
    <li>${icon('pin')}<span>${site.address.street}, ${site.address.postalCode} ${site.address.city}</span></li>
  </ul>
  <div class="qr">${qr}<span>hellas-green.gr</span></div>
  <div class="svc">${services}</div>
</section>

</body></html>`;

for (const p of people) {
  writeFileSync(new URL(`card-${p.slug}.html`, out), page(p));
  console.log('wrote', `print/business-cards/card-${p.slug}.html`);
}
