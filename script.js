var allMeals = [];   // API theke ashha shob meal
var shown = 0;       // koyta meal dekhano hoyeche

function searchMeal() {
    var text = document.getElementById("searchBox").value;
    var limit = parseInt(document.getElementById("limitBox").value);
    var web = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + text;

    fetch(web)
    .then(response => response.json())
    .then(data => moreSteps(data, limit))
}

function moreSteps(data, limit) {
    var mealContainer = document.getElementById("showMeals");
    mealContainer.textContent = "";

    if (data.meals === null) {
        mealContainer.innerHTML = "<h4>No meal found</h4>";
        return;
    }

    allMeals = data.meals;

    if (isNaN(limit) || limit > allMeals.length) {
        limit = allMeals.length;
    }

    displayMeals(0, limit);
}

function displayMeals(start, end) {
    var mealContainer = document.getElementById("showMeals");

    for (var a = start + 1; a <= end; a++) {
        var meal = allMeals[a - 1];
        var newDiv = document.createElement("div");
        newDiv.classList.add("col-md-6", "col-lg-4", "mb-4");
        newDiv.innerHTML = `<div class="card h-100 meal-card">
            <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
            <div class="card-body">
                <div class="meal-id">Meal ID: ${meal.idMeal}</div>
                <h5 class="card-title">${meal.strMeal}</h5>
                <p class="mb-1"><b>Cooking instruction</b></p>
                <div class="instructions">${meal.strInstructions}</div>
            </div>
        </div>`;
        mealContainer.appendChild(newDiv);
    }

    shown = end;
}

function showAll() {
    displayMeals(shown, allMeals.length);
}