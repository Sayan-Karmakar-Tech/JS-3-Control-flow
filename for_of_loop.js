console.log("");
console.log("...................for of loop....................");


// for of loop .............................................................

// example 1

const arr50 = [10, 20, 30, 40, 50];

for (const val of arr50){
    console.log(val);
}



// example 2

const greeting = "Hello World";

for (const greet of greeting){
    console.log(greet);
}



// map

const map = new Map();
map.set('IN',"India");
map.set('US',"United States");
map.set('UK',"United Kingdom");

//console.log(map);

for(const [key,value] of map){
    console.log(key,":-",value);
}




