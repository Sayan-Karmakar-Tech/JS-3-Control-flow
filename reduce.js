// const array1 = [1, 2, 3, 4];
// using reduce method to sum all the elements in the array
// const initialValue = 0;
// const sum = array1.reduce((accumulator, currentValue) => accumulator + currentValue, initialValue);
// console.log(sum);

// step by step explanation of reduce method

// 1st ... accumulator = intialvalue = 0, currentValue = 1 => accumulator + currentValue = 0 + 1 = 1

// 2nd ... accumulator = 1, currentValue = 2 => accumulator + currentValue = 1 + 2 = 3 

// 3rd ... accumulator = 3, currentValue = 3 => accumulator + currentValue = 3 + 3 = 6

// 4th ... accumulator = 6, currentValue = 4 => accumulator + currentValue = 6 + 4 = 10    
//  using reduce method to find the maximum value in the array
//  const max = array1.reduce((accumulator, currentValue) => Math.max(accumulator, currentValue));
//  console.log(max);    


// example 

const numbers50 = [1, 2, 4, 7, 10];

const mySum = numbers50.reduce(function(acc, curVal) {
    console.log(`acc: ${acc}, currentValue: ${curVal}`);
    return acc + curVal;
}, 0);

console.log(mySum);

/*
1st ... acc = 0, curVal = 1 => acc + curVal = 0 + 1 = 1

2nd ... acc = 1, curVal = 2 => acc + curVal = 1 + 2 = 3
3rd ... acc = 3, curVal = 4 => acc + curVal = 3 + 4 = 7

4th ... acc = 7, curVal = 7 => acc + curVal = 7 + 7 = 14
5th ... acc = 14, curVal = 10 => acc + curVal = 14 + 10 = 24
*/


const shopping_cart = [
    { name: 'Laptop', price: 1000 },
    { name: 'Phone', price: 500 },
    { name: 'Tablet', price: 300 }
];

const totalPrice = shopping_cart.reduce((acc, item) => acc + item.price, 0);
console.log(totalPrice);