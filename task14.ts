// class Student {
//   public name: string;       
//   private rollNo: number;    
//   readonly id: number;      
//   constructor(name: string, rollNo: number, id: number) {
//     this.name = name;
//     this.rollNo = rollNo;
//     this.id = id;            
//   }
//   showRollNo(): void {
//     console.log(`Roll No: ${this.rollNo}`);
//   }
//   showId(): void {
//     console.log(`ID: ${this.id}`);
//   }
// }
// const student1 = new Student("kousalya", 101, 1);
// console.log(`Name: ${student1.name}`);  // Name: Alice
// student1.showRollNo();  
// student1.showId();      
// 1️⃣ Parent class Animal
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  makeSound(): void {
    console.log(`${this.name} makes a sound.`);
  }
}

class Dog extends Animal {
  breed: string;
  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed;
  }
  makeSound(): void {
    console.log("Woof! Woof!");
  }
  showBreed(): void {
    console.log(`${this.name} is a ${this.breed}`);
  }
}

const animal1 = new Animal("GenericAnimal");
const dog1 = new Dog("Buddy", "Golden Retriever");

animal1.makeSound();
dog1.makeSound();
dog1.showBreed();
