// ===== MENU ET RÉGLAGES — modifiez ici ===== 
// Numéro WhatsApp qui reçoit les commandes (format international, sans + ni espaces)
const PH="221783036770";
// Chaque plat : [nom, description, prix en CAD, photo, [[emoji, ingrédient], ...]]
const D=[
  ["Thiéboudjenn", "Riz au poisson, légumes du jardin, sauce tomate maison.", 21.99, "assets/img/thieboudjenn.jpg", [["🐟", "Poisson"], ["🥕", "Carotte"], ["🍅", "Tomate"], ["🧅", "Oignon"], ["🍋", "Citron"]]],
  ["Thiéb fruits de mer", "Crabe, crevettes et moules sur riz parfumé.", 27.99, "assets/img/thieb-fruits-de-mer.jpg", [["🦀", "Crabe"], ["🦐", "Crevettes"], ["🦪", "Moules"], ["🌶️", "Piment"], ["🍋", "Citron"]]],
  ["Mafé", "Sauce arachide, viande tendre, servi avec du fonio.", 18.99, "assets/img/mafe.jpg", [["🥜", "Arachide"], ["🍖", "Viande"], ["🍅", "Tomate"], ["🧅", "Oignon"], ["🌾", "Fonio"]]],
  ["Poulet yassa", "Poulet mariné, oignons caramélisés, citron et olives.", 18.99, "assets/img/poulet-yassa.jpg", [["🍗", "Poulet"], ["🧅", "Oignons"], ["🍋", "Citron"], ["🫒", "Olives"], ["🍚", "Riz"]]],
  ["Soupe kandia", "Gombo, fruits de mer, huile de palme, riz blanc.", 20.99, "assets/img/soupe-kandia.jpg", [["🦐", "Crevettes"], ["🥬", "Gombo"], ["🌶️", "Piment"], ["🍚", "Riz"], ["🌴", "Huile de palme"]]],
  ["Riz au bœuf", "Riz gras, bœuf braisé, légumes, œufs durs.", 17.99, "assets/img/riz-au-boeuf.jpg", [["🥩", "Bœuf"], ["🍚", "Riz"], ["🥚", "Œufs"], ["🥕", "Légumes"], ["🌽", "Maïs"]]],
  ["Assiette Sadiya", "Riz, viande grillée, sauces et piment maison.", 19.99, "assets/img/assiette-sadiya.jpg", [["🍚", "Riz"], ["🍖", "Viande grillée"], ["🌶️", "Piment"], ["🍋", "Citron"], ["🧅", "Oignons"]]]
];
