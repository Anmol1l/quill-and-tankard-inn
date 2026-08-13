export default function createHome() {

    const contentHome = document.querySelector('#content');

    const name = document.createElement('h1');
    name.textContent = "Quill and Tankard";
    contentHome.appendChild(name);

    const mainText = document.createElement('div');
    mainText.id = "home";
    contentHome.appendChild(mainText);

    const p1 = document.createElement('p');
    p1.textContent = "Welcome to the Quill and Tankard—Oldtown's legendary riverside inn for over six hundred years.";

    const p2 = document.createElement('p');
    p2.textContent = "Whether you are looking to debate history over a pint of ale, enjoy a cup of our famously potent cider by the water, or simply watch the river roll past.";

    mainText.append(p1, p2);

    const quote = document.createElement('p');
    quote.classList = 'quote';
    quote.textContent = "Pouring inspiration for the realm's greatest maesters for over six hundred years."

    contentHome.appendChild(quote)

    const homeBtn = document.querySelector('#home-btn');
    const menuBtn = document.querySelector('#menu-btn');
    const lodgingsBtn = document.querySelector('#lodgings-btn');
    const aboutBtn = document.querySelector('#about-btn');

    homeBtn.style.borderBottom = "none";
    menuBtn.style.borderBottom = "4px solid #5d3223";
    lodgingsBtn.style.borderBottom = "4px solid #5d3223";
    aboutBtn.style.borderBottom = "4px solid #5d3223";


}