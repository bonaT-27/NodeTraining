// // import * as mathLab from "./mathfunc.js"; //ES6 way of importing all the functions. import {listofItems,userData} from './mockData.js' //Importing mock data
// //import {DIVIDE_BY_TWO} from './constant.js'; //Importing constants
// console.log("This is node training");
// console.log("this is module 1")
// // const result = mathLab.add(12,12);
// // console.log("The Sum is : " , result);
// // console.log("The Sub is : ", mathLab.subtract(12,6) );
// // console.log("The Mul is : ", mathLab.multiply(12,6) );
// // console.log("The Div is : ", mathLab.divide(12,6) );
// // console.log("The Rem is : ", mathLab.rem(12,5) );

// // console.log("the constants is : ", DIVIDE_BY_TWO);
// // console.log("the list of items is : ", listofItems);
// // console.log("the user data is : ", userData);
// // Testing the arrow functions
// //import {testArrowFunctions} from './arrowfunction.js';
// //testArrowFunctions(); //calling the test function to test the arrow functions.

//Distractiuring 
// import { testDestructureingArrays } from "./distractureingArrays.js";
// // //Test Distracturing 
//  testDestructureingArrays();
 //Distracturing Objects
//  import {testDistractiringObj} from "./distractureingObj.js";

//     testDistractiringObj();
// import { testRestOpArrays} from "./restOpArray.js";    
// testRestOpArrays();
// import { testRestOpObjs } from "./restOpObj.js";
// testRestOpObjs();
// import { testSpreadOpArrays } from "./spreadOp.js";
// testSpreadOpArrays();
// import { testSumOfNumbers } from "./spreadSummation.js";
// testSumOfNumbers();
///ASYNC
import { processUser, loadDashboard  } from './async/userOrderAsync.js'
//Call the functions 
const userId = 12;
await processUser(userId);
await loadDashboard(userId)
