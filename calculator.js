const display = document.querySelector(".display");
const keypad = document.querySelector(".keypad");
const clearButton = document.querySelector(".clear"); 

let currentInput = "";
let firstNumber = null; 
let operation = "";

keypad.addEventListener("click", (event)=> {
    const button = event.target.closest("button");
    if (!button) return; 

    const key = button.textContent.trim();

    if (["+", "-", "×", "÷"]. includes(key)) {
        if (currentInput === "") return;

        firstNumber = Number(currentInput);
        operation = key;
        currentInput = "";
        return;
    }
    
    if (key === "=") {
        if (firstNumber === null || currentInput === "") return;

        const secondNumber = Number(currentInput);
        let result;

        if (operation === "+") {
            result = firstNumber + secondNumber;
        } else if (operation === "-" || operation === "-"){
            result = firstNumber - secondNumber;
        } else if (operation === "×"){
            result = firstNumber * secondNumber;
        } else if (operation === "÷"){
            result = secondNumber === 0 ? "ERR" : firstNumber / secondNumber; 
        }

        display.textContent = result; 
        currentInput = result === "ERR" ? "" : String(result);
        firstNumber = null; 
        operation = "";
        return;
    }

    if (key === ".") {
        if (currentInput.includes(".")) return;
        currentInput = (currentInput || "0") + ".";
    }else if (/^[0-9]$/.test(key)) {
        currentInput= currentInput === "0" ? key : currentInput + key;
    }else {
        return;
    }
    display.textContent = currentInput;
});


const doneButton = document.querySelector(".done");

function resetCalculator() {
    currentInput = "";
    firstNumber = null;
    operation = "";
}

clearButton.addEventListener("click", () => {
    resetCalculator();
    display.textContent = "0";
});

doneButton.addEventListener("click", () => {
    resetCalculator();
    display.innerHTML = '<span class="welcome-title">GRL MATH!</span>'; 
})