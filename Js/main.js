const RECIPES = [
    {
        id: "carbonara",
        title: "Creamy Spaghetti Carbonara",
        description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        image: "Images/carbonara.jpg",
        rating: 4.8,
        reviews: 234,
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        difficulty: "Easy",
        cuisine: "Italian",
        ingredients: [
            "400g spaghetti pasta",
            "200g pancetta or guanciale, diced",
            "4 large eggs",
            "100g Pecorino Romano cheese, grated",
            "50g Parmesan cheese, grated",
            "Freshly ground black pepper",
            "Salt for pasta water"
        ],
        instructions: [
            "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
            "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
            "In a bowl, whisk together eggs, grated Pecorino Romano, Parmesan, and plenty of black pepper.",
            "Reserve 1 cup of pasta cooking water before draining. Add hot pasta to the skillet with pancetta.",
            "Remove from heat. Quickly pour in egg mixture while tossing vigorously. Add pasta water as needed to create a creamy sauce.",
            "Serve immediately with extra cheese and black pepper on top."
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "28g",
            carbs: "62g",
            fat: "18g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: [
            "Use room temperature eggs for a smoother sauce consistency",
            "Work quickly when mixing eggs with hot pasta to avoid scrambling",
            "Reserve extra pasta water - it's the secret to silky carbonara",
            "Never add cream - authentic carbonara gets its creaminess from eggs and cheese"
        ]
    },
    {
        id: "shakshuka",
        title: "Smoky Skillet Shakshuka",
        description: "Poached eggs simmered in a rich spiced tomato and roasted pepper sauce",
        image: "Images/shakshuka.jpg",
        rating: 4.9,
        reviews: 412,
        prepTime: 15,
        cookTime: 25,
        servings: 3,
        difficulty: "Easy",
        cuisine: "Middle Eastern",
        ingredients: [
            "6 large eggs",
            "800g crushed San Marzano tomatoes",
            "1 red bell pepper, finely diced",
            "1 medium yellow onion, diced",
            "3 cloves garlic, minced",
            "2 tsp smoked paprika & 1 tsp ground cumin",
            "Fresh cilantro and parsley for garnish"
        ],
        instructions: [
            "Heat olive oil in a large deep skillet over medium heat and saute onion and bell pepper until softened.",
            "Stir in minced garlic, smoked paprika, cumin, salt, and chili flakes for 1 minute until fragrant.",
            "Pour in crushed tomatoes and simmer gently for 12-15 minutes until thick and rich.",
            "Use a spoon to make 6 small wells in the sauce and crack an egg into each well.",
            "Cover the skillet and cook for 6-8 minutes until the egg whites are set and yolks remain runny."
        ],
        nutrition: {
            calories: "340 kcal",
            protein: "19g",
            carbs: "24g",
            fat: "19g",
            fiber: "6g",
            sodium: "590mg"
        },
        tips: [
            "Serve straight from the skillet with warm crusty sourdough or pita bread",
            "Crumble feta cheese on top right before serving for extra richness"
        ]
    },
    {
        id: "beef-birria-tacos",
        title: "Slow-Simmered Beef Birria Tacos",
        description: "Crisp folded corn tortillas stuffed with tender chili-braised beef and melted cheese",
        image: "Images/tacos.jpg",
        rating: 4.9,
        reviews: 528,
        prepTime: 25,
        cookTime: 45,
        servings: 4,
        difficulty: "Medium",
        cuisine: "Mexican",
        ingredients: [
            "900g beef chuck roast, cut into chunks",
            "8 small white corn tortillas",
            "200g shredded Oaxaca or mozzarella cheese",
            "4 dried guajillo chilies, stemmed and seeded",
            "3 cloves garlic, 1 cinnamon stick, 1 tsp oregano",
            "Fresh cilantro, diced white onion, and lime wedges"
        ],
        instructions: [
            "Toast dried chilies in a dry pan for 30 seconds, then soak in hot water for 15 minutes.",
            "Blend soaked chilies with garlic, spices, and broth into a smooth red adobo sauce.",
            "Sear beef chunks in a Dutch oven, pour over the chili sauce, and simmer until fork-tender.",
            "Shred the beef finely and skim the flavorful red oil from the top of the broth.",
            "Dip tortillas in the broth, fill with beef and cheese, and griddle until crisp and golden."
        ],
        nutrition: {
            calories: "640 kcal",
            protein: "44g",
            carbs: "38g",
            fat: "34g",
            fiber: "5g",
            sodium: "790mg"
        },
        tips: [
            "Let the braised beef rest in the broth for 10 minutes before shredding",
            "Serve small bowls of warm consomme alongside the tacos for dipping"
        ]
    },
    {
        id: "teriyaki-salmon",
        title: "Glazed Teriyaki Salmon Bowl",
        description: "Pan-seared salmon with glossy citrus teriyaki, jasmine rice, and edamame",
        image: "Images/Teriyaki-Salmon-2.jpg",
        rating: 4.7,
        reviews: 189,
        prepTime: 12,
        cookTime: 18,
        servings: 2,
        difficulty: "Easy",
        cuisine: "Asian",
        ingredients: [
            "2 fresh salmon fillets (180g each)",
            "1.5 cups steamed jasmine rice",
            "3 tbsp low-sodium soy sauce",
            "2 tbsp honey & 1 tsp freshly grated ginger",
            "1 cup shelled edamame & sliced cucumber",
            "Toasted sesame seeds and sliced scallions"
        ],
        instructions: [
            "Whisk soy sauce, honey, grated ginger, garlic, and 2 tbsp water in a small bowl.",
            "Pat salmon dry and sear skin-side down in a hot oiled pan for 5 minutes.",
            "Flip salmon, pour the teriyaki sauce into the pan, and baste for 2 minutes until glazed.",
            "Divide steamed rice into bowls and top with salmon, edamame, cucumber, and sesame seeds."
        ],
        nutrition: {
            calories: "610 kcal",
            protein: "42g",
            carbs: "58g",
            fat: "22g",
            fiber: "5g",
            sodium: "840mg"
        },
        tips: [
            "Pat salmon fillets completely dry before searing for a crisp golden crust",
            "Add a few drops of toasted sesame oil just before serving"
        ]
    },
    {
        id: "mediterranean-chicken",
        title: "Mediterranean Lemon Herb Chicken",
        description: "Juicy roasted chicken thighs with olives, cherry tomatoes, feta, and oregano",
        image: "Images/recipe-mediterranean-chicken.jpg",
        rating: 4.6,
        reviews: 164,
        prepTime: 10,
        cookTime: 30,
        servings: 4,
        difficulty: "Easy",
        cuisine: "Mediterranean",
        ingredients: [
            "6 boneless skinless chicken thighs",
            "250g cherry tomatoes",
            "1/2 cup pitted Kalamata olives",
            "120g crumbled Greek feta cheese",
            "Juice and zest of 1 large lemon",
            "2 tsp dried oregano, olive oil, and fresh dill"
        ],
        instructions: [
            "Toss chicken thighs with olive oil, lemon juice, zest, minced garlic, oregano, salt, and pepper.",
            "Arrange chicken in a baking dish surrounded by cherry tomatoes and Kalamata olives.",
            "Roast at 200°C for 28-30 minutes until chicken is golden and juices run clear.",
            "Scatter crumbled feta and chopped fresh dill over the top before serving."
        ],
        nutrition: {
            calories: "450 kcal",
            protein: "37g",
            carbs: "11g",
            fat: "29g",
            fiber: "3g",
            sodium: "710mg"
        },
        tips: [
            "Finish with an extra squeeze of fresh lemon juice right out of the oven",
            "Pair with roasted baby potatoes or warm flatbread to soak up the pan juices"
        ]
    }
];

const STORAGE_KEYS = {
    currentId: "wfd_current_recipe_id"
};

const state = {
    savedIds: loadJSON(STORAGE_KEYS.saved, []),
    historyIds: loadJSON(STORAGE_KEYS.history, []),
    settings: loadJSON(STORAGE_KEYS.settings, {
        difficulty: "All",
        cuisine: "All",
        avoidLongPrep: false
    }),
    currentRecipeId: localStorage.getItem(STORAGE_KEYS.currentId) || RECIPES[0].id
};

function loadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        return fallback;
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(state.savedIds));
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.historyIds));
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));
    localStorage.setItem(STORAGE_KEYS.currentId, state.currentRecipeId);
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function showToast(message) {
    const toastEl = document.getElementById("appToast");
    const msgEl = document.getElementById("toastMessage");
    if (!toastEl || !msgEl || !window.bootstrap || !window.bootstrap.Toast) return;
    msgEl.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2200 }).show();
}

function getFilteredRecipes() {
    return RECIPES.filter(function (recipe) {
        if (state.settings.difficulty !== "All" && recipe.difficulty !== state.settings.difficulty) {
            return false;
        }
        if (state.settings.cuisine !== "All" && recipe.cuisine !== state.settings.cuisine) {
            return false;
        }
        if (state.settings.avoidLongPrep && recipe.prepTime + recipe.cookTime > 45) {
            return false;
        }
        return true;
    });
}

function getCurrentRecipe() {
    const found = RECIPES.find(function (r) {
        return r.id === state.currentRecipeId;
    });
    return found || RECIPES[0];
}

function pushToHistory(id) {
    const filtered = state.historyIds.filter(function (item) {
        return item !== id;
    });
    state.historyIds = [id].concat(filtered).slice(0, 12);
}

function renderRecipe(recipe, addToHistory) {
    if (addToHistory === undefined) {
        addToHistory = true;
    }
    if (!recipe) return;

    state.currentRecipeId = recipe.id;
    if (addToHistory) {
        pushToHistory(recipe.id);
    }
    saveState();

    const imgEl = document.getElementById("recipeImage");
    if (imgEl) {
        imgEl.src = recipe.image;
        imgEl.alt = recipe.title;
    }

    setText("recipeRating", recipe.rating.toFixed(1));
    setText("recipeReviews", "(" + recipe.reviews + " reviews)");
    setText("prepTime", recipe.prepTime + " min");
    setText("cookTime", recipe.cookTime + " min");
    setText("servingsCount", recipe.servings + " people");

    const difficultyEl = document.getElementById("recipeDifficulty");
    if (difficultyEl) {
        difficultyEl.textContent = recipe.difficulty;
        difficultyEl.className = "badge tag-pill " + (
            recipe.difficulty === "Easy"
                ? "tag-difficulty"
                : recipe.difficulty === "Medium"
                    ? "bg-warning-subtle text-warning-emphasis"
                    : "bg-danger-subtle text-danger-emphasis"
        );
    }

    setText("recipeCuisine", recipe.cuisine);
    setText("recipeTitle", recipe.title);
    setText("recipeDescription", recipe.description);

    const alertEl = document.getElementById("extendedPrepAlert");
    if (alertEl) {
        const isExtended = recipe.prepTime + recipe.cookTime > 45;
        alertEl.classList.toggle("d-none", !isExtended);
        alertEl.classList.toggle("d-flex", isExtended);
    }

    const ingredientsList = document.getElementById("ingredientsList");
    if (ingredientsList) {
        ingredientsList.innerHTML = recipe.ingredients
            .map(function (item, idx) {
                return (
                    '<li class="d-flex align-items-center gap-3">' +
                        '<span class="ingredient-num">' + (idx + 1) + '</span>' +
                        '<span class="text-dark">' + item + '</span>' +
                    '</li>'
                );
            })
            .join("");
    }

    const instructionsList = document.getElementById("instructionsList");
    if (instructionsList) {
        instructionsList.innerHTML = recipe.instructions
            .map(function (step, idx) {
                return (
                    '<li class="d-flex align-items-start gap-3">' +
                        '<span class="step-badge">' + (idx + 1) + '</span>' +
                        '<span class="pt-1 text-dark">' + step + '</span>' +
                    '</li>'
                );
            })
            .join("");
    }

    const nutritionGrid = document.getElementById("nutritionGrid");
    if (nutritionGrid) {
        const n = recipe.nutrition;
        const nutritionItems = [
            { label: "Calories", val: n.calories, icon: "fa-fire", color: "nutri-orange" },
            { label: "Protein", val: n.protein, icon: "fa-dumbbell", color: "nutri-blue" },
            { label: "Carbohydrates", val: n.carbs, icon: "fa-bread-slice", color: "nutri-yellow" },
            { label: "Fat", val: n.fat, icon: "fa-tint", color: "nutri-red" },
            { label: "Fiber", val: n.fiber, icon: "fa-seedling", color: "nutri-green" },
            { label: "Sodium", val: n.sodium, icon: "fa-cube", color: "nutri-pink" }
        ];
        nutritionGrid.innerHTML = nutritionItems
            .map(function (item) {
                return (
                    '<div class="col-sm-6">' +
                        '<div class="nutrition-card d-flex align-items-center justify-content-between">' +
                            '<div class="d-flex align-items-center gap-3">' +
                                '<span class="nutrition-icon-box ' + item.color + '">' +
                                    '<i class="fas ' + item.icon + '"></i>' +
                                '</span>' +
                                '<span class="text-secondary fw-medium small">' + item.label + '</span>' +
                            '</div>' +
                            '<span class="fw-bold text-dark">' + item.val + '</span>' +
                        '</div>' +
                    '</div>'
                );
            })
            .join("");
    }

    const tipsList = document.getElementById("tipsList");
    if (tipsList) {
        tipsList.innerHTML = recipe.tips
            .map(function (tip) {
                return (
                    '<div class="tip-card">' +
                        '<i class="fas fa-check-circle tip-check-icon"></i>' +
                        '<span class="text-dark">' + tip + '</span>' +
                    '</div>'
                );
            })
            .join("");
    }

    syncSaveUI();
    syncHeaderCounts();
}

function syncSaveUI() {
    const isSaved = state.savedIds.includes(state.currentRecipeId);
    const btn = document.getElementById("saveRecipeBtn");
    if (btn) btn.classList.toggle("active", isSaved);
}

function syncHeaderCounts() {
    setText("savedCountBadge", state.savedIds.length);
    setText("profileSavedCount", state.savedIds.length);
    setText("profileHistoryCount", state.historyIds.length);
}

function renderListModal(containerId, ids, emptyText) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const items = ids
        .map(function (id) {
            return RECIPES.find(function (r) {
                return r.id === id;
            });
        })
        .filter(Boolean);

    if (!items.length) {
        container.innerHTML = '<p class="text-secondary text-center py-4 mb-0">' + emptyText + '</p>';
        return;
    }

    container.innerHTML = items
        .map(function (recipe) {
            return (
                '<button type="button" class="list-group-item list-group-item-action border-0 rounded-3 mb-2 d-flex align-items-center gap-3 p-2 bg-light" data-recipe-id="' + recipe.id + '">' +
                    '<img src="' + recipe.image + '" alt="' + recipe.title + '" class="rounded-3" width="56" height="56" style="object-fit:cover;">' +
                    '<div class="text-start flex-grow-1">' +
                        '<div class="fw-bold small text-dark">' + recipe.title + '</div>' +
                        '<div class="text-secondary" style="font-size:0.78rem;">' + recipe.cuisine + ' • ' + recipe.difficulty + ' • ' + (recipe.prepTime + recipe.cookTime) + ' min</div>' +
                    '</div>' +
                '</button>'
            );
        })
        .join("");

    container.querySelectorAll("[data-recipe-id]").forEach(function (el) {
        el.addEventListener("click", function () {
            const chosen = RECIPES.find(function (r) {
                return r.id === el.dataset.recipeId;
            });
            if (!chosen) return;
            renderRecipe(chosen, true);
            const modalEl = el.closest(".modal");
            if (modalEl && window.bootstrap && window.bootstrap.Modal) {
                const instance = bootstrap.Modal.getInstance(modalEl);
                if (instance) instance.hide();
            }
        });
    });
}

function pickAnotherRecipe() {
    const pool = getFilteredRecipes();
    if (!pool.length) {
        showToast("No recipes match current filters.");
        return;
    }
    const candidates = pool.length > 1
        ? pool.filter(function (r) {
            return r.id !== state.currentRecipeId;
        })
        : pool;
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    renderRecipe(next, true);
}

function bindEvents() {
    const tryBtn = document.getElementById("tryAnotherBtn");
    if (tryBtn) {
        tryBtn.addEventListener("click", pickAnotherRecipe);
    }
}

function initApp() {
    bindEvents();
    renderRecipe(getCurrentRecipe(), true);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}