import cheeseBImg from './img/CheeseBurger.webp';
import chickenSImg from './img/ChickenSandwich.webp';
import doubleCBImg from './img/DoubleCheeseBurger.webp';
import phillySImg from './img/PhillyCheesesteak.webp';
import shrimpPImg from './img/ShrimpPoBoy.webp';
import onionRImg from './img/OnionRings.webp';
import locacolaImg from './img/LocaCola.webp';
import chocolateMImg from './img/ChocolateMilkshake.webp';
import vanillaMImg from './img/VanillaMilkshake.webp';
import strawberryMImg from './img/StrawberryMilkshake.webp';

export const menu = () => {
    content.innerHTML = "";

    const itemsArr = [
        {
            id: "cheese-burger",
            name: "Cheese Burger",
            price: 8.99,
            img: cheeseBImg,
            description: "Classic burger with cheddar cheese"
        },
        {
            id: "chicken-sandwich",
            name: "Chicken Sandwich",
            price: 7.99,
            img: chickenSImg,
            description: "Classic chicken sandwich with pickle sauce"
        },
        {
            id: "double-cheese-burger",
            name: "Double Cheese Burger",
            price: 11.99,
            img: doubleCBImg,
            description: "Double burger with cheddar cheese"
        },
        {
            id: "philly-cheese-steak",
            name: "Philly Cheese Steak",
            price: 10.99,
            img: phillySImg,
            description: "Philly steak "
        },
        {
            id: "shrimp-po-boy",
            name: "Shrimp Po Boy",
            price: 10.99,
            img: shrimpPImg,
            description: ""
        },
        {
            id: "onion-rings",
            name: "Onion Rings",
            price: 3.99,
            img: onionRImg,
            description: ""
        },
        {
            id: "loca-cola",
            name: "Loca Cola",
            price: 3.50,
            img: locacolaImg,
            description: ""
        },
        {
            id: "chocolate-milkshake",
            name: "Chocolate Milkshake",
            price: 4.50,
            img: chocolateMImg,
            description: ""
        },
        {
            id: "vanilla-milkshake",
            name: "Vanilla Milkshake",
            price: 4.50,
            img: vanillaMImg,
            description: ""
        },
        {
            id: "strawberry-milkshake",
            name: "Strawberry Milkshake",
            price: 4.50,
            img: strawberryMImg,
            description: ""
        }
    ];

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-container");

    itemsArr.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");

        const title = document.createElement("h2");
        title.textContent = item.name;

        const photo = document.createElement("img");
        photo.src = item.img;
        photo.classList.add("card-img");

        const price = document.createElement("p");
        price.textContent = `Price: $${item.price}`;

        const description = document.createElement("p");
        description.textContent = item.description;

        card.appendChild(title);
        card.appendChild(photo);
        card.appendChild(price);
        card.appendChild(description);

        menuContainer.appendChild(card);
    });

    content.appendChild(menuContainer);
};