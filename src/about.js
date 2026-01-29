import restImg from './EpicRest.png';

export const about = () => {
    content.innerHTML = "";

    const history = document.createElement("div");
    history.classList.add("about-container");

    const historyTitle = document.createElement("h1");
    historyTitle.textContent = "A little of our history";
    history.appendChild(historyTitle);

    const logo = document.createElement("img");
    logo.src = restImg;
    logo.classList.add("small-logo");
    history.appendChild(logo);

    const historyTxt = document.createElement("p");
    historyTxt.textContent = "In blandit eros id nisi ullamcorper, semper volutpat tellus mattis. Ut sit amet libero massa. Praesent dapibus gravida nibh, sit amet consequat ipsum facilisis in. Praesent blandit mattis est, eget mollis elit aliquam vitae. Vestibulum arcu erat, gravida at sapien id, posuere commodo quam. Maecenas nec turpis et ante pellentesque vulputate sed et magna. Praesent a consequat velit, non ornare quam. Pellentesque euismod justo ex, vel semper nulla lobortis a. Sed nec lorem eu quam ullamcorper vestibulum et vitae justo. In laoreet rutrum dui et venenatis. Ut et massa leo. Maecenas nisi nibh, consectetur et felis ac, faucibus rutrum lectus. Sed sed lorem maximus, viverra neque non, sodales leo. Maecenas eget mattis magna. Aliquam ultricies augue ut lectus ultricies tempus. Praesent ac tortor sem. Phasellus nec sodales dui. In hac habitasse platea dictumst. Nullam lectus nisl, elementum nec urna a, ornare cursus nunc. Aenean lacus metus, interdum eu sollicitudin nec, pulvinar vitae neque. Duis commodo, mi id varius laoreet, metus sapien pharetra turpis, et sagittis augue ligula semper odio. Maecenas malesuada ex et erat congue, ut molestie erat luctus. Vivamus sapien nulla, volutpat at lorem non, vestibulum ultrices sapien. Donec consectetur mauris in ante malesuada iaculis. Nullam fringilla diam sit amet nunc placerat placerat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Mauris consectetur nisi eros, vel suscipit ex rutrum id. In mi eros, posuere eu nisl in, luctus tempor justo."
    history.appendChild(historyTxt);

    const contact = document.createElement("div");
    contact.classList.add("about-container");
    contact.classList.add("contact-container");

    const contactArr = [
        ["Main Location:", "350 5th Ave, New York, NY", "555-555-5554", "mainlocation@notFake.com"],
        ["Second Location:", "6801 Hollywood Blvd, Los Angeles, CA", "555-555-5555", "secondlocation@notFake.com"],
        ["Third Location:", "233 S Wacker Dr, Chicago, IL", "555-555-5556", "thirdlocation@notFake.com"]
    ];
    contactArr.forEach(item => {
        const contactDiv = document.createElement("div");
        contactDiv.classList.add("contact");

        const title = document.createElement("h2");
        title.textContent = item[0];

        const address = document.createElement("p");
        address.textContent = item[1];

        const phone = document.createElement("p");
        phone.textContent = item[2];

        const email = document.createElement("p");
        email.textContent = item[3];

        contactDiv.appendChild(title);
        contactDiv.appendChild(address);
        contactDiv.appendChild(phone);
        contactDiv.appendChild(email);

        contact.appendChild(contactDiv);
    });
    
    content.appendChild(history);
    content.appendChild(contact);
};