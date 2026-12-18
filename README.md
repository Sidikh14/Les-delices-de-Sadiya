# Les Délices de SADIYA — Site vitrine premium

Site statique (HTML/CSS/JS, sans build) prêt pour Vercel : glissez le dossier ou connectez le dépôt.

## Tout modifier au même endroit : `js/menu.js`
- `PH` : numéro WhatsApp (format international, sans +).
- `CURRENCY` / `LOCALE` : devise affichée partout (CAD/fr-CA ou XOF/fr-SN). Convertissez aussi les prix si vous changez.
- `CATS` + 6e valeur de chaque plat : catégories des filtres (une catégorie vide est masquée).
- `D` : plats (nom, description, prix, photo, ingrédients, catégorie).

## Avant la mise en ligne
Dans `index.html`, remplacez `https://VOTRE-DOMAINE.com` (canonical, og:url, og:image) par l'adresse réelle : l'image `assets/og.jpg` (1200×630) sert d'aperçu WhatsApp.

## Design
Ivoire `#F7F3ED` · charbon `#1A1816` · doré champagne `#C6A15B/#B89352` · Cormorant Garamond + DM Sans. Variables dans `:root` de `css/style.css`.
