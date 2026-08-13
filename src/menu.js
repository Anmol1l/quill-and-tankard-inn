export default function createMenu() {
    const contentMain = document.querySelector('#content')


    contentMain.innerHTML = `
        <div id="menu">
                <div class="cellar">
                    <h1>From The Cellar</h1>
                    <div class="items">
                        <p>The Quill & Tankard Cider</p>
                        <p>1 star</p>
                        <p>Arbor Gold</p>
                        <p>2 stars</p>
                        <p>Honeywine</p>
                        <p>3 stars</p>
                        <p>Black Ale</p>
                        <p>2 pennies</p>
                        <p>Small Beer</p>
                        <p>1 penny</p>
                    </div>
                </div>

                <div class="kitchen">
                    <h1>From The Kitchen</h1>
                    <div class="items">
                        <p>Honeyed Ham</p>
                        <p>1 star</p>
                        <p>Mutton with Onions</p>
                        <p>7 pennies</p>
                        <p>Roasted Chicken</p>
                        <p>6 pennies</p>
                        <p>The Oldtown Stew</p>
                        <p>5 pennies</p>
                        <p>Pickled Onions</p>
                        <p>1 penny</p>
                    </div>
                </div>

                <div class="kitchen">
                    <h1>From The Bakery</h1>
                    <div class="items">
                        <p>Brown Bread & Butter</p>
                        <p>1 penny</p>
                        <p>Honey Cakes</p>
                        <p>4 pennies</p>
                        <p>Apple Tart</p>
                        <p>2 pennies</p>
                    </div>
                </div>

                <div class="special-section">
                    <h1>The Maester's Special</h1>
                    <div class="special">
                        <div>
                            <p>The Six Hundred</p>
                            <p class="info">2 tankards house cider, a plate of honeyed ham, warm brown bread, aged cheese, roasted apples, and honey cakes.</p>
                        </div>
                        <p>2 stag</p>

                        <div>
                            <p>The Maester's Board</p>
                            <p class="info">A tankard of house cider, brown bread, aged cheese, cured meats, apples, and pickled onions.</p>
                        </div>
                        <p>1 stag</p>
                    </div>

                </div>
        </div>`;

    const homeBtn = document.querySelector('#home-btn');
    const menuBtn = document.querySelector('#menu-btn');
    const lodgingsBtn = document.querySelector('#lodgings-btn');
    const aboutBtn = document.querySelector('#about-btn');

    homeBtn.style.borderBottom = "4px solid #5d3223";
    menuBtn.style.borderBottom = "none";
    lodgingsBtn.style.borderBottom = "4px solid #5d3223";
    aboutBtn.style.borderBottom = "4px solid #5d3223";
}