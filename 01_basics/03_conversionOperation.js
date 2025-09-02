let score = "Harsh"

// console.log(typeof score);            //string
// console.log(typeof(score));           //string

let valueInNumber = Number(score)
//console.log(typeof valueInNumber);    //number
//console.log(valueInNumber);           //NaN


//null          => NaN not a number
//undefiend     => NaN
// "33"         => 33
// "33abc"      => NaN   
//true          => 1 
//false         => 0

let isLoggedIn = " "

let booleanIsLoggedIn = Boolean(isLoggedIn)
// console.log(booleanIsLoggedIn);             //true

// 1        => true; 
//0         => false
// ""       => false 
// "harsh"  => true
// " "      => true 


let someNumber = 33
let stringNumber = String(someNumber)
// console.log(stringNumber);              =>33
// console.log(typeof stringNumber);       =>string

// *********************** Operations ***********************

let value = 3
let negValue = -value
// console.log(negValue);  => -3

// console.log(2+2);   
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);  //8
// console.log(2/3);      
// console.log(2%3);       

let str1 = "hello"
let str2 = " harsh"

let str3 = str1 + str2
//console.log(str3);      // hello harsh

// console.log("1" + 2);       //12
// console.log(1 + "2");       //12
// console.log("1" + 2 + 2);   //122
// console.log(1 + 2 + "2");   //32

// console.log( (3 + 4) * 5 % 3);  //better use paranthesis  for readability

// console.log(+true); //1
// console.log(true+); //error
// console.log(+"");   //0

let num1, num2, num3 

num1 = num2 = num3 = 2 + 2  //all value will be 4

let gameCounter = 100
// console.log(gameCounter++);       //100
// console.log(++gameCounter);       //102

// link to study
//https://www.youtube.com/watch?v=sscX432bMZo&t=1664s
//https://github.com/hiteshchoudhary/js-hindi-youtube/blob/main/01_basics/03_conversionOperation.js
//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment
// https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion