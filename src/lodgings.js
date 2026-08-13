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

const buttonLodgings = document.querySelector("nav > button+button+button");
buttonLodgings.style.borderBottom = "none";