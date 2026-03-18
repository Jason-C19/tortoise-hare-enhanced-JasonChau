let tortoiseWins = 0;
let hareWins = 0;

const tortoiseScore = document.getElementById("tortoiseScore");
const hareScore = document.getElementById("hareScore");
const message = document.getElementById("message");

function updateScoreboard() {
  tortoiseScore.textContent = "Tortoise: " + tortoiseWins + " wins";
  hareScore.textContent = "Hare: " + hareWins + " wins";
}
