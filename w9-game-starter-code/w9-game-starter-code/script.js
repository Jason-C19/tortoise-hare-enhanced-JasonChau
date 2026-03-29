let tortoiseWins = 0;
let hareWins = 0;

const tortoiseScore = document.getElementById("tortoiseScore");
const hareScore = document.getElementById("hareScore");
const message = document.getElementById("message");

function updateScoreboard() {
  tortoiseScore.textContent = "Tortoise: " + tortoiseWins + " wins";
  hareScore.textContent = "Hare: " + hareWins + " wins";
}

if (tortoisePosition >= 70 && harePosition >= 70) {
  message.textContent = "It's a tie!";
  clearInterval(raceInterval);
} else if (tortoisePosition >= 70) {
  tortoiseWins = tortoiseWins + 1;
  updateScoreboard();
  message.textContent = "Tortoise wins!";
  clearInterval(raceInterval);
} else if (harePosition >= 70) {
  hareWins = hareWins + 1;
  updateScoreboard();
  message.textContent = "Hare wins!";
  clearInterval(raceInterval);
}
