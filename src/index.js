import "./styles.css";
import createHome from "./home.js";
import createMenu from "./menu.js"
import createLodgings from "./lodgings.js"
import createAbout from "./about.js"

const content = document.querySelector('#content')
function clearContent() {
    content.replaceChildren();
}

const homeBtn = document.querySelector('#home-btn');
const menuBtn = document.querySelector('#menu-btn');
const lodgingsBtn = document.querySelector('#lodgings-btn');
const aboutBtn = document.querySelector('#about-btn');

createHome();

homeBtn.addEventListener('click', () => {
    clearContent();
    createHome();
});

menuBtn.addEventListener('click', () => {
    clearContent();
    createMenu();
});

lodgingsBtn.addEventListener('click', () => {
    clearContent();
    createLodgings();
});

aboutBtn.addEventListener('click', () => {
    clearContent();
    createAbout();
});