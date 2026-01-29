import restImg from './EpicRest.png';

export const home = () => {
    content.innerHTML = "";

    const main = document.createElement("div")
    main.classList.add("container")

    const restLogo = document.createElement("img");
    restLogo.src = restImg;
    restLogo.classList.add("logo");
    main.appendChild(restLogo);

    const mainTxt = document.createElement("div");
    mainTxt.classList.add("txt-container");

    const mainTitle = document.createElement("h1");
    mainTitle.textContent = "EPIC RESTAURANT";
    mainTxt.appendChild(mainTitle);

    const mainFirstP = document.createElement("p");
    mainFirstP.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam vitae luctus magna. Nam in enim at orci commodo aliquet. Duis fermentum nibh eget lorem accumsan placerat. Nullam vehicula lacinia eros sit amet placerat. Etiam et viverra mi, eu semper metus. Donec felis lorem, malesuada vel ante eget, maximus accumsan sapien. Phasellus arcu dolor, molestie quis lobortis sed, eleifend eget sapien. Praesent leo tortor, eleifend a volutpat vitae, commodo vitae tellus. Aenean et nulla elementum, dignissim nisi sed, convallis nibh. Suspendisse mollis metus sed nisi placerat, et pharetra urna dapibus. Suspendisse potenti. Nunc vehicula imperdiet magna vel molestie. Fusce non dolor ex.";
    mainTxt.appendChild(mainFirstP);

    const mainSecondP = document.createElement("p");
    mainSecondP.textContent = "Integer convallis arcu dictum tristique feugiat. Sed sagittis purus at metus euismod, ut maximus massa pellentesque. Donec at tellus sed nisi condimentum sagittis nec ac sem. Aliquam congue ut leo vel fermentum. Morbi ornare quam vitae quam dapibus posuere. In non urna eu nulla eleifend consectetur id id sapien. In tempus arcu ac nibh condimentum placerat."
    mainTxt.appendChild(mainSecondP);

    const mainThirdP = document.createElement("p");
    mainThirdP.textContent = "Nunc tortor orci, scelerisque sed mollis ut, ullamcorper ut nisi. Vestibulum in faucibus odio. Donec vulputate, risus non aliquam fermentum, erat ante luctus nibh, ac porttitor nibh sapien quis eros. Aliquam turpis nisl, imperdiet quis pretium vitae, dapibus et lorem. Integer quis hendrerit felis. Cras non est luctus, bibendum justo ut, tincidunt orci. Integer ullamcorper purus non massa aliquam ullamcorper vitae vitae arcu. Fusce sed luctus massa. Cras sed diam ullamcorper, sodales elit a, pulvinar ipsum. Phasellus nec libero nulla."
    mainTxt.appendChild(mainThirdP);

    main.appendChild(mainTxt);

    const secondary = document.createElement("div");
    secondary.classList.add("container");

    const hours = document.createElement("div");
    hours.classList.add("hours");
    secondary.appendChild(hours);

    const hoursTitle = document.createElement("h2");
    hoursTitle.textContent = "Hours";
    hours.appendChild(hoursTitle);

    const hoursArr = [
        "Monday: 8am - 8pm",
        "Tuesday: 8am - 8pm",
        "Wednesday: 8am - 8pm",
        "Thursday: 8am - 8pm",
        "Friday: 8am - 8pm",
        "Saturday: 8am - 4pm"
    ];
    const hoursList = document.createElement("ul");
    hoursList.classList.add("hours-container");
    hoursArr.forEach(str => {
        const li = document.createElement("li");
        li.textContent = str;
        hoursList.appendChild(li);
    });
    hours.appendChild(hoursList);

    const locationsArr = [
        ["Main Location:", "350 5th Ave, New York, NY"],
        ["Second Location:", "6801 Hollywood Blvd, Los Angeles, CA"],
        ["Third Location:", "233 S Wacker Dr, Chicago, IL"]
    ];
    locationsArr.forEach(location => {
        const locationDiv = document.createElement("div");
        locationDiv.classList.add("location");

        const title = document.createElement("h2");
        title.textContent = location[0];

        const address = document.createElement("p");
        address.textContent = location[1];

        locationDiv.appendChild(title);
        locationDiv.appendChild(address);

        secondary.appendChild(locationDiv);
    });

    content.appendChild(main);
    content.appendChild(secondary);
};