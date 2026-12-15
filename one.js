//     .................BASIC CONTROL FLOW.................

// if

/*
if (condition) {
 code to be executed if condition is true
}
*/

const isUserLoggedIn = false;

if (isUserLoggedIn) {
    console.log("Welcome back, user!");
}

/* 
< (less than)
> (greater than)
<= (less than or equal to)
>= (greater than or equal to)
== (equal to)
=== (strict equal to)
!= (not equal to)
!== (strict not equal to)
*/

if(2 == "2"){                               // equal
    console.log("executed 👍👍👍");
}

if(2 === "2"){                            // not equal    
    console.log("strictly equal");
}



// ................... MODARATE CONTROL FLOW.................

// if...else 


const temp= 25;

if(temp > 30){
    console.log("It's a hot day ☀️☀️");
}
else if(temp > 20){
    console.log("It's a nice day 😊😊");
}
else{
    console.log("It's a cold day ❄️");
}


// AND , OR, NOT   condition

const id = true;
const debitCard = true;
const logInGoogle = false;
const logInEmail = true;
const notgaust = false;

if(id && debitCard){                     // AND
    console.log("You can make a purchase 🛒🛒");
}

if(logInGoogle || logInEmail){             // OR
    console.log("You can avail to log in to your account 🔐🔐");
}

if(!notgaust){                               // NOT
    console.log("You can access the website 🌐🌐");
}
