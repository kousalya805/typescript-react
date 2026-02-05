// function greetUser(name: string, title: string = "Mr./Ms."): string {
//   return `Hello, ${title} ${name}!`;
// }
// console.log(greetUser("kousalya"));
// console.log(greetUser("Alice", "Dr."));

type Operation = (a: number, b: number) => number;

const add: Operation = (a: number, b: number): number => a + b;
const multiply: Operation = (a: number, b: number): number => a * b;

console.log(add(5, 3));
console.log(multiply(5, 3));
