# Épargnélia V3.0 — Le classeur A6 vivant

Application personnelle en français, responsive et autonome, sans dépendance, sans compte bancaire connecté et sans paiement réel. V3 refond l'expérience : couverture fermée à ouvrir, classeur à six anneaux, intercalaires latéraux, feuilletage, pochettes à fermeture éclair manipulable, fiches de défis, porte-monnaie à ouvrir et budget par semaine. Les proportions évoquent le papier A6 (105 × 148 mm) et s'adaptent à l'écran.

## Commencer

1. Extraire l'archive et ouvrir `index.html`. Sur téléphone, privilégier la version hébergée en HTTPS (GitHub Pages).
2. Toucher la couverture ou « Ouvrir le classeur ». La première ouverture mène au budget de la semaine. Ensuite, le classeur conserve la dernière section choisie.
3. Utiliser les intercalaires, les flèches, le coin de la feuille ou un glissement horizontal sur la feuille (hors champs et boutons). Chaque pochette et chaque fiche de défi possède sa propre feuille. Le bouton de liste à côté du numéro de feuille permet de sélectionner directement un élément, filtrer les défis ou voir les archives.
4. Toucher ou faire glisser la fermeture éclair pour ouvrir la pochette. Enregistrer ses entrées, dépenses et transferts. Ouvrir le porte-monnaie pour compter ses espèces.
5. Les options (roue dentée) permettent notamment d'exporter, restaurer, installer et créer un **classeur de démonstration distinct** avec des montants exclusivement fictifs. Le classeur personnel démarre à zéro.

## Organisation hebdomadaire

- Semaines du **lundi au dimanche**, repérées par leurs dates, même lors d'un changement d'année.
- Créer ou personnaliser les catégories (pochettes : courses, transport, loisirs, imprévus ou tout autre besoin). Dans le budget de la semaine, définir une enveloppe prévisionnelle en euros par catégorie. Les champs vides excluent la catégorie ; zéro est un budget explicite.
- Enregistrer l'argent réellement disponible dans « À répartir » ou le porte-monnaie. Il est aussi possible d'ajouter directement une entrée réelle dans une pochette. Ne pas enregistrer deux fois le même argent.
- Pour la semaine en cours, « Répartir » calcule exactement les montants à compléter (budget prévu moins dépenses déjà enregistrées, moins solde actuellement présent dans chaque pochette). Le transfert se fait depuis un solde existant et échoue s'il n'est pas suffisant. Pour de vieilles semaines, enregistrer uniquement des mouvements réels à leur date correcte.
- Au fil de la semaine, enregistrer les dépenses depuis leurs pochettes. Chaque ligne affiche le plafond, les dépenses et le montant restant. Les dépenses enregistrées hors des catégories sélectionnées ne sont pas incluses dans ce budget.
- À partir du **dimanche**, après avoir enregistré toutes les dépenses, le bouton « Clôturer et épargner » permet de transférer le reliquat vers une pochette d'épargne qui n'est pas une catégorie de cette semaine. Une nouvelle pochette peut être créée automatiquement au moment de la confirmation. Le reliquat est limité au minimum des restes positifs par catégorie, des montants réellement en pochettes actuellement et en fin de semaine, et du reste global (dépassements déduits). Une nouvelle entrée après une semaine ancienne ne crée pas de faux reliquat. Aucun revenu n'est inventé, aucun argent n'est débité automatiquement, et le solde total ne change pas.
- La clôture est unique pour chaque semaine. Une clôture peut être annulée en bloc si ses transferts sont les derniers mouvements du journal ; sinon il faut préserver le journal et, si nécessaire, enregistrer les transferts correctifs. Un mouvement saisi avec une ancienne date peut modifier le bilan historique, mais n'annule pas les transferts réellement déjà enregistrés.
- « Copier la semaine précédente » recopie les budgets (pas les soldes, ni les dépenses), et « Historique épargne » présente le montant transféré lors des clôtures. Le budget mensuel reste accessible.

**Exemple fictif** : 80 € courses, 30 € transports, 20 € loisirs = 130 € prévus. Dépenses : 65 €, 25 €, 7 € = 97 €. Reste prévu : 33 €. S'il reste effectivement 33 € dans ces trois pochettes et qu'ils sont disponibles en fin de semaine, 33 € peuvent être transférés à l'épargne. Si les soldes réels ne permettent que 20 €, la clôture se limite à 20 €. Tout montant est calculé en centimes entiers.

## Fonctionnalités conservées

- Plusieurs classeurs, titre, photo locale de couverture (maximum 400 Ko), motifs, emblèmes, couleurs pastel, typographies, modes A6/lecture agrandie ; pages, intercalaires, pochettes et objectifs personnalisables.
- Pochettes avec historique, entrée, dépense, transfert et archivage sous conditions.
- Comptage manuel des billets et pièces, total en direct, petite comparaison entre le solde suivi et le relevé physique ; le comptage ne crée jamais automatiquement une entrée. Refaire le relevé chaque semaine.
- Défis express, courts, longs ou libres, modèles, dates indicatives, pauses, cases personnalisables, défis sans argent. Pièces fixes de 0,50 €, 1 € et 2 €, seules ou combinées. Chaque case financière demande la source et crée un transfert interne ; une case peut être libérée.
- Phrases originales d'encouragement, favoris et phrases personnelles, carnet d'intention relié à de petites actions concrètes, notes et calendrier.
- Calculatrice rétro à 20 touches rondes, quatre palettes indépendantes, écran façon LCD, opérations et pourcentages, report du montant dans les formulaires.
- Prévision mensuelle, graphiques et journal des mouvements, export CSV et sauvegarde JSON.

## Mettre en ligne avec GitHub Pages

### Nouveau projet

1. Créer un dépôt sur https://github.com/new ; nom conseillé : `epargnelia`. Pour GitHub Pages gratuit, sélectionner **Public** ; n'y mettre que les fichiers du programme, jamais ses données financières personnelles.
2. Télécharger et décompresser l'archive. Ne pas envoyer l'archive ZIP seule.
3. Dans le dépôt, **Add file → Upload files**. Importer à la racine du dépôt les **neuf fichiers indispensables** : `index.html`, `styles.css`, `core.js`, `app.js`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `grain.png`. On peut également déposer `.nojekyll`, le README et le dossier tests. Ces éléments ne contiennent aucune donnée personnelle.
4. Valider les fichiers avec **Commit changes** sur la branche principale.
5. Ouvrir **Settings → Pages**, puis sous **Build and deployment**, choisir **Deploy from a branch**, branche **main**, dossier **/ (root)**, **Save**.
6. Attendre la confirmation de déploiement, puis ouvrir le lien indiqué dans **Settings → Pages**. Exemple : `https://TON-NOM.github.io/epargnelia/`.
7. Sur iPhone : ouvrir le site dans Safari, utiliser Partager puis Sur l'écran d'accueil. Les navigateurs compatibles peuvent proposer l'installation PWA. Après un premier chargement réussi, l'application peut fonctionner hors connexion.

### Mise à jour du site V1/V2/V2.1 existant

1. Dans l'ancienne application, **Options → Exporter la sauvegarde JSON**. Garder ce fichier privé.
2. Sur le dépôt existant, envoyer les neuf fichiers de V3 à la racine en remplaçant les anciennes versions (même adresse, même nom de dépôt).
3. Attendre le déploiement ; recharger l'application. Si une ancienne version est encore visible, fermer puis rouvrir ; une actualisation supplémentaire peut être nécessaire pour le service worker.
4. Le stockage est compatible avec les données précédentes ; V1 migre vers le modèle V2, V2/V2.1 reçoivent un espace de semaines initialement vide. Si les données locales ne sont pas présentes, restaurer le JSON. **Ne pas effacer les données du navigateur avant d'avoir effectué la sauvegarde.**
5. Ne pas importer une sauvegarde V3 dans V1/V2 : elles ne connaissent pas les clôtures hebdomadaires.

## Données, confidentialité et limites

- Montants et opérations stockés localement dans le navigateur, à l'adresse du site. Pas de base de données distante, pas de synchronisation automatique entre appareils, pas de connexion bancaire. Le relevé physique des espèces est manuel.
- Les mouvements de clôture sont des transferts internes vers une pochette, pas des virements bancaires. L'épargne hebdomadaire ne constitue ni revenu nouveau ni dépense.
- Les fonctions de sauvegarde dépendent de la disponibilité de localStorage. Conserver régulièrement des exports JSON privés, surtout avant de changer de navigateur, d'appareil, de domaine ou de version.
- Une fois sur GitHub, le code du site peut être public ; les données saisies localement ne sont pas intégrées dans le dépôt. Ne jamais déposer un export JSON, un CSV personnel ni une image personnelle dans le dépôt.
- Les animations respectent le réglage de mouvements et la préférence de réduction des animations. Certaines longues fiches se font défiler **à l'intérieur de la page** pour préserver le format de classeur et la lisibilité tactile.
- La représentation des objets physiques a été créée en CSS et avec une microtexture originale. Ce n'est pas une photographie ni une reproduction d'un modèle commercial. Les formes monétaires sont des illustrations symboliques.
- L'interface a été testée via des événements DOM simulés et les règles financières via Node.js. Le rendu visuel et les gestes tactiles sur un appareil réel n'ont pas pu être vérifiés dans cet environnement.

## Vérification technique

Aucune installation de dépendances n'est nécessaire. Depuis la racine, avec Node.js :

```sh
for f in tests/*.cjs; do node "$f" || exit; done
```

Tests de calcul en centimes, conservation des soldes, refus des découverts, migrations et validations, défis et pièces, portefeuille, intentions, calculatrice, navigation des feuilles, ouverture/fermeture, saisie hebdomadaire, transferts, dépenses, clôtures sans double comptage, dépassements, contrôle du solde de fin de semaine, historique, annulation et copie.

## Sources d'inspiration (formes génériques, aucun visuel commercial repris)

- Pochettes à fermeture, classeur rechargeable et fiches plastifiées/perforées : https://www.etsy.com/listing/4304836310/budget-binder-starter-set-with-zipper
- Fiches de suivi individuelles conservées dans des pochettes : https://www.etsy.com/listing/1627854808/one-month-ahead-savings-challenge-a6
- Défi de pièces sur une fiche A6 : https://enveloppe-budget.fr/products/defi-2-euros
- Publication : https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
