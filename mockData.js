// List
export const listofItems = ["apple", "banana", "orange"];
export const listofNumbersOne = [1, 2, 3, 4, 5];
export const listofNumbersTwo = [6, 7, 8, 9, 10];

// User data
export const userData1 = {
    firstname: "Bona",
    lastname: "Tamirat",
    sex: "Male"
};
export const userData2 = {
    firstname: "Bontu",
    lastname: "Garatu",
    sex: "Female"
};

// Order Mock Data
export const foodOrder1 = {
    name: "shiro",
    orderNumber: 123,
    date: "2024-06-01",
    hotel: "Abissinia",
    price: 20,
    currency: "ETB",
    userId: 12
};
export const foodOrder2 = {
    name: "Bayinet",
    orderNumber: 123,
    date: "2024-06-01",
    hotel: "Tayitu",
    price: 60,
    currency: "ETB",
    userId: 12
};
export const foodOrder3 = {
    name: "Tibs",
    orderNumber: 13,
    date: "",
    hotel: "Mr y",
    price: 40,
    currency: "ETB",
    userId: 13
};

export const post1 = {
    title: "Title of Post1",
    body: "Text Body1",
    createdAt: Date.UTC,
    userId: 12
};
export const post2 = {
    title: "Title of Post1",
    body: "Text Body1",
    createdAt: Date.UTC,
    userId: 12
};
export const post3 = {
    title: "Title of Post1",
    body: "Text Body1",
    createdAt: Date.UTC,
    userId: 13
};

export const notification1 = {
    title: "Notification Title1",
    body: "Notification Body1",
    Icon: "Icon",
    userId: 12
};
export const notification2 = {
    title: "Notification Title2",
    body: "Notification Body2",
    Icon: "Icon2",
    userId: 12
};
export const notification3 = {
    title: "Notification Title2",
    body: "Notification Body2",
    Icon: "Icon2",
    userId: 13
};

// Fixed arrays (use correct variable names)
export const orders = [foodOrder1, foodOrder2, foodOrder3];
export const users = [userData1, userData2];
export const posts = [post1, post2, post3];
export const notifications = [notification1, notification2, notification3];

// Fixed function
export function testObjectAndArray() {
    console.log("the list of items is : ", listofItems);
    console.log("the user data is : ", userData1);
    console.log("the orders are : ", orders);
}
