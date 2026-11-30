"use strict";

/* =========================================================
   night-duty.js : Night duty page
   Needs js/data.js loaded first (it creates siteData).
   ========================================================= */


/* ---------- 1. Select the elements ---------- */
const form = document.querySelector("#duty-form");
const citySelect = document.querySelector("#city");
const dateInput = document.querySelector("#date");
const daysBox = document.querySelector("#days");
const resultsCount = document.querySelector("#results-count");
const dutyList = document.querySelector("#duty-list");
const noResults = document.querySelector("#no-results");


/* ---------- 2. Dates ---------- */

// Date -> "2026-11-28" (local date; toISOString() would use UTC and can shift the day)
function toISODate(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
}

// "2026-11-28" -> Date at midnight (local time)
function fromISODate(iso) {
    return new Date(iso + "T00:00:00");
}

// "2026-11-28" -> "Saturday 28 November"
function formatLongDate(iso) {
    return fromISODate(iso).toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });
}

// The 7 day pills start today, so they never get old
function buildDayPills() {
    const start = new Date();
    for (let i = 0; i < 7; i++) {
        const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        const iso = toISODate(day);

        const label = document.createElement("label");
        label.classList.add("day");

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "day";
        radio.value = iso;
        radio.checked = i === 0;

        const card = document.createElement("span");
        card.classList.add("day-card");

        const dayName = document.createElement("span");
        dayName.classList.add("day-name");
        dayName.textContent = day.toLocaleDateString("en-GB", { weekday: "short" });

        const dayNumber = document.createElement("span");
        dayNumber.classList.add("day-num");
        dayNumber.textContent = day.getDate();

        card.append(dayName, dayNumber);
        label.append(radio, card);
        daysBox.append(label);
    }
    dateInput.value = toISODate(start);
}


/* ---------- 3. Find the pharmacies on duty ---------- */

// Joins dutySchedule + pharmacies for one city and one date
function findDuties(city, iso) {
    const weekday = fromISODate(iso).getDay();     // 0 = Sunday ... 6 = Saturday

    const duties = siteData.dutySchedule.filter(function (duty) {
        return duty.weekday === weekday;
    });

    const results = duties.map(function (duty) {
        const pharmacy = siteData.pharmacies.find(function (p) {
            return p.id === duty.pharmacyId;
        });
        return { pharmacy: pharmacy, duty: duty };
    }).filter(function (item) {
        return item.pharmacy.city === city;
    });

    results.sort(function (a, b) {
        return a.pharmacy.name.localeCompare(b.pharmacy.name);
    });
    return results;
}


/* ---------- 4. Build the page with createElement ---------- */

// Creates ONE card (same classes as the CSS: nothing to change there)
function createCard(item) {
    const li = document.createElement("li");
    const card = document.createElement("article");
    card.classList.add("result-card");
    card.dataset.id = item.pharmacy.id;

    const name = document.createElement("h3");
    name.textContent = item.pharmacy.name;

    const status = document.createElement("p");
    status.classList.add("status", "status-duty");
    status.textContent = "On duty";

    const location = document.createElement("p");
    location.classList.add("location");
    location.textContent = item.pharmacy.area + ", " + item.pharmacy.city;

    const hours = document.createElement("p");
    hours.classList.add("hours");
    hours.textContent = item.duty.from + " – " + item.duty.to;

    const phone = document.createElement("a");
    phone.classList.add("phone");
    phone.href = "tel:" + item.pharmacy.phone.replace(/\s/g, "");
    phone.textContent = item.pharmacy.phone;

    const link = document.createElement("a");
    link.classList.add("btn", "btn-primary");
    link.href = "../../pharmacy_page/pharmacy_detailles.html?id=" + item.pharmacy.id;
    link.textContent = "View pharmacy";

    card.append(name, status, location, hours, phone, link);
    li.append(card);
    return li;
}

// Shows ALL the items of the list in the page
function render(list, city, iso) {
    dutyList.replaceChildren();                    // empty the container
    list.forEach(function (item) {
        dutyList.append(createCard(item));
    });

    if (iso === "") {
        resultsCount.textContent = "Choose a date to see the pharmacies on duty.";
        noResults.textContent = "No date selected.";
    } else {
        const total = list.length;
        resultsCount.textContent = total + (total === 1 ? " pharmacy" : " pharmacies") +
            " on duty on " + formatLongDate(iso) + " in " + city;
        noResults.textContent = "No pharmacy is on duty on this date in " + city + ".";
    }
    noResults.hidden = list.length > 0;            // message when nothing matches
}

function update() {
    const city = citySelect.value;
    const iso = dateInput.value;
    const list = iso === "" ? [] : findDuties(city, iso);
    render(list, city, iso);
}


/* ---------- 5. Events ---------- */

// Search button / Enter key
form.addEventListener("submit", function (e) {
    e.preventDefault();
    update();
});

// Another city
citySelect.addEventListener("change", update);

// A day pill was clicked: copy its date into the date field
daysBox.addEventListener("change", function (e) {
    dateInput.value = e.target.value;
    update();
});

// A date was typed or picked: tick the matching pill (if there is one)
dateInput.addEventListener("change", function () {
    daysBox.querySelectorAll("input").forEach(function (radio) {
        radio.checked = radio.value === dateInput.value;
    });
    update();
});

// First display when the page loads
buildDayPills();
update();