"use strict";

// ----- places in the page (selected once, at the top) -----
const list         = document.querySelector("#pharmacy-list");
const filters      = document.querySelector(".filters");
const cityFilter   = document.querySelector("#city-filter");
const openFilter   = document.querySelector("#open-filter");
const dutyFilter   = document.querySelector("#duty-filter");
const applyButton  = document.querySelector("#apply-filters");
const countText    = document.querySelector("#pharmacy-count");
const noResults    = document.querySelector("#no-results");

// ----- create ONE card (same classes as before, so the CSS does not change) -----
function createCard(pharmacy) {
    const card = document.createElement("article");
    card.classList.add("pharmacy-card");
    card.dataset.id = pharmacy.id;
    card.dataset.city = pharmacy.city;
    card.classList.toggle("is-closed", !isOpenNow(pharmacy));

    const name = document.createElement("h2");
    name.classList.add("name");
    name.textContent = pharmacy.name;

    const location = document.createElement("p");
    location.classList.add("location");
    location.textContent = pharmacy.city;

    const status = document.createElement("div");
    status.classList.add("status");
    status.append(...statusBadges(pharmacy));

    const hours = document.createElement("p");
    hours.classList.add("details", "hours");
    hours.textContent = `${pharmacy.openTime} - ${pharmacy.closeTime}`;

    const phone = document.createElement("p");
    phone.classList.add("details", "phone");
    phone.textContent = pharmacy.phone || "Phone number not available";

    const link = document.createElement("a");
    link.classList.add("view-button");
    link.href = `pharmacy_detailles.html?id=${pharmacy.id}`;
    link.textContent = "View pharmacy";

    card.append(name, location, status, hours, phone, link);
    return card;
}

// ----- the cities of the filter come from the data -----
function fillCityOptions() {
    const cities = [...new Set(siteData.pharmacies.map((p) => p.city))].sort();
    cities.forEach((city) => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        cityFilter.append(option);
    });
}

// ----- choose the part of the data that matches the filters -----
function getVisiblePharmacies() {
    return siteData.pharmacies.filter((pharmacy) =>
        (cityFilter.value === "all" || pharmacy.city === cityFilter.value) &&
        (!openFilter.checked || isOpenNow(pharmacy)) &&
        (!dutyFilter.checked || pharmacy.onDutyTonight)
    );
}

// ----- show everything again -----
function render() {
    const visible = getVisiblePharmacies();
    list.replaceChildren(...visible.map(createCard));

    // computed values
    const openCount = visible.filter(isOpenNow).length;
    countText.textContent =
        `${visible.length} of ${siteData.pharmacies.length} pharmacies shown, ${openCount} open now.`;

    // business rule: message when nothing matches
    noResults.hidden = visible.length > 0;
}

// ----- events: the listener chooses the data, then calls render() -----
applyButton.addEventListener("click", render);
filters.addEventListener("change", render);   // filters also apply when a choice changes

// ----- first display -----
fillCityOptions();
render();
