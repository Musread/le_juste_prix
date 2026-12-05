function sequence_1() {
  afficherMessage("GAGNÉ !");
  couleurMessage("blanc");
  afficherImage("coupe");
  mettreProduitEnTransparence();
  couleurArrierePlan("vert");
  afficherPrix();
  if (lives > bestScore) {
    meilleurScore();
  }
}
