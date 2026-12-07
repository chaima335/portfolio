/* =====================================================
   MAIN.JS — Code commun à toutes les pages
   1. Ouvrir et fermer le menu sur téléphone.
   2. Filtrer les projets (page projects.html seulement).
   ===================================================== */


// ----- 1. MENU SUR TÉLÉPHONE -----

// On récupère le bouton du menu et la liste des liens
const menuButton = document.querySelector(".menu-button");
const navList = document.querySelector(".nav-list");

// Quand on clique sur le bouton, on affiche ou on cache le menu
menuButton.addEventListener("click", function () {

  // toggle ajoute la classe "open" si elle est absente, et l'enlève si elle est présente
  navList.classList.toggle("open");

  // On indique aux lecteurs d'écran si le menu est ouvert ou fermé
  if (navList.classList.contains("open")) {
    menuButton.setAttribute("aria-expanded", "true");
  } else {
    menuButton.setAttribute("aria-expanded", "false");
  }
});


// ----- 2. FILTRE DES PROJETS -----
// Chaque bouton a un attribut data-category ("all", "dev", "uiux" ou "graphic").
// Chaque catégorie de projets a aussi un attribut data-category.
// Sur les autres pages, il n'y a pas de bouton : les boucles ne font rien.

const filterButtons = document.querySelectorAll(".filter-button");
const categories = document.querySelectorAll(".project-category");

for (let i = 0; i < filterButtons.length; i++) {

  filterButtons[i].addEventListener("click", function () {

    // a) La catégorie choisie (ex. "uiux")
    const chosen = filterButtons[i].dataset.category;

    // b) Seul le bouton cliqué devient "actif" (en rose)
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    filterButtons[i].classList.add("active");

    // c) On affiche les catégories qui correspondent, on cache les autres
    for (let k = 0; k < categories.length; k++) {
      if (chosen === "all" || categories[k].dataset.category === chosen) {
        categories[k].hidden = false;
      } else {
        categories[k].hidden = true;
      }
    }
  });
}
