const adviceText = document.getElementById("advice-text");
const adviceNumber = document.getElementById("advice-number");
const diceBtn = document.getElementById("dice-btn");

async function getAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-cache",
    });
    const data = await response.json();

    adviceText.textContent = `"${data.slip.advice}"`;
    adviceNumber.textContent = data.slip.id;
  } catch (error) {
    adviceText.textContent = "Failed to load advice. Please try again.";
  }
}

diceBtn.addEventListener("click", getAdvice);

// Load advice on page load
getAdvice();
