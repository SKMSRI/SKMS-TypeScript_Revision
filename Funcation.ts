/*A defines the parameter types and return type of a function, ensuring type safety.*/

type Add = (a: number, b: number) => number;

const sum: Add = (a, b) => a + b;

console.log(sum(10, 20)); // Output: 30
    
