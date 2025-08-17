const display = document.getElementById("display");
let currentInput = "";

function updateDisplay() {
  display.textContent = currentInput || "0";
}

function calculate() {
  try {
    currentInput = currentInput
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-");
    currentInput = eval(currentInput).toString();
  } catch {
    currentInput = "Error";
  }
  updateDisplay();
}

document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (btn.classList.contains("clear")) {
      currentInput = "";
    } else if (btn.classList.contains("backspace")) {
      currentInput = currentInput.slice(0, -1);
    } else if (btn.classList.contains("exit")) {
      alert("Exit button clicked! (window.close() works only if opened via JS)");
    } else if (btn.classList.contains("equal")) {
      calculate();
      return;
    } else {
      currentInput += value;
    }
    updateDisplay();
  });
});


document.addEventListener("keydown", (e) => {
  if (/[0-9.]/.test(e.key)) {
    currentInput += e.key;
  } else if (/[+\-*/]/.test(e.key)) {
    currentInput += e.key;
  } else if (e.key === "Enter") {
    calculate();
    return;
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
  } else if (e.key.toLowerCase() === "c") {
    currentInput = "";
  }
  updateDisplay();
});
