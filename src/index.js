import "./styles.css";
import "./home.css";
import "./about.css";
import "./menu.css";
import { home } from "./home.js";
import { menu } from "./menu.js";
import { about } from "./about.js";

const homeBtn = document.getElementById("home");
const menuBtn = document.getElementById("menu");
const aboutBtn = document.getElementById("about");

home();

homeBtn.addEventListener("click", home);
menuBtn.addEventListener("click", menu);
aboutBtn.addEventListener("click", about);