//import { foodOrder  } from "./mockData.js";
import { listofNumbersOne, listofNumbersTwo } from "./mockData.js";
// Obj rest
const listofNumber=[...listofNumbersOne, ...listofNumbersTwo];
///spread operator for objects
export function testSpreadOpArrays()
{
  console.log("Spread Operator for Arrays");
  console.log(listofNumber);
}

