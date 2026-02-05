// interface User {
//   readonly id: number; 
//   name: string;
//   age?: number;       
// }
// const user1: User = {
//   id: 101,
//   name: "Alice",
//   age: 25
// };
// console.log("ID:", user1.id);  
// console.log("Name:", user1.name); 
// console.log("Age:", user1.age);   
// const user2: User = {
//   id: 102,
//   name: "Bob"
// };
// console.log(user2.age); 
interface Calculator {
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}
const myCalculator: Calculator = {
  add: (a: number, b: number): number => a + b,
  multiply: (a: number, b: number): number => a * b
};
console.log("Add 5 + 3 =", myCalculator.add(5, 3));         
console.log("Multiply 5 * 3 =", myCalculator.multiply(5, 3)); 
