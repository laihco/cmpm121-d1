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
let count = 0; // your currency
let volunteersOwned = 0; // number of volunteers owned
let volunteerCost = 15; // price for next volunteer
const VOLUNTEER_RATE = 2; // +2 clicks/sec per volunteer

const bigButton = document.getElementById("big-button")!;
const clickCount = document.getElementById("click-count")!;
const cpsEl = document.getElementById("cps")!;

const volunteerCostEl = document.getElementById("ballot-volunteer-cost")!;
const volunteerOwnedEl = document.getElementById("ballot-volunteer-owned")!;

// --- UI updater ---
function updateUI() {
  const cps = volunteersOwned * VOLUNTEER_RATE;

  clickCount.textContent = `Clicks: ${count}`;
  cpsEl.textContent = `Per second: ${cps}`;
  volunteerCostEl.textContent = String(volunteerCost);
  volunteerOwnedEl.textContent = String(volunteersOwned);

  buyVolunteer.disabled = count < volunteerCost;
}

// --- Manual click ---
bigButton.addEventListener("click", () => {
  count += 1;
  updateUI();
});

setInterval(() => {
  count += 1;

  const cps = volunteersOwned * VOLUNTEER_RATE;
  if (cps > 0) {
    count += cps;
  }

  updateUI();
}, 1000);

// Initial paint
updateUI();
