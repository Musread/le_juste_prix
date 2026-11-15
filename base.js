"use strict";

// ********************************************** DOM ELEMENTS **********************************************
const main = document.querySelector(".main");
const mysteryNumberElement = document.querySelector(".mystery-number__display");
const productName = document.querySelector(".product__name");
const productItemElement = document.querySelector(".product__item");
const productImageElement = document.querySelector(".product__image");
const productPriceElement = document.querySelector(".product__price");
const productNumberElement = document.querySelector(".product__number");
const feedbackArea = document.querySelector(".feedback");
const feedbackText = document.querySelector(".feedback__text");
const feedbackIcon = document.querySelector(".feedback__icon");
const input = document.querySelector(".game-input");
const livesElement = document.querySelector(".lives");
const heartIcon = document.querySelector(".heart-icon");
const bestScoreElement = document.querySelector(".best-score");
const checkButton = document.querySelector(".check");
const resetButton = document.querySelector(".reset");

// ********************************************** STATE VARIABLES **********************************************
let productPrice = 89;
let bestScore = 0;
let lives = getDefaultLives();
let gameFinished = false;
let alreadyWin = false;

const animations = ["shakeX", "headShake"];

// ********************************************** UTIL FUNCTIONS **********************************************
function init() {
  feedbackText.style.visibility = "hidden";
  feedbackIcon.style.visibility = "hidden";
  livesElement.textContent = lives;
  bestScoreElement.textContent = bestScore;
  input.value = "";
  productNumberElement.textContent = productPrice;
}

function reset() {
  productPriceElement.classList.add("invisible");
  productItemElement.classList.remove("nearly-transparent");
  feedbackText.style.visibility = "hidden";
  feedbackIcon.style.display = "block";
  feedbackIcon.style.visibility = "hidden";
  input.value = "";
  lives = getDefaultLives();
  livesElement.textContent = lives;
  main.classList.remove("bg-win", "bg-loose", "bg-champion");
  main.classList.add("bg-base");
  gameFinished = false;
}

function getDefaultLives() {
  return 15;
}

function gameOver() {
  gameFinished = true;
}

function enregistrerLaGagne() {
  alreadyWin = true;
}

// ********************************************** GAME **********************************************
function victory() {
  gameOver();
  if (lives > bestScore) {
    if (alreadyWin) {
      nouveauChampion();
    } else {
      premiereGagne();
      enregistrerLaGagne();
    }
  } else {
    gagne();
  }
}

function wrongAnwser() {
  if (parseInt(input.value) > productPrice) {
    plusPetit();
    if (lives === 0) {
      gameOver();
      perdu();
    }
  } else {
    plusGrand();
    if (lives === 0) {
      gameOver();
      perdu();
    }
  }
}

function game() {
  if (!gameFinished) {
    if (parseInt(input.value) != productPrice) {
      wrongAnwser();
    } else {
      victory();
    }
  }
}

init();
checkButton.addEventListener("click", game);
resetButton.addEventListener("click", reset);
