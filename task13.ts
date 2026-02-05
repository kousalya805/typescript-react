// class Student {
//   name: string;
//   age: number;
//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }
//   printInfo(): void {
//     console.log(`Name: ${this.name}, Age: ${this.age}`);
//   }
// }
// const student1 = new Student("kousalya", 20);
// console.log(`Name: ${student1.name}`);
// console.log(`Age: ${student1.age}`);
// student1.printInfo(); 
// 1️⃣ Define the Student class with access modifiers
class Student {
  public name: string;       
  private rollNo: number;    
  constructor(name: string, rollNo: number) {
    this.name = name;
    this.rollNo = rollNo;
  }
  showRollNo(): void {
    console.log(`Roll No: ${this.rollNo}`);
  }
}
const student1 = new Student("kousalya", 101);
console.log(`Name: ${student1.name}`);  
student1.showRollNo();  
