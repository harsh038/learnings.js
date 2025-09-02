//js is a primarily prototype based language
// we study 3 var,let,const and 2 types of Comments
// in js everything is object  except null and undefined
// it is prototype inheritance, it means it don't loose hope and go 
// further and further to parent  object to find the property




// const,var,let keyword use to assign to memeory | give name to memeory = value of memeory

// const - cant be change
const name="harsh"
//name ="jsaw" , not allowed because of Const

const accountId = 144553
// accountId = 2 // not allowed because of Const

let accountEmail = "harsh@google.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

accountEmail = "hc@hc.com"
accountPassword = "21212121"
accountCity = "Bengaluru"

//console.log(accountId);

/*
Prefer not to use VAR  
because of issue in block scope and functional scope
it will change all variable that use accountPassword variable
*/


console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

//diff between const | Final 
//Const become Final when value assign to it. final is keyword in java

