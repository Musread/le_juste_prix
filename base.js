"use strict";

// ********************************************** DOM ELEMENTS **********************************************
const main = document.querySelector(".main");
const mysteryNumberElement = document.querySelector(".mystery-number__display");
const productName = document.querySelector(".product__name");
const productItemElement = document.querySelector(".product__item");
const productNameElement = document.querySelector(".product__name");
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

// let item = items[Math.trunc(Math.random() * items.length)];
let item = {
  id: "sushi",
  name: "Sushi",
  img: "img/items/sushi.png",
  price: 3,
};
let bestScore = 0;
let lives = getDefaultLives();
let gameFinished = false;

const animations = ["shakeX", "headShake"];

// ********************************************** UTIL FUNCTIONS **********************************************
function assignItem(item) {
  productImageElement.src = item.img;
  productNumberElement.textContent = item.price;
  productNameElement.textContent = item.name;
}

function init() {
  assignItem(item);
  feedbackText.style.visibility = "hidden";
  feedbackIcon.style.visibility = "hidden";
  livesElement.textContent = lives;
  bestScoreElement.textContent = bestScore;
  input.value = "";
}

function reset() {
  item = items[Math.trunc(Math.random() * items.length)];
  assignItem(item);
  productPriceElement.classList.add("invisible");
  productItemElement.classList.remove("nearly-transparent");
  feedbackText.style.visibility = "hidden";
  feedbackIcon.style.display = "block";
  feedbackIcon.style.visibility = "hidden";
  input.value = "";
  lives = getDefaultLives();
  livesElement.textContent = lives;
  main.classList.remove("bg-win", "bg-loose");
  main.classList.add("bg-base");
  gameFinished = false;
}

function getDefaultLives() {
  return 15;
}

function gameOver() {
  gameFinished = true;
}

// ********************************************** GAME **********************************************
function victory() {
  gameOver();
  sequence_1(); // GAGNE
}

function wrongAnwser() {
  sequence_2();
  // si plus de vie, alors perdu
  if (lives === 0) {
    gameOver();
    sequence_5();
  } else {
    if (parseInt(input.value) > item.price) {
      sequence_3(); // c'est moins
    } else {
      sequence_4(); // c'est plus
    }
  }
}

function game() {
  if (!gameFinished) {
    if (parseInt(input.value) != item.price) {
      wrongAnwser();
    } else {
      victory();
    }
  }
}

init();
checkButton.addEventListener("click", game);
resetButton.addEventListener("click", reset);
