"use strict";

/* =========================================================
   pharmacy_detailles.js : Pharmacy details page
   URL: pharmacy_detailles.html?id=3
   Needs (loaded before): frontend/js/data.js, js/data.js, js/pharmacy-helpers.js
   ========================================================= */


/* ---------- 1. Select the elements ---------- */
const errorBox = document.querySelector("#pharmacy-error");
const information = document.querySelector(".pharmacy-information");
const nameElement = document.querySelector("#pharmacy-name");
const statusElement = document.querySelector("#pharmacy-status");
const addressElement = document.querySelector("#pharmacy-address");
const cityElement = document.querySelector("#pharmacy-city");
const phoneElement = document.querySelector("#pharmacy-phone");
const hoursElement = document.querySelector("#pharmacy-hours");
const callButton = document.querySelector("#call-pharmacy");


/* ---------- 2. Find the pharmacy of the URL ---------- */
const wantedId = Number(new URLSearchParams(location.search).get("id"));
const pharmacy = pharmacies.find(function (item) {
    return item.id === wantedId;
});


/* ---------- 3. Show it (or an error) ---------- */
function showPharmacy(item) {
    document.title = item.name + " | HealPath";
    nameElement.textContent = item.name;
    statusElement.replaceChildren(...statusBadges(item));
    addressElement.textContent = item.address;
    cityElement.textContent = item.city;
    phoneElement.textContent = item.phone;
    hoursElement.textContent = item.openTime + " – " + item.closeTime;

    // "0555 XX XX XX" is not a real number yet: only a real number can be called
    const digits = item.phone.replace(/\s/g, "");
    if (/^\+?\d+$/.test(digits)) {
        callButton.href = "tel:" + digits;
    } else {
        callButton.classList.add("is-disabled");
        callButton.setAttribute("aria-disabled", "true");
    }
}

function showError() {
    information.hidden = true;
    errorBox.hidden = false;
    errorBox.textContent = "This pharmacy does not exist. Go back to the list and choose one.";
}

if (pharmacy) {
    showPharmacy(pharmacy);
} else {
    showError();
}
