/* =====================================================
   CONTACT.JS — Vérification du formulaire (page contact.html)

   Ce site n'a pas de serveur (backend) : le message n'est
   donc PAS réellement envoyé. On vérifie seulement que le
   formulaire est bien rempli, puis on affiche un message.
   ===================================================== */


// ----- 1. LES ÉLÉMENTS DE LA PAGE -----
const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");


// ----- 2. FONCTIONS UTILES -----

// Affiche (ou efface) le message d'erreur sous un champ
function showError(fieldId, text) {
  document.getElementById(fieldId + "-error").textContent = text;
}

// Vérifie qu'un e-mail a la forme texte@texte.texte
// (expression régulière : pas d'espace, un @, puis un point après le @)
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}


// ----- 3. QUAND ON CLIQUE SUR « ENVOYER » -----
form.addEventListener("submit", function (event) {

  // Empêche le rechargement de la page (comportement normal d'un formulaire)
  event.preventDefault();

  // a) On récupère les valeurs (trim() enlève les espaces au début et à la fin)
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // b) On efface les anciennes erreurs
  showError("name", "");
  showError("email", "");
  showError("subject", "");
  showError("message", "");

  // c) On vérifie chaque champ
  let formIsValid = true;

  if (name === "") {
    showError("name", "Veuillez indiquer votre nom.");
    formIsValid = false;
  }

  if (email === "") {
    showError("email", "Veuillez indiquer votre adresse e-mail.");
    formIsValid = false;
  } else if (isValidEmail(email) === false) {
    showError("email", "L'adresse e-mail n'est pas valide (exemple : nom@gmail.com).");
    formIsValid = false;
  }

  if (subject === "") {
    showError("subject", "Veuillez indiquer le sujet.");
    formIsValid = false;
  }

  if (message === "") {
    showError("message", "Veuillez écrire votre message.");
    formIsValid = false;
  }

  // d) On affiche le résultat
  formMessage.hidden = false;

  if (formIsValid) {
    formMessage.className = "form-message success";
    formMessage.textContent =
      "Merci " + name + " ! Votre formulaire est bien rempli. " +
      "(Ce site de démonstration n'envoie pas d'e-mail : pour me contacter, " +
      "écrivez-moi directement à ajmichaima83@gmail.com.)";
    form.reset();  // vide tous les champs
  } else {
    formMessage.className = "form-message error";
    formMessage.textContent = "Le formulaire contient des erreurs. Corrigez les champs indiqués.";
  }
});
