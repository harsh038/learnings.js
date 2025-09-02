
const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros)

// console.log(marvel_heros); //[ 'thor', 'Ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
// console.log(marvel_heros[3][1]);
//-----------------------------------------------------------
// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros); //[ 'thor', 'Ironman', 'spiderman', 'superman', 'flash', 'batman' ]

//-----------------------------------------------------------
// const all_new_heros = [...marvel_heros, ...dc_heros]

// console.log(all_new_heros);
//-----------------------------------------------------------
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity) //ketli depth sudhi solve karvu chhe
// console.log(real_another_array);



// console.log(Array.isArray("Harsh"))                //false
// console.log(Array.from("Harsh"))                   //[ 'H', 'a', 'r', 's', 'h' ]
// console.log(Array.from({name: "hitesh"}))          //[] 
// interesting  because kevu jose ke key no array joi che ke values no

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.from(score2));    //[] 
//[ '2', '0', '0' ] if it was String
console.log(Array.of(score1, score2, score3));          //[ 100, 200, 300 ]