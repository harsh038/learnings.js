console.log("promises");

//promise is a object representing eventual completion or failure of an asynchronous operation.

//future ma thava vadi vastu

// promise complete in future 
// it has three state
// pending  : in initial state not  fulfilled or rejected

// fullfilled :  operation completed successfully

// rejected :  operation failed

//we consume promise more then build


//-----------
// can get object instance using new keyword

//resolve direct connection with .then()

// and we get call back in .then()  method

//--------------------


//promise the request kari nyathi error avi 404 to aa resolve me melega ya reject me 
// ANS :vo hamesha as a response milega that is not an error 

// fetch("something"),{objects}

// fetch internal mechanism works in two parts
// 1)web browser
// 2)variable memory ma space reserve karva - yellow
// So two stuff run

// 1st runner is yellow one 

// it reserve  space in memory  ex Data
// and have two arrays onfulfilled[] ----- it is promise resolve
//  and onrejection[]           ------ it  is promise reject

// in these arrays directly value  not store. you can't access it it is private feild.
// even data is also a private feild

// --------
// now  another one either it access web base api or node base  api

// from them got network request

// from them data goes or data don't go 
// if data goes then it goes to onfullfilled array
// if data don't go then it goes to onrejection array

// so now, Data is always reserve in memory and it's value is undefiend/empty

// in both previous array we got function ,and that function is responsible for data fullfillment
// and that data's responsibilty to fullfill response variable

// ex response = fetch("something link")