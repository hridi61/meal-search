var allMeals = [];
var shown = 0;       

function searchMeal() {
    var text = document.getElementById("searchBox").value.trim();
    var limit = parseInt(document.getElementById("limitBox").value);
    var status = document.getElementById("status");
    var mealContainer = document.getElementById("showMeals");

    mealContainer.textContent = "";   
    allMeals = [];
    shown = 0;

    if (text === "") {
        status.textContent = "Please type a meal name to search.";
        return;
    }
    if (isNaN(limit) || limit < 1) {
        status.textContent = "Please enter how many results you want to see.";
        return;
    }

    status.textContent = "Searching...";

    var web = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(text);

    fetch(web)
    .then(response => response.json())
    .then(data => moreSteps(data, limit))
    .catch(function () {
        status.textContent = "Something went wrong. Check your internet and try again.";
    });
}

function moreSteps(data, limit) {
    var status = document.getElementById("status");

    if (data.meals === null) {
        status.textContent = "No meal found. Try another word.";
        return;
    }

    allMeals = data.meals;
    var end = Math.min(limit, allMeals.length);
    displayMeals(0, end);

    status.textContent = "Found " + allMeals.length + " meals. Showing " + shown + ".";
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
    var status = document.getElementById("status");

    if (allMeals.length === 0) {
        status.textContent = "Search for a meal first.";
        return;
    }

    displayMeals(shown, allMeals.length);
    status.textContent = "Found " + allMeals.length + " meals. Showing all " + shown + ".";
}

document.getElementById("searchBox").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        searchMeal();
    }
});