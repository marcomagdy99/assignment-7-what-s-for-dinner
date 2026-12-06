var recipes = [
  {
    id: 1,
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "images/lasagna.jpg",
    rating: 4.9,
    reviewsCount: 478,
    prepTime: "30 min",
    cookTime: "90 min",
    servings: "4 people",
    difficulty: "Intermediate",
    type: "Italian",
    extendedPrepWarning: true,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg",
    },
    chefTips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  {
    id: 2,
    name: "Grilled Chicken Alfredo",
    description:
      "Creamy fettuccine pasta topped with seasoned grilled chicken breast",
    image: "images/chicken-alfredo.jpg",
    rating: 4.8,
    reviewsCount: 342,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "3 people",
    difficulty: "Easy",
    type: "Italian",
    extendedPrepWarning: false,
    ingredients: [
      "350g fettuccine pasta",
      "2 large chicken breasts",
      "2 tbsp olive oil",
      "2 cups heavy cream",
      "1 cup grated parmesan cheese",
      "3 cloves garlic, minced",
      "2 tbsp unsalted butter",
      "Salt, black pepper, and Italian seasoning",
      "Fresh parsley, chopped",
    ],
    instructions: [
      "Season chicken breasts with salt, pepper, and Italian seasoning, then grill for 6-7 minutes per side.",
      "Boil fettuccine pasta in salted water until al dente, reserving 1/2 cup of pasta water.",
      "In a pan, melt butter and sauté minced garlic for 1 minute until fragrant.",
      "Pour in heavy cream and simmer gently for 5 minutes, then stir in parmesan cheese until melted.",
      "Toss pasta into the sauce, slice the grilled chicken on top, and garnish with parsley.",
    ],
    nutrition: {
      calories: "720 kcal",
      protein: "48g",
      carbohydrates: "52g",
      fat: "34g",
      fiber: "3g",
      sodium: "780mg",
    },
    chefTips: [
      "Slice the chicken against the grain for maximum tenderness",
      "Use freshly grated parmesan instead of pre-packaged for a smoother sauce",
      "Add a splash of reserved pasta water if the sauce gets too thick",
      "Serve immediately while the cream sauce is silky",
    ],
  },
  {
    id: 3,
    name: "Classic Beef Burger",
    description:
      "Juicy homemade beef patty with melted cheddar and caramelized onions",
    image: "images/beef-burger.jpg",
    rating: 4.7,
    reviewsCount: 519,
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "4 people",
    difficulty: "Easy",
    type: "American",
    extendedPrepWarning: false,
    ingredients: [
      "600g ground beef (80/20 lean-to-fat ratio)",
      "4 brioche burger buns",
      "4 slices aged cheddar cheese",
      "1 large onion, thinly sliced",
      "4 leaves iceberg lettuce",
      "1 large tomato, sliced",
      "4 tbsp burger sauce or mayonnaise",
      "1 tsp salt and 1/2 tsp black pepper",
    ],
    instructions: [
      "Divide ground beef into 4 equal portions and gently shape into patties slightly wider than the buns.",
      "Season both sides generously with salt and black pepper right before cooking.",
      "Caramelize sliced onions in a skillet over medium-low heat for 10 minutes.",
      "Sear patties on a hot skillet or grill for 3-4 minutes per side, adding cheddar in the final minute.",
      "Toast the brioche buns, spread sauce, and assemble with lettuce, tomato, patty, and onions.",
    ],
    nutrition: {
      calories: "640 kcal",
      protein: "38g",
      carbohydrates: "41g",
      fat: "35g",
      fiber: "3g",
      sodium: "850mg",
    },
    chefTips: [
      "Press a small dimple in the center of each patty so it stays flat while cooking",
      "Never press down on the burger with a spatula while it cooks",
      "Toast the buns with a light spread of butter to prevent sogginess",
      "Let the patties rest for 3 minutes before assembling",
    ],
  },
  {
    id: 4,
    name: "Egyptian Koshary",
    description:
      "Iconic Egyptian comfort bowl of rice, lentils, pasta, and spicy tomato sauce",
    image: "images/koshary.jpg",
    rating: 4.9,
    reviewsCount: 615,
    prepTime: "35 min",
    cookTime: "45 min",
    servings: "6 people",
    difficulty: "Medium",
    type: "Egyptian",
    extendedPrepWarning: true,
    ingredients: [
      "1 cup brown lentils",
      "1.5 cups Egyptian short-grain rice",
      "1 cup vermicelli (sha'reya)",
      "2 cups small elbow macaroni",
      "1 can chickpeas, drained",
      "3 large onions, thinly sliced",
      "500g tomato puree",
      "5 cloves garlic, minced",
      "3 tbsp white vinegar, cumin, and chili flakes",
    ],
    instructions: [
      "Fry sliced onions in oil until deep golden and crispy; drain on paper towels and save the onion oil.",
      "Boil brown lentils in water with cumin for 20 minutes until tender, then drain.",
      "Using some of the reserved onion oil, toast vermicelli until golden, add rice and water, and cook until fluffy.",
      "Boil macaroni separately until tender, and simmer tomato puree with garlic, vinegar, and cumin for 15 minutes.",
      "Layer rice, lentils, macaroni, tomato sauce, chickpeas, and top generously with crispy onions.",
    ],
    nutrition: {
      calories: "590 kcal",
      protein: "21g",
      carbohydrates: "98g",
      fat: "12g",
      fiber: "14g",
      sodium: "640mg",
    },
    chefTips: [
      "Use the oil from frying the onions to cook the rice and sauce for authentic flavor",
      "Coat the sliced onions lightly in cornstarch before frying for extra crunch",
      "Prepare a quick garlic-vinegar Daqqa on the side for serving",
      "Store each component separately if keeping leftovers",
    ],
  },
  {
    id: 5,
    name: "Garlic Butter Salmon",
    description: "Pan-seared salmon fillets glazed in lemon garlic herb butter",
    image: "images/salmon.jpg",
    rating: 4.8,
    reviewsCount: 289,
    prepTime: "10 min",
    cookTime: "12 min",
    servings: "2 people",
    difficulty: "Easy",
    type: "Mediterranean",
    extendedPrepWarning: false,
    ingredients: [
      "2 salmon fillets (200g each)",
      "3 tbsp unsalted butter",
      "4 cloves garlic, minced",
      "1 tbsp olive oil",
      "Juice of 1 fresh lemon",
      "1 tbsp fresh dill, chopped",
      "Salt and freshly cracked black pepper",
      "Lemon slices for garnish",
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels and season both sides with salt and pepper.",
      "Heat olive oil in a skillet over medium-high heat and place salmon skin-side down.",
      "Sear for 4-5 minutes until the skin is crispy, then flip carefully.",
      "Add butter, minced garlic, and lemon juice to the pan, basting the salmon for 2-3 minutes.",
      "Remove from heat, sprinkle with fresh dill, and serve with lemon slices.",
    ],
    nutrition: {
      calories: "510 kcal",
      protein: "40g",
      carbohydrates: "4g",
      fat: "36g",
      fiber: "1g",
      sodium: "490mg",
    },
    chefTips: [
      "Ensure the salmon skin is completely dry before placing it in the hot pan",
      "Do not move the salmon during the first 4 minutes so the skin crisps cleanly",
      "Avoid overcooking; salmon is best when slightly translucent in the very center",
      "Pair with roasted asparagus or steamed jasmine rice",
    ],
  },
  {
    id: 6,
    name: "Chicken Shawarma Bowl",
    description:
      "Spiced Middle Eastern marinated chicken served over yellow rice with garlic sauce",
    image: "images/shawarma-bowl.jpg",
    rating: 4.9,
    reviewsCount: 410,
    prepTime: "40 min",
    cookTime: "25 min",
    servings: "4 people",
    difficulty: "Medium",
    type: "Middle Eastern",
    extendedPrepWarning: true,
    ingredients: [
      "600g boneless chicken thighs, sliced",
      "2 tbsp plain yogurt",
      "2 tbsp olive oil",
      "1 tbsp shawarma spice blend",
      "1 tsp paprika, turmeric, and cumin",
      "2 cups basmati rice",
      "1/2 cup toum (garlic sauce)",
      "Diced cucumber, tomatoes, and pickled turnips",
    ],
    instructions: [
      "Marinate sliced chicken thighs in yogurt, olive oil, lemon juice, and spices for at least 30 minutes.",
      "Cook basmati rice with a pinch of turmeric and chicken broth until tender.",
      "Sear the marinated chicken in a hot cast-iron skillet until charred at the edges and fully cooked.",
      "Assemble bowls with a base of yellow rice, topped with warm shawarma chicken.",
      "Add fresh diced vegetables, pickles, and a generous drizzle of garlic sauce.",
    ],
    nutrition: {
      calories: "615 kcal",
      protein: "44g",
      carbohydrates: "56g",
      fat: "23g",
      fiber: "4g",
      sodium: "790mg",
    },
    chefTips: [
      "Chicken thighs stay much juicier than breasts under high-heat searing",
      "Let the chicken marinate overnight in the fridge if you have extra time",
      "Char the chicken in batches so the pan stays hot and doesn't steam the meat",
      "Warm pita bread triangles make a great side addition",
    ],
  },
];

var currentIndex = 0;

function showRandomMeal() {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  var meal = recipes[randomIndex];

  document.getElementById("difficulty").innerHTML = meal.difficulty;
  document.getElementById("type").innerHTML = meal.type;
  document.getElementById("recipe-name").innerHTML = meal.name;
  document.getElementById("recipe-desc").innerHTML = meal.description;
  document.getElementById("prep-time").innerHTML = meal.prepTime;
  document.getElementById("cook-time").innerHTML = meal.cookTime;
  document.getElementById("servings").innerHTML = meal.servings;

  var warningBox = document.getElementById("extended-warning");
  if (meal.extendedPrepWarning == true) {
    warningBox.classList.remove("d-none");
  } else {
    warningBox.classList.add("d-none");
  }

  var ingredientsHTML = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    ingredientsHTML += `<li class="mb-2"><span class="badge bg-warning text-dark me-2">${i + 1}</span>${meal.ingredients[i]}</li>`;
  }
  document.getElementById("ingredients-list").innerHTML = ingredientsHTML;

  var instructionsHTML = "";
  for (var j = 0; j < meal.instructions.length; j++) {
    instructionsHTML += `<li class="mb-3"> ${meal.instructions[j]} </li>`;
  }
  document.getElementById("instructions-list").innerHTML = instructionsHTML;

  document.getElementById("nut-calories").innerHTML = meal.nutrition.calories;
  document.getElementById("nut-protein").innerHTML = meal.nutrition.protein;
  document.getElementById("nut-carbs").innerHTML = meal.nutrition.carbohydrates;
  document.getElementById("nut-fat").innerHTML = meal.nutrition.fat;
  document.getElementById("nut-fiber").innerHTML = meal.nutrition.fiber;
  document.getElementById("nut-sodium").innerHTML = meal.nutrition.sodium;

  var tipsHTML = "";
  for (var k = 0; k < meal.chefTips.length; k++) {
    tipsHTML += `<li class="mb-2">💡 ${meal.chefTips[k]}</li>`;
  }
  document.getElementById("tips-list").innerHTML = tipsHTML;

  currentIndex++;
  if (currentIndex >= recipes.length) {
    currentIndex = 0;
  }
}

showRandomMeal();
