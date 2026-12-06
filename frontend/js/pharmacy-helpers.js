"use strict";
// Small functions used by BOTH pages (list + details).
// Load order in the HTML: data.js, then this file, then the page script.




/* =========================================================
   pharmacy_page/js/data.js : adapter, NOT a second copy of the data.
   The real data lives in frontend/js/data.js (siteData), so every
   page of the site shows the same pharmacies. This file only builds
   the list `pharmacies` in the shape that pharmacy-helpers.js expects:
     { id, name, address, city, phone, openTime, closeTime, onDutyTonight }
   Load order in the HTML:
     ../frontend/js/data.js  ->  js/data.js  ->  js/pharmacy-helpers.js  ->  page script
   ========================================================= */



function toMinutes(time) {                       
    const [hours, minutes] = time.split(":");
    return Number(hours) * 60 + Number(minutes);
}

// Business rule: a pharmacy is open during its opening hours,
// and a pharmacy on duty tonight stays open at night (until 08:00).
function isOpenNow(pharmacy) {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const inHours = minutes >= toMinutes(pharmacy.openTime) && minutes < toMinutes(pharmacy.closeTime);
    const dutyNight = pharmacy.onDutyTonight &&
        (minutes >= toMinutes(pharmacy.closeTime) || minutes < toMinutes("08:00"));
    return inHours || dutyNight;
}

function createBadge(text, className) {
    const badge = document.createElement("span");
    badge.classList.add("badge", className);
    badge.textContent = text;
    return badge;
}

// Returns an array of badges: Open/Closed, and "On duty tonight" if needed
function statusBadges(pharmacy) {
    const open = isOpenNow(pharmacy);
    const badges = [createBadge(open ? "Open" : "Closed", open ? "open" : "closed")];
    if (pharmacy.onDutyTonight) {
        badges.push(createBadge("On duty tonight", "duty"));
    }
    return badges;
}
