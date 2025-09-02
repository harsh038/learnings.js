
//We can bring Copy of Function by calling it.

function sayMyName(){
    // console.log("H");
    // console.log("A");
    // console.log("R");
    // console.log("S");
    // console.log("H");
}

//// sayMyName -- reference ,() -- execute
sayMyName()

//----------------------------------------------------------------------------------
// function addTwoNumbers(number1, number2){   //parameters given

    // console.log(number1 + number2);
// }
// addTwoNumbers(3,3)       //3        //argument given 
// addTwoNumbers(3,"3")     //33
// addTwoNumbers(3,"a")     //3a
// addTwoNumbers(3,null)    //3
// addTwoNumbers(3,true)    //4
// addTwoNumbers(3,false)   //3

// const result = addTwoNumbers(3,3)
// console.log(result);                //6
// console.log(typeof result);         //undefined

//---------------------------------------------------------------------------

// function addTwoNumbers(number1, number2){

    //// let result = number1 + number2
    //// return result
    // return number1 + number2
// }

//// function return kar to TYPE avve bakiprint karavyu hoi 
////function ne ander ne baar variable ma nakhide to type UNDEFINED aave

// const resolt = addTwoNumbers(3, 5)

// console.log("Resolt : ", resolt);            //Resolt : 8
// console.log("resolt : " + typeof resolt);    //Resolt : number

//---------------------------------------------------------------------------

// function loginUserMessage(username="sam"){
//     if(!username){
//         console.log("PLease enter a username");
//         return
//     }
//     return `${username} just logged in`
// }
// console.log(loginUserMessage("harsh"))      //harsh just logged in
// console.log(loginUserMessage())             //sam just logged in
////If not given var value in parameters or any if else condition then
// console.log(loginUserMessage())             //undefiened just logged in      

//---------------------------------------------------------------------------
// function calculateCartPrice(val1, val2,...num1){       //rest operator comes from public
//     return val1,val2,num1                          //last variable only display
//         // return num1;
// }
// console.log(calculateCartPrice(400, 500, 2000))                //[ 2000 ]
// // console.log(calculateCartPrice(200, 400, 500, 2000))        //[ 500, 2000 ]

//---------------------------------------------------------------------------
// const user = {
//     username: "harsh",
//     prices: 199
// }

// function handleObject(anyobject){
//     console.log(`Username is ${anyobject.username} and price is ${anyobject.prices}`);
//     //   Username is harsh and price is 199
//     //// Username is sam and price is undefined
//     console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
//     //   Username is harsh and price is undefined
//     //// Username is sam and price is 399
// }

// handleObject(user)

// // handleObject({
// //     username: "sam",
// //     price: 399
// // })
//------------------------------------------------------------------------------
// const myNewArray = [200, 400, 100, 600]

// function returnSecondValue(getArray){
//     return getArray[1]
// }

// console.log(returnSecondValue(myNewArray));                 //400
// console.log(returnSecondValue([200, 400, 500, 1000]));      //400