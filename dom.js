// window 
// window object global object 
// it is main obj  is create by browser

// dom document object model
// tags -> token -> node -> all node combine and make the dom 
// dom is a tree like structure 
// html 
// child head and body
// window is global object dom bom js core feature
// bom browser object model  the interaction with browser execopt without the html code


// html how to manipulatye the html 
// change the html code now 
// access karna ( tag , element  )  id  class tag name ke basic pe bhi

// element ko fetch karna ha
// document.getElementById() give you the fetch the element by it id name
// single object jiske id same ho 

// document.getElementsByClassName(): multiple obj give you element in array formed
//  Document.getelementbytagname() give element with thakt particular tag in array form 


// queryselector #for id, .c for class , ('p')
// document.querySelector(" #fpara"); it will give me the para 
// if i use the querySelector then it give me the only class that is at the top 

// $0 for returningthe element 
// can store in variable 

// update the element that exist 
// innerhtml  kis bhi tag or element ke andar ke html or text usko access kar sakte ha  get/set 
// outerhtml   pure element ko access karne ke kaam ata ha including the starting tag + innertag + text also    
// both are same work but there is diff 
// text-content it show all hidden text + the space and line break that is in html
// innertext where as it just show how a user is able to see what is showing in front of user


// add the element
// create element => document.createElement("tag what type of element you had to");
// .appendChild() se element ko append kar sakte ha heading last me add hoga 
// decide where to add 
// insertAdjacentHTML(); two things to provide position , htmlcontent just add it like a string
// insertAdjacentElement()  this will add the element in form of tag or like ypou wante 
// position beforebegin , afterbegin , beforend , afterend

// removal 
// removeChild();   
// parent , child that you wanna remove 

// how to fin the child from parent and parent from child 

// child from parent 
// parent ko store kiya hua ha 
// function hoga use parent.children get all the child , parent.firstElementChid and last  and in middle it would be parent.childer[index no]; 
// child se parent 
// Child.parentElement;

// and for the sibling it would be child.nextElementsbling 



// how to maniplualte the css
// css add remove update , manipulate 

// .style this help to  get and set the inline style of css of element only one simgle style coul be changed 
// we can get the all property of the inline style but only able to set one property in js
// .style.property you wanna change

// multiple things to handle
// .csstext multiple inline ko get + set 
// here it give you all the inline css + you can set multiple property at same time 
// self.Style.cssText = "";


// if you want to change the attribute 
// setAttribute( kya change karna ha (i ,class  ) , new name ) can set + update the attribute in element 
// se agar ma style add karu to wo pura hat jauga pura hata dega
// jo tag ke andar hota ha use attribute khate ha ar usko ap update kar sakte ho wiht thr help of set attribute


// classname and classlist
// classname ke through ma jo particular element hota ha uske classname ko get or set kar sakta ha
// Element.className = "for setting the classname "  we can overwrite it also

// classlist what is classlito st get multiple class and set them array wali form me add remove tooggle it contains 
// .add to add the classname
// .remove() 
// .toggle() if present then it will be removed or if not present it will add the classname
// .contains(class) 