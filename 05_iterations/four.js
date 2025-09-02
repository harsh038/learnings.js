// for of -- return values  
// for in -- return keys 

const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myObject) {
//     console.log(`${key} shortcut is for ${myObject[key]}`);
}

// // js shortcut is for javascript
// // cpp shortcut is for C++
// // rb shortcut is for ruby
// // swift shortcut is for swift by apple
//-----------------------------
const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    // console.log(programming[key]);
    // console.log(programming);
}

// js
//[ 'js', 'rb', 'py', 'java', 'cpp' ]
// rb
//[ 'js', 'rb', 'py', 'java', 'cpp' ]
// py
//[ 'js', 'rb', 'py', 'java', 'cpp' ]
// java
//[ 'js', 'rb', 'py', 'java', 'cpp' ]
// cpp
//[ 'js', 'rb', 'py', 'java', 'cpp' ]

//-----------------------------

// USING FOR IN LOOP IT IS NOT POSSIBLE 
const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

for (const key in map) {
    console.log(key);                           //NO OUTPUT
    console.log(map[key]);                      //NO OUTPUT
}