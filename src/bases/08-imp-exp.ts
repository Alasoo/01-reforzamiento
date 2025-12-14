import { heroes, Owner, type Hero } from "../data/heroes.data";

const getHeroById = (id: number): Hero | undefined => {
  const hero = heroes.find((hero) => {
    console.log(hero.id, id);
    return hero.id == id;
  });

  if (hero) {
    hero.name = "New Hero Name"; // Modifica el nombre o cualquier otra propiedad
  }
  return hero;
};

export const getHeroesByOwner = (owner: Owner): Hero[] | undefined => {
  /*
  let heroesOwner: Hero[] = [];
  heroes.find((hero) => {
    if (hero.owner == owner) heroesOwner.push(hero);
  });

  */
  const heroesOwner = heroes.filter((hero) => {
    return hero.owner === owner;
  });
  return heroesOwner;
};

//console.log(getHeroById(4));
//console.log(getHeroesByOwner(Owner.DC));
