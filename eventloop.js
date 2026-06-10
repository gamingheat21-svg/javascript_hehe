// synronchus code  a code that execute at same time  kinka result mujhe use wakt mil jaye
// console.log("aryan pathania");
// console.log("asmit katoch");

// async code jo same time pe execute nahi hota ha 

// setTimeout( function , duration ) itna duration ke baad use run kar dena 
// let greet = () => {
//     console.log("hello world my name is aryan pathania ");
// }

// // setTimeout(greet , 5000); // guraantee nahi ha no if system is free  main thread se alg run katrta ha taki wo block na ho

// // blocking 
// console.log("start");
// setTimeout(greet , 1000);   //but that function it call now can take time to execute so this can lead to js to stop working and focus on that 
// console.log("end");


// okay so sync will complete that particular function or task and give it result immediatly but it does block the rest to Performe 
// where as in async it will say okay no need to execute it can execute but result is not promise immediatly
// where as it doesnot block anything ahead like setimeout / steinterval , eventlistener 
// they are there and when they are asked then the only run that time they donot ask like
//  you had to click me first then i will execute


// event loop 
console.log("aryan pathania ");
document.addEventListener('click' , function(){
    console.log("aryan pathania");
})
console.log("this end here ");

// so here call stack ke andar phele aryan pathania this got execute then 
// then async addEvenand now it execute after clicking then it go in callback
//  queue when call stck is empty and then it show result (it send the function to the call stack which would be running ).


