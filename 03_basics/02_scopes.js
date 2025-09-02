
// var a=5;
// let b=45;
// const  c = 10;
// //global value available to local scope 

// if (true) {
//     var a = 10
//     console.log("INNER: a ", a);         //INNER: a  10

//     let b = 20
//     console.log("INNER: b ", b);         //INNER: b  20
//     

//     const c = 30
//     console.log("INNER: c ", c);         //INNER: c  30 
//     
// }
// console.log("OUTER: a ",a);            //OUTER: a  10
// console.log("OUTER: b ",b);            //OUTER: b  45
// console.log("OUTER: c ",c);            //OUTER: c  10
//-------------------------------------------------------------------------

// function one(){
//     const username = "harsh"
//      //call  na kare to andar jj na jaay
//     function two(){
//         // const website = "youtube"
//         console.log(username);                  //harsh
//     }
//     // console.log(website);                    //ERROR
//     two()
// }
// one()
//-------------------------------------------------------
if (true) {
    const username = "harsh"
    if (username === "harsh") {
        const website = " youtube"
         console.log(username + website);           //harsh youtube
    }
    // console.log(website);                        //block
}
// console.log(username);                           //block


// ++++++++++++++++++++++++++++ interesting ++++++++++++++++++++++++++++


// console.log(addone(5))              //6

// function addone(num){
//     return num + 1
// }
// //----
// // addTwo -- it is an Expression/function  | in JS Variable can hold anything ex.Json values/functions


// // console.log(addTwo(5)); ---- amm na halle valida
// const addTwo = function(num){
//     return num + 2
// }
// console.log(addTwo(5));             //7