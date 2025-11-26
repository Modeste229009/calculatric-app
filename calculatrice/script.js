const screen = document.getElementById("screen");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let lastResult = "";

function updateScreen(value) {
  screen.textContent = value || "0";
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "AC") {
      currentInput = "";
      updateScreen("0");
    } else if (value === "DEL") {
      currentInput = currentInput.slice(0, -1);
      updateScreen(currentInput || lastResult || "0");
    } else if (value === "=") {
      try {
        if (currentInput) {
          lastResult = eval(currentInput).toString();
          updateScreen(lastResult);
          currentInput = "";
        }
      } catch {
        updateScreen("Erreur");
        currentInput = "";
      }
    } else {
      // Si un résultat précédent existe et qu'on tape une autre touche
      if (lastResult && currentInput === "") {
        currentInput = value;
      } else {
        currentInput += value;
      }
      updateScreen(currentInput);
    }
  });
});

// Support clavier
document.addEventListener("keydown", (e) => {
  const keys = "0123456789/*-+.";
  if (keys.includes(e.key)) {
    if (lastResult && currentInput === "") currentInput = e.key;
    else currentInput += e.key;
    updateScreen(currentInput);
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    updateScreen(currentInput || lastResult || "0");
  } else if (e.key === "Enter") {
    try {
      if (currentInput) {
        lastResult = eval(currentInput).toString();
        updateScreen(lastResult);
        currentInput = "";
      }
    } catch {
      updateScreen("Erreur");
      currentInput = "";
    }
  } else if (e.key.toLowerCase() === "c") {
    currentInput = "";
    updateScreen("0");
  }
});
