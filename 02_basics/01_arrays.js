 // An Array is a special data type which allows us to store multiple items in a single variable. 
 //---------------------------------------------------------------------------
 //It is an ordered collection of items that are stored at contiguous memory locations.

 //it means that data elements are stored next to each other without any breaks or 
 //spaces between them.
//---------------------------------------------------------------------------
//JS Array are resizeable and can contain of mix of different data type
//---------------------------------------------------------------------------
//const myArr = [0, 1, 2, 3, 4, 5, true ,"Harsh"]  //elements could be of any type
//---------------------------------------------------------------------------
//array element can't accesed using arbitary string
// console.log(myArr["6"]);  //This is not allowed
//---------------------------------------------------------------------------
//JS array copy operation create shallow copies(most of built in copy operation) 
//rather than deep copies

//shallow copies ------------------------------------------------------------------------
//A shallow copy of an object is a copy whose properties share the same reference point
//je badlavis to original array ma paan badalse

//deep copies ---------------------------------------------------------------------------
//A deep copy of an object is a copy whose properties do not share the same reference point


const myArr1 = [0, 1, 2, 3, 4, 5,]                   //1st WAY
const myHeors = ["shaktiman", "naagraj"]  

const myArr2 = new Array(1, 2, 3, 4)                //2nd WAY          
// console.log(myArr2[1]);                      //2


//--------------------------------- Array methods ------------------------------------

// PUSH     -- add from last
// POP      -- remove from last
// UNSHIFT  -- add from first
// SHIFT    -- remove from first

const myArr = [0, 1, 2, 3, 4, 5] 
myArr.push(6)
myArr.push(7)
myArr.pop() 
// console.log(myArr);                     //[0, 1, 2, 3,4, 5, 6]

myArr.unshift(9) 
myArr.unshift(8,10,9) 
// console.log(myArr);                        //[8, 10, 9, 9, 0, 1, 2,  3, 4, 5, 6]

myArr.shift()
// console.log(myArr);                         //[10, 9, 9, 0, 1, 2,  3, 4, 5, 6]


// console.log(myArr.includes(9));             //true
// console.log(myArr.indexOf(3));              //6
// console.log(myArr.indexOf(23));             //-1

//------------------------------------------------------------

const newArr = myArr.join()     //convert to string

// console.log(myArr);                 //[10, 9, 9, 0, 1, 2,  3, 4, 5, 6]
// console.log(typeof myArr);          //object
// console.log( newArr);               //10,9,9,0,1,2,3,4,5,6
// console.log(typeof newArr);         //string

//------------------------------------------------------------

// slice  -- original array not affected and give portion of elements given in the parameters
// splice -- original array affected and remove passed elements given in paramteres

const aley = [0, 1, 2, 3, 4, 5,]
// console.log("A ", aley);              //A  [ 0, 1, 2, 3, 4, 5 ]

const myn1 = aley.slice(2,4)        
// console.log(myn1);                    //[ 2, 3 ]
// console.log("B ", aley);              //B  [ 0, 1, 2, 3, 4, 5 ]

const aley1 = [0, 1, 2, 3, 4, 5,]
// const myn2 = aley1.splice(1, 3) 
// console.log(myn2);                    //[ 1, 2, 3 ]
// console.log("C ", aley1);             //C  [ 0, 4, 5 ]

