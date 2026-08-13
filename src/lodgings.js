export default function createLodgings() {

    const contentLodgings = document.querySelector('#content');
    contentLodgings.innerHTML = `

        <div id="lodgings">
                <h1>Lodgings</h1>
                <div class="items">
                    <p>Common room</p>
                    <p>1 star/night</p>

                    <p>Private room</p>
                    <p>1 stag/night</p>

                    <p>Fine chamber</p>
                    <p>3 stags/night</p>

                    <p>Maester's chamber</p>
                    <p>5 stags/night</p>

                </div>
        </div> `;

    const homeBtn = document.querySelector('#home-btn');
    const menuBtn = document.querySelector('#menu-btn');
    const lodgingsBtn = document.querySelector('#lodgings-btn');
    const aboutBtn = document.querySelector('#about-btn');

    homeBtn.style.borderBottom = "4px solid #5d3223";
    menuBtn.style.borderBottom = "4px solid #5d3223";
    lodgingsBtn.style.borderBottom = "none";
    aboutBtn.style.borderBottom = "4px solid #5d3223";

}