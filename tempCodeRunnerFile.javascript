function promisifiedversion(ms){
    return new Promise((resolve) => {setTimeout(resolve, ms) });
}

promisifiedversion(1000).then(function (){
    console.log("Called after 1 second");
    return promisifiedversion(2000);
}).then(function (){
    console.log("Called after 2 seconds");
    return promisifiedversion(5000);
}).then(function (){
    console.log("Called after 5 seconds");
});