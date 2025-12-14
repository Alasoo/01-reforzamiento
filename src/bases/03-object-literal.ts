interface Person {
  firstName: string;
  lastName: string;
  age: number;
  address?: Address;
  /*
  address?: {
    city: string;
    zip: number;
    country: string;
  };
  */
}

interface Address {
  address: {
    city: string;
    zip: number;
    country: string;
  };
}

const einarPersona: Person = {
  firstName: "",
  lastName: "",
  age: 0,
};

const miPersona = {
  firstName: "David",
  lastName: "Garcia",
  age: 30,
  address: {
    city: "Madrid",
    zip: 28001,
    country: "Spain",
  },
};

//const otraPersona = {...miPersona}  //esto solo clona las primeras variables
const otraPersona = structuredClone(miPersona); //esto clona todo

otraPersona.firstName = "Juan";
otraPersona.address.city = "Valencia";

console.log(miPersona, otraPersona);
