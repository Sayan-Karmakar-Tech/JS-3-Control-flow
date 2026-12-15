console.log("");
console.log("...................for in loop....................");
// object 

const obj = {
    game1 : "Cricket",
    game2 : "Football",
    game3 : "Hockey"
}

// for(const [key,value] of obj){
//     console.log(key,":-",value);
// }                                                            // TypeError: obj is not iterable

for(const key in obj){
    //console.log(key);                     // print the key
    //console.log(obj[key]);                // print the value
    console.log(key,":-",obj[key]);
}



// array
const arr15 = [10, 20, 30, 40, 50];

for(const key in arr15){
    // console.log(key);                     // print the index
    // console.log(arr15[key]);                // print the value
     console.log(key,":-",arr15[key]);
}   



// map

const map1 = new Map();
map1.set('IN',"India");
map1.set('US',"United States");
map1.set('UK',"United Kingdom");

for(const key in map1){
    //console.log(key);
}                       // no value beacause for in loop not itarate the array




// summary :- for in(object)     , for of(array , string , set , Map)

