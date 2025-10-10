import "./style.css";

document.body.innerHTML = `
  <div class="hud">
    <p id="click-count">Clicks: 0</p>
    <p id="cps">Per second: 0</p>
  </div>

  <button id="big-button" class="big-button" aria-label="Click the ballot">
    <img src="/src/mail-in_ballot.png" class="icon" alt="Mail-in ballot" />
  </button>

  <section class="shop" aria-label="Shop">
    <h2 class="shop-title">Shop</h2>

    <div class="shop-item">
      <div class="shop-meta">
        <div class="shop-name">Auto-Clicker (Ballot Volunteer)</div>
        <div class="shop-desc">+1 clicks per second</div>
      </div>

      <button id="buy-Volunteer" class="buy" disabled>
        Buy for <span id="ballot-volunteer-cost">15</span>
      </button>

      <div class="owned">
        Owned: <span id="ballot-volunteer-owned">0</span>
      </div>
    </div>
  </section>
`;

// --- Game state ---
let count = 0;
let volunteersOwned = 0;
const volunteerCost = 15;
const VOLUNTEER_RATE = 1;
let autoStarted = false;

// --- DOM refs ---
const bigButton = document.getElementById("big-button")!;
const clickCount = document.getElementById("click-count")!;
const cpsEl = document.getElementById("cps")!;
const buyVolunteer = document.getElementById(
  "buy-Volunteer",
) as HTMLButtonElement;
const volunteerCostEl = document.getElementById("ballot-volunteer-cost")!;
const volunteerOwnedEl = document.getElementById("ballot-volunteer-owned")!;

// --- UI updater ---
function updateUI() {
  const cps = volunteersOwned * VOLUNTEER_RATE;

  clickCount.textContent = `Clicks: ${count.toFixed(2)}`;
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

// --- Buy one volunteer ---
buyVolunteer.addEventListener("click", () => {
  if (count >= volunteerCost) {
    count -= volunteerCost;
    volunteersOwned += 1;

    if (!autoStarted) {
      autoStarted = true;
    }
    updateUI();
  }
});

let lastTime = performance.now();

function tick(now: number) {
  const dtSec = (now - lastTime) / 1000;
  lastTime = now;

  if (autoStarted || volunteersOwned > 0) {
    const volunteerRate = volunteersOwned * VOLUNTEER_RATE;
    const totalRate = VOLUNTEER_RATE + volunteerRate;

    count += totalRate * dtSec;
  }

  updateUI();
  requestAnimationFrame(tick);
}

updateUI();
requestAnimationFrame(tick);
