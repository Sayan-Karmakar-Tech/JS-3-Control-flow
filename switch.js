

// switch(key){
//     case value1:              code to be executed if key === value1
//         break;        stop control flow
//     case value2:              code to be executed if key === value2
//         break;
//     default:                  code to be executed if key doesn't match any case
// }

const month = 2;

switch(month){
    case 1:
        console.log("January😒");
        break;
    case 2:
        console.log("February😁");
        break;
    case 3:
        console.log("March😊");
        break;
    case 4:
        console.log("April👍");
        break;
    default:
        console.log("Invalid month😢");
}

// used string as key
const day = "sun";

switch(day){
    case "mon":
        console.log("Monday😒");
        break;
    case "tue":
        console.log("Tuesday😁");
        break;
    case "wed":
        console.log("Wednesday😅");
        break;
    case "thu":
        console.log("Thursday🙃");
        break;
    case "fri":
        console.log("Friday😎");
        break;
    case "sat":
        console.log("Saturday🤩");
        break;
    case "sun":
        console.log("Sunday🥳");
        break;
    default:
        console.log("Invalid day😢");
}
