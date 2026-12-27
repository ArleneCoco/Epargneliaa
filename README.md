# Épargnélia — V2.1 · Classeur A6, porte-monnaie et projets

Application personnelle en français, responsive, sans serveur applicatif ni dépendance externe. Le design s'inspire d'un classeur **A6 (105 × 148 mm)**, à anneaux, avec couverture, pages portrait, intercalaires et pochettes. Les dimensions affichées s'adaptent à l'écran : il ne s'agit pas d'une impression au format réel.

## Démarrer

1. Extraire cette archive.
2. Ouvrir `index.html` dans un navigateur moderne pour une découverte locale. Pour utiliser durablement le stockage, l'installation et le mode hors connexion, héberger l'application en HTTPS.
3. Le premier classeur démarre à zéro avec des modèles de pochettes et défis modifiables. Dans **Options**, un classeur de démonstration distinct contient des montants entièrement fictifs.
4. Si tu possèdes déjà des données de V1, ouvre la V2 sur la même adresse GitHub Pages pour migrer le stockage local, ou restaure un export JSON de V1 dans Options. Fais une sauvegarde JSON de V1 avant la mise à jour. La V2 préserve les anciens mouvements et soldes, ajoute les nouvelles pages et un porte-monnaie à zéro. Un export V2 ne peut pas être restauré dans V1.

## Publier sur GitHub Pages (nouveau dépôt)

1. Dans GitHub, crée un dépôt nommé `epargnelia`. Pour utiliser GitHub Pages avec un compte gratuit, un dépôt public est généralement nécessaire ; ne publie jamais tes données personnelles ou tes sauvegardes JSON.
2. Décompresse le ZIP dans Fichiers (iPhone/iPad) ou dans ton explorateur de fichiers. Ne dépose pas le ZIP lui-même.
3. Dans le dépôt, choisis **Add file → Upload files**. Ajoute les fichiers extraits à la racine :
   - index.html
   - styles.css
   - core.js
   - app.js
   - manifest.webmanifest
   - sw.js
   - icon-192.png
   - icon-512.png
   - README.md (facultatif, guide)
   - .nojekyll (facultatif s'il est masqué). Le dossier tests est facultatif.
4. Valide les fichiers sur la branche principale (généralement `main`). Vérifie que le fichier `index.html` est directement à la racine du dépôt.
5. Ouvre **Settings → Pages**. Sélectionne la publication à partir d'une branche (Deploy from a branch), la branche `main` et le dossier `/ (root)`, puis enregistre.
6. Attends que GitHub affiche l'URL HTTPS du site. L'ouverture de cette URL lance l'application.
7. Sur iPhone/iPad dans Safari : Partager → Sur l'écran d'accueil. Sur Android/ordinateur : utiliser l'option d'installation du navigateur si disponible.

Pour mettre à jour un dépôt V1 existant : exporte d'abord un JSON dans V1 et conserve-le en privé ; remplace les fichiers du dépôt existant par ceux de V2, en conservant la même URL. Les anciens fichiers du dossier assets ne sont plus utilisés et peuvent rester dans le dépôt. Recharge lorsque GitHub a déployé la nouvelle version. Si nécessaire, ferme puis rouvre l'application installée.

Aucun npm install, clé API, serveur, base de données distante ou build n'est nécessaire.

## Utilisation

### Classeur et apparence
- Plusieurs classeurs indépendants : création, nom, phrase personnalisée.
- Sept palettes, dont **Arc-en-ciel pastel** pour les nouveaux classeurs, quatre motifs, trois typographies, emblèmes et photo de couverture facultative (PNG, JPEG, WebP, 400 Ko maximum). Aperçu du classeur fermé.
- Vue A6 et vue large. Dans la vue A6 sur ordinateur, les feuilles ont un espace de lecture interne défilable. Sur mobile, une feuille se présente en portrait ; glisser horizontalement sur l'en-tête ou le pied de page permet de changer de page.
- Neuf types de pages. Ajouter, renommer, déplacer, dupliquer, supprimer selon les règles de conservation de l'historique. Couleurs et stickers par page.

### Porte-monnaie
- Une poche comptable indépendante intitulée **Porte-monnaie**. Elle fonctionne comme la somme non répartie et les pochettes : entrée, dépense ou transfert, sans connexion bancaire. Le solde suivi est recalculé immédiatement après chaque mouvement.
- Le comptage manuel d'espèces permet de renseigner 15 valeurs de pièces et billets, et affiche le total au fil de la saisie.
- Enregistrer un relevé daté (une mesure par date, 1 000 relevés maximum), modifier ou supprimer les anciens relevés et consulter le dernier comptage.
- Le montant compté **n'est pas une entrée d'argent**. Le dernier relevé est une photo à une date donnée, et ne change pas automatiquement lors d'un mouvement. Un écart peut simplement provenir de mouvements postérieurs au relevé.
- Si l'argent compté était déjà enregistré ailleurs, choisir un transfert vers le porte-monnaie. Si l'argent constitue une nouvelle somme, créer une entrée. Si l'argent est utilisé, créer la dépense ou le transfert approprié. Ne jamais utiliser une entrée pour le même montant déjà suivi.
- Depuis le porte-monnaie suivi, on peut alimenter les enveloppes et les cases de défis (dont les pièces de 50 centimes, 1 euro et 2 euros). Le comptage physique reste à actualiser si des pièces réelles ont été retirées.

### Pochettes et défis
- Pochettes : noms, couleurs, symboles, objectifs facultatifs, ouverture de la pochette, dépôt, dépense, transfert et historique. Archiver une pochette à solde nul.
- Onze modèles d'épargne : mini victoire (1 jour), 3 jours, 7 jours, 14 jours, 30 jours, escalier progressif, jardin libre, 90 jours, 180 jours, 52 semaines et 12 rendez-vous.
- Défi porte-monnaie : choisir combien de pièces de **0,50 €, 1 € et 2 €** recueillir, séparément ou ensemble. 1 à 100 pièces. Montants exacts et aperçu immédiat du total. Les pièces ne sont pas ajoutées deux fois.
- Quatre modèles de défis gratuits, sans somme d'argent (1, 3, 7 ou 30 petites étapes) et personnalisation.
- Définir un départ, une durée indicative de 0 à 730 jours (0 = libre), un rythme libre/quotidien/hebdomadaire/mensuel. Durée et rythme servent de repères et n'imposent aucun prélèvement. Le nombre de cases est indépendant de la durée. La date cible est inclusive et les défis restent utilisables au-delà. Les cases peuvent être remplies et libérées ; mettre en pause ou reprendre, sans effacer les progrès. En pause, libérer une case déjà remplie reste possible.
- Défis financiers : une case réserve un montant déjà suivi. Un défi gratuit n'impacte pas la comptabilité. Un filtre permet d'afficher les défis express, courts, longs, libres ou sans argent.

### Intentions positives
- 36 phrases originales réparties en six catégories : confiance, petits pas, clarté, sérénité, possibilités, gratitude. Phrase du jour, changement de phrase, favoris, création de phrases personnelles.
- Carnet de manifestation : intention, raison, petit pas concret et gratitude ; une entrée par date, modifiable et consultable. Aucune promesse de résultat financier ni d'événement garanti : l'intention sert de cap personnel.

### Calculatrice, budget et graphiques
- Nouveau boîtier de calculatrice rétro translucide, inspiré des petits modèles de poche à touches rondes : quatre couleurs propres (rose bonbon, menthe, lilas, bleu ciel), afficheur LCD à segments, relief et animation de pression. La couleur est mémorisée dans les préférences et fonctionne indépendamment du thème du classeur.
- Calculatrice pastel : addition, soustraction, multiplication, division, parenthèses, virgule, inversion du signe de l’expression et pourcentage (transforme en proportion, par exemple 20 % = 0,20). Pas d'évaluation de code. Le calcul peut être repris dans un champ de montant, arrondi à deux décimales, sans valider le formulaire.
- Budget : prévisions par mois (revenus, charges, dépenses variables et épargne) distinctes des mouvements réellement saisis.
- Échéances : calendrier, création/modification, statut réglé. Aucun prélèvement automatique.
- Bilan : graphique en anneau des soldes actuels (argent à répartir, porte-monnaie, pochettes, défis), barres de revenus et dépenses des six mois se terminant au mois choisi, épargne nette des défis sur six mois (positive ou négative) et progression des objectifs de pochettes ; chiffres exacts dans les légendes ou tableaux, journal et annulation du dernier mouvement saisi.
- Notes : texte libre conservé dans la page.
- Options : export JSON (tous les classeurs), restauration JSON avec confirmation, export CSV (journal complet du classeur actif), animations, installation.

## Règles des montants

Toutes les valeurs financières du journal sont stockées en centimes entiers. Saisis une entrée d'argent avant de réserver ou dépenser les fonds.

- Solde total = argent à répartir + solde du porte-monnaie suivi + soldes des pochettes + sommes réservées aux défis.
- Une entrée augmente le solde total ; une dépense le diminue.
- Un transfert déplace de l'argent, sans modifier le total.
- Une case de défi prélève son montant depuis une poche, le porte-monnaie ou l'argent à répartir. La décocher libère cette somme. Une case n'est pas une nouvelle entrée d'argent.
- Aucun découvert virtuel : un mouvement qui dépasse le solde de sa source est refusé.
- Le total d'un défi correspond exactement à la somme de toutes ses cases, même si les montants ne sont pas divisibles au centime près.
- Les comptages physiques, prévisions et échéances ne sont pas des écritures comptables. Cocher une échéance ne crée pas une dépense.
- Les pages Budget, Porte-monnaie, Intentions, Échéances, Suivi et Accueil partagent les données du classeur. Les pages Pochettes et Défis contiennent leurs propres éléments. Une duplication de page ne copie jamais les soldes ni l'historique ; les défis sans argent sont copiés avec les cases vides.
- Une pochette ou un défi financier ayant un historique ne peut pas être supprimé directement. Une fois son solde nul, l'archivage préserve les anciens mouvements.

## Données, confidentialité et limites

Les données sont enregistrées dans le stockage local du navigateur pour l'adresse utilisée. Elles ne sont ni transmises à un serveur par l'application, ni synchronisées entre appareils, ni chiffrées par l'application. Une suppression des données du site, un changement de navigateur ou d'adresse peut rendre les données inaccessibles. Exporte régulièrement un JSON et conserve-le dans un emplacement privé. Le CSV est destiné à la lecture du journal, pas à une restauration.

La photo de couverture et les notes/intentions sont incluses dans l'export JSON. La restauration remplace les classeurs présents sur l'appareil après confirmation. Le mode hors connexion nécessite une première ouverture réussie en HTTPS et la mise en cache des ressources par le navigateur. Les échéances apparaissent dans le calendrier ; les notifications automatiques, les rappels système, les comptes, la synchronisation cloud et toute connexion bancaire ne sont pas inclus. Le solde physique n'est pas mesuré automatiquement.

L'apparence est prévue pour les écrans de téléphone, de tablette et d'ordinateur, mais cette livraison n'a pas pu être inspectée dans un véritable navigateur ni sur un appareil physique : l'environnement local ne disposait pas d'un moteur Chromium utilisable. Les tests de logique et les scénarios d'interface simulés ont réussi. L'affichage, les gestes tactiles, l'installation PWA et le mode hors connexion devront être confirmés sur le site hébergé.

## Tests locaux (facultatifs)

Avec Node.js installé, depuis la racine du projet :
```sh
node --check core.js
node --check app.js
node --check sw.js
node tests/core.test.cjs
node tests/ui-smoke.cjs
node tests/v2.test.cjs
node tests/ui-v2.test.cjs
node tests/calculator-v21.test.cjs
```
Les tests vérifient les centimes, 200 combinaisons de défis, les refus de découvert, les transferts, le porte-monnaie, les comptages indépendants, les coins, les dates, les pauses, les phrases, la calculatrice, la migration V1 et le rendu HTML simulé. Ils ne constituent pas une validation visuelle dans un navigateur.

## Arborescence

- `index.html` — point d'entrée.
- `styles.css` — design, thèmes et adaptation mobile/A6.
- `core.js` — modèle budgétaire concret et calculatrice.
- `app.js` — interface et interactions.
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` — installation et cache hors connexion.
- `.nojekyll` — publication statique facultative.
- `tests/` — tests locaux sans dépendances.
