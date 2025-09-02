//Three way to write string

const name = "Harsh"        //1st Way
const name2 = 'Harsh'       //2nd Way
const repoCount = 50

//console.log(name + repoCount + " Value");      //Harsh50 Value

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String("harshhst")        //3rd Way

 //console.log(gameName[0]);                //h
// console.log(gameName.__proto__);         //{}

// console.log(gameName.length);                       //8                  
// console.log(gameName.toUpperCase());                //HARSHHST
// console.log(gameName.charAt(2));                    //r
// console.log(gameName.indexOf('t'));                 //7

//--------------------------------------------------------------------------------------
//Original Value Can't Change Because it is Primitive Datatype and Store in Stack Memory

const newString = gameName.substring(0, 4)          // 4 is not included
//console.log(newString);                           //hars

const anotherString = gameName.slice(-8,-4)
//console.log(anotherString);                        //hars

const newStringOne = "   harsh    "                      
// console.log(newStringOne);                      //   harsh
// console.log(newStringOne.trim());               //harsh
// console.log(newStringOne.trimStart());          //harsh
// console.log(newStringOne.trimEnd());            //   harsh


const url = "https://hitesh.com/harsh%20thummar"

// console.log(url.replace('%20', '-'))      //https://hitesh.com/harsh-thummar
// console.log(url.includes('Sundar'))       //false
// console.log(url.split('%20'));              //[ 'https://hitesh.com/harsh', 'thummar' ]

