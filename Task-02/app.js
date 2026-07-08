const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    let expression = display.value;

    if (expression === "") {
        return;
    }

    try {
        // Check each character using a loop
        for (let i = 0; i < expression.length; i++) {
            let ch = expression[i];

            // Allow digits and operators
            if (
                !(
                    (ch >= '0' && ch <= '9') ||
                    ch === '+' ||
                    ch === '-' ||
                    ch === '*' ||
                    ch === '/' ||
                    ch === '%' ||
                    ch === '.'
                )
            ) {
                throw "Invalid";
            }
        }

        // Perform calculation
        let result = eval(expression);

        // if-else statement
        if (result === undefined || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }

    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard support using event listener
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (
        (key >= '0' && key <= '9') ||
        key === '+' ||
        key === '-' ||
        key === '*' ||
        key === '/' ||
        key === '%' ||
        key === '.'
    ) {
        appendValue(key);
    }
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        deleteLast();
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});