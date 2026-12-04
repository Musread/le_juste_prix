"use strict";

function plusGrand() {
  afficherMessage("Plus grand");
  couleurMessage("rouge");
  afficherIcone("fleche_rouge");
  animerMessage("milkshake");
  retraitVie();
}

function plusPetit() {
  afficherMessage("Plus petit");
  couleurMessage("bleue");
  afficherIcone("fleche_bleue");
  animerMessage("milkshake");
  retraitVie();
}

function gagne() {
  afficherMessage("GAGNÉ !");
  couleurMessage("blanc");
  afficherIcone("coupe");
  mettreProduitEnTransparence();
  couleurArrierePlan("vert");
  afficherPrix();
  meilleurScore();
}

function perdu() {
  afficherMessage("perdu");
  afficherIcone("tete_de_mort");
  couleurMessage("rouge_sombre");
  couleurArrierePlan("rouge");
  animerMessage("apparition_fantome");
  afficherPrix();
  mettreProduitEnTransparence();
}
