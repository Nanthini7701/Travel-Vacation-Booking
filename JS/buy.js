const paymentHeader = document.getElementById("paymentHeader");
const paymentOptions = document.getElementById("paymentOptions");
const cardForm = document.getElementById("cardForm");
const successBox = document.getElementById("successBox");
const proceedBtn = document.getElementById("proceedBtn");

paymentHeader.addEventListener("click", () => {
  paymentOptions.style.display =
    paymentOptions.style.display === "block" ? "none" : "block";
});

document.querySelectorAll(".option").forEach((opt) => {
  opt.addEventListener("click", () => {
    paymentOptions.style.display = "none";
    if (opt.dataset.method === "credit") {
      cardForm.style.display = "block";
    }
  });
});

proceedBtn.addEventListener("click", () => {
  cardForm.style.display = "none";
  successBox.style.display = "block";
});
