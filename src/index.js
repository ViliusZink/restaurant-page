import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadContact } from "./contact.js";

loadHome();

document.addEventListener("DOMContentLoaded", function () {
    const content = document.getElementById("content");

    const home = document.getElementById("home");
    home.addEventListener("click", () => {
        content.innerHTML = "";
        loadHome();
    });

    const menu = document.getElementById("menu");
    menu.addEventListener("click", () => {
        content.innerHTML = "";
        loadMenu();
    });

    const contact = document.getElementById("contact");
    contact.addEventListener("click", () => {
        content.innerHTML = "";
        loadContact();
    });
});