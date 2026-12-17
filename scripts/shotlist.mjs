// Generates SHOTLIST.md from src/data/photos.ts  →  `npm run shotlist`
import { writeFileSync } from 'node:fs';
import { photos } from '../src/data/photos.ts';

const entries = Object.entries(photos);
const ph = entries.filter(([, p]) => p.kind === 'placeholder');
const tmp = entries.filter(([, p]) => p.kind === 'temporary');

const row = ([id, p], n) =>
  `### ${n}. ${p.title}\n- **Id:** \`${id}\`\n- **Πού εμφανίζεται:** ${p.where}\n- **Οδηγία λήψης:** ${p.brief ?? '—'}\n- **Αρχείο που θα προσθέσετε:** \`src/assets/photos/<όνομα>.jpg\`\n`;

let out = `# Hellas Green – Λίστα φωτογραφιών (shot list)

Δημιουργείται αυτόματα από \`src/data/photos.ts\` (\`npm run shotlist\`).

**Τεχνικές οδηγίες για τη DSLR:** ωράρια χρυσής ώρας (πρωί/απόγευμα) δίνουν το καλύτερο αποτέλεσμα.
Οριζόντιες φωτογραφίες για banners, κάθετες για πορτρέτα. Φωτογραφίστε πάντα στο μέγιστο μέγεθος (JPEG, ≥ 3000px πλάτος).
Το site τις μικραίνει αυτόματα. Φορέστε στολές Hellas Green και κρατήστε καθαρά τα οχήματα.

## Α. Θέσεις που περιμένουν φωτογραφία (${ph.length})
Στο site εμφανίζονται ως διακεκομμένα πλαίσια με τον τίτλο της φωτογραφίας.

${ph.map(row).join('\n')}
## Β. Προσωρινές φωτογραφίες από το παλιό site – να αντικατασταθούν όταν γίνει καλύτερη λήψη (${tmp.length})
Δουλεύουν σήμερα, αλλά είναι από κινητό ή σε χαμηλότερη ποιότητα.

${tmp.filter(([, p]) => p.brief).map(row).join('\n')}
## Πώς προσθέτω μια φωτογραφία
1. Βάλτε το αρχείο στο \`src/assets/photos/\`.
2. Στο \`src/data/photos.ts\` βρείτε το id, βάλτε \`file: '...'\`, \`kind: 'final'\`.
3. \`npm run build\` – ή απλά κάντε push και το Netlify χτίζει το site.
`;
writeFileSync(new URL('../SHOTLIST.md', import.meta.url), out);
console.log(`SHOTLIST.md: ${ph.length} placeholders, ${tmp.length} temporary photos`);
