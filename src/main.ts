import "./style.css";

document.body.innerHTML = `
  <button id="big-button" class="big-button">
    <img src="/src/mail-in_ballot.png" class="icon" alt="Mail-in ballot" />
  </button>
  <p id="click-count">Clicks: 0</p>
`;

// Counting logic
let count = 0;
const button = document.getElementById("big-button");
const counter = document.getElementById("click-count")!;

button?.addEventListener("click", () => {
  count++;
  counter.textContent = `Clicks: ${count}`;
  console.log("YOU CLICKED THE BUTTON :P", count);
});
//pee pee poo poo
