import tacoImage from "./pictures/taco.png"

export function loadHome() {
    const content = document.getElementById("content");

    let titleDiv = document.createElement("div");
    titleDiv.id = "introDiv";
    let title = document.createElement("h1");
    title.textContent = "Bob's Tacos";
    titleDiv.appendChild(title);
    content.appendChild(titleDiv);

    let intro = document.createElement("h2");
    intro.textContent = "Best Mexican food in town!";
    content.appendChild(intro);

    let text = document.createElement("p");
    text.textContent = "Ever since her father, Bob Salsa, died fighting in WWII, the founder Karen’s mission has been to share her father’s taco meat recipe with the whole world. Through her missionary work, Bob’s tacos are well known from New York to Tokyo, but their heart remains in Hell, Michigan.";
    content.appendChild(text);

    let image = document.createElement("img");
    image.src = tacoImage;
    content.appendChild(image);
}