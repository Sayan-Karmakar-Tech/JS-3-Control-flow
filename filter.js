const code=["JavaScript","Python","Java","C++","Ruby"];


const values=code.forEach((item)=>{
    console.log(item);
    return item;
})

console.log(values); // undefined     forEach does not return a new array, it returns undefined. It is used for side effects, such as logging or modifying external variables. If you want to create a new array based on the original array, you should use the map method instead.

// filter 

const nnumberes=[1,2,3,4,5];

const newNumbers=nnumberes.filter( 
    (num) =>  
        { return num>3; } 
); // [4,5]   filter creates a new array with all elements that pass the test implemented by the provided function. In this case, it returns a new array containing only the numbers greater than 3.

console.log(newNumbers);



const newNumbers2=[]

nnumberes.forEach((num)=>{
    if(num>3){
        newNumbers2.push(num);
    }
})

console.log(newNumbers2); // [4,5]   This code achieves the same result as the filter method, but it uses forEach to iterate through the array and manually pushes the numbers greater than 3 into a new array.



// filter database data......books......................
const books = [
  {
    title: "Feluda Samagra 1",
    author: "Satyajit Ray",
    publisher: "Ananda Publishers",
    year: 1965
  },
  {
    title: "Feluda Samagra 2",
    author: "Satyajit Ray",
    publisher: "Ananda Publishers",
    year: 1965
  },
  {
    title: "Professor Shonku",
    author: "Satyajit Ray",
    publisher: "Ananda Publishers",
    year: 1961
  },
  {
    title: "Chander Pahar",
    author: "Bibhutibhushan Bandyopadhyay",
    publisher: "Mitra & Ghosh",
    year: 1937
  },
  {
    title: "Pather Panchali",
    author: "Bibhutibhushan Bandyopadhyay",
    publisher: "Mitra & Ghosh",
    year: 1929
  },
  {
    title: "Aparajito",
    author: "Bibhutibhushan Bandyopadhyay",
    publisher: "Mitra & Ghosh",
    year: 1932
  },
  {
    title: "Byomkesh Bakshi",
    author: "Sharadindu Bandyopadhyay",
    publisher: "Ananda Publishers",
    year: 1932
  },
  {
    title: "Byomkesh Samagra",
    author: "Sharadindu Bandyopadhyay",
    publisher: "Ananda Publishers",
    year: 1932
  },
  {
    title: "Harry Potter 1",
    author: "J.K. Rowling",
    publisher: "Bloomsbury",
    year: 1997
  },
  {
    title: "Harry Potter 2",
    author: "J.K. Rowling",
    publisher: "Bloomsbury",
    year: 1998
  },
  {
    title: "Harry Potter 3",
    author: "J.K. Rowling",
    publisher: "Bloomsbury",
    year: 1999
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    publisher: "Avery",
    year: 2018
  }
];
const userbooks = books.filter((item)=>{
    return item.year>1950 && item.year<2000 && item.publisher==="Ananda Publishers";  //and
})

const userbooks2= books.filter((item)=>{
    return item.year>1950 && item.year<2000 || item.publisher==="Ananda Publishers";  //or
})

console.log(userbooks);
console.log(userbooks2);


