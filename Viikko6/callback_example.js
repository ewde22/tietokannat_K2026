setTimeout(doSomething,2000);

function doSomething(){
    console.log("Demonstrating the callbacks");
}
console.log("The application is started");

//anonymous
setTimeout(function() {
    console.log("Demonstrating the callbacks (anonymous)");
}, 2000);
console.log("The application is started");

//arrow
setTimeout(() => {
    console.log("Demonstrating the callbacks (arrow)");
}, 2000);
console.log("The application is started");