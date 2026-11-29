"use strict";

/* =========================================================
   pharmacies.js : Pharmacies page
   Needs frontend/js/data.js loaded first (it creates siteData),
   so this page shows the SAME pharmacies as the other pages.
   Steps: 1) select the elements  2) helpers  3) filter
          4) build the cards  5) events
   ========================================================= */


/* ---------- 1. Select the elements ---------- */
const grid = document.querySelector("#pharmacy-list");
const noResults = document.querySelector("#no-results");
const resultNote = document.querySelector("#result-note");
const nameFilter = document.querySelector("#name-filter");
const cityFilter = document.querySelector("#city-filter");
const openFilter = document.querySelector("#open-filter");
const dutyFilter = document.querySelector("#duty-filter");
const applyButton = document.querySelector("#apply-filters");

// index.html?q=amal  (search box of the home page)   |   ?id=3  (button "View pharmacy" of the other pages)
const params = new URLSearchParams(location.search);
const wantedId = Number(params.get("id"));


/* ---------- 2. Helpers ---------- */

// "08:30" -> 510 (minutes since midnight)
function toMinutes(time) {
    const parts = time.split(":");
    return Number(parts[0]) * 60 + Number(parts[1]);
}

function isOpenNow(pharmacy) {
    const now = new Date();
    const current = now.getHours() * 60 + now.getMinutes();
    return current >= toMinutes(pharmacy.opensAt) && current < toMinutes(pharmacy.closesAt);
}

function isOnDutyToday(pharmacy) {
    const today = new Date().getDay();
    return siteData.dutySchedule.some(function (duty) {
        return duty.pharmacyId === pharmacy.id && duty.weekday === today;
    });
}

// "Paracetamol 500 mg, Aspirin 100 mg" (available = true) or the missing ones (false)
function medicinesText(pharmacy, available) {
    const names = siteData.availability
        .filter(function (entry) {
            return entry.pharmacyId === pharmacy.id && entry.available === available;
        })
        .map(function (entry) {
            const medicine = siteData.medicines.find(function (m) {
                return m.id === entry.medicineId;
            });
            return medicine.name + " " + medicine.dosage;
        });
    return names.length > 0 ? names.join(", ") : "none";
}

function createElement(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.classList.add(className);
    return node;
}

function createBadge(text, kind) {
    const badge = createElement("span", text, "badge");
    badge.classList.add(kind);
    return badge;
}


/* ---------- 3. Read the filters and filter ---------- */
function getFilteredPharmacies() {
    const query = nameFilter.value.trim().toLowerCase();
    const city = cityFilter.value;

    return siteData.pharmacies.filter(function (pharmacy) {
        const text = (pharmacy.name + " " + pharmacy.area + " " + pharmacy.city).toLowerCase();
        if (wantedId && pharmacy.id !== wantedId) return false;
        if (query !== "" && !text.includes(query)) return false;
        if (city !== "all" && pharmacy.city !== city) return false;
        if (openFilter.checked && !isOpenNow(pharmacy)) return false;
        if (dutyFilter.checked && !isOnDutyToday(pharmacy)) return false;
        return true;
    });
}


/* ---------- 4. Build the page with createElement ---------- */

// Creates ONE card (same classes as css/style.css: nothing to change there)
function createCard(pharmacy) {
    const card = document.createElement("article");
    card.classList.add("pharmacy-card");
    card.id = "pharmacy-" + pharmacy.id;

    const status = document.createElement("div");
    status.classList.add("status");
    status.append(isOpenNow(pharmacy) ? createBadge("Open", "open") : createBadge("Closed", "closed"));
    if (isOnDutyToday(pharmacy)) status.append(createBadge("On duty tonight", "duty"));

    card.append(
        createElement("h2", pharmacy.name),
        createElement("p", pharmacy.area + ", " + pharmacy.city, "location"),
        status,
        createElement("p", pharmacy.opensAt + " – " + pharmacy.closesAt, "details"),
        createElement("p", pharmacy.phone, "details")
    );

    // One pharmacy only: also show what it has in stock
    if (wantedId) {
        card.append(
            createElement("p", "In stock: " + medicinesText(pharmacy, true), "details"),
            createElement("p", "Out of stock: " + medicinesText(pharmacy, false), "details")
        );
    }

    // List: a button opens the single view of the pharmacy
    if (!wantedId) {
        const link = createElement("a", "View pharmacy", "view-button");
        link.href = "index.html?id=" + pharmacy.id;
        card.append(link);
    }

    return card;
}

function render() {
    const list = getFilteredPharmacies();
    grid.replaceChildren();
    list.forEach(function (pharmacy) {
        grid.append(createCard(pharmacy));
    });
    noResults.hidden = list.length > 0;
}

// One <option> per city of data.js
function fillCities() {
    const cities = Array.from(new Set(siteData.pharmacies.map(function (p) {
        return p.city;
    }))).sort();
    cities.forEach(function (city) {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        cityFilter.append(option);
    });
}


/* ---------- 5. Events ---------- */
nameFilter.addEventListener("input", render);
cityFilter.addEventListener("change", render);
openFilter.addEventListener("change", render);
dutyFilter.addEventListener("change", render);
applyButton.addEventListener("click", render);

// First display when the page loads
fillCities();
nameFilter.value = params.get("q") || "";
resultNote.hidden = !wantedId;
render();
