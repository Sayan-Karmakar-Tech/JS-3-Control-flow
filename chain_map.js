const myNUMBERS = [1, 2, 3, 4, 5];

const updatedNumbers = myNUMBERS.map((number) => number + 10);
console.log(updatedNumbers);


// chain map method
const updatedNumbers2 = myNUMBERS
            .map((num) => num*10 )
            .map((num) => num - 5)
            .filter((num) => num > 20);
console.log(updatedNumbers2);