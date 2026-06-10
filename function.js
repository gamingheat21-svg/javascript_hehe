// function is block of code that perform a code or process
// paramneter or no poarameter

// function definition
// function grreting() {
//     console.log("hello badww");
// }

// grreting()

// function printcounting()
// {
//     for( let i = 0 ; i < 50 ; i++ ){
//         console.log(i);
//     }
// }

// printcounting();


// parameter 
function printno(num){
    console.log(num);
}
let no = 90;
// argumnet
printno(no); 

// multiple parameter 
let no2 = 80;

function getavg( num1 , num2 ){
    console.log( (num1 + num2 ) / 2 );
}
getavg(no , no2) ;


// returning value functions 

function getsum( no1 , no2 , no3 ){

    return no1 + no2 + no3;

}
let no3 = 10;
let sum = getsum(no ,no2 , no3);
console.log(sum);


function getmyname( fn , ln ){
    // concat the two strings
    return fn + " " +  ln;
}


// it will get the datatype acc to the input that had been given
let fn = "aryan"
let ln = "pathania "
let name = getmyname(fn , ln);
console.log(name);

let multiplication = function (a,b){
    return a * b ;
}

let m = multiplication(5 ,6 );
console.log(m);


// arrow function 
let f = (a ,b ) => {
    return a + b ;
}


let a = 10 ;
let b = f(7,100);
console.log(a * b );


// callback functoin and returning function is still pending 