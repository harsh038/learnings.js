const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const are = myNumers.map((a)=>{
//     return a+10
// })
// console.log(are);

// // [
// //     11, 12, 13, 14, 15,
// //     16, 17, 18, 19, 20
// // ]
//-----------------------------CANT ACESS 'are' BEFORE  IT IS DECLARED ------------

// const are = myNumers.forEach((num)=>{
//     return are.push(num + 10)
// })
// console.log(are);
// //ReferenceError: Cannot access 'are' before initialization

//-----------------------------THATS HOW IT WILL WORK----------------------------

// const are =[];
// myNumers.forEach((num)=>{
//     return are.push(num + 10)
// })
// console.log(are);
// [
//     11, 12, 13, 14, 15,
//     16, 17, 18, 19, 20
// ]

//-----------------------------CHAINING  METHODS-------------------------------------

// const newNums = myNumers
                // .map((num) => num * 10 )
                // // [
                // //     10, 20, 30, 40,  50,
                // //     60, 70, 80, 90, 100
                // // ]
                // .map( (num) => num + 1)
                // // [
                // //     11, 21, 31, 41,  51,
                // //     61, 71, 81, 91, 101
                // // ]
                // .filter( (num) => num >= 40)
                // // [
                // //     41, 51,  61, 71,
                // //     81, 91, 101
                // // ]
// console.log(newNums);
// [
//     41, 51,  61, 71,
//     81, 91, 101
// ]