// cloning the obj  obj are dynaminc becuse we can change property on run time
// let obj = {
//     age : 23 ,
//     wt : 68 ,
//     ht : 180
// }

// class human {
//     age = 80;

// }


// let obj2 = new human();
// obj2.color = "white";
// console.log(obj2);
// // console.log(obj);

// obj.color = "white";
// console.log(obj);


// obj cloning  
// let a = {
//     val : 12,
//     color : "black"
// }

// console.log(a);
// let b  = a ;
// console.log(b);
// b.color = "blue";
// b.ht = 34;
// console.log(b);

// console.log(a);

// becuase they refernce to same obj in heap memory 

// object can be cloned using three ways 
// spread operator (...)
let src = {

    age : 12,
    wt : 68 ,
    ht : 100 ,
    //  greet : (name) => {
    //     console.log("hello " , name );
    // }

}

// let dest = {...src};
// dest.age = 56;

// console.log(src.age);
// console.log(dest.age);


// // assign method  ek empty object me stpre kar de 
// src.ht = 123;
// console.log(dest);

// let src2 = {
//     value: 101 ,
//     name : "aryan",
//     // greet : (name) => {
//     //     console.log("hello " , name );
//     // }

// }

// let dest = Object.assign({} , src2 );
// console.log(dest.greet("aryan"));

// let dest = structuredClone(src);
// console.log(dest);
// console.log(dest);
// src.age = 1;
// console.log(src);


// let dest = {};
// for(let key in src){
//     let newKey = key;
//     let newValue = src[key];
//     // insert newkey and newValue in dest and create a clone
//     dest[newKey] = newValue;
// }

// console.log(dest);
// dest.greet("aryan");

// let dest ={};
// for(let i in src){
//     let k = i;
//     let v = src[i];
//     dest[k] = v;
// }

// console.log(dest);



// garbge collector memory that is no longer use that can be free that memory 
// memory leaks jo memory free honi chaiya thi jo free ho use 

// error handling in jn   
// type of error complile time & runtime error jj


let src4 = {
    age : 67,
    ht :89,
    grret : function(){

        console.log("hello");

    }
}
let dest3 = Object.assign({},src4);
console.log(dest3);
dest3.grret();