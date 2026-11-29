"use strict";

/* =========================================================
   index.js : Home page
   The header and the dark mode come from shared/site.js.
   Needs frontend/js/data.js loaded first (it creates siteData).
   ========================================================= */


/* ---------- 1. Select the elements ---------- */
const searchForm = document.querySelector("#home-search");
const kindSelect = document.querySelector("#kind");
const searchInput = searchForm.elements.q;
const medicineOptions = document.querySelector("#meds");
const dutyText = document.querySelector("#duty-text");


/* ---------- 2. Where each kind of search goes ---------- */
const PAGES = {
    medicine: "../frontend/pages/medicines.html",
    pharmacy: "../pharmacy_page/index.html"
};


/* ---------- 3. Data of the page ---------- */

// Suggestions of the search box: the names of the medicines
function fillSuggestions() {
    siteData.medicines.forEach(function (medicine) {
        const option = document.createElement("option");
        option.value = medicine.name;
        medicineOptions.append(option);
    });
}

// "3 pharmacies on duty tonight"
function showDutyCount() {
    const today = new Date().getDay();
    const total = siteData.dutySchedule.filter(function (duty) {
        return duty.weekday === today;
    }).length;
    dutyText.textContent = "🌙 " + total + (total === 1 ? " pharmacy" : " pharmacies") + " on duty tonight";
}

// Medicine: suggestions + medicine placeholder. Pharmacy: no suggestions.
function updateSearchBox() {
    if (kindSelect.value === "pharmacy") {
        searchInput.removeAttribute("list");
        searchInput.placeholder = "Search for a pharmacy (e.g. El Amal)";
    } else {
        searchInput.setAttribute("list", "meds");
        searchInput.placeholder = "Search for a medicine (e.g. Paracetamol)";
    }
}


/* ---------- 4. Events ---------- */
kindSelect.addEventListener("change", updateSearchBox);

// Go to the right page and give it the text: medicines.html?q=paracetamol
searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = searchInput.value.trim();
    const page = PAGES[kindSelect.value];
    location.href = text === "" ? page : page + "?q=" + encodeURIComponent(text);
});


/* ---------- 5. First display ---------- */
fillSuggestions();
showDutyCount();
updateSearchBox();
