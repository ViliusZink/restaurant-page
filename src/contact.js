export function loadContact() {
    const content = document.getElementById("content");

    let contactTextDiv = document.createElement("div");
    contactTextDiv.id = "contactTextDiv";
    let title = document.createElement("h2");
    title.textContent = "Management";
    contactTextDiv.appendChild(title);
    let text = document.createElement("p");
    text.textContent = "Owner: Karen Maria Salsa";
    contactTextDiv.appendChild(text);
    text = document.createElement("p");
    text.textContent = "Number: 666-999-6767";
    contactTextDiv.appendChild(text);
    text = document.createElement("p");
    text.textContent = "Email: ManagementBobsTacos@realE.com";
    contactTextDiv.appendChild(text);
    content.appendChild(contactTextDiv);

    contactTextDiv = document.createElement("div");
    contactTextDiv.id = "contactTextDiv";
    title = document.createElement("h2");
    title.textContent = "Kitchen";
    contactTextDiv.appendChild(title);
    text = document.createElement("p");
    text.textContent = "Chef: Theodore Washington";
    contactTextDiv.appendChild(text);
    text = document.createElement("p");
    text.textContent = "Number: 666-999-6969";
    contactTextDiv.appendChild(text);
    text = document.createElement("p");
    text.textContent = "Email: KitchenBobsTacos@realE.com";
    contactTextDiv.appendChild(text);
    content.appendChild(contactTextDiv);

    contactTextDiv = document.createElement("div");
    contactTextDiv.id = "contactTextDiv";
    title = document.createElement("h2");
    title.textContent = "Service";
    contactTextDiv.appendChild(title);
    text = document.createElement("p");
    text.textContent = "Lead waiter: Bella Goth";
    contactTextDiv.appendChild(text);
    text = document.createElement("p");
    text.textContent = "Number: 666-999-4242";
    contactTextDiv.appendChild(text);
    text = document.createElement("p");
    text.textContent = "Email: ServiceBobsTacos@realE.com";
    contactTextDiv.appendChild(text);
    content.appendChild(contactTextDiv);
}