the main point to add in it like there is a async and await so there is like that we use async for mostly ascync function handling , so async return us a promise and await return us  a unwrap value from that promise like
you had requested a db connection or a fetch cammand it will return a promise in usually case so await just unwarp that value from promise and give it and if it is does not return a promise it automatiucally like give 
resolve value and async will later give you a promise


and leter to handle the promise from the async you could use the .then() like other promise or you could use the await for further use





// async function getdata(){
//     let a = 2;
//     setTimeout(()=>{
//         a = 2;
//         console.log("hello");
//     },2000);
//     return  a;
// }
{
    var a = "aryan";
}
console.log(a);

// let ab = getdata();
// console.log(ab);
// ab.then((m)=>{
//     console.log(m);
// })

// why what await 
// but before that fetch api what are they 

// fetch api help us to fetch resources from internet req from internet 
// using get , post delete , put

// async function data(){

//     // get request marni ha 
//     let response = await fetch('https://jsonplaceholder.typicode.com/posts'); // it is returing the json object 
//     let d = await response.json(); // async parse json
//     console.log( d );

// }
// data();



// url endpoint dakh liy   createkarna ek sync fucntion hogya  
// fetch()  am fetching the data but this is a networkcalling so it will take 
// the async await is like i want somthing but that things depend on other fucntion so i wait untill it result is not acquired then i use await
// process the data; sync;

// await is just a then in the async fucntion it get the value of fetch as fetch return the promise 
// relay race will not go further till it result is not there 

// fetch api another request use another option

// okay so to to do other things like post 
// 1 is to make a header what typ  of data to is sending to post 
// 2 url at what point to add 
// 3 fetch the url and add it to it 

// const h = new Headers();
// h.append("Content-Type" , "application/json");

// const url = "https://dummyjson.com/posts/add ";
// let obj = {
//     title : "i am aryan pathania",
//     userId : 5
// }

// const r = new Request(url , {method : "POST" , headers : h , body : JSON.stringify(obj)})

// async function postdata(){

//     let response = await fetch(r);
//     let d = await response.json();
//     console.log("here i input my  data ", d);
// }

// async function getdata(){

//     const response = await fetch("https://dummyjson.com/posts/user/5");
//     const data = await response.json();
//     console.log( "here is my data " , data);

// }


// async function data(){
//     await postdata();
//     await getdata();
    
// }
// data();


// api key  put update method me put like and then there is (patch) partailly updated juts
//  write the things that  you wanna change 

// delete me bas url endpoint me likh dena kya delete karna ha bas it will delete it 
