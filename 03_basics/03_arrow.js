// //this -- to refer current context we use this
// const user = {
//     username: "harsh",
//     price: 999,

//     welcomeMessage: function() {
//         console.log(`${this.username} , welcome to website`);   //harsh , welcome to website
//         console.log(this);
//         // {
//         //     username: 'harsh',
//         //     price: 999,
//         //     welcomeMessage: [Function: welcomeMessage]
//         // }
//     }

// }

// //user.username = "sam"
// //user.welcomeMessage()         //sam , welcome to website
//                                 //{
//                                 //  username: 'sam',
//                                 //  price: 999,
//                                 //  welcomeMessage: [Function: welcomeMessage]
//                                 //}


// console.log(this);          
// //{} , current context is empty because we are in node environment this is  an refering empty object
// // but running in inspect gives Window object

//-----------------------------------------------------SAMAJBAKI
// function chai(){
//     let username = "harsh"
//     console.log(this);
//     console.log(this.username);         //undefined
// }

// chai()
//-----------------------------------------------------

const chai = function () {
    let username = "harsh"
    console.log(username);         //undefined
}

chai()
////-----------------------------------------------------

// const chai =  () => {
//     let username = "harsh"
//     // console.log(this.username);         //undefined
//     console.log(this);                     //{}
// }
// chai()
////-----------------------------------------------------

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// NOTE : If return statement use then it is necessary to  have the currly brackets

//Implicit Return 
// const addTwo = (num1, num2) =>  num1 + num2

// const addTwo = (num1, num2) => ( num1 + num2 )

// const addTwo = (num1, num2) => ({username: "harsh"})


// console.log(addTwo(3, 4))               //{ username: 'harsh' }
//-----------------------------------------------------

// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()