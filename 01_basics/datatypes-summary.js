
//how data store in memory or how data is accessed from memory 

//According to this there are generally two types
//----------------------------------------------------------------------------------------

//  Primitive

//  7 types : String, Number, Boolean, null, undefined, Symbol, BigInt
//Js is Dynamic Type Language below we dont gave type

const score = 100
const scoreValue = 100.3    //both come under Number Category
//--------------------------------------------
const isLoggedIn = false
const outsideTemp = null
//console.log(typeof outsideTemp);    //object
//--------------------------------------------
let userEmail;
//console.log(typeof userEmail);      //undefined
//--------------------------------------------

const id = Symbol('123')
const anotherId = Symbol('123')
//console.log(typeof id);             //symbol
//console.log(typeof anotherId);      //symbol
//--------------------------------------------

// console.log(id === anotherId);           //false

// const bigNumber = 3456543576654356754n

//------------------------------------------------------------------------------------------------

// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];      
//console.log(typeof heros);          //object
//--------------------------------------------

let myObj = {
    name: "harsh",
    age: 22,
}
//console.log(typeof myObj);          //object

//--------------------------------------------
const myFunction = function(){
    console.log("Hello world");
}
//console.log(typeof myFunction);     //function   

// https://262.ecma-international.org/5.1/#sec-11.4.3


//++++++++++++++++++++++++++++++++++++++++++++   MEMORY   ++++++++++++++++++++++++++++++++++++++++++++

//2 types of Memory
//Stack
//Heap

//Stack Memoy use in Primitive Datatype
//Heap Memoy use in Non-Primitive Datatype 

//In Stack get variable copy    
//In Heap get original value reference

//-------------------------STACK
let yt ="hst"
let yt2 = yt

yt2="Harsh"

//console.log(yt);      //hst
//console.log(yt2);     //Harsh

//-------------------------HEAP
let maroobject = {
    user : "Maro",
    sem : 7
}

let  taroobject=maroobject;
taroobject.user="Taro";

//console.log(maroobject.user)  //Taro
//console.log(taroobject.user)  //Taro