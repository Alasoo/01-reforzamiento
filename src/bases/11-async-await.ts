import type { GiphyRandomResponse } from "../data/giphy.response";

const API_KEY = "ubuki6svsEjMXBdaPh2oG5Sxuce2gBQd";


const getRandomGifUrl = async (): Promise<string> => {

    const response = await fetch(
        `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
    );

    const { data }: GiphyRandomResponse = await response.json();

    return data.images.original.url;
}

const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement("img");
    imgElement.src = url;
    document.body.append(imgElement);
}



getRandomGifUrl().then((url) => {
    createImageInsideDOM(url);
});

/*
    response.json().then((data) => {
    console.log(data);
  });
  */
