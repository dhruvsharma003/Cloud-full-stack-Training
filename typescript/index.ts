// let a: number =70;
// let b: number = 30;
// let c: number = a + b;
// console.log(c);
// function sum(...numbers: number[]): number {
//     return numbers.reduce((acc, curr) => acc + curr, 0);
// }
// console.log(sum(70, 30, 20, 10)); 
// const add = (a: number, b: number): number => a + b;
const add = function(a,b){
    if (b === void 0) {
        b = 0;
    }
    return a + b;
};
// const result1 = add(70, 30);
const result2 = add(70, 30);
// console.log(result1);
console.log(result2);