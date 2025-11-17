import tacoFood from "./pictures/tacoFood.jpg"
import pizzaFood from "./pictures/pizzaFood.jpg"
import milkshakeFood from "./pictures/milkshakeFood.png"

export function loadMenu() {
    const content = document.getElementById("content");

    let recipeDiv = document.createElement("div");
    recipeDiv.id = "recipe";
    let textDiv = document.createElement("div");
    let title = document.createElement("h2");
    title.textContent = "Bob's taco";
    textDiv.appendChild(title);
    let text = document.createElement("p");
    text.textContent = "Taco with the famous Bob's taco meat. Other toppings picked with order.";
    textDiv.appendChild(text);
    let image = document.createElement("img");
    image.src = tacoFood;
    recipeDiv.appendChild(image);
    recipeDiv.appendChild(textDiv);
    content.appendChild(recipeDiv);

    recipeDiv = document.createElement("div");
    recipeDiv.id = "recipe";
    textDiv = document.createElement("div");
    title = document.createElement("h2");
    title.textContent = "Bob's pizza";
    textDiv.appendChild(title);
    text = document.createElement("p");
    text.textContent = "Pizza with Bob's taco meat. Other toppings picked with order. Chef's choice - mayo, blue cheese, Bob's taco meat, tuna, peach.";
    textDiv.appendChild(text);
    image = document.createElement("img");
    image.src = pizzaFood;
    recipeDiv.appendChild(image);
    recipeDiv.appendChild(textDiv);
    content.appendChild(recipeDiv);

    recipeDiv = document.createElement("div");
    recipeDiv.id = "recipe";
    textDiv = document.createElement("div");
    title = document.createElement("h2");
    title.textContent = "Bob's milkshake";
    textDiv.appendChild(title);
    text = document.createElement("p");
    text.textContent = "Milkshake made with milk, strawberry ice cream and Bob's taco meat.";
    textDiv.appendChild(text);
    image = document.createElement("img");
    image.src = milkshakeFood;
    recipeDiv.appendChild(image);
    recipeDiv.appendChild(textDiv);
    content.appendChild(recipeDiv);
}