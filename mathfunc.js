//Adding two numbers
function add(a, b) {
    return a + b;
}

//Subtracting two numbers
function subtract(a, b) {
    return a - b;
}

//Multiplying two numbers
function multiply(a, b) {
    return a * b;
}

//Dividing two numbers
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
function rem(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a % b;
}

//Exporting the functions for use in other files
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    rem
};