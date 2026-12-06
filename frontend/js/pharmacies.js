"use strict";

/* =========================================================
   pharmacies.js : Pharmacies page (list)
   Needs (loaded before): frontend/js/data.js, js/data.js,
   js/pharmacy-helpers.js (isOpenNow, statusBadges, createBadge)
   Steps: 1) select the elements  2) filter  3) build the cards  4) events
   ========================================================= */
   
/* ---------- 1. Select the elements ---------- */
const grid = document.querySelector("#pharmacy-list");
const noResults = document.querySelector("#no-results");
const countElement = document.querySelector("#pharmacy-count");
const nameFilter = document.querySelector("#name-filter");
const cityFilter = document.querySelector("#city-filter");
const openFilter = document.querySelector("#open-filter");
const dutyFilter = document.querySelector("#duty-filter");
const applyButton = document.querySelector("#apply-filters");

// index.html?q=amal  (search box of the home page)
const params = new URLSearchParams(location.search);


/* ---------- 2. Read the filters and filter ---------- */
function getFilteredPharmacies() {
    const query = nameFilter.value.trim().toLowerCase();
    const city = cityFilter.value;

    return pharmacies.filter(function (pharmacy) {
        const text = (pharmacy.name + " " + pharmacy.address + " " + pharmacy.city).toLowerCase();
        if (query !== "" && !text.includes(query)) return false;
        if (city !== "all" && pharmacy.city !== city) return false;
        if (openFilter.checked && !isOpenNow(pharmacy)) return false;
        if (dutyFilter.checked && !pharmacy.onDutyTonight) return false;
        return true;
    });
}


/* ---------- 3. Build the page with createElement ---------- */
function createElement(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.classList.add(className);
    return node;
}

// Creates ONE card (same classes as css/style.css: nothing to change there)
function createCard(pharmacy) {
    const card = document.createElement("article");
    card.classList.add("pharmacy-card");
    if (!isOpenNow(pharmacy)) card.classList.add("is-closed");

    const status = document.createElement("div");
    status.classList.add("status");
    status.append(...statusBadges(pharmacy));

    // The button opens the details page of THIS pharmacy: pharmacy_detailles.html?id=3
    const link = createElement("a", "View pharmacy", "view-button");
    link.href = "pharmacy_detailles.html?id=" + pharmacy.id;

    card.append(
        createElement("h2", pharmacy.name, "name"),
        createElement("p", pharmacy.address + ", " + pharmacy.city, "location"),
        status,
        createElement("p", pharmacy.openTime + " – " + pharmacy.closeTime, "details"),
        createElement("p", pharmacy.phone, "details"),
        link
    );
    return card;
}

function render() {
    const list = getFilteredPharmacies();
    grid.replaceChildren();
    list.forEach(function (pharmacy) {
        grid.append(createCard(pharmacy));
    });
    noResults.hidden = list.length > 0;
    countElement.textContent = list.length + (list.length === 1 ? " pharmacy found" : " pharmacies found");
}

// One <option> per city
function fillCities() {
    const cities = Array.from(new Set(pharmacies.map(function (pharmacy) {
        return pharmacy.city;
    }))).sort();
    cities.forEach(function (city) {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        cityFilter.append(option);
    });
}


/* ---------- 4. Events ---------- */
nameFilter.addEventListener("input", render);
cityFilter.addEventListener("change", render);
openFilter.addEventListener("change", render);
dutyFilter.addEventListener("change", render);
applyButton.addEventListener("click", render);

// First display when the page loads
fillCities();
nameFilter.value = params.get("q") || "";
render();
