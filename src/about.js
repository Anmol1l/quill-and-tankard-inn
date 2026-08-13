export default function createAbout() {

    const contentAbout = document.querySelector('#content');
    contentAbout.innerHTML = `
        <div id="about">
                <h1>About Us</h1>
                <div class="para">
                    <h2>Six hundred years of good company</h2>
                    <p>
                        Upon a small island in the Honeywine, beneath the shadow of the Hightower, stands an inn that
                        has
                        welcomed travelers, merchants, sailors, scholars, and maesters for more than six hundred years.
                    </p>
                    <p>
                        The Quill & Tankard has long been a favored gathering place for those who come to Oldtown in
                        search
                        of knowledge, news, good company, and a strong cup of cider.
                    </p>
                    <p>
                        Our cider is pressed from the finest apples of the Reach, our kitchens serve honest fare, and
                        our
                        common room has seen more stories told than most septons could count.
                    </p>
                </div>

                <div class="para">
                    <h2>Under The Hightower</h2>
                    <p>
                        The Quill & Tankard is proud to stand within the city of Oldtown, beneath the protection and
                        lordship of <strong>House Hightower</strong>.
                    </p>
                    <p>
                        We offer our humble respects to <strong>Lord Leyton Hightower, Lord of Oldtown and Beacon of the
                            South</strong>, whose wisdom and stewardship have long watched over this ancient city.
                    </p>
                    <p>
                        May the Hightower's light continue to shine over Oldtown, and may its bells never cease to call
                        travelers safely home.
                    </p>
                </div>

                <div class="para">
                    <h2>Six centuries and counting</h2>

                    <p>
                        Through changing kings, passing wars, and generations of lords, the Quill & Tankard has
                        remained.
                        <br>
                        The names above the throne may change. The banners in the streets may change. Even the faces
                        around our tables will one day change.
                    </p>

                    <p>
                        But the fire burns.
                    </p>

                    <p>
                        The cider flows
                    </p>

                    <p>
                        And there will always be a chair waiting for the next traveler.
                    </p>

                </div>

                <div class="para">
                    <h2>The Quill & Tankard</h2>
                    <p class="quote">Pouring inspiration for the realm's greatest maesters for over six hundred years.</p>
                </div>

        </div>`;

    const homeBtn = document.querySelector('#home-btn');
    const menuBtn = document.querySelector('#menu-btn');
    const lodgingsBtn = document.querySelector('#lodgings-btn');
    const aboutBtn = document.querySelector('#about-btn');

    homeBtn.style.borderBottom = "4px solid #5d3223";
    menuBtn.style.borderBottom = "4px solid #5d322";
    lodgingsBtn.style.borderBottom = "4px solid #5d3223";
    aboutBtn.style.borderBottom = "none";
}