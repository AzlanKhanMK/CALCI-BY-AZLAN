const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let resetDisplay = false;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (!isNaN(value) || value === ".") {
      if (display.textContent === "0" || resetDisplay) {
        display.textContent = value;
        resetDisplay = false;
      } else {
        display.textContent += value;
      }
      currentInput = display.textContent;
    } 
    else if (value === "C" || value === "CE") {
      display.textContent = "0";
      currentInput = "";
    } 
    else if (value === "=") {
      try {
        display.textContent = eval(currentInput);
        currentInput = display.textContent;
      } catch {
        display.textContent = "Error";
        currentInput = "";
      }
    } 
    else if (value === "√") {
      display.textContent = Math.sqrt(parseFloat(display.textContent));
      currentInput = display.textContent;
    } 
    else if (value === "%") {
      display.textContent = parseFloat(display.textContent) / 100;
      currentInput = display.textContent;
    } 
    else { // Operators + - * /
      display.textContent += value;
      currentInput = display.textContent;
      resetDisplay = false;
    }
  });
});