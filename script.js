// ===============================
// CookFromHome - script.js
// ===============================

// Get HTML elements
const input = document.getElementById("ingredientInput");
const button = document.getElementById("findButton");
const results = document.getElementById("results");


// ===============================
// RECIPE DATA
// ===============================

const recipesData = {

    egg: [
        {
            name: "Masala Omelette",
            time: "10 min",
            level: "Easy",
            items: "Egg • Onion • Chilli",
            ingredients: [
                "2 Eggs",
                "1 Onion",
                "2 Green Chillies",
                "Salt",
                "1 tbsp Oil"
            ],
            steps: [
                "Break the eggs into a bowl.",
                "Add chopped onion and green chilli.",
                "Add salt and mix well.",
                "Heat oil in a pan.",
                "Pour the egg mixture into the pan.",
                "Cook both sides until golden.",
                "Serve hot!"
            ]
        },

        {
            name: "Egg Bhurji",
            time: "15 min",
            level: "Easy",
            items: "Egg • Tomato • Onion",
            ingredients: [
                "2 Eggs",
                "1 Tomato",
                "1 Onion",
                "2 Green Chillies",
                "Salt",
                "1 tbsp Oil"
            ],
            steps: [
                "Heat oil in a pan.",
                "Add chopped onion and chilli.",
                "Add chopped tomato and cook well.",
                "Beat the eggs in a bowl.",
                "Pour the eggs into the pan.",
                "Mix continuously until cooked.",
                "Serve hot with bread or chapati."
            ]
        },

        {
            name: "Egg Tomato Curry",
            time: "25 min",
            level: "Medium",
            items: "Egg • Tomato • Spices",
            ingredients: [
                "3 Boiled Eggs",
                "2 Tomatoes",
                "1 Onion",
                "1 tsp Chilli Powder",
                "1/2 tsp Turmeric",
                "Salt",
                "2 tbsp Oil"
            ],
            steps: [
                "Boil the eggs and remove the shells.",
                "Heat oil in a pan.",
                "Add onion and cook until soft.",
                "Add chopped tomatoes.",
                "Add turmeric, chilli powder and salt.",
                "Cook until the tomatoes become soft.",
                "Add the boiled eggs.",
                "Cook for 5 more minutes and serve."
            ]
        }
    ],


    tomato: [
        {
            name: "Tomato Omelette",
            time: "15 min",
            level: "Easy",
            items: "Tomato • Egg • Onion",
            ingredients: [
                "2 Eggs",
                "1 Tomato",
                "1 Onion",
                "Salt",
                "1 tbsp Oil"
            ],
            steps: [
                "Beat the eggs in a bowl.",
                "Add chopped tomato and onion.",
                "Add salt and mix well.",
                "Heat oil in a pan.",
                "Pour the mixture into the pan.",
                "Cook both sides.",
                "Serve hot!"
            ]
        },

        {
            name: "Tomato Curry",
            time: "20 min",
            level: "Easy",
            items: "Tomato • Onion • Spices",
            ingredients: [
                "3 Tomatoes",
                "1 Onion",
                "1 tsp Chilli Powder",
                "1/2 tsp Turmeric",
                "Salt",
                "2 tbsp Oil"
            ],
            steps: [
                "Heat oil in a pan.",
                "Add chopped onion.",
                "Add tomatoes and cook well.",
                "Add turmeric and chilli powder.",
                "Add salt.",
                "Cook until the tomatoes become soft.",
                "Serve with rice or chapati."
            ]
        },

        {
            name: "Tomato Rice",
            time: "25 min",
            level: "Medium",
            items: "Tomato • Rice • Spices",
            ingredients: [
                "1 cup Cooked Rice",
                "2 Tomatoes",
                "1 Onion",
                "Green Chilli",
                "Salt",
                "1 tbsp Oil"
            ],
            steps: [
                "Heat oil in a pan.",
                "Add onion and green chilli.",
                "Add chopped tomatoes.",
                "Cook until soft.",
                "Add salt and spices.",
                "Add cooked rice.",
                "Mix everything well.",
                "Serve hot!"
            ]
        }
    ],


    potato: [
        {
            name: "Potato Fry",
            time: "20 min",
            level: "Easy",
            items: "Potato • Onion • Spices",
            ingredients: [
                "3 Potatoes",
                "1 Onion",
                "1 tsp Chilli Powder",
                "1/2 tsp Turmeric",
                "Salt",
                "2 tbsp Oil"
            ],
            steps: [
                "Peel and cut the potatoes.",
                "Heat oil in a pan.",
                "Add onion and cook slightly.",
                "Add potatoes.",
                "Add turmeric, chilli powder and salt.",
                "Cook until potatoes are crispy.",
                "Serve hot!"
            ]
        },

        {
            name: "Aloo Curry",
            time: "30 min",
            level: "Medium",
            items: "Potato • Tomato • Spices",
            ingredients: [
                "3 Potatoes",
                "2 Tomatoes",
                "1 Onion",
                "Chilli Powder",
                "Turmeric",
                "Salt"
            ],
            steps: [
                "Boil and cut the potatoes.",
                "Heat oil in a pan.",
                "Add onion and tomatoes.",
                "Add spices and salt.",
                "Cook until the tomatoes become soft.",
                "Add potatoes.",
                "Add some water and cook for 10 minutes.",
                "Serve with rice or chapati."
            ]
        },

        {
            name: "Potato Masala",
            time: "20 min",
            level: "Easy",
            items: "Potato • Onion • Chilli",
            ingredients: [
                "3 Potatoes",
                "1 Onion",
                "2 Green Chillies",
                "Salt",
                "1 tbsp Oil"
            ],
            steps: [
                "Boil the potatoes.",
                "Mash them lightly.",
                "Heat oil in a pan.",
                "Add onion and green chilli.",
                "Add mashed potatoes.",
                "Add salt and mix well.",
                "Cook for a few minutes.",
                "Serve hot!"
            ]
        }
    ]
};


// ===============================
// FIND RECIPES BUTTON
// ===============================

button.onclick = function () {

    const ingredient = input.value.toLowerCase().trim();

    // Empty input
    if (ingredient === "") {

        results.innerHTML =
            "<p class='message'>🥕 Enter an ingredient first!</p>";

        return;
    }


    let recipes = [];
    let category = "";


    // Check ingredient
    if (ingredient.includes("egg")) {

        recipes = recipesData.egg;
        category = "egg";

    }
    else if (ingredient.includes("tomato")) {

        recipes = recipesData.tomato;
        category = "tomato";

    }
    else if (ingredient.includes("potato")) {

        recipes = recipesData.potato;
        category = "potato";

    }
    else {

        results.innerHTML =
            "<p class='message'>😅 Try Egg, Tomato or Potato.</p>";

        return;
    }


    // Recipe heading
    results.innerHTML =
        "<h2 class='result-title'>🍽️ Recipes for " +
        ingredient +
        "</h2>";


    // Display recipes
    recipes.forEach(function (recipe, index) {

        results.innerHTML += `

            <div class="recipe-card">

                <div class="recipe-icon">
                    🍳
                </div>

                <div class="recipe-info">

                    <h3>
                        ${recipe.name}
                    </h3>

                    <p>
                        ⏱️ ${recipe.time}
                        &nbsp; • &nbsp;
                        ⭐ ${recipe.level}
                    </p>

                    <p class="items">
                        ${recipe.items}
                    </p>

                    <button
                        class="view-btn"
                        onclick="showRecipe(${index}, '${category}')">

                        View Recipe →

                    </button>

                </div>

            </div>

        `;
    });
};


// ===============================
// SHOW RECIPE
// ===============================

window.showRecipe = function (index, category) {

    let recipes;


    if (category === "egg") {

        recipes = recipesData.egg;

    }
    else if (category === "tomato") {

        recipes = recipesData.tomato;

    }
    else if (category === "potato") {

        recipes = recipesData.potato;

    }
    else {

        return;
    }


    const recipe = recipes[index];


    if (!recipe) {
        return;
    }


    // Show full recipe
    results.innerHTML = `

        <div class="full-recipe">

            <button
                class="back-btn"
                onclick="showAllRecipes('${category}')">

                ← Back to Recipes

            </button>


            <div class="recipe-big-icon">
                🍳
            </div>


            <h2>
                ${recipe.name}
            </h2>


            <p class="recipe-meta">
                ⏱️ ${recipe.time}
                &nbsp; • &nbsp;
                ⭐ ${recipe.level}
            </p>


            <h3>
                🛒 Ingredients
            </h3>


            <ul>

                ${recipe.ingredients.map(function (item) {

                    return `<li>${item}</li>`;

                }).join("")}

            </ul>


            <h3>
                👩‍🍳 How to make
            </h3>


            <ol>

                ${recipe.steps.map(function (step) {

                    return `<li>${step}</li>`;

                }).join("")}

            </ol>


            <button
                class="back-btn"
                onclick="showAllRecipes('${category}')">

                ← Back

            </button>

        </div>

    `;
};


// ===============================
// SHOW ALL RECIPES AGAIN
// ===============================

window.showAllRecipes = function (category) {

    let recipes = recipesData[category];

    if (!recipes) {
        return;
    }


    results.innerHTML =
        "<h2 class='result-title'>🍽️ Recipes</h2>";


    recipes.forEach(function (recipe, index) {

        results.innerHTML += `

            <div class="recipe-card">

                <div class="recipe-icon">
                    🍳
                </div>

                <div class="recipe-info">

                    <h3>
                        ${recipe.name}
                    </h3>

                    <p>
                        ⏱️ ${recipe.time}
                        &nbsp; • &nbsp;
                        ⭐ ${recipe.level}
                    </p>

                    <p class="items">
                        ${recipe.items}
                    </p>

                    <button
                        class="view-btn"
                        onclick="showRecipe(${index}, '${category}')">

                        View Recipe →

                    </button>

                </div>

            </div>

        `;
    });
};
;