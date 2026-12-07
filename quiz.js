/* =====================================================
   QUIZ.JS — Quiz interactif (page quiz.html)

   Fonctionnement :
   1. Les questions sont rangées dans un tableau.
   2. Une boucle les affiche dans la page.
   3. Au clic sur « Valider », on compte les bonnes réponses
      et on affiche le score et la correction.
   ===================================================== */


// ----- 1. LES QUESTIONS -----
// Chaque question est un objet avec :
//   question : le texte de la question
//   choices  : les 4 réponses possibles
//   answer   : la position de la bonne réponse (0 = première, 1 = deuxième...)
// Remarque : "&lt;" et "&gt;" affichent les signes < et > dans la page,
//            "&nbsp;" est une espace insécable (le « ? » ne passe pas seul à la ligne).
const questions = [
  {
    question: "Que signifie le sigle HTML&nbsp;?",
    choices: ["HyperText Markup Language", "High Transfer Machine Language", "HyperTool Multi Language", "Home Text Modeling Language"],
    answer: 0
  },
  {
    question: "Quelle balise HTML5 contient les liens de navigation principaux&nbsp;?",
    choices: ["&lt;menu&gt;", "&lt;aside&gt;", "&lt;nav&gt;", "&lt;navigation&gt;"],
    answer: 2
  },
  {
    question: "Quelle propriété CSS change la couleur de fond d'un élément&nbsp;?",
    choices: ["color", "background-color", "bgcolor", "fill-color"],
    answer: 1
  },
  {
    question: "En CSS, quel sélecteur cible l'élément dont l'id est « titre »&nbsp;?",
    choices: [".titre", "titre", "*titre", "#titre"],
    answer: 3
  },
  {
    question: "Que signifie le sigle CSS&nbsp;?",
    choices: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Syntax"],
    answer: 1
  },
  {
    question: "Quelle valeur de display active la mise en page Flexbox&nbsp;?",
    choices: ["display: flex;", "display: block;", "display: inline;", "display: box;"],
    answer: 0
  },
  {
    question: "Quelle méthode JavaScript renvoie le premier élément correspondant à un sélecteur CSS&nbsp;?",
    choices: ["document.getElementsByClassName()", "document.querySelectorAll()", "document.querySelector()", "document.getElement()"],
    answer: 2
  },
  {
    question: "Quel mot-clé JavaScript déclare une variable qui ne peut pas être réaffectée&nbsp;?",
    choices: ["var", "let", "static", "const"],
    answer: 3
  },
  {
    question: "Quel protocole sécurise les échanges entre un navigateur et un site web&nbsp;?",
    choices: ["HTTPS", "HTTP", "FTP", "SMTP"],
    answer: 0
  },
  {
    question: "Quelle structure de données suit le principe « dernier entré, premier sorti »&nbsp;?",
    choices: ["La file", "La pile", "L'arbre", "Le graphe"],
    answer: 1
  },
  {
    question: "En SQL, quelle commande permet de lire les données d'une table&nbsp;?",
    choices: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    answer: 2
  },
  {
    question: "Quel langage de programmation utilise le framework Flutter&nbsp;?",
    choices: ["Kotlin", "Swift", "JavaScript", "Dart"],
    answer: 3
  }
];


// ----- 2. LES ÉLÉMENTS DE LA PAGE -----
const questionsBox = document.getElementById("quiz-questions");
const resultBox = document.getElementById("quiz-result");
const validateButton = document.getElementById("validate-button");
const restartButton = document.getElementById("restart-button");


// ----- 3. AFFICHER LES QUESTIONS -----
function showQuestions() {
  let html = "";

  // Boucle sur chaque question
  for (let i = 0; i < questions.length; i++) {
    html += '<div class="question" id="question-' + i + '">';
    html += "<h3>" + (i + 1) + ". " + questions[i].question + "</h3>";

    // Boucle sur chaque réponse possible : un bouton radio par réponse.
    // Toutes les réponses d'une question ont le même "name",
    // donc on ne peut en cocher qu'une seule.
    for (let j = 0; j < questions[i].choices.length; j++) {
      html += '<label class="choice">';
      html += '<input type="radio" name="question-' + i + '" value="' + j + '"> ';
      html += questions[i].choices[j];
      html += "</label>";
    }

    html += '<p class="correction"></p>';  // la correction s'affichera ici
    html += "</div>";
  }

  questionsBox.innerHTML = html;
}


// ----- 4. VALIDER LE QUIZ ET CALCULER LE SCORE -----
function validateQuiz() {

  // a) Vérifier que toutes les questions ont une réponse
  for (let i = 0; i < questions.length; i++) {
    const checked = document.querySelector('input[name="question-' + i + '"]:checked');

    if (checked === null) {
      resultBox.hidden = false;
      resultBox.className = "quiz-result error";
      resultBox.innerHTML = "<p>Vous n'avez pas répondu à la question " + (i + 1) + ". Répondez à toutes les questions avant de valider.</p>";
      resultBox.scrollIntoView({ behavior: "smooth" });
      return;  // on arrête la fonction ici
    }
  }

  // b) Corriger chaque question et compter les bonnes réponses
  let score = 0;

  for (let i = 0; i < questions.length; i++) {
    const checked = document.querySelector('input[name="question-' + i + '"]:checked');
    const userAnswer = Number(checked.value);          // la réponse choisie (un nombre)
    const goodAnswer = questions[i].answer;            // la bonne réponse

    const questionDiv = document.getElementById("question-" + i);
    const labels = questionDiv.querySelectorAll(".choice");

    // La bonne réponse est toujours colorée en vert
    labels[goodAnswer].classList.add("correct");

    if (userAnswer === goodAnswer) {
      score = score + 1;
    } else {
      // Mauvaise réponse : en rouge, et on écrit la bonne réponse
      labels[userAnswer].classList.add("wrong");
      questionDiv.querySelector(".correction").innerHTML = "Bonne réponse : " + questions[i].choices[goodAnswer];
    }
  }

  // c) On bloque les réponses : on ne peut plus les modifier
  const allInputs = document.querySelectorAll("#quiz-questions input");
  for (let i = 0; i < allInputs.length; i++) {
    allInputs[i].disabled = true;
  }

  // d) Afficher le score et un message selon le résultat
  const percent = Math.round((score / questions.length) * 100);
  let message = "";

  if (percent === 100) {
    message = "Parfait ! Toutes vos réponses sont correctes. 🌸";
  } else if (percent >= 70) {
    message = "Très bien ! Vous maîtrisez la plupart des notions.";
  } else if (percent >= 50) {
    message = "Pas mal ! Regardez la correction pour progresser.";
  } else {
    message = "Continuez à apprendre, la correction est juste en dessous.";
  }

  resultBox.hidden = false;
  resultBox.className = "quiz-result";
  resultBox.innerHTML =
    '<p class="score">' + score + " / " + questions.length + "</p>" +
    "<p>Soit " + percent + " % de bonnes réponses.</p>" +
    "<p>" + message + "</p>";

  // e) On remplace le bouton « Valider » par « Recommencer »
  validateButton.hidden = true;
  restartButton.hidden = false;

  resultBox.scrollIntoView({ behavior: "smooth" });
}


// ----- 5. RECOMMENCER LE QUIZ -----
function restartQuiz() {
  showQuestions();               // réaffiche les questions, sans réponse cochée
  resultBox.hidden = true;
  validateButton.hidden = false;
  restartButton.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}


// ----- 6. LANCEMENT -----
showQuestions();
validateButton.addEventListener("click", validateQuiz);
restartButton.addEventListener("click", restartQuiz);
