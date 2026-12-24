"use strict";

const scoreButton = document.querySelector("#score-button");
const decreaseButton = document.querySelector("#decrease-button");
const score = document.querySelector("#score");
const doubleCard = document.querySelector("#double-card");
const hoverZone = document.querySelector("#hover-zone");
const status = document.querySelector("#status");

let points = 0;

scoreButton.addEventListener("click", () => {
  points += 1;
  score.textContent = points;
  status.textContent = `Балл добавлен! Текущий счёт: ${points}.`;
});

decreaseButton.addEventListener("click", () => {
  if (points > 0) {
    points -= 1;
    score.textContent = points;
    status.textContent = `Балл уменьшен. Текущий счёт: ${points}.`;
  } else {
    status.textContent = "Счёт уже равен 0 — меньше сделать нельзя.";
  }
});

doubleCard.addEventListener("dblclick", () => {
  const isSelected = doubleCard.classList.toggle("is-selected");
  status.textContent = isSelected
    ? "Карточка выделена двойным щелчком."
    : "Выделение карточки снято.";
});


hoverZone.addEventListener("mouseenter", () => {
  hoverZone.classList.add("is-hovered");
  status.textContent = "Курсор внутри зоны наведения.";
});

hoverZone.addEventListener("mouseleave", () => {
  hoverZone.classList.remove("is-hovered");
  status.textContent = "Ожидание действия.";
});
