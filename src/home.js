import restImg from './EpicRest.png';

export const home = () => {
    content.innerHTML = "";

    const container = document.createElement("div")
    container.classList.add("container")

    const restLogo = document.createElement("img");
    restLogo.src = restImg;
    restLogo.classList.add("logo");
    container.appendChild(restLogo);

    const homeTxt = document.createElement("div");
    homeTxt.classList.add("txt-container");

    const title = document.createElement("h1");
    title.textContent = "EPIC RESTAURANT";
    homeTxt.appendChild(title);

    const firstP = document.createElement("p");
    firstP.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam vitae luctus magna. Nam in enim at orci commodo aliquet. Duis fermentum nibh eget lorem accumsan placerat. Nullam vehicula lacinia eros sit amet placerat. Etiam et viverra mi, eu semper metus. Donec felis lorem, malesuada vel ante eget, maximus accumsan sapien. Phasellus arcu dolor, molestie quis lobortis sed, eleifend eget sapien. Praesent leo tortor, eleifend a volutpat vitae, commodo vitae tellus. Aenean et nulla elementum, dignissim nisi sed, convallis nibh. Suspendisse mollis metus sed nisi placerat, et pharetra urna dapibus. Suspendisse potenti. Nunc vehicula imperdiet magna vel molestie. Fusce non dolor ex.";
    homeTxt.appendChild(firstP);

    const secondP = document.createElement("p");
    secondP.textContent = "Integer convallis arcu dictum tristique feugiat. Sed sagittis purus at metus euismod, ut maximus massa pellentesque. Donec at tellus sed nisi condimentum sagittis nec ac sem. Aliquam congue ut leo vel fermentum. Morbi ornare quam vitae quam dapibus posuere. In non urna eu nulla eleifend consectetur id id sapien. In tempus arcu ac nibh condimentum placerat."
    homeTxt.appendChild(secondP);

    const thirdP = document.createElement("p");
    thirdP.textContent = "Nunc tortor orci, scelerisque sed mollis ut, ullamcorper ut nisi. Vestibulum in faucibus odio. Donec vulputate, risus non aliquam fermentum, erat ante luctus nibh, ac porttitor nibh sapien quis eros. Aliquam turpis nisl, imperdiet quis pretium vitae, dapibus et lorem. Integer quis hendrerit felis. Cras non est luctus, bibendum justo ut, tincidunt orci. Integer ullamcorper purus non massa aliquam ullamcorper vitae vitae arcu. Fusce sed luctus massa. Cras sed diam ullamcorper, sodales elit a, pulvinar ipsum. Phasellus nec libero nulla."
    homeTxt.appendChild(thirdP);

    container.appendChild(homeTxt);
    content.appendChild(container);
}