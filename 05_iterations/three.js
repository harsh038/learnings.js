// for of -- return values  work with map 
// for in -- return keys work with object


// for of

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5]

for (const num of arr){     //num is iterator
    // console.log(num);
}

// 1
// 2
// 3
// 4
// 5

//-----------------------------
                          
const greetings = "Hello world!"
for (const greet of greetings)
{
    // console.log(`Each char is ${greet}`)
}

// Each char is H
// Each char is e
// Each char is l
// Each char is l
// Each char is o
// Each char is
// Each char is w
// Each char is o
// Each char is r
// Each char is l
// Each char is d
// Each char is !

//-----------------------------
//Maps  : looks like array ,map is also in it object that hold key and Value Pair.
// key is unique

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India-THE BOSS") 
//duplicate dont come but updated comes and privous got overrided by it
map.set('France', "France")
// console.log(map);

// Map(4) {
//     'IN' => 'India-THE BOSS',
//     'USA' => 'United States of America',
//     'Fr' => 'France',
//     'France' => 'France'
//   }

//-----------------------------

for (const [key, value] of map) 
{    
    // console.log(key +":::::::::::"+ value);
}   

// IN:::::::::::India-THE BOSS
// USA:::::::::::United States of America
// Fr:::::::::::France
// France:::::::::::France

//-----------------------------

const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
}

for (const [key, value] of myObject) {
    // console.log(key, ':-', value);
}

// TypeError: myObject is not iterable