'use strict';
let currentScore = 0;
let scores = [0, 0];
let dice = document.querySelector('.dice');
dice.style.display = 'none';
let btnRoll = document.querySelector('.btn--roll');
let btnHold = document.querySelector('.btn--hold');
let btnNew = document.querySelector('.btn--new');
let playerFirst = document.querySelector('.player--0');
let playerSecond = document.querySelector('.player--1');
let currentFirst = document.getElementById('current--0');
let currentSecond = document.getElementById('current--1');
let scoreFirst = document.getElementById('score--0');
let scoreSecond = document.getElementById('score--1');

let activePlayer = 0;

btnRoll.addEventListener('click', () => {
  let diceNumber = Math.trunc(Math.random() * 6 + 1);
  dice.src = `dice-${diceNumber}.png`;
  dice.style.display = 'block';

  if (diceNumber !== 1) {
    currentScore += diceNumber;
    document.getElementById(`current--${activePlayer}`).textContent =
      currentScore;
  } else if (diceNumber === 1) {
    currentScore = 0;
    document.getElementById(`current--${activePlayer}`).textContent =
      currentScore;
    activePlayer = activePlayer === 0 ? 1 : 0;
    playerFirst.classList.toggle('player--active');
    playerSecond.classList.toggle('player--active');
  }
});

btnHold.addEventListener('click', () => {
  scores[activePlayer] += currentScore;
  document.getElementById(`score--${activePlayer}`).textContent =
    scores[activePlayer];
  currentScore = 0;
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  playerFirst.classList.toggle('player--active');
  playerSecond.classList.toggle('player--active');
});

btnNew.addEventListener('click', () => {
  currentScore = 0;
  scores = [0, 0];
  currentFirst.textContent = 0;
  currentSecond.textContent = 0;
  scoreFirst.textContent = 0;
  scoreSecond.textContent = 0;
  activePlayer = 0;
  dice.style.display = 'none';
  playerFirst.classList.add('player--active');
  playerSecond.classList.remove('player--active');
});
