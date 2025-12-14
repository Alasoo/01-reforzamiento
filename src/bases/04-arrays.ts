const myArray = [1, 2, 3, 4, 5];

const myArray2 = structuredClone(myArray);

/*
for (const element of myArray2) {
    
}
*/
myArray2.push(6);

console.log(myArray, myArray2);
