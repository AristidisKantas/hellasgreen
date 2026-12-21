export const site = {
  name: 'Hellas Green',
  legalName: 'HELLAS GREEN Ο.Ε.',
  url: 'https://www.hellas-green.gr',
  tagline: 'Έργα πρασίνου',
  since: 2002,
  founded: 2017,
  gemi: '141242316000', // αριθμός Γ.Ε.ΜΗ. (owner, 2026-12-21)
  phones: [
    { display: '694 600 8986', tel: '+306946008986' },
    { display: '697 889 0881', tel: '+306978890881' },
  ],
  email: 'info@hellas-green.gr', // company email (owner, 2026-12-21)
  // Web3Forms public access key (safe to publish; it only allows sending to the inbox it was created for)
  web3formsKey: 'c90c2604-8d75-496f-97ff-6cf635195081',
  address: {
    street: 'Ελικίστρα',
    postalCode: '26500',
    city: 'Πάτρα',
    region: 'Αχαΐα',
    country: 'GR',
  },
  hours: 'Δευτέρα – Κυριακή, 08:00 – 21:00',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=%CE%95%CE%BB%CE%B9%CE%BA%CE%AF%CF%83%CF%84%CF%81%CE%B1+%CE%A0%CE%AC%CF%84%CF%81%CE%B1',
} as const;

export const nav = [
  { href: '/', label: 'Αρχική' },
  { href: '/ypiresies/', label: 'Υπηρεσίες' },
  { href: '/exoplismos/', label: 'Εξοπλισμός' },
  { href: '/erga/', label: 'Έργα' },
  { href: '/schetika-me-emas/', label: 'Σχετικά με εμάς' },
  { href: '/epikoinonia/', label: 'Επικοινωνία' },
] as const;
