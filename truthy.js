const userEmail ="sayan@gmail.com";
if(userEmail){
    console.log("You have an email");
} else{
    console.log("Please provide an email");
}

// usrEmail = ""; ..................................... false
// usrEmail = "sayan@gmail.com";....................... true
// usrEmail = [];...................................... true
// usrEmail = [usrEmail];.............................. true


// falsy value :    0 , -0 , "" , null , undefined , NaN, BigInt 0n 
// truthy value :     "0" , " ", [] , {} , function(){} , true , 1 , -1 


const myEmail = [];
if(myEmail.length > 0){
    console.log("You have an email");
} else{
    console.log("Please provide an email");
}


/////////////////////////////////////////////////////////////////////

// Nullish Coalescing Operator (??) :  It returns the right-hand operand when the left-hand operand is null or undefined, otherwise it returns the left-hand operand.
// used in day to day coding when we want to assign a default value to a variable if the original value is null or undefined.

let val;
// val = 5 ?? 10                  // output: 5
// val = null ?? 10               // output: 10
// val = undefined ?? 15          // output: 15
// val = null ?? 10 ?? 15         // output: 10
//console.log(val); 

//////////////////////////////////////////////////////////////////

// Ternary Operator : It is a shorthand for an if-else statement. It takes three operands: a condition, an expression to execute if the condition is true, and an expression to execute if the condition is false. 

// The syntax is: condition ? expressionIfTrue : expressionIfFalse.

let age = 25;
let canVote = age >= 18 ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote); 

