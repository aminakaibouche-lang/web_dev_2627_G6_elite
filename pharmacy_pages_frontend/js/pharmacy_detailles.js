"use strict";

// The URL looks like: pharmacy_detailles.html?id=2
const id = Number(new URLSearchParams(window.location.search).get("id"));
const pharmacy = siteData.pharmacies.find((p) => p.id === id);

const information = document.querySelector(".pharmacy-information");
const errorBox    = document.querySelector("#pharmacy-error");
const callLink    = document.querySelector("#call-pharmacy");

if (!pharmacy) {
    // business rule: unknown or missing id -> clear message, no empty card
    information.hidden = true;
    errorBox.hidden = false;
    errorBox.textContent = "Pharmacy not found. Go back to the list and choose a pharmacy.";
} else {
    document.title = `Heal_Path - ${pharmacy.name}`;

    document.querySelector("#pharmacy-name").textContent = pharmacy.name;
    document.querySelector("#pharmacy-status").replaceChildren(...statusBadges(pharmacy));
    document.querySelector("#pharmacy-address").textContent = pharmacy.address;
    document.querySelector("#pharmacy-city").textContent = pharmacy.city;
    document.querySelector("#pharmacy-phone").textContent = pharmacy.phone || "Phone number not available";
    document.querySelector("#pharmacy-hours").textContent = `${pharmacy.openTime} - ${pharmacy.closeTime}`;

    if (pharmacy.phone) {
        callLink.href = `tel:${pharmacy.phone.replace(/\s/g, "")}`;
    } else {
        // business rule: no phone number -> the call button is disabled
        callLink.classList.add("is-disabled");
        callLink.setAttribute("aria-disabled", "true");
        callLink.addEventListener("click", (e) => e.preventDefault());
    }
}
