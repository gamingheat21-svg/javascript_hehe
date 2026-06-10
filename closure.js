// closure ek top level entity ha jo ek fucntion + usko required data ko sath
//  bundled kar deti ha 

// data can be suurounded , lexial scope  if the function
// if my fucntion is access the value that is not in it function and it is access them 
// thriugb outside then it is closure

// let name = " aryan";
// function outer() {
//     // let name = "aryan pathania";
//     function inner(){
//        console.log(name); 
//     }
//     return inner;

// }
// let innerr = outer();
// innerr();

// and it will access only the element that is near it like if there is name in it own b
// lock then it will access that only not go futhe u p to seravh it 

// so it will just save the data which it needed blind this is cioncept of closure 

// let name  = "aryan";
// function getname(){
//     console.log(name);
// }
// getname();

function hehe(){
let n = "aryan";
}

function name(){
    let n = "aryan pathania ";
    function getname(){
        console.log(n);
    }
    getname();
}
name();
// so the function will only make closure to the outer
//  function or where it is declared if it declared in document then a global scope
// can make closure with it if it is declared in function then it can make clousre with
//  the outer fucntion if elem or value exist if not then global var 

// no copy just refernce 