// type Point = {
//   x: number;
//   y: number;
// };
// const printPoint = (p: Point): void => {
//   console.log(`Point coordinates: x = ${p.x}, y = ${p.y}`);
// };
// const point1: Point = { x: 5, y: 10 };
// const point2: Point = { x: -3, y: 42 };
// printPoint(point1);
// printPoint(point2); 
type Point = {
  x: number;
  y: number;
}
function printPoint(p: Point): void {
  console.log(`Point coordinates: x = ${p.x}, y = ${p.y}`);
}
const pointA: Point = { x: 3, y: 7 };
const pointB: Point = { x: -5, y: 12 };

printPoint(pointA); 
printPoint(pointB); 

