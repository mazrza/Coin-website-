let selectedPrice = 0;
let selectedCoins = 0;

const cards = document.querySelectorAll(".card");
const totalAmount = document.getElementById("totalAmount");
const payBtn = document.getElementById("payBtn");

const paymentModal = document.getElementById("paymentModal");
const paymentStatus = document.getElementById("paymentStatus");

// Coin balance UI
let coinBalance = 0;
const balanceElement = document.querySelector(".profile p");

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");

    selectedPrice = parseFloat(card.dataset.price);
    selectedCoins = parseInt(card.dataset.coins);

    totalAmount.textContent = selectedPrice.toFixed(2);
  });
});

// Handle Payment Simulation
payBtn.addEventListener("click", () => {
  if (selectedPrice === 0) {
    alert("Please select a coin package!");
    return;
  }

  paymentModal.style.display = "flex";
  paymentStatus.textContent = "Processing...";

  setTimeout(() => {
    paymentStatus.textContent = "Payment Successful!";

    // Add coins to balance
    coinBalance += selectedCoins;
    balanceElement.textContent = coinBalance + " coins";

    setTimeout(() => {
      paymentModal.style.display = "none";
      alert("Coins added to your account!");
    }, 1000);

  }, 2000);
});
