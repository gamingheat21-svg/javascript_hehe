// // events 
// what is an event 
// how to respond to it 
// what type of data is stored in it
// lifecycle 
// stop 

// events is just  any input interation done by user 
// for example if use go on page so if user click anything to write something or 
// click next or try to open a page it all event user interaction all are event after 
// user do anything user move it all consider event or system action like loading

// how to check what type of event does ypu document conatins just use the 
// monitorEvents(document); 
// \unmonitorEvents(document); stop the monitoring 
 

// event target 
// entity ji pe event ho raha ha use event target khate aur 
// event-listenier  
// uske baad kya action perform karega use event ke hone ke baad use event-Listener write down in event listner khate ha 


// element.addEventListener("type of event" , function->action perform hoga   ); 
// removeEventListener()

// performing eventlistener 

// let element = document.querySelector("button");
// function changetext(event){
//     console.log(event.type);
//     console.log(event.target);
//     element.innerText ="click me you dirty dog ";
//     // element.removeEventListener("dblclick" , changetext );
//     // element.addEventListener("click",normal);

// }
// function normal(){
//     element.innerText = "click me!!";
// }

// let universalele = document;
// event.target.nodename 

// // universalele.addEventListener("click" , normal);

// element.addEventListener("dblclick" , changetext );

// we should always pass the same refernce while removing the fucnction becuase 
// it will only remove the event it had no the one it donot had 
// element.addEventListener("click", function () {
//     console.log("Hi");
// });

// element.removeEventListener("click", function () {
//     console.log("Hi");
// });

// 👉 This will NOT work

// Why?

// These are two different function objects
// Even if code looks same, reference is differen


// phases of an event traverse karta ha 

// capturing phase ha ye jab tak ma apne target tak nahi pochta tak tak ma document se div dev se 
// p and p is my target and when i reach the at-taregt phase  and when i go back to the root 
// i go in buubling phase 

// addEventListener() act in bubbling phase use but to act it in capture value it use capture value
// just pass true with  eventtarget.eventListner('click' , function , true ) this will now act in cature phase 


// event object   jab koi event trigger hota ha to jo event trigger hota ha to function call karta ha 
// and hum use function me konsa event trigger hua ye dekh sakte haki sahi event trigger hua ha ye hume 
// event object ke trough pta chalta ha wo function me jata ha  
// so we can check like what type of event it is , at which element that event occur and another details 
// event.type 
// event.target 
// event.nodeName;

// default action 
// function def (event){
//     event.preventDefault();
//     element.innerText = "haha chutiya  banaya";


// }

// let element = document.querySelector("a");
// element.addEventListener('click' , def );

// avoiding to many eventlistenier 

// function el(event){

//     if(event.target.nodeName  ===  'SPAN' ){
//     alert("you had clicked a para" + event.target.innerText);
//     }
// }
// let element = document.querySelectorAll("p");

// for( let i = 0 ; i < element.length ; i++ ){
//     let p = element[i];
//     p.addEventListener('click' , el);
// }

// using multiple listener for all of this para so 
// div ke upar laga do 
// let mydiv = document.querySelector("#wrapper");
// mydiv.addEventListener('click' , el,true);



// domcontentloaded 
// isme event jo trigger hota ha when html is loaded and dom tree bam chuka ho 
// css important nahi ha loade to thik ha nahi fir bhi thik ha 
// if our scropt tag is at last then no need of this  if it is at head then we had to use this domcontentloading 
// if not used then kya hoga jab hum koi elemnt fetch but hamir html file laod hua ho to null de sakta ha 

// function el(){
    
//     alert("you had clicked a para" + document.body.textContent);
// }

// document.addEventListener('DOMContentLoaded' , el );

