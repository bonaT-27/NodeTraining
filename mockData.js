//List
export const listofItems =["apple","banana","orange"];
export const listofNumbersOne =[1,2,3,4,5];
export const listofNumbersTwo =[6,7,8,9,10];


//user data
export const userData = {
    firstname :"Bona",
    lastname :"Tamirat",
    sex :"Male"
}
export const userData2 = {
    firstname :"Bontu",
    lastname :"Garatu",
    sex :"Female"
}

//Order Mock Data
export const foodOrder = {
    name :"shiro",
    orderNumber : 123,
    date : "2024-06-01",
    hotel :"Abissinia"
};
export const post1 = {
    title : "Title of Post1",
    body : "Text Body1",
    createdAt: Date.UTC
}
export const post2 = {
    title : "Title of Post1",
    body : "Text Body1",
    createdAt: Date.UTC
}

export const notfication1 ={
    title: "Notification Title1",
    body: "Notification Body1",
    Icon: "Icon"
} 
export const notfication2 ={
    title: "Notification Title2",
    body: "Notification Body2",
    Icon: "Icon2"
}

export const users =[userData, userData2];
export const posts =[post1, post2];
export const notifications = [notfication1,notfication2];
export function testObjectAndArray(){
    console.log("the list of items is : ", listofItems);
    console.log("the user data is : ", userData);
    console.log("the order data is : ", orderData);
}

