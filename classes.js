// classes in js 
// classes are blueprint to made an object 

class Human {
    // properties
    //  public 
    age  = 4 ; 
    // private 
    #wt ;
    ht = 180 ; 

    // constructor is a way to intialize the class properties   
        constructor(newage , newwt){
            this.age = newage;
            this.#wt = newwt
        }
    // behaviour
    #walking(){
        console.log("i am walking" + this.#wt);
        // here this keyword help to define that aceess the wt of this obj private inside class only
    }
    running(){
        console.log("i am running");
    }

    get accesswalking() {
        return this.#walking();
    }
    // getter and setter are used to access the private and modify the private value 
    get fetchWeight(){
        return this.#wt;
    }
    set modifywt(value){
        this.#wt = value;
    }
}

const obj = new Human(13 , 78);
console.log(obj.age);

// obj.walking();
let wt = obj.fetchWeight;
console.log(wt);

obj.modifywt = 83;
wt = obj.fetchWeight;
console.log(wt);

// obj.accesswalking;
// this keyword is use to point to curr obj 

// if i want to access the private part menubar of class outside class 
// getter and setter 




// default parameter 
// allow to use function with default value 

let sum = (a = 0 , b = a * 7 ) => {
    return a + b ;
}

console.log(sum(7 , 9));

let solve = (value = ["aryan " , "asmit "] ) => {
    console.log("hello value " + value );
}
solve(undefined);



function getAge(){
    return 190;
}
function utility(name = "unknown", age = getAge() ){

    console.log(name," ",age);

}
utility();


class human{
    age = 34;
    #wt = 68;
    ht = 114;

    name ;

    constructor(name = "aryan", age = "18" , ht = "156"){
        this.name = name ;
        this.age  = age ;
        this.ht = ht;

    }

    #greet(name = "aryan" ){
        console.log("hello " + name );

    }

    get accesstofunction(){
        return this.#greet();
    }
    get accesswt(){
        return this.#wt;
    }
    set modifyvalue(value){
        this.#wt = value;
    }



}

let obj = new human();
console.log(obj);
obj.accesstofunction;

obj.color = "white";
console.log(obj);

let obj2 = new human( "asmit" , 45 , 178);
console.log(obj2);
