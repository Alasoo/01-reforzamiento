const characterNames = ["Gandalf", "Frodo", "Sam", "Merry", "Pippin"];

//const [first, second, third] = characterNames;
//console.log(first, second, third);
const [, , third] = characterNames;
console.log(third);

const returnsArrayFn = () => {
  return ["ABC", 2] as const;
};

const [letters, numbers] = returnsArrayFn();
console.log(letters, numbers);

const useState = (nameCharacter: string) => {
  return [
    nameCharacter,
    (newValue: string) => {
      console.log(newValue);
    },
  ] as const;
};

const [name, setName] = useState("Goku");
console.log(name);
setName("Vegeta");
