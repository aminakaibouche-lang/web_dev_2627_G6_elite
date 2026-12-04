"use strict";

/* =========================================================
   pharmacy_page/js/data.js : adapter, NOT a second copy of the data.
   The real data lives in frontend/js/data.js (siteData), so every
   page of the site shows the same pharmacies. This file only builds
   the list `pharmacies` in the shape that pharmacy-helpers.js expects:
     { id, name, address, city, phone, openTime, closeTime, onDutyTonight }
   Load order in the HTML:
     ../frontend/js/data.js  ->  js/data.js  ->  js/pharmacy-helpers.js  ->  page script
   ========================================================= */

const pharmacies = siteData.pharmacies.map(function (pharmacy) {
    const today = new Date().getDay();
    return {
        id: pharmacy.id,
        name: pharmacy.name,
        address: pharmacy.area,
        city: pharmacy.city,
        phone: pharmacy.phone,
        openTime: pharmacy.opensAt,
        closeTime: pharmacy.closesAt,
        onDutyTonight: siteData.dutySchedule.some(function (duty) {
            return duty.pharmacyId === pharmacy.id && duty.weekday === today;
        })
    };
});
