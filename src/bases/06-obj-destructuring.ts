const miPersona = {
  name: "David",
  age: 30,
  key: "123",
  rank: "1",
};

const {} = miPersona;

interface Hero {
  name: string;
  age: number;
  key: string;
  rank?: string;
}

const useContext = ({ name, age, key, rank }: Hero) => {
  return {
    keyName: key,
    user: {
      age,
      name,
    },
    rank,
  };
};

const context = useContext(miPersona);
const {
  keyName,
  rank,
  user: { name: unusedName },
} = context;

console.log({ keyName });
