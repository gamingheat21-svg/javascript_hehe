// performance improvement 
// measure how to test code perfromance 
// efficient code 

// code1 

// const t1 = performance.now();
// let d = document.getElementById("wrapper");
// d.style.cssText = "background-color : blue ; height :1000rem   ";
// for( let i = 0 ; i < 100 ; i++ ){
//     let para = document.createElement("p");
//     para.innerHTML = "hello";

//     d.insertAdjacentElement("afterbegin" , para);

// }
// const t2 = performance.now();

// console.log("time for code 1 " + (t2 - t1) );
// js standard way how much time is taking to run performance.now() method  using timestamp


// reflow and repaid

// window reflow calculating the position / dimesions of element 
// size + position of elements  like i wan to add the new element in the document so the brwoser
// is figuring the size and which element to shift and how much it will take place so this need more time
// parent , child , entire page  calcualted karna padta ha ye chize 

// where as repaint is just chageing the style appenace chnge ho rhui  ha 
// but there is property where display : none come in repaint + reflow 
// repaint is faster 
// and to make it faster it should had less reflow and less repaint and to show the element it take repaint

// DocumentFragment document ke copy ha and light weight ha 
// addition of element no relflow + repaint


// best code 
const t1 = performance.now();

let fragment = document.createDocumentFragment();
for( let i = 100 ; i >= 0 ; i-- ){
    let para = document.createElement("p");
    para.innerText = "hello" + i ;
    fragment.appendChild(para); 
    // no reflow no reapint
}

let d = document.getElementById("wrapper"); //1 reflow + reapint 
d.appendChild(fragment); 
const t2 = performance.now(); 

console.log("time for code 1 " + (t2 - t1) );
