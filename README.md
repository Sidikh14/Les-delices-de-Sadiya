# Les Délices de SADIYA — Site 3D + commande WhatsApp

Version 3 : le site 3D d'origine (hero 3D, carrousel circulaire, charte rouge/orange, logo) + les améliorations premium (header verre dépoli, filtres, panier latéral, traiteur validé, aperçu WhatsApp).

## Tout modifier dans `js/menu.js`
- `PH` : numéro WhatsApp (international, sans +).
- `CURRENCY` / `LOCALE` : devise affichée partout (CAD/fr-CA ou XOF/fr-SN). Convertissez aussi les prix si vous changez.
- `CATS` + 6e valeur de chaque plat : catégories des filtres (catégorie vide = masquée).
- `D` : plats (nom, description, prix, photo, ingrédients, catégorie).

## Avant la mise en ligne
Dans `index.html`, remplacez `https://VOTRE-DOMAINE.com` (canonical, og:url, og:image) par l'adresse réelle : `assets/og.jpg` (1200×630) sert d'aperçu WhatsApp.

## Mise en ligne
Glissez le dossier sur Vercel (site statique, aucune installation).
