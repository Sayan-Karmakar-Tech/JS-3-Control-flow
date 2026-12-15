// for

for (let index = 0; index < 10; index ++) {
    console.log(index,'😊😁');
    console.log("index ❤️❤️");
}

//console.log(index); // ReferenceError: index is not defined

// for with if condition

for (let i = 0; i < 10; i++) {
   const element = i;
   if(element == 5){
    console.log('found 5');
   }
   console.log(element);
}



// loop inside loop

for (let i = 0; i <= 10; i++) {
    console.log("Table of ::......", i,"😊");
    for (let j = 0; j <= 10; j++) {
        console.log("inner", j ,"outer", i);
        console.log(i+"*"+ j + "="+ i * j);
    }
    //console.log(i + j);  // ReferenceError: j is not defined
    console.log("end");
}





// loop through array
 
myHero = ["Spider-Man", "Iron Man", "Captain America"]
for (let i = 0; i < myHero.length; i++) {
    const element = myHero[i];
    console.log(element);
}




// brack and continue
console.log("");
console.log("break statement example");

for (let i = 1; i <=20; i++) {
    if(i == 5){
        console.log('found 5');
        break; // it will stop the loop when i is 5
    }
    console.log("Value of i is ...", i);
}
console.log("");
console.log("Continue statement example");

for (let i = 1; i <=20; i++) {
    if(i == 5){
        console.log('found 5');
        continue; // it will skip the current iteration when i is 5 and continue with the next iteration
    }
    console.log("Value of i is ...", i);
}