import * as mathLab from "./mathfunc.js"; //ES6 way of importing all the functions.
console.log("This is node training");
console.log("this is module 1")
const result = mathLab.add(12,12);
console.log("The Sum is : " , result);
console.log("The Sub is : ", mathLab.subtract(12,6) );
console.log("The Mul is : ", mathLab.multiply(12,6) );
console.log("The Div is : ", mathLab.divide(12,6) );
console.log("The Rem is : ", mathLab.rem(12,5) );

