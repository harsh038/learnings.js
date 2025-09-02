const myNums = [1,2,3,4,5,6]

// const myTotal = myNums.reduce(function (acc, currval) {
//     console.log(`Accumulator: ${acc} and CurrentValue: ${currval}`);
//     return acc + currval
// }, 0)
// Accumulator: 0 and CurrentValue: 1
// Accumulator: 1 and CurrentValue: 2
// Accumulator: 3 and CurrentValue: 3
// Accumulator: 6 and CurrentValue: 4
// Accumulator: 10 and CurrentValue: 5
// Accumulator: 15 and CurrentValue: 6
//------------------------------------------------------------------------------------

const myTotal = myNums.reduce( (acc, curr) => acc+curr, 0)

console.log(myTotal);               //21

//------------------------------------------------------------------------------------

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0)

console.log(priceToPay);  //22996