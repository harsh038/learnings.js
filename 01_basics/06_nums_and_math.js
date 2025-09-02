const score = 400
// console.log(score);                             //400

const balance = new Number(100)
// console.log(balance);                           //[Number: 100]
// console.log(typeof balance);                    //object
// console.log(balance.toFixed(2));                //100.00

// console.log(balance.toString());                    //100
// console.log(typeof balance);                        //object

//-------------------------------------------------------

const balance2 = Number(100)
// console.log(balance2);                             //100

console.log(balance2.toString()+200);                   //100200
// console.log(typeof balance2);                       //number

const otherNumber = 123.8966

// console.log(otherNumber.toPrecision(2));                //1.2e+2
// console.log(otherNumber.toPrecision(3));                //124
// console.log(otherNumber.toPrecision(4));                //123.9
// console.log(otherNumber.toPrecision(8));                //123.89660




const hundreds = 1000000000
// console.log(hundreds.toLocaleString('en-IN'));              //10,00,000
// console.log(hundreds.toLocaleString('en-US'));              //1,000,000

// +++++++++++++ Maths +++++++++++++++++++++++++++++

// console.log(Math);                               //Object [Math] {}
// console.log(Math.abs(-1));                       //convert -ve to +ve
// console.log(Math.round(4.4));                    //(from 4.1 to 4.4)=4 | (from  4.5 to 5)=5 
// console.log(Math.ceil(4.2));                     //5
// console.log(Math.floor(4.9));                    //4
// console.log(Math.min(4, 3, 6,345,1,345));        //1
// console.log(Math.max(4, 3, 6,8,4567876543));     //4567876543

// console.log(Math.random());
// console.log((Math.random()*10) + 1);
// console.log(Math.floor(Math.random()*10) + 1);

const min = 10
const max = 20

// console.log(Math.floor(Math.random() * (max - min + 1)) + min)