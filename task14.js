var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    Animal.prototype.makeSound = function () {
        console.log("".concat(this.name, " makes a sound."));
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog(name, breed) {
        var _this = _super.call(this, name) || this;
        _this.breed = breed;
        return _this;
    }
    Dog.prototype.makeSound = function () {
        console.log("Woof! Woof!");
    };
    Dog.prototype.showBreed = function () {
        console.log("".concat(this.name, " is a ").concat(this.breed));
    };
    return Dog;
}(Animal));
var animal1 = new Animal("GenericAnimal");
var dog1 = new Dog("Buddy", "Golden Retriever");
animal1.makeSound();
dog1.makeSound();
dog1.showBreed();
