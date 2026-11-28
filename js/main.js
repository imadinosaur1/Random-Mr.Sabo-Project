const startScreen = document.querySelector("#start-screen");
const beginButton = document.querySelector("#begin-button");

let gameStarted = false;
let previousTime = performance.now();

beginButton.addEventListener("click", () => {
  gameStarted = true;
  previousTime = performance.now();
  startScreen.classList.add("is-hidden");
});