// Set her birthday here. Format: YYYY-MM-DD (24-hour local time).
// Example: "2027-05-14T00:00:00"
const birthdayDate = new Date("2027-01-01T00:00:00");

const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");

openLetter.addEventListener("click", () => {
  const isOpening = letter.classList.contains("hidden");
  letter.classList.toggle("hidden");
  openLetter.setAttribute("aria-expanded", String(isOpening));
  openLetter.querySelector("span:last-of-type")?.replaceChildren(
    document.createTextNode(isOpening ? "Close your letter" : "Open your letter")
  );
});

document.querySelectorAll(".answer").forEach((button) => {
  button.addEventListener("click", () => {

    // Remove highlight from all answers
    document.querySelectorAll(".answer").forEach((answer) => {
      answer.classList.remove("selected");
    });

    // Highlight the selected answer
    button.classList.add("selected");

    // Show the response below
    document.getElementById("quizResult").textContent =
      "Achaaaaaa....";
if (button.textContent.includes("Me by your side 🎁")) {
  quizResult.textContent = "Achaa, good good 😏❤️";
} else {
  quizResult.textContent = "Achaa ok😔 .";
}
  });
});


// Relationship rewind settings.
const relationshipStartDate = new Date(2025, 2, 3); // 3 March 2025 (month is zero-based)
const fightDaysCount = null; // Add the number of days you have argued/fought, or leave null for a dash.

function updateRelationshipDays() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(relationshipStartDate);
  start.setHours(0, 0, 0, 0);
  const elapsedDays = Math.floor((today - start) / 86400000);
  document.getElementById("togetherDays").textContent = String(Math.max(0, elapsedDays));
}

updateRelationshipDays();
const fightDaysElement = document.getElementById("fightDays");
if (fightDaysElement) {
  fightDaysElement.textContent = fightDaysCount === null ? "—" : String(fightDaysCount);
}

const dateLabel = document.getElementById("birthdayDateLabel");
const countdownMessage = document.getElementById("countdownMessage");
const dateIsValid = !Number.isNaN(birthdayDate.getTime());

if (dateIsValid) {
  dateLabel.textContent = birthdayDate.toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
} else {
  dateLabel.textContent = "Add her birthday in js/script.js";
  countdownMessage.textContent = "Set the date in the JavaScript file to start the countdown.";
}

function updateCountdown() {
  if (!dateIsValid) return;
  const now = new Date();
  let target = new Date(birthdayDate);

  // If this year's birthday has passed, count down to the next occurrence.
  if (target.getTime() < now.getTime()) {
    target = new Date(now.getFullYear() + 1, birthdayDate.getMonth(), birthdayDate.getDate(), 0, 0, 0);
    dateLabel.textContent = target.toLocaleDateString(undefined, {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  }

  const difference = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

  if (difference === 0) countdownMessage.textContent = "It's your magical day! Happy birthday! ✨";
}
updateCountdown();
setInterval(updateCountdown, 1000);
// Background music player
function toggleMusic() {
  const music = document.getElementById("bgMusic");
  const btn = document.getElementById("musicBtn");

  if (!music || !btn) return;

  if (music.paused) {
    music.play()
      .then(() => {
        btn.textContent = "⏸️ Pause Our Song";
      })
      .catch((error) => {
        console.error("Music playback error:", error);
        alert("Unable to play the song. Please check the audio file.");
      });
  } else {
    music.pause();
    btn.textContent = "🎵 Play Our Song";
  }
}