const timeout =100;
function callback(){
    console.log ("This is the callback function");  
    console.log("testing,,,,,");
}

//setTimeout
setTimeout(callback, timeout);
setTimeout(() => {
     console.log("This is arrow function with setimeout")
}, 0);

console.log("This is console , will it print first ?? ");