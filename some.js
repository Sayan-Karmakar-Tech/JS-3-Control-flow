console.log("");

//special loop

const coding = ["js","ruby","C","C++","Python","Java"]

//methode 1

// coding.forEach( function (iteam) {
//     console.log(iteam);
// } )



//methode 2

// coding.forEach( (val) => {
//     console.log(val);
// } )



//methode  3

// function printMe(items){
//     console.log(items);
// }

// coding.forEach(printMe)



// index and arr
coding.forEach((item ,index ,arr) => {
    console.log(item , index ,arr);
})




// data acess from the database
const myCoding = [
    {
        languageName: "JavaScript",
        languageFile: ".js"
    },
     {
        languageName: "Python",
        languageFile: ".py"
    },
     {
        languageName: "C",
        languageFile: ".c"
    },
]

myCoding.forEach( (item) => {
    console.log(item.languageName)
    console.log(item.languageFile);
} )