function greet(name: string): string {
  return `Hello ${name}`;
}

const message = greet("David");

const greet2 = (name: string): string => {
  return `Hello ${name}`;
};

const myArray = [1, 2, 3, 4, 5];

console.log(message, greet2("Vegeta"));

myArray.forEach((value, index, arr) => {
  console.log({ value, index, arr });
});
