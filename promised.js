// promises in js object ha jo anscy code ki returning value or what is its state reject 
// or success or pending 

// async can return the value immediatly illisuion type thing return promsie that it return value in future 

// promise ek object ha jo ki async operation ko handle karna ka
// main resolve /fulfiiled
// reject phase 

// let firstpromise = new Promise( (resolve , reject ) => {

//     setTimeout(function(){
//         console.log("aryan pathania");
//     } , 5000);
//     resolve(1);
// });


// then catch promise is fullfilled then i want to do a task i use then
// failure hogya catch() which type of error is this 


// let promise1 = new Promise((resolve, reject ) => {
//     let success = true;
//     if(success){
//         resolve("promise done ");
//     }
//     else{
//         reject("promise not done");
//     }
// })

// promise1.then( (message)=>{
//     console.log("this is completly done ");
//     return "this is"; // promise chaining it is called 
// }).catch( (error)=> {
//     console.log(error);
// }).finally(() => {  //no data go in finnaly block
//     console.log( "i am finally block");
// });

// let promise1 = new Promise( ( resolve , reject) => {
//         setTimeout(resolve , "first " , 1000);
// })
// let promise2= new Promise( ( resolve , reject) => {
//         setTimeout(resolve , "second " , 3000);
// })
// console.log("start");
// let promise3 = new Promise( ( resolve , reject) => {
//         setTimeout(resolve , "third" , 4000);
// })
// console.log("end");
// // if all promise is resolve when all promise are resolve if one is rejected then all failed 
// Promise.all([promise1 , promise2 , promise3]).then((values)=>{
//     console.log(values);
// })


// promises ha wo bas hame pta raha ha ki tera async code tha 
// setTimeout ke andar  callback queue ke andar ata ha dom event bhi  
// there is microtask queue where the mainly created by promises 

console.log("start");
let promise = new Promise((resolve , reject ) => {
    setTimeout( function(){
        for( let i = 0 ; i <= 5 ; i++ ){
            if(i === 5 ) reject(1);
            // console.log("printing the no " + i );
        }
    } , 7000);
} )
promise.then((message)=>{
    console.log("aryan pathania"+ message);
}).catch((error)=>{
    console.log(new Error("incomplete"));
})

console.log("end");         


// async function and fetch function 


// promise is used to store the value for the future and when we want that value we can used 
// the then () to access that 
