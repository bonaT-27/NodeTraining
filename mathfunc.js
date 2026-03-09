import {} from './constant.js';  //Importing constants
import {} from './mockData.js';  //Importing mock data 
//Adding two numbers
export function add(a, b) {
    return a + b;
}

//Subtracting two numbers
export function subtract(a, b) {
    return a - b;
}

//Multiplying two numbers
export function multiply(a, b) {
    return a * b;
}

//Dividing two numbers
export function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
export function rem(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a % b;
}
export function testModuleExportAndFunctions(){
    console.log("The Sum is : " , add(12,12));
    console.log("The Sub is : ", subtract(12,6) );
    console.log("The Mul is : ", multiply(12,6) );
    console.log("The Div is : ", divide(12,6) );
    console.log("The Rem is : ", rem(12,5) );    
}


// //Exporting the functions for use in other files
// module.exports = {
//     add,
//     subtract,
//     multiply,
//     divide,
//     rem
// };