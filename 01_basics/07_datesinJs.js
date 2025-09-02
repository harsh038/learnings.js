// Datesc -- january 1 ,1970

let myDate = new Date()                        //object 
// console.log(typeof myDate);                 //object
// console.log(myDate);                        //2024-03-13T18:52:45.009Z
// console.log(myDate.toString());             //Thu Mar 14 2024 00:22:45 GMT+0530 (India Standard Time)
// console.log(myDate.toDateString());         //Thu Mar 14 2024
// console.log(myDate.toLocaleString());       //14/3/2024, 12:25:14 am  


//----------------------year //month //date----------------------------

//if month 0 then it is january and then if month 12 then also January 
//almost loop type but year changes
//if date 0 then goto previsious month 's last day of that month
let myCreatedDate = new Date(2024, 2, 0)  
// console.log(myCreatedDate.toDateString());          //Thu Feb 29 2024
// console.log(myCreatedDate.toLocaleString());        //29/2/2024, 12:00:00 am

let myCreatedDate2 = new Date(2024, 13, 1)
// console.log(myCreatedDate2.toDateString());         //Sat Feb 01 2025
// console.log(myCreatedDate2.toLocaleString());       //1/2/2025, 12:00:00 am

//Time
let myCreatedDate3 = new Date(2023, 0, 23, 5, 3,23)    
// console.log(myCreatedDate3.toLocaleString());          //23/1/2023, 5:03:23 am
// console.log(myCreatedDate3.toDateString());            //Mon Jan 23 2023

//yy/mm/dd
let myCreatedDate4= new Date("2023-01-10")
// console.log(myCreatedDate4.toLocaleString());        // 10/1/2023, 5:30:00 am
// console.log(myCreatedDate4.toDateString());          //Tue Jan 10 2023

//mm/dd/yy
let myCreatedDate5 = new Date("01-14-2023")
// console.log(myCreatedDate5.toLocaleString());          // 14/1/2023, 12:00:00 am

//-----milliseconds comes in output---------
let myTimeStamp = Date.now()
// console.log(myTimeStamp);                               //1710414690453--current miliseconds

// console.log(myCreatedDate5.getTime());                  //1673634600000
// console.log(Math.floor(Date.now()/1000));                  //1710414921

let newDate = new Date()
// console.log(newDate);                    //2024-03-24T06:18:24.008Z
// console.log(newDate.getMonth() + 1);     //3
// console.log(newDate.getDay());           //according to sunday - 0,monday-1,tuesday-2,.. //0

// console.log(`${newDate.getDay()} and the ftime `);           //0 and the ftime

newDate.toLocaleString('default', {
    weekday: "long",
    hour : "numeric",
    minute: "numeric",
    second: "numeric"
    
})
