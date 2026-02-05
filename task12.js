// enum Direction {
//   Up,    
//   Down,  
//   Left,  
//   Right  
// }
// enum Status {
//   PENDING = "PENDING",
//   SUCCESS = "SUCCESS",
//   FAILED = "FAILED"
// }
// function printStatusOrDirection(value: Direction | Status): void {
//   if (typeof value === "number") {
//     console.log(`Moving in numeric direction: ${Direction[value]}`);
//   } else {
//     console.log(`Current status: ${value}`);
//   }
// }
// printStatusOrDirection(Direction.Up);       
// printStatusOrDirection(Direction.Right);    
// printStatusOrDirection(Status.PENDING);     
// printStatusOrDirection(Status.SUCCESS);    
// const dir: Direction = Direction.Left;
// const stat: Status = Status.FAILED;
// console.log(`Assigned direction: ${Direction[dir]}`); 
// console.log(`Assigned status: ${stat}`);     
// Simulate a value of unknown type
var unknownValue = "Hello, TypeScript!";
var stringValue = unknownValue;
console.log("Uppercase value: ".concat(stringValue.toUpperCase()));
unknownValue = 42;
var numberValue = unknownValue;
console.log("Rounded value: ".concat(Math.round(numberValue)));
function printValue(value) {
    if (typeof value === "string") {
        var str = value;
        console.log("String value (uppercase): ".concat(str.toUpperCase()));
    }
    else if (typeof value === "number") {
        var num = value;
        console.log("Number value (rounded): ".concat(Math.round(num)));
    }
    else {
        console.log("Unknown type");
    }
}
printValue("typescript");
printValue(3.7);
printValue(true);
