// ---------- Grab things from the page ----------
const nutrients = document.querySelectorAll(".nutrient");
const dropSpots = document.querySelectorAll(".zone, .tray");
const tray = document.querySelector(".tray");
const submitBtn = document.getElementById("submit");
const tryAgainBtn = document.getElementById("try-again");
const results = document.getElementById("results");
const scoreText = document.getElementById("score");
const feedbackList = document.getElementById("feedback");

// ---------- Explanations shown for wrong answers ----------
const explanations = {
  "sucrose": "Plants make sugar by photosynthesis, but fungi can't. Plants send sugar down to the fungi as payment for their help.",
  "fatty-acid": "Many mycorrhizal fungi can't make their own fatty acids, so the plant supplies them.",
  "water": "Fungal threads (hyphae) are much thinner than roots. They reach water in tiny soil gaps and pass it to the plant.",
  "phosphate": "Phosphate barely moves through soil. The fungal network reaches far past the roots and delivers it to the plant.",
  "ammonium": "Fungi absorb nitrogen, like ammonium, from the soil and pass it to the plant to build proteins and chlorophyll.",
  "amino-acid": "Fungi can take up amino acids from the soil as a source of nitrogen and pass that nitrogen on to the plant.",
  "metals": "Fungi also gather trace metals like zinc, iron and copper and deliver them to the plant."
};

// ---------- Drag and drop ----------
nutrients.forEach(function (nutrient) {
  nutrient.addEventListener("dragstart", function (event) {
    event.dataTransfer.setData("text/plain", nutrient.id);
  });
});

dropSpots.forEach(function (spot) {
  spot.addEventListener("dragover", function (event) {
    event.preventDefault();
    spot.classList.add("hover");
  });
  spot.addEventListener("dragleave", function () {
    spot.classList.remove("hover");
  });
  spot.addEventListener("drop", function (event) {
    event.preventDefault();
    spot.classList.remove("hover");
    const id = event.dataTransfer.getData("text/plain");
    spot.appendChild(document.getElementById(id));
  });
});

// ---------- Submit: check every answer ----------
submitBtn.addEventListener("click", function () {
  let correct = 0;
  feedbackList.innerHTML = "";

  nutrients.forEach(function (nutrient) {
    const placedIn = nutrient.parentElement.id;   // "plants", "fungi", or "" if still in the tray
    const answer = nutrient.dataset.answer;
    nutrient.classList.remove("right", "wrong");

    if (placedIn === answer) {
      correct++;
      nutrient.classList.add("right");
    } else {
      nutrient.classList.add("wrong");
      const item = document.createElement("li");
      const note = placedIn === "" ? " (not placed)" : "";
      item.innerHTML = "<strong>" + nutrient.alt + note + " → goes to the " + answer + ".</strong> " + explanations[nutrient.id];
      feedbackList.appendChild(item);
    }
  });

  const total = nutrients.length;
  const percent = Math.round((correct / total) * 100);
  scoreText.textContent = "Score: " + correct + " / " + total + " (" + percent + "%)";

  if (correct === total) {
    feedbackList.innerHTML = "<li>🎉 Perfect! Plants pay the fungi in sugars and fats, and the fungi pay back in water and minerals. Both sides win!</li>";
    launchConfetti();
  }

  results.classList.remove("hidden");
});

// ---------- Try again: send everything back to the tray ----------
tryAgainBtn.addEventListener("click", function () {
  nutrients.forEach(function (nutrient) {
    nutrient.classList.remove("right", "wrong");
    tray.appendChild(nutrient);
  });
  results.classList.add("hidden");
});

// ---------- Plant + mushroom confetti ----------
function launchConfetti() {
  const emojis = ["🌱", "🍄", "🌿", "🌳", "🍃"];

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.fontSize = 20 + Math.random() * 24 + "px";
    piece.style.animationDuration = 2 + Math.random() * 3 + "s";
    piece.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.appendChild(piece);

    // clean up after it falls
    setTimeout(function () { piece.remove(); }, 7000);
  }
}