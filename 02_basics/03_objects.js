
// singleton -- Build through Constructor | not from Literals

// Object.create                                    //1st WAY
// object literals

const mySym = Symbol("key1")

const JsUser = {                                   //2nd WAY
    name: "Harsh",
    "full name": "Harsh Thummar",
    [mySym]: "mykey1",                  //syntax to referening Upper Declared Symbol
    age: 18,
    location: "Jetpur",
    email: "harsh@ceo.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)               //harsh@google.com
// console.log(JsUser["email"])            //harsh@google.com
// console.log(JsUser.full name);          //This is not allowed using . operator because of space
// console.log(JsUser["full name"])        //Harsh Thummar
// console.log(JsUser[mySym])              //mykey1  

//                             to print Symbol but typeof comes string
// console.log(JsUser)         //but printing whole object we got it

// console.log(JsUser[abcd]);              //ERROR
// console.log(JsUser["abcd"]);            //undefined


//-----------to freeze Object 

// console.log(JsUser)
// JsUser.email = "harsh@chatgpt.com"
// // Object.freeze(JsUser)
// JsUser.email = "harsh@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting);               //[Function (anonymous)]
console.log(JsUser.greeting());             //Hello JS user
console.log(JsUser.greetingTwo());          //Hello JS user, Harsh
console.log(JsUser);
 //{
//     name: 'Harsh',
//     'full name': 'Harsh Thummar',
//     age: 18,
//     location: 'Jetpur',
//     email: 'harsh@ceo.com',
//     isLoggedIn: false,
//     lastLoginDays: [ 'Monday', 'Saturday' ],
//     greeting: [Function (anonymous)],
//     greetingTwo: [Function (anonymous)],
//     [Symbol(mySym)]: 'mykey1'
//   }

