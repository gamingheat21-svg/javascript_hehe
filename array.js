// refernce type 
// three type  object function and arrays there size is not defined
// two type of memory stack and heap memory how they are stored 
// primitive dt are staored in stacck 
// object refernce type are store din hap memory but for pointing to that refernce we use stack memory 



// object ->  collection of key value pair

let obj = {
    // key value form me 
    name : "aryan",
    "full name" : "aryan pathania",
    age : 20 ,
    weight : 66,

     work : () => {
        console.log("hello world ");
    },

    greet : function(){
        return "hola amigo";
    }
}

class human{
    
}

// for-in mainly meant for object 

// for(let key in obj){
// console.log(key, obj[key]);
// }


// // for of loop arrays , string 

// let va = [10,20,30,40,50];
// for(let i of va ){
//     console.log(i);
// }

// let full_name = "aryan";
// for(let i of full_name){
//     console.log(i);
// }








// let spanish_word = obj.greet();
// console.log(spanish_word);


// shallow copy  no new object is formed
// let obj2  = obj;

// obj2.age = 90;

// console.log(obj.age);
// change occur in both if one is changed

// deep copy 
// cannot copy the function in cloning obj 
// let obj3 = structuredClone(obj);
// obj3.name = "asmit";
// console.log(obj.name );
// console.log(obj3.name);

// // spreader function 



// arrays in js
// []
// // arrays constructor
// let arr2 = new Array(1, 'love' , 56 );


// let arr = [1, 2,  3, 3, 4 ,5 ];
// // console.log(arr2);

// console.log(typeof(arr)); 


// how to access the array 
// console.log(arr2[2]);

// built in methods 
 
// push 
// Pop
// shift  remove firsst element 
// unshift add first left mpost element 
// slice   shallow copy of the part it 
// splice change the content of arrays indsert replace remove at any place 
// find 
// map 
// Filter 
// reduce 
// sort 
// indexof 
// find 


// arr2.push(68);
// arr2.pop();

// arr2.shift();
// arr2.unshift(1);


// arr2.push(10,10 ,20 );
// // last is excluded 
// console.log(arr2.slice(3,4 ));
// arr2.splice( 0, 0 , "love");

// arr2.splice(1 , 0 , "you"); 






// map  filter reduce  

// map basically arr ke element ko le ke une changes kar ke dega 
let value = new Array(1);
value.push(5 , 3 , 9  , 2 ,4 );


// value.sort();
// console.log(value); 

// let ans = value.map((number) => {
//    return number;
// })

// console.log(ans);


// filter 
// we can filter on some condtion 

// let cv = value.filter((number) => {
//     if( number % 2 == 0 ){
//         return true;
//     }  
//     else{
//         return false;
//     }
// })
// console.log(cv);


// reduce 
// mathemnatically or complex method  set a value to a single output value 
// there is accumulator and there is current  if acc not intialised then tak 

// let arr = new Array(10 , 20 ,30 , 40, 50 );
// let ans = arr.reduce((acc , curr ) =>{
//     return acc + curr;
// }, 0 );

// console.log(ans);

// let v = new Array(6,3,4,6);
// // v.sort((a,b) => {
// //     return b - a;
// // });
// console.log(v);

// console.log(v.indexOf(403));


// let aaa = v.find( (num) =>{
//  return num === 403;
// });
// console.log(aaa);

//  let ans = v.map( (num) => {
//     if(num % 2 == 0 ){
//         return num;
//     }
// } )

// console.log(ans);

// forEach loop

// array with function 
let arr = [10,20,30,40,50];
// function getsum(arr){
//     let sum = 0 ;
//     for(let i of arr){
//         sum += i;
//     }
// return sum;
// }


let getsum = (arr ) => {
    let sum = 0;
    arr.forEach((num) => {
        sum+= num;
    })
    return sum;
}


let ts = getsum(arr);
console.log(ts);