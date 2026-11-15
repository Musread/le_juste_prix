"use strict";
/* 

afficherMessage(message) : permet d'afficher le message du jeu

    Parametres :
    - message : correspond au texte que vous souhaitez afficher

couleurMessage(couleur) : applique une couleur au message du jeu

    Parametres :
      - icone : indique la couleur que vous voulez pour le message du jeu.
        valeurs acceptees : rouge, rouge_sombre, bleu, blanc

afficherIcone(icone) : fait appaaitre l'icone a cote du message du jeu

    Parametres :
    - icone : correspond au nom de l'icone que vous voulez afficher.
        valeurs acceptees : fleche_rouge, fleche_bleu, trophee, gameover

retraitVie() : retire 1 point de vie

afficherNombreMystere() : revele le nombre mystere a l'ecran

couleurArrierePlan(couleur) : change la couleur de fond de l'application

    Parametres :
        - couleur : correspond au nom de l'icone que vous voulez afficher.
            valeurs acceptees : rouge, vert, multicolore


meilleurScore(score) : permet d'indiquer le meilleur score dans la partie en bas a droite de l'application.

    Parametres :
        - score : correspond a un nombre

*/

function afficherMessage(message) {
  feedbackText.style.visibility = "visible";
  feedbackText.textContent = message;
}

function couleurMessage(couleur) {
  switch (couleur) {
    case "rouge":
      feedbackText.style.color = "#be3144";
      break;
    case "bleue":
      feedbackText.style.color = "#60c1e5";
      break;
    case "blanc":
      feedbackText.style.color = "#fefaf3";
      break;
    case "rouge_sombre":
      feedbackText.style.color = "#6c1a1a";
      break;
    default:
      console.log("Mauvaise couleur indiquee !");
  }
}

function afficherIcone(icone) {
  feedbackIcon.style.visibility = "visible";
  feedbackIcon.src = `img/${icone}.png`;
}

function retraitVie() {
  livesElement.textContent = --lives;
}

function effacerIcone() {
  feedbackIcon.style.display = "none";
}

function afficherPrix() {
  productNumberElement.textContent = productPrice;
  productPriceElement.classList.remove("invisible");
}

function mettreProduitEnTransparence() {
  productItemElement.classList.add("nearly-transparent");
}

function couleurArrierePlan(couleur) {
  switch (couleur) {
    case "vert":
      main.classList.remove("bg-base", "bg-loose", "bg-champion");
      main.classList.add("bg-win");
      break;
    case "rouge":
      main.classList.remove("bg-base", "bg-win", "bg-champion");
      main.classList.add("bg-loose");
      break;
    case "multicolore":
      main.classList.remove("bg-base", "bg-win", "bg-loose");
      main.classList.add("bg-champion");
      break;
    default:
      console.log("Mauvaise couleur indiquee !");
  }
}

function animerMessage(animation) {
  switch (animation) {
    case "milkshake":
      for (const el of animations) {
        feedbackArea.classList.remove("animate__animated", `animate__${el}`);
      }
      feedbackArea.offsetWidth;
      feedbackArea.classList.add("animate__animated", "animate__headShake");
      break;
    case "apparition_fantome":
      for (const el of animations) {
        feedbackArea.classList.remove("animate__animated", `animate__${el}`);
      }
      feedbackArea.offsetWidth;
      feedbackArea.classList.add("animate__animated", "animate__slideInUp");
      break;
    default:
      console.log("No animations found");
  }
}

function meilleurScore() {
  bestScore = lives;
  bestScoreElement.textContent = bestScore;
}
