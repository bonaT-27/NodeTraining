import { userData } from "./mockData.js";

//Assigne them to vairable 
 const firstname = userData.firstname;
 const lastname = userData.lastname;
const sex = userData.sex;

// with distrcturing
//const { firstname ,lastname, sex } = userData;

export function testDistractiringObj()
{
  console.log("Object without Distracturing");
  console.log(firstname, lastname,sex);

}

