// Immediately Invoked Function Expressions (IIFE)

//Global Scope Na pollution ne Hatava Mate iife No use Karyo
(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);                    //DB CONNECTED
})();
//here this iife dont know where to stop to it is reqire to use ; at the end of statement 

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);        //DB CONNECTED TWO harsh
} )('harsh');


( () => {
    console.log(`DB CONNECTED TWO`);                //DB CONNECTED TWO
} )();  
