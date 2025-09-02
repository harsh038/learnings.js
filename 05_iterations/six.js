const coding = ["js", "ruby", "java", "python", "cpp"]


const values = coding.forEach( (item) => {
    // console.log(item);   
} )
// js
// ruby
// java
// python
// cpp

//-----------------------------filter-----------------------------

// filter : It is also take callback function
//          It returns value
 
const myNums = [3, 2, 1, 4, 5, 6, 12, 8, 13, 10]

// const newNums = myNums.filter( (num) => {
//     return num>=5        //if want to give conditionthen give it here
// } )

// console.log(newNums);                 //[ 5, 6, 12, 8, 13, 10 ]
// console.log(typeof newNums);          //object
//-----------------------------
const ss = []

myNums.forEach( (num) => {
    if (num > 4) {
        ss.push(num)
    }
} )
// console.log(ss);                     //[ 5, 6, 12, 8, 13, 10 ]

//-----------------------------

const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];
  //-------------------------------------------

//   const arr = books.filter((num)=>{
//             return num.publish==1981
//   })
// console.log(arr);

// [
//     { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
//     {title: 'Book Nine',genre: 'Non-Fiction',publish: 1981,edition: 1989}
// ]
//-----------------------------
// const arr2 = books.filter((num)=>{
//   return num.genre==="History"           //don't do Capital Small Mistakes
// })
// console.log(arr2);
//-----------------------------
//   const arr3 = books.filter((num)=>{
//             return num.publish>=2000
//   })
// console.log(arr3);
//-----------------------------
// const arr4 = books.filter((num)=>{
//   return num.publish>=1995 && num.genre==="History"
// })
// console.log(arr4);