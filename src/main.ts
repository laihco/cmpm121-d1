import "./style.css";

document.body.innerHTML = `
  <div class="hud">
    <p id="click-count">Clicks: 0</p>
    <p id="cps">Per second: 0</p>
  </div>

  <button id="big-button" class="big-button" aria-label="Click the ballot">
    <img src="/src/mail-in_ballot.png" class="icon" alt="Mail-in ballot" />
  </button>
`;

// --- Game state ---
let count = 0;
const volunteersOwned = 0;
const VOLUNTEER_RATE = 2;

const bigButton = document.getElementById("big-button") as
  | HTMLButtonElement
  | null;
const clickCount = document.getElementById("click-count") as
  | HTMLParagraphElement
  | null;
const cpsEl = document.getElementById("cps") as HTMLParagraphElement | null;

// --- UI updater ---
function updateUI() {
  const cps = volunteersOwned * VOLUNTEER_RATE;

  if (clickCount) clickCount.textContent = `Clicks: ${count}`;
  if (cpsEl) cpsEl.textContent = `Per second: ${cps}`;
}

// --- Manual click ---
if (bigButton) {
  bigButton.addEventListener("click", () => {
    count += 1;
    updateUI();
  });
}

// --- Automatic clicking (Step 3) ---
setInterval(() => {
  count += 1;

  const cps = volunteersOwned * VOLUNTEER_RATE;
  count += cps;

  updateUI();
}, 1000);

updateUI();
