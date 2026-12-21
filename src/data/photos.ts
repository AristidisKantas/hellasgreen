/**
 * Single source of truth for every photo on the site.
 *
 * kind: 'final'       – good photo, keep.
 *       'temporary'   – re-used from the old site / phone shots. Works today,
 *                       but should be replaced by a DSLR photo (see `brief`).
 *       'placeholder' – no photo yet. The site shows a labelled box with `title`.
 *
 * To add a photo: drop the file in src/assets/photos/, set `file` and change
 * `kind` to 'final'. `npm run shotlist` regenerates SHOTLIST.md from this file.
 */
export type PhotoDef = {
  kind: 'final' | 'temporary' | 'placeholder';
  title: string; // what the photo shows – also the label of the placeholder
  alt: string;
  file?: string; // file inside src/assets/photos
  brief?: string; // how to shoot it
  where: string; // page / section it appears in
};

export const photos: Record<string, PhotoDef> = {
  // ───────────── DSLR photos (final) ─────────────
  'hero-tractor': {
    kind: 'final',
    file: 'hero-tractor-mowing.jpg',
    title: 'Τρακτέρ με καταστροφέα σε χλοοκοπή',
    alt: 'Τρακτέρ με καταστροφέα κόβει χόρτα σε μεγάλο ανοιχτό χώρο',
    where: 'Αρχική – hero',
  },
  'stavros-portrait': {
    kind: 'final',
    file: 'stavros-portrait.jpg',
    title: 'Σταύρος Κουτσούκος – πορτρέτο',
    alt: 'Ο Σταύρος Κουτσούκος χαμογελά δίπλα στη θάλασσα',
    where: 'Σχετικά με εμάς',
  },
  'ph-vasilis': {
    kind: 'final',
    file: 'ph-vasilis.jpg',
    title: 'Βασίλειος Τερζής – υπεύθυνος έργων',
    alt: 'Ο Βασίλειος Τερζής, υπεύθυνος έργων, ακουμπά σε μπλε τρακτέρ',
    where: 'Σχετικά με εμάς – ομάδα',
  },
  'stavros-cab': {
    kind: 'final',
    file: 'stavros-in-cab.jpg',
    title: 'Χειριστής στην καμπίνα μηχανήματος',
    alt: 'Χαμογελαστός χειριστής στην καμπίνα μηχανήματος με στολή Hellas Green',
    where: 'Αρχική – εταιρεία, Σχετικά με εμάς',
  },
  'volvo-loader': {
    kind: 'final',
    file: 'volvo-loader-operator.jpg',
    title: 'Φορτωτής Volvo σε εργασία',
    alt: 'Φορτωτής Volvo με χειριστή, μπροστά από φορτηγό, σε δημόσιο χώρο',
    where: 'Αρχική – δημόσια έργα, Εξοπλισμός',
  },

  // ───────────── Re-used from the old site (temporary) ─────────────
  'svc-pruning': {
    kind: 'temporary',
    file: 'tmp-basket-truck-pruning.jpg',
    title: 'Κλάδεμα υψηλού δέντρου με καλαθοφόρο',
    alt: 'Καλαθοφόρο όχημα και εργαζόμενος στο καλάθι κλαδεύουν ψηλό δέντρο',
    brief: 'Κάθετη λήψη από χαμηλά, καλάθι με εργάτη στην κορυφή του δέντρου, γαλάζιος ουρανός, χρυσή ώρα. Φορέστε στολές Hellas Green.',
    where: 'Υπηρεσίες – κλάδεμα, Αρχική',
  },
  'svc-pruning-2': {
    kind: 'temporary',
    file: 'tmp-eucalyptus-pruning-road.jpg',
    title: 'Κλάδεμα ευκαλύπτων σε δρόμο',
    alt: 'Καλαθοφόρο όχημα κλαδεύει ψηλούς ευκαλύπτους δίπλα σε δρόμο με κώνους ασφαλείας',
    brief: 'Ευρεία λήψη όπου φαίνονται οι κώνοι/σήμανση ασφαλείας και ο όγκος του δέντρου, για να φανεί η επαγγελματική οργάνωση.',
    where: 'Υπηρεσίες – κλάδεμα, Έργα',
  },
  'svc-maintenance': {
    kind: 'temporary',
    file: 'tmp-tractor-mowing-field.jpg',
    title: 'Τρακτέρ σε κοπή χόρτων',
    alt: 'Τρακτέρ με καταστροφέα κόβει χόρτα σε χώρο πρασίνου',
    brief: 'Λήψη χλοοκοπής σε πάρκο ή κοινόχρηστο χώρο, με τον χώρο πριν/μετά στο ίδιο κάδρο (κομμένο/ακοπο χορτάρι).',
    where: 'Υπηρεσίες – συντήρηση πρασίνου',
  },
  'svc-clearing': {
    kind: 'temporary',
    file: 'tmp-hillside-clearing.jpg',
    title: 'Αποψίλωση πλαγιάς',
    alt: 'Εργάτης με χλοοκοπτικό σε χορταριασμένο χώρο που καθαρίζεται',
    brief: 'Ευρεία λήψη καθαρισμένου χώρου δίπλα στον ακαθάριστο, με την ομάδα στο βάθος.',
    where: 'Υπηρεσίες – αποψιλώσεις',
  },
  'svc-rental': {
    kind: 'temporary',
    file: 'tmp-fleet-landscape.jpg',
    title: 'Ο στόλος μηχανημάτων',
    alt: 'Φορτηγά, καλαθοφόρα και JCB παρατεταγμένα σε χωράφι',
    brief: 'Όλος ο στόλος παρατεταγμένος σε μία σειρά, ευρεία λήψη (drone αν γίνεται) σε χρυσή ώρα. Καθαρά οχήματα.',
    where: 'Υπηρεσίες – μίσθωση, Αρχική, Εξοπλισμός',
  },
  'svc-earthworks': {
    kind: 'temporary',
    file: 'tmp-jcb-and-chipper-site.jpg',
    title: 'JCB σε διαμόρφωση χώρου',
    alt: 'JCB και κλαδοθρυμματιστής σε εργοτάξιο διαμόρφωσης χώρου με φόντο βουνά',
    brief: 'JCB σε εκσκαφή/ισοπέδωση, κοντινή λήψη της κουτάλας σε δράση + μία ευρεία με τον χώρο.',
    where: 'Υπηρεσίες – χωματουργικά',
  },
  'svc-cleanup': {
    kind: 'temporary',
    file: 'tmp-rubble-cleanup.jpg',
    title: 'Καθαρισμός οικοπέδου από μπάζα',
    alt: 'Τρακτέρ και JCB απομακρύνουν μπάζα σε οικόπεδο',
    brief: 'Πριν/μετά του ίδιου οικοπέδου από την ίδια γωνία: γεμάτο μπάζα και καθαρό.',
    where: 'Υπηρεσίες – καθαρισμοί',
  },
  'svc-chipping': {
    kind: 'temporary',
    file: 'tmp-chipper-loading.jpg',
    title: 'Θρυμματισμός κλαδιών',
    alt: 'Κλαδοθρυμματιστής και φορτωτής φορτώνουν θρυμματισμένα κλαδιά σε ρυμουλκούμενο',
    brief: 'Κοντινό βίντεο/φωτογραφία του κλαδοθρυμματιστή με κλαδιά να μπαίνουν και πριονίδι/ροκανίδια να βγαίνουν.',
    where: 'Υπηρεσίες – θρυμματισμός',
  },
  'eq-basket': {
    kind: 'temporary',
    file: 'tmp-basket-and-dump-truck.jpg',
    title: 'Καλαθοφόρο και φορτηγό ανατροπής',
    alt: 'Πορτοκαλί καλαθοφόρο όχημα και φορτηγό ανατροπής παρκαρισμένα το ένα δίπλα στο άλλο',
    brief: 'Καλαθοφόρο με απλωμένο μπράτσο, από μπροστά-πλάγια, καθαρό όχημα, ουδέτερο φόντο.',
    where: 'Εξοπλισμός – καλαθοφόρα',
  },
  'eq-crane': {
    kind: 'temporary',
    file: 'tmp-crane-truck.jpg',
    title: 'Γερανοφόρο όχημα',
    alt: 'Γερανοφόρο όχημα σε εργασία δίπλα σε φοίνικες και φράχτη',
    brief: 'Γερανοφόρο με απλωμένο γερανό, ολόκληρο το όχημα στο κάδρο.',
    where: 'Εξοπλισμός – γερανοφόρο',
  },
  'eq-jcb': {
    kind: 'temporary',
    file: 'tmp-jcb-basket-eucalyptus.jpg',
    title: 'JCB σε εργασία',
    alt: 'Κίτρινο JCB σε δρόμο δίπλα σε φυτεμένο χώρο',
    brief: 'JCB καθαρό, 3/4 λήψη από μπροστά, με υπερυψωμένη κουτάλα.',
    where: 'Εξοπλισμός – JCB',
  },
  'eq-chipper': {
    kind: 'temporary',
    file: 'tmp-pruning-and-chipper.jpg',
    title: 'Αυτοκινούμενος κλαδοθρυμματιστής',
    alt: 'Καλαθοφόρο όχημα, κλαδοθρυμματιστής και σωρός κλαδιών δίπλα σε δρόμο',
    brief: 'Ο κλαδοθρυμματιστής μόνος του, ολόκληρος, 3/4 λήψη, καθαρός.',
    where: 'Εξοπλισμός – κλαδοθρυμματιστής',
  },
  'eq-tractor': {
    kind: 'temporary',
    file: 'tmp-tractor-closeup.jpg',
    title: 'Τρακτέρ',
    alt: 'Κόκκινο τρακτέρ με μεγάλα ελαστικά, κοντινή λήψη της καμπίνας',
    brief: 'Τρακτέρ ολόκληρο, 3/4 λήψη, με τον καταστροφέα συνδεδεμένο.',
    where: 'Εξοπλισμός – τρακτέρ',
  },
  'eq-mulcher': {
    kind: 'temporary',
    file: 'tmp-tractor-mulcher.jpg',
    title: 'Καταστροφέας κλαδιών σε τρακτέρ',
    alt: 'Τρακτέρ με πράσινο καταστροφέα πίσω και JCB στο βάθος',
    brief: 'Ο καταστροφέας κοντά, από πίσω-πλάγια, ώστε να φαίνονται τα μαχαίρια/ο κύλινδρος.',
    where: 'Εξοπλισμός – καταστροφείς',
  },
  'eq-dump': {
    kind: 'temporary',
    file: 'tmp-two-trucks.jpg',
    title: 'Φορτηγά οχήματα',
    alt: 'Δύο πορτοκαλί φορτηγά, ένα καλαθοφόρο και ένα ανατροπής',
    brief: 'Φορτηγό ανατροπής ολόκληρο, από μπροστά-πλάγια, καθαρό.',
    where: 'Εξοπλισμός – φορτηγά',
  },
  'public-works': {
    kind: 'temporary',
    file: 'tmp-church-pruning.jpg',
    title: 'Κλάδεμα σε δημόσιο χώρο',
    alt: 'Καλαθοφόρο όχημα κλαδεύει δέντρα σε πλατεία μπροστά από εκκλησία',
    brief: 'Εργασία σε πλατεία/πάρκο δήμου με πολίτες/πρασίνο στο φόντο. Να είναι αναγνωρίσιμο ότι είναι δημόσιος χώρος.',
    where: 'Αρχική – δημόσια έργα',
  },
  'gallery-1': { kind: 'temporary', file: 'tmp-eucalyptus-pruning-trunks.jpg', title: 'Καλαθοφόρο δίπλα στη θάλασσα', alt: 'Καλαθοφόρο όχημα με απλωμένο μπράτσο σε παραλιακό δρόμο', where: 'Έργα' },
  'gallery-2': { kind: 'temporary', file: 'tmp-cleared-trail.jpg', title: 'JCB σε δρόμο', alt: 'Κίτρινο JCB με φορτηγό γεμάτο κλαδιά σε δρόμο κατοικημένης περιοχής', where: 'Έργα' },
  'gallery-3': { kind: 'temporary', file: 'tmp-tractor-tall-grass.jpg', title: 'Εργασίες από ψηλά (drone)', alt: 'Φορτωτής φορτώνει κλαδιά σε φορτηγό, λήψη από drone', where: 'Έργα' },
  'gallery-4': { kind: 'temporary', file: 'tmp-fleet-evening.jpg', title: 'Φορτωτής Volvo και φορτηγό', alt: 'Φορτωτής Volvo δίπλα σε μπλε φορτηγό Mercedes στην παραλία', where: 'Έργα' },
  'gallery-5': { kind: 'temporary', file: 'tmp-fleet-dusk.jpg', title: 'Φορτηγά και φορτωτής στην παραλία', alt: 'Κόκκινο και μπλε φορτηγό με κίτρινο φορτωτή στην παραλία', where: 'Έργα' },
  'gallery-6': { kind: 'temporary', file: 'tmp-crane-street.jpg', title: 'Φορτωτής σε εργασία', alt: 'Κίτρινος φορτωτής με φορτηγό στο βάθος', where: 'Έργα' },
  'gallery-7': { kind: 'temporary', file: 'tmp-pruning-behind-jcb.jpg', title: 'Κοπή χόρτων σε πράσινο χώρο', alt: 'Εργάτης με μικρό μηχάνημα κόβει χόρτα σε χώρο πρασίνου', where: 'Έργα' },
  'gallery-8': { kind: 'temporary', title: 'Χλοοκοπή στην παραλία', alt: 'Εργάτης κόβει γρασίδι με χλοοκοπτικό δίπλα στη θάλασσα', where: 'Έργα' },

  // ───────────── Placeholders – photos still to be taken ─────────────
  'ph-hero-basket': {
    kind: 'placeholder',
    title: 'Καλαθοφόρο σε κλάδεμα – χρυσή ώρα (οριζόντια, 16:9)',
    alt: 'Καλαθοφόρο όχημα σε κλάδεμα υψηλού δέντρου',
    brief: 'Οριζόντια ευρεία λήψη για hero banner: καλαθοφόρο με απλωμένο μπράτσο και εργάτη στο καλάθι, ανατολή/ηλιοβασίλεμα, καθαρός ουρανός. Αφήστε κενό χώρο στο πάνω αριστερό μέρος για κείμενο.',
    where: 'Αρχική – hero (προαιρετικά αντικαθιστά το τρακτέρ)',
  },
  'ph-team': {
    kind: 'placeholder',
    title: 'Η ομάδα της Hellas Green – ομαδική φωτογραφία με στολές',
    alt: 'Η ομάδα της Hellas Green μπροστά από τα οχήματα',
    brief: 'Όλοι οι εργαζόμενοι με τις μπλε στολές/μπουφάν Hellas Green μπροστά από τον στόλο. Οριζόντια, 3:2, χωρίς αντικείμενα που κρύβουν πρόσωπα.',
    where: 'Σχετικά με εμάς',
  },
  'ph-alexios': {
    kind: 'placeholder',
    title: 'Αλέξιος Κουτσούκος – πορτρέτο δίπλα στο μηχάνημα',
    alt: 'Ο Αλέξιος Κουτσούκος, χειριστής μηχανημάτων έργου',
    brief: 'Κάθετο πορτρέτο (4:5), όρθιος δίπλα στο JCB ή στον φορτωτή, φυσικό φως, όπως τα πορτρέτα του Σταύρου.',
    where: 'Σχετικά με εμάς – ομάδα',
  },
  'ph-fleet-aerial': {
    kind: 'placeholder',
    title: 'Ο στόλος από ψηλά (drone)',
    alt: 'Όλος ο στόλος της Hellas Green από ψηλά',
    brief: 'Λήψη drone: όλα τα οχήματα παρατεταγμένα στο αμαξοστάσιο της Ελικίστρας. Οριζόντια, 16:9.',
    where: 'Εξοπλισμός – banner',
  },
  'ph-before-after-1': {
    kind: 'placeholder',
    title: 'Πριν / Μετά – αποψίλωση οικοπέδου',
    alt: 'Οικόπεδο πριν και μετά την αποψίλωση',
    brief: 'Ίδια γωνία, ίδιος φακός. Μία φωτογραφία πριν την εργασία και μία μετά. 4:3.',
    where: 'Αρχική – έργα, Έργα',
  },
  'ph-before-after-2': {
    kind: 'placeholder',
    title: 'Πριν / Μετά – καθαρισμός κοινόχρηστου χώρου',
    alt: 'Κοινόχρηστος χώρος πριν και μετά τον καθαρισμό',
    brief: 'Ίδια γωνία, ίδιος φακός. Πριν και μετά τον καθαρισμό από μπάζα/απορρίμματα. 4:3.',
    where: 'Αρχική – έργα, Έργα',
  },
  'ph-before-after-3': {
    kind: 'placeholder',
    title: 'Πριν / Μετά – κλάδεμα και αραίωμα δέντρων',
    alt: 'Δέντρα πριν και μετά το κλάδεμα',
    brief: 'Ίδια γωνία από το έδαφος: δέντρο πριν και μετά το κλάδεμα. 4:3.',
    where: 'Αρχική – έργα, Έργα',
  },
  'ph-detail-pruning': {
    kind: 'placeholder',
    title: 'Κλάδεμα – λεπτομέρεια: εργάτης στο καλάθι με αλυσοπρίονο',
    alt: 'Εργάτης στο καλάθι κλαδεύει με αλυσοπρίονο',
    brief: 'Κοντινή λήψη από κάτω: εργάτης με κράνος και εξοπλισμό ασφαλείας στο καλάθι, κλαδί που πέφτει. 4:3.',
    where: 'Υπηρεσίες – κλάδεμα',
  },
  'ph-detail-maintenance': {
    kind: 'placeholder',
    title: 'Συντήρηση πρασίνου – περιποιημένο πάρκο μετά τη δουλειά',
    alt: 'Περιποιημένος χώρος πρασίνου',
    brief: 'Ευρεία λήψη καθαρού, περιποιημένου χώρου πρασίνου με τα μηχανήματα στο βάθος. 4:3.',
    where: 'Υπηρεσίες – συντήρηση πρασίνου',
  },
  'ph-detail-clearing': {
    kind: 'placeholder',
    title: 'Αποψίλωση – κοντινό στον καταστροφέα σε δράση',
    alt: 'Καταστροφέας κόβει θάμνους και χαμηλή βλάστηση',
    brief: 'Κοντινή λήψη του καταστροφέα την ώρα που κόβει θάμνους, με υλικά να εκτοξεύονται. 4:3.',
    where: 'Υπηρεσίες – αποψιλώσεις',
  },
  'ph-detail-rental': {
    kind: 'placeholder',
    title: 'Μίσθωση μηχανημάτων – το μηχάνημα στη δουλειά του πελάτη',
    alt: 'Μηχάνημα της Hellas Green σε εργοτάξιο πελάτη',
    brief: 'JCB ή τρακτέρ σε εργοτάξιο ιδιώτη/εταιρείας, με κατοικία/κτίριο στο βάθος. 4:3.',
    where: 'Υπηρεσίες – μίσθωση μηχανημάτων',
  },
  'ph-detail-earthworks': {
    kind: 'placeholder',
    title: 'Χωματουργικά – διαμορφωμένο πρανές/οικόπεδο μετά την εργασία',
    alt: 'Διαμορφωμένος χώρος μετά από χωματουργικές εργασίες',
    brief: 'Ευρεία λήψη του τελικού αποτελέσματος: ισοπεδωμένο οικόπεδο ή πρανές με το JCB στο βάθος. 4:3.',
    where: 'Υπηρεσίες – χωματουργικά',
  },
  'ph-detail-cleanup': {
    kind: 'placeholder',
    title: 'Καθαρισμός – φορτηγό ανατροπής φορτωμένο με μπάζα/κλαδιά',
    alt: 'Φορτηγό γεμάτο με υλικά καθαρισμού',
    brief: 'Φορτηγό ανατροπής γεμάτο, πίσω-πλάγια λήψη, με τον καθαρό χώρο στο βάθος. 4:3.',
    where: 'Υπηρεσίες – καθαρισμοί',
  },
  'ph-detail-chipping': {
    kind: 'placeholder',
    title: 'Θρυμματισμός κλαδιών – το αποτέλεσμα (σωρός ροκανιδιών)',
    alt: 'Σωρός θρυμματισμένων κλαδιών',
    brief: 'Κοντινή λήψη των θρυμματισμένων υλικών (woodchips) δίπλα στον κλαδοθρυμματιστή. 4:3.',
    where: 'Υπηρεσίες – θρυμματισμός',
  },
  'ph-contact': {
    kind: 'placeholder',
    title: 'Το αμαξοστάσιο / η είσοδος της Hellas Green στην Ελικίστρα',
    alt: 'Η είσοδος του αμαξοστασίου της Hellas Green',
    brief: 'Η είσοδος ή η πινακίδα του χώρου, ώστε οι πελάτες να τον αναγνωρίζουν. 3:2.',
    where: 'Επικοινωνία',
  },
  'ph-public-aerial': {
    kind: 'placeholder',
    title: 'Δημόσιο έργο πρασίνου – λήψη από drone',
    alt: 'Δημόσιο έργο πρασίνου από ψηλά',
    brief: 'Drone: μεγάλος δημόσιος χώρος (πάρκο, παραλιακή, πλατεία) μετά τη συντήρηση. 16:9.',
    where: 'Έργα',
  },
};

export type PhotoId = keyof typeof photos;
