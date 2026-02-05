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
let unknownValue: unknown = "Hello, TypeScript!";
const stringValue = unknownValue as string;
console.log(`Uppercase value: ${stringValue.toUpperCase()}`);
unknownValue = 42;
const numberValue = unknownValue as number;
console.log(`Rounded value: ${Math.round(numberValue)}`);
function printValue(value: unknown): void {
  if (typeof value === "string") {
    const str = value as string;
    console.log(`String value (uppercase): ${str.toUpperCase()}`);
  } else if (typeof value === "number") {
    const num = value as number;
    console.log(`Number value (rounded): ${Math.round(num)}`);
  } else {
    console.log("Unknown type");
  }
}
printValue("typescript"); 
printValue(3.7);          
printValue(true);        
