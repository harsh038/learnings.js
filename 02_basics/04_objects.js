
// const tinderUser = new Object()  //Singletone object
// console.log(tinderUser);         //{}
const tinderUser = {}               //non Singleton object
// console.log(tinderUser);         //{}


tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

// console.log(tinderUser);        //{ id: '123abc', name: 'Sammy', isLoggedIn: false }

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "harsh",
            lastname: "thummar"
        }
    }
}
// console.log(regularUser.fullname);//{ userfullname: { firstname: 'harsh', lastname: 'thummar' } }
// console.log(regularUser.fullname.userfullname.firstname);//harsh

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = { obj1, obj2 }
// console.log(obj3);      //{ obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' } }

//------------------------------------------------------------------------
// const obj3 = Object.assign({}, obj1, obj2, obj4)  
// console.log(obj3);         //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b', '5': 'a', '6': 'b' } 
//{}optional parameter to assure that guarented result come by combining all values
// it is target and all other are source

//------------------------------------------------------------------------
// const obj3 = {...obj1, ...obj2}
// console.log(obj3);          //{'1': 'a', '2': 'b', '3': 'a', '4': 'b'}


const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 2,
        email: "a@gmail.com"
    },
    {
        id: 3,
        email: "t@gmail.com"
    },
]

// console.log(users[2].email);        //t@gmail.com

//---------------------------------------------------------------------------
// console.log(tinderUser);                 //{ id: '123abc', name: 'Sammy', isLoggedIn: false }
// console.log(Object.keys(tinderUser))     //[ 'id', 'name', 'isLoggedIn' ] Datatype is Array
// console.log(Object.values(tinderUser));  //[ '123abc', 'Sammy', false ] Datatype is Array
// console.log(Object.entries(tinderUser)); //[ [ 'id', '123abc' ], [ 'name', 'Sammy' ], [ 'isLoggedIn', false ] ]
// console.log(tinderUser.hasOwnProperty('isLoggedIn'));       //true | if exist in object then T 


//Object Destructuring

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hst"
}

console.log(course.courseInstructor);           //hst

const {courseInstructor} = course
console.log(courseInstructor);                  //hst
const {courseInstructor : instructor} = course
console.log(instructor);                        //hst
//IT IS REQIURE TO CONSOLE LOG THESE ABOVE LINES IF WE USE DESTRUCTURING

//-----------------------------FUTURE PERPOSE---------------------------------
// const navbar =(props.company)=>{
const navbar =({company})=>{
        console.log(company);
}
navbar(company ="Harsh")
//---------------------------------------------------------------------------
// API -- apdu kaam kok na mathe nakhi de anee api
//In past Instead of JSON people use XML
//JSON | JS OBJECT NOTATION FORMAT -- KEYS AND VALUES IN STRING BUT VALUE NUMBER CAN COME DIRECT
// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }

[
    {},
    {},
    {}
]

