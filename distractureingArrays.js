// import { listofItems } from './mockData.js';
// //Assign them to variables
// // const apple = listofItems[0];
// //  const banana = listofItems[1];
// //  const orange = listofItems[2];

// const [apple, banana, orange] = listofItems; //Destructuring the array to assign values to variables.
// export function testDestructureingArrays(){
//     console.log("Array Destructureing : ");
//     console.log(apple, banana, orange);
// }

import { listofItems } from "./mockData.js";

const [apple, banana, orange] = listofItems;

export function testDestructureingArrays(){
    console.log("Array Destructureing : ");
    console.log(apple, banana, orange);
}
