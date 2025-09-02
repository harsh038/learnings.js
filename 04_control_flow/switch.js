// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }
//key == want to check every time

//----------------------------------------------------------------
// const month = "march"

// switch (month) {
//     case "jan":
//         console.log("January");
//         break;
//     case "feb":
//         console.log("feb");
//         break;
//     case "march":
//         console.log("march");               //RIGHT
//         break;
//     case "april":
//         console.log("april");
//         break;

//     default:
//         console.log("default case match");
//         break;
// }
// OUTPUT : 
// march
// ----------------------------------------------------------------
const monthly = "march"

switch (monthly) {
    case "jan":
        console.log("January");
    case "feb":
        console.log("feb");
    case "march":
        console.log("march");               //RIGHT
    case "april":
        console.log("april");

    default:
        console.log("default case match");
        
}

//OUTPUT : 
// march
// april
// default case match