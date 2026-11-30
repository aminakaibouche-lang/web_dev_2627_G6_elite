"use strict";

/* =========================================================
   medicines.js : Medicine search page
   Needs js/data.js loaded first (it creates siteData).
   Steps: 1) select the elements  2) build the list of results
          3) filter it  4) render() it  5) listen to events
   ========================================================= */


/* ---------- 1. Select the elements ---------- */
const form = document.querySelector("#search-form");
const searchInput = document.querySelector("#med-search");
const citySelect = document.querySelector("#city");
const resultList = document.querySelector("#result-list");
const resultsCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");


/* ---------- 2. The data of the page ---------- */

// One "listing" = one medicine in one pharmacy, with its availability.
// We join three lists of siteData: availability + pharmacies + medicines.
function buildListings() {
    return siteData.availability.map(function (entry) {
        const pharmacy = siteData.pharmacies.find(function (p) {
            return p.id === entry.pharmacyId;
        });
        const medicine = siteData.medicines.find(function (m) {
            return m.id === entry.medicineId;
        });
        return { pharmacy: pharmacy, medicine: medicine, available: entry.available };
    });
}

const allListings = buildListings();

// "08:30" -> 510 (minutes since midnight)
function toMinutes(time) {
    const parts = time.split(":");
    return Number(parts[0]) * 60 + Number(parts[1]);
}

// Is the pharmacy open right now? (compares the clock with its opening hours)
function isOpenNow(pharmacy) {
    const now = new Date();
    const current = now.getHours() * 60 + now.getMinutes();
    return current >= toMinutes(pharmacy.opensAt) && current < toMinutes(pharmacy.closesAt);
}

// Is the pharmacy on night duty today? (looks in dutySchedule for today's weekday)
function isOnDutyToday(pharmacy) {
    const today = new Date().getDay();
    return siteData.dutySchedule.some(function (duty) {
        return duty.pharmacyId === pharmacy.id && duty.weekday === today;
    });
}


/* ---------- 3. Read the form and filter ---------- */
function getFilteredListings() {
    const query = searchInput.value.trim().toLowerCase();
    const city = citySelect.value;
    const onlyOpen = form.querySelector('[name="open"]').checked;
    const onlyDuty = form.querySelector('[name="night-duty"]').checked;
    const onlyAvailable = form.querySelector('[name="available"]').checked;
    const areas = Array.from(form.querySelectorAll('[name="area"]:checked')).map(function (box) {
        return box.value;
    });

    const results = allListings.filter(function (item) {
        if (query !== "" && !item.medicine.name.toLowerCase().includes(query)) return false;
        if (city !== "" && item.pharmacy.city !== city) return false;
        if (onlyOpen && !isOpenNow(item.pharmacy)) return false;
        if (onlyDuty && !isOnDutyToday(item.pharmacy)) return false;
        if (onlyAvailable && !item.available) return false;
        if (areas.length > 0 && !areas.includes(item.pharmacy.area)) return false;
        return true;
    });

    // Open pharmacies first, then alphabetical order
    results.sort(function (a, b) {
        const openDifference = Number(isOpenNow(b.pharmacy)) - Number(isOpenNow(a.pharmacy));
        return openDifference || a.pharmacy.name.localeCompare(b.pharmacy.name);
    });

    return results;
}


/* ---------- 4. Build the page with createElement ---------- */

// Creates ONE result card (same classes as the CSS: nothing to change there)
function createCard(item) {
    const open = isOpenNow(item.pharmacy);

    const li = document.createElement("li");
    const card = document.createElement("article");
    card.classList.add("result-card");
    card.dataset.id = item.pharmacy.id;

    const name = document.createElement("h3");
    name.textContent = item.pharmacy.name;

    const status = document.createElement("p");
    status.classList.add("status", open ? "status-open" : "status-closed");
    status.textContent = open ? "Open" : "Closed";

    const location = document.createElement("p");
    location.classList.add("location");
    location.textContent = item.pharmacy.area + ", " + item.pharmacy.city;

    const medicineName = document.createElement("p");
    medicineName.classList.add("medicine-name");
    medicineName.textContent = item.medicine.name + " " + item.medicine.dosage;

    const availability = document.createElement("p");
    availability.classList.add("availability", item.available ? "availability-yes" : "availability-no");
    availability.textContent = item.available ? "Available" : "Not available";

    const link = document.createElement("a");
    link.classList.add("btn", "btn-primary");
    link.href = "../../pharmacy_page/pharmacy_detailles.html?id=" + item.pharmacy.id;
    link.textContent = "View pharmacy";

    card.append(name, status, location, medicineName, availability, link);
    li.append(card);
    return li;
}

// Writes the sentence above the results, for example:
// 3 results for "paracetamol" in Khenchela
function updateCount(total) {
    let text = total + (total === 1 ? " result" : " results");
    const query = searchInput.value.trim();
    if (query !== "") text += " for “" + query + "”";
    if (citySelect.value !== "") text += " in " + citySelect.value;
    resultsCount.textContent = text;
}

// Shows ALL the items of the list in the page
function render(list) {
    resultList.replaceChildren();                 // empty the container
    list.forEach(function (item) {
        resultList.append(createCard(item));
    });
    updateCount(list.length);
    noResults.hidden = list.length > 0;           // message when nothing matches
}

function update() {
    render(getFilteredListings());
}


/* ---------- 5. Events ---------- */

// "input" fires when the user types, picks a city, or ticks a checkbox
form.addEventListener("input", update);

// Search button / Enter key: stop the page from reloading, then update
form.addEventListener("submit", function (e) {
    e.preventDefault();
    update();
});

// Reset filters: the form values are cleared AFTER the event, so wait one tick
form.addEventListener("reset", function () {
    setTimeout(update, 0);
});

// Coming from the home page search box: medicines.html?q=paracetamol
const params = new URLSearchParams(location.search);
if (params.get("q")) searchInput.value = params.get("q");

// First display when the page loads
update();