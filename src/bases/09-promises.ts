const myPromise = new Promise<number>((resolve, reject) => {
  setTimeout(() => {
    resolve(1000);
    //reject("No tengo dinero");
  }, 2000);
});

myPromise
  .then((value) => {
    console.log("Tengo mi dinero:", value);
  })
  .catch((reason) => {
    console.warn(reason);
  })
  .finally(() => {
    console.log("Fin de la promesa");
  });
