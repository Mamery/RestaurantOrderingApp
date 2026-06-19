


















/* =========================
   RESET CSS
========================= */

*,
*::before,
*::after {
    box-sizing: border-box;
}

body,
h1,
h2,
h3,
h4,
p,
ul {
    margin: 0;
    padding: 0;
}

/* =========================
   VARIABLES
========================= */

:root {
    --color-background: #8B8B8B;
    --color-surface: #FFFFFF;
    --color-primary: antiquewhite;
    --color-text: #000000;
    --color-muted: #6B6B6B;

    --max-width: 700px;

    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    --spacing-md: 2rem;
    --spacing-lg: 4rem;

    --radius: 8px;
}

/* =========================
   GLOBAL
========================= */

body {
    min-height: 100vh;

    display: flex;
    flex-direction: column;

    background-color: var(--color-background);

    font-family: "DM Sans", sans-serif;
    color: var(--color-text);

    line-height: 1.5;
}

img {
    display: block;
    max-width: 100%;
}

a {
    text-decoration: none;
    color: inherit;
}

/* =========================
   HERO / HEADER
========================= */

.hero {
    background-image: url("images/backgrounResto.avif");
    background-size: cover;
    background-position: center;

    padding: var(--spacing-sm);

    color: var(--color-primary);
}

.navbar {
    width: 100%;
    max-width: var(--max-width);

    margin: 0 auto;

    display: flex;
    justify-content: space-between;
    align-items: center;

    gap: var(--spacing-sm);
}

.logo {
    width: 60px;
    height: 60px;
    object-fit: cover;

    border-radius: 50%;
}

.nav-links {
    list-style: none;

    display: flex;
    align-items: center;
    gap: var(--spacing-sm);

    flex-wrap: wrap;
}

.nav-links a {
    background-color: var(--color-primary);

    color: var(--color-text);

    padding: 0.35rem 0.75rem;

    border-radius: var(--radius);

    font-weight: 700;

    transition: opacity 0.2s ease;
}

.nav-links a:hover {
    opacity: 0.8;
}

.hero-content {
    max-width: var(--max-width);

    margin: 0 auto;

    padding: var(--spacing-lg) var(--spacing-sm);

    text-align: center;
}

.hero-content h1 {
    font-family: "Bodoni Moda", serif;

    font-size: clamp(2rem, 5vw, 4rem);

    line-height: 1.2;
}

/* =========================
   MAIN CONTENT
========================= */

.main-content {
    flex: 1;

    width: 100%;
    max-width: var(--max-width);

    margin: 0 auto;

    background-color: var(--color-surface);

    padding: var(--spacing-md);
}

.menu-section {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
}

/* Example reusable card */

.menu-item {
    display: flex;
    gap: var(--spacing-sm);

    align-items: center;
}

.menu-item img {
    width: 120px;
    height: 120px;

    object-fit: cover;

    border-radius: var(--radius);
}

.menu-item-content {
    flex: 1;
}

.menu-item-title {
    font-size: 1.2rem;
    margin-bottom: 0.25rem;
}

.menu-item-description {
    color: var(--color-muted);
    font-size: 0.95rem;
}

/* =========================
   BUTTONS
========================= */

button {
    width: 40px;
    height: 40px;

    border: 1px solid #CCCCCC;
    border-radius: 50%;

    background-color: white;

    cursor: pointer;

    transition:
        background-color 0.2s ease,
        color 0.2s ease;
}

button:hover {
    background-color: black;
    color: white;
}

/* =========================
   FOOTER
========================= */

.footer {
    background-image: url("images/backgrounResto.avif");
    background-size: cover;
    background-position: center;

    color: var(--color-primary);

    text-align: center;

    padding: var(--spacing-md);
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 600px) {

    .navbar {
        flex-direction: column;
    }

    .nav-links {
        justify-content: center;
    }

    .menu-item {
        flex-direction: column;
        align-items: flex-start;
    }

    .menu-item img {
        width: 100%;
        height: auto;
    }
}




<!-- <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Restaurant</title> -->

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;700&family=DM+Sans:wght@400;500;700&display=swap"
        rel="stylesheet">

    <!-- Font Awesome -->
    <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">

    <link rel="stylesheet" href="index.css">
<!-- </head>

<body> -->

    <header class="hero">

        <nav class="navbar">

            <img
                class="logo"
                src="images/nedladdning.png"
                alt="Restaurant logo">

            <ul class="nav-links">
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Menu</a></li>
                <li><a href="#">Contact</a></li>

                <li>
                    <a href="#" aria-label="Shopping cart">
                        <i class="fa-solid fa-cart-plus"></i>
                    </a>
                </li>
            </ul>

        </nav>

        <div class="hero-content">
            <h1>It is not just food, it is an experience</h1>
        </div>

    </header>

    <main class="main-content">

        <section class="menu-section">

            <!-- Dynamic menu items go here -->

        </section>

    </main>

    <footer class="footer">
        <p>© 2026 Restaurant Name</p>
    </footer>

    <script src="index.js" type="module"></script>

<!-- </body>
</html> -->






// let arrayPrice = []
// const buttons = document.querySelectorAll(".selectedFood")
// buttons.forEach(button => {
// button.addEventListener("click", function (e) {
// const chosenArray = menuArray.filter((food) => {
// if (food.id === Number(e.target.dataset.share)) {
// return food
// }
// })
// let selectedGroupFood = chosenArray.map((item) => {
// arrayPrice.push(item.price)
// return `

// <div class="menu-item">
    // <img src="${item.image}" class="menu-image">
    // <div class="menu-item-content">
        // <h4 class="menu-item-title">${item.name}</h4>
        // <p class="menu-item-description">
            // ${item.presentation}
            // </p>

        // <h5>${item.price}</h5>
        // </div>

    // </div>

// <div class="border"></div>

// <h1 class="orderHeader">Your Order</h1>
// <div class="menu-order>
//                         <h4 class=" menu-item-title">${item.name}</h4>
    // <p class="order-remove" id="order-remove">remove</p>
    // <h5>${item.price}</h5>
    // </div>

// </div>
// <div class="border">


    // </div>
// <div class="menu-item" id="orderSection" style="display:none">
    // <h3 class="order-total">Total Price</h3>
    // <p class="order-total">850kr</p>
    // </div>

// `
// })
// //Get existing items as an array of Object
// let getSelectedItemsFromLocalstorage = JSON.parse(localStorage.getItem("selectedGroupFood")) || []
// // The spread operator ... takes away the curley bracket. Only objects inside the selectedGroupFood array
// //are pushed to getSelectedItemsFromLocalstorage
// getSelectedItemsFromLocalstorage.push(...selectedGroupFood)
// // Save getSelectedItemsFromLocalstorage to localStorage
// // localStorage.setItem("selectedGroupFood", JSON.stringify(getSelectedItemsFromLocalstorage))

// if (getSelectedItemsFromLocalstorage.length === 0) {

// //Render the page
// document.getElementById("menu-section").innerHTML = []

// } {
// document.getElementById("menu-section").innerHTML = getSelectedItemsFromLocalstorage.join(" ")
// }


// })
// })