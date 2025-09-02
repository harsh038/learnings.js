//JS is Single Thraded
//JS Execution Context

//JS run code in  two phase 

// Global EC  | Function EC | Eval EC in moongose

// code --
//  Memory creation phase   -- variable mate jagya allocate thai execute nai


// Execution phase          -- 

//-----------------------------------------------------------------------------------

// // if

// const isUserloggedIn = true
// const temperature = "40"

// if ( temperature === 40 ){
//     console.log("less than 50");
// } else {
//     console.log("temperature is greater than 50");          //RIGHT
// }
//------------------------------------------
// if(2!="3"){
// console.log("Execute");         //RIGHT
// }
//// <, >, <=, >=, ==, !=, ===,  DONT KNOW !==
//------------------------------------------
// const score = 200

// if (score > 100) {
//     let power = "fly"
//     console.log(`User power: ${power}`);
// }

// // console.log(`User power: ${power}`);    THIS IS DON'T ALLOW IF USE VAR THEN ALLOW

//------------------------------------------
// const balance = 1000
// //Implicit Scope
// if (balance > 500) console.log("test"),console.log("test2");
//------------------------------------------
// const balance = 1000
// if (balance < 500) {
//     console.log("less than 500");
// } else if (balance < 750) {
//     console.log("less than 750");e
    
// } else if (balance < 900) {
//     console.log("less than 750");
    
// } else {
//     console.log("less than 1200");          //RIGHT

// }
//------------------------------------------

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3) {
    console.log("Allow to b5uy course");
}

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");                  //RIGHT
}