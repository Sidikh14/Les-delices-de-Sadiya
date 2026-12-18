// ===== RÉGLAGES & MENU — le seul fichier à modifier pour le contenu =====

// Numéro WhatsApp qui reçoit commandes et devis (format international, sans + ni espaces)
const PH = "221783036770";

// Devise affichée PARTOUT sur le site (panier, cartes, estimation traiteur, données SEO).
// Canada : "CAD" + "fr-CA"  ·  Sénégal : "XOF" + "fr-SN"
// Si vous passez en XOF, pensez à convertir les prix ci-dessous (ex. 21.99 → 9000).
const CURRENCY = "CAD";
const LOCALE = "fr-CA";

// Catégories affichées en filtres (une catégorie sans plat est automatiquement masquée)
const CATS = ["Classiques", "Plats Signature", "Accompagnements", "Boissons"];

// Chaque plat : [nom, description, prix, photo, [[emoji, ingrédient], ...], catégorie]
const D = [
  ["Thiebou jeun", "Riz au poisson, légumes du jardin, sauce tomate maison.", 21.99, "assets/img/thieboudjenn.jpg", [["🐟", "Poisson"], ["🥕", "Carotte"], ["🍅", "Tomate"], ["🧅", "Oignon"], ["🍋", "Citron"]], "Plats Signature"],
  ["Paella", "Crabe, crevettes et moules sur riz parfumé.", 27.99, "assets/img/thieb-fruits-de-mer.jpg", [["🦀", "Crabe"], ["🦐", "Crevettes"], ["🦪", "Moules"], ["🌶️", "Piment"], ["🍋", "Citron"]], "Plats Signature"],
  ["Mafé", "Sauce arachide, viande tendre, servi avec du fonio.", 18.99, "assets/img/mafe.jpg", [["🥜", "Arachide"], ["🍖", "Viande"], ["🍅", "Tomate"], ["🧅", "Oignon"], ["🌾", "Fonio"]], "Classiques"],
  ["Yassa guinar", "Poulet mariné, oignons caramélisés, citron et olives.", 18.99, "assets/img/poulet-yassa.jpg", [["🍗", "Poulet"], ["🧅", "Oignons"], ["🍋", "Citron"], ["🫒", "Olives"], ["🍚", "Riz"]], "Classiques"],
  ["Soupe kandia", "Gombo, fruits de mer, huile de palme, riz blanc.", 20.99, "assets/img/soupe-kandia.jpg", [["🦐", "Crevettes"], ["🥬", "Gombo"], ["🌶️", "Piment"], ["🍚", "Riz"], ["🌴", "Huile de palme"]], "Plats Signature"],
  ["Thiebou yapp", "Riz gras, bœuf braisé, légumes, œufs durs.", 17.99, "assets/img/riz-au-boeuf.jpg", [["🥩", "Bœuf"], ["🍚", "Riz"], ["🥚", "Œufs"], ["🥕", "Légumes"], ["🌽", "Maïs"]], "Classiques"],
  ["Fouti", "Riz, viande grillée, sauces et piment maison.", 19.99, "assets/img/assiette-sadiya.jpg", [["🍚", "Riz"], ["🍖", "Viande grillée"], ["🌶️", "Piment"], ["🍋", "Citron"], ["🧅", "Oignons"]], "Classiques"]
];
