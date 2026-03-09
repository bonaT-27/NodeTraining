// Arrow funcitons
const addArrowFun =(a,b)=> a + b;
const subtractArrowFun =(a,b)=> a - b;
const multiplyArrowFun =(a,b)=> a * b;
const divideArrowFun =(a,b)=>{
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
const remArrowFun =(a,b)=>{
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a % b;
}
// Test this functions
export function testArrowFunctions(){
    console.log("The Sum is : " , addArrowFun(12,12));
    console.log("The Sub is : ", subtractArrowFun(12,6) );
    console.log("The Mul is : ", multiplyArrowFun(12,6) );
    console.log("The Div is : ", divideArrowFun(12,6) );
    console.log("The Rem is : ", remArrowFun(12,5) );
}
