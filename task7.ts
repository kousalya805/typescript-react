// function greetUser(name: string, title?: string): void {
//   if (title) {
//     console.log(`Hello, ${title} ${name}!`);
//   } else {
//     console.log(`Hello, ${name}!`);
//   }
// }

// greetUser("kousalya");           // Hello, kousalya!
// greetUser("kousalya", "Ms.");    // Hello, Ms. kousalya!
const addNumbers = (a: number, b: number): number => {
  return a + b;
};

console.log(addNumbers(3, 5)); 
console.log(addNumbers(10, 20)); 
