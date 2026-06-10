// // hoisting shift the variable 

// // say("aryan");
// function say(fullname ){
//     console.log(fullname);
// }

// // var delclaration just take the declaration not the intializization
// // console.log(age);
// // var age = 25;  


// let name = "aryan";
// console.log(name );

let hello =  () =>  {
    console.log("hello world ");
}
function saygreet(hello , fullname ){
    hello();
    console.log(fullname);
    
}
saygreet(hello , "aryan");



function two(num){

    return num * num ;

}
function solve(number) {
    return two(number);
}
let no = solve(2);
console.log(no);
// function call stack 
// multiple function are there so the fucntion go and call lther function so it maintain a stack like which function was called first and then which functon it called and after that function conpletness where that go to which function

// why function are called first citizen 
// assign to variable 
// returning function 

