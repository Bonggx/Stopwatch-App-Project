// Select display and buttons
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsContainer = document.getElementById("laps");
const themeToggle = document.getElementById("theme-toggle");

let hours = 0,
  minutes = 0,
  seconds = 0,
  milliseconds = 0;
let timer = null;

// Update display text with leading zeros and proper formatting
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 100 ? "0" + (milliseconds / 10) : milliseconds / 10;
  display.textContent = `${h}:${m}:${s}:${ms}`;
}

// Stopwatch core logic - increments milliseconds and rolls over time
function stopwatch() {
  milliseconds += 10;
  if (milliseconds === 1000) {
    milliseconds = 0;
    seconds++;
  }
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  updateDisplay();
}

// Start button
startBtn.addEventListener("click", () => {
  if (timer !== null) return; // Prevent multiple intervals
  timer = setInterval(stopwatch, 10);
});

// Stop button
stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
});

// Reset button
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  hours = 0;
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  updateDisplay();
  lapsContainer.innerHTML = ""; // clear laps
});

// Lap button
lapBtn.addEventListener("click", () => {
  if (timer !== null) {
    const lapTime = display.textContent;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapsContainer.children.length + 1}: ${lapTime}`;
    lapsContainer.appendChild(li);
  }
});

// Theme toggle button
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "Light Mode"
    : "Dark Mode";
});