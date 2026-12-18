# Les Délices de SADIYA — Site web

Site vitrine 3D + commande par WhatsApp (prix en dollars canadiens).

## Ouvrir le site
- Double-cliquez sur `index.html`, ou lancez un petit serveur : `python3 -m http.server` puis ouvrez http://localhost:8000
- Aucune installation : HTML, CSS et JavaScript simples (polices Google Fonts chargées en ligne).

## Modifier le contenu
- `js/menu.js` : numéro WhatsApp (`PH`), noms, descriptions, **prix en CAD**, photos et ingrédients des plats.
- `assets/img/` : photos des plats (remplacez un fichier en gardant le même nom, format carré conseillé 640×640 px).
- `assets/logo.png` : logo.
- `css/style.css` : couleurs (variables `--r` rouge, `--o` orange, `--k` noir, `--c` crème) et styles.
- `js/app.js` : animations et panier.

## Mettre en ligne
Glissez le dossier sur Netlify Drop, Vercel ou GitHub Pages (hébergement gratuit possible).
Pensez à remplacer le numéro WhatsApp par celui du restaurant dans `js/menu.js`.

## Première page (hero)
- Assiette principale : première plat de la liste dans `js/menu.js` ; les autres photos tournent autour.
- Le prix « Plats dès … » se calcule automatiquement avec le plat le moins cher.
- Boutons WhatsApp et lien « Traiteur » : numéro `PH` dans `js/menu.js`.
- Styles : fin de `css/style.css`, section « PREMIÈRE PAGE v2 ».

## Traiteur
- Section `#traiteur` : demande de devis (événement, date, invités, lieu, service, plats, remarques).
- Elle envoie un message déjà rédigé sur WhatsApp (numéro `PH` dans `js/menu.js`) avec une estimation indicative = invités × prix moyen des plats choisis.
- Accès : bouton « Traiteur événementiel » de la première page, lien sous la commande et pied de page.

## Version premium
- Hero 3D : l'assiette suit la souris (et le gyroscope du téléphone), les photos tournent en profondeur autour du plat.
- Cartes de commande : inclinaison 3D et reflet lumineux au survol (souris).
- Panier : animation du plat qui « vole » vers le panier, boutons + / − dans le panier, « Vider le panier », mémorisé sur l'appareil (nom, adresse, quantités).
- Application installable (PWA) : `manifest.webmanifest`, `sw.js` et icônes dans `assets/`. Le site fonctionne hors connexion une fois visité. Nécessite HTTPS une fois en ligne.
- Référencement : description, données structurées (menu et prix, générées depuis `js/menu.js`). Une fois le site en ligne, vous pouvez ajouter une image de partage (`og:image`) avec son adresse complète.
- Pied de page complet, bouton Partager (si le téléphone le permet), accessibilité (lien d'accès rapide, panier au clavier).
