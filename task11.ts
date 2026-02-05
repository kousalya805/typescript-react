// interface Student {
//   name: string;
//   marks: number;
// }
// interface StudentList extends Array<Student> {}
// const students: StudentList = [
//   { name: "Alice", marks: 85 },
//   { name: "Bob", marks: 92 },
//   { name: "Charlie", marks: 78 }
// ];
// students.forEach((student) => {
//   console.log(`Name: ${student.name}, Marks: ${student.marks}`);
// });
type PointType = {
  x: number;
  y: number;
};
interface PointInterface {
  x: number;
  y: number;
}
function printPoint(point: PointType | PointInterface): void {
  console.log(`x = ${point.x}, y = ${point.y}`);
}
const pt1: PointType = { x: 10, y: 20 };
const pt2: PointInterface = { x: -5, y: 15 };
printPoint(pt1); 
printPoint(pt2); 