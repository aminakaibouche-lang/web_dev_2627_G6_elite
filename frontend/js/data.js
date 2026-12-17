"use strict";

/* =========================================================
   data.js : all the hard-coded data of the HealPath site.
   One object, one key for each list, one object per item.
   Every item has an id. Keys are explained in README.md.
   Load this file BEFORE the script of the page:
     <script src="../js/data.js" defer></script>
   ========================================================= */

const siteData = {

    /* Accounts used by the login simulation (fake data, for the lab only) */
    accounts: [
        { id: 1, name: "Sara Demo",     address: "Khenchela", email: "sara@example.com",     username: "sara",     password: "sara1234",  role: "patient" },
        { id: 2, name: "El Amal Admin", address: "Khenchela", email: "elamal@example.com",   username: "elamal",   password: "amal1234",  role: "pharmacy" },
        { id: 3, name: "Site Admin",    address: "Algiers",   email: "admin@guelfout.com",    username: "admin",    password: "admin1234", role: "admin" }
    ],

    /* Pharmacies. opensAt / closesAt use the 24h format "HH:MM". */
    pharmacies: [
        { id: 1, name: "Pharmacie El Amal", city: "Khenchela", area: "Centre Ville", phone: "0555 XX XX XX", opensAt: "08:00", closesAt: "20:00" },
        { id: 2, name: "Pharmacie Ziani", city: "Khenchela", area: "Cité 1er Novembre", phone: "0777 XX XX XX", opensAt: "08:00", closesAt: "21:00" },
        { id: 3, name: "Pharmacie Benali", city: "Khenchela", area: "El Hamma", phone: "0666 XX XX XX", opensAt: "08:00", closesAt: "18:00" },
        { id: 4, name: "Pharmacie Medjahed", city: "Khenchela", area: "Cité 1er Novembre", phone: "0550 XX XX XX", opensAt: "07:30", closesAt: "19:30" },
        { id: 5, name: "Pharmacie Ferhat", city: "Jijel", area: "Centre Ville", phone: "0551 XX XX XX", opensAt: "08:00", closesAt: "20:00" },
        { id: 6, name: "Pharmacie Amrani", city: "Jijel", area: "Centre Ville", phone: "0552 XX XX XX", opensAt: "08:00", closesAt: "22:00" },
        { id: 7, name: "Pharmacie Bouzid", city: "Mila", area: "Centre Ville", phone: "0661 XX XX XX", opensAt: "09:00", closesAt: "17:00" },
        { id: 8, name: "Pharmacie Hamidi", city: "Algiers", area: "Bab El Oued", phone: "0770 XX XX XX", opensAt: "08:00", closesAt: "22:00" }
    ],

    /* Medicines */
    medicines: [
        { id: 1, name: "Paracetamol", dosage: "500 mg", form: "Tablet" },
        { id: 2, name: "Vitamin C", dosage: "500 mg", form: "Tablet" },
        { id: 3, name: "Ibuprofen", dosage: "400 mg", form: "Tablet" },
        { id: 4, name: "Amoxicillin", dosage: "500 mg", form: "Capsule" },
        { id: 5, name: "Aspirin", dosage: "100 mg", form: "Tablet" },
        { id: 6, name: "Omeprazole", dosage: "20 mg", form: "Capsule" }
    ],

    /* Which pharmacy lists which medicine, and if it is available right now */
    availability: [
        { id: 1, pharmacyId: 1, medicineId: 1, available: true },
        { id: 2, pharmacyId: 1, medicineId: 2, available: true },
        { id: 3, pharmacyId: 1, medicineId: 3, available: true },
        { id: 4, pharmacyId: 1, medicineId: 4, available: false },
        { id: 5, pharmacyId: 2, medicineId: 1, available: true },
        { id: 6, pharmacyId: 2, medicineId: 2, available: false },
        { id: 7, pharmacyId: 2, medicineId: 3, available: true },
        { id: 8, pharmacyId: 2, medicineId: 5, available: true },
        { id: 9, pharmacyId: 3, medicineId: 1, available: false },
        { id: 10, pharmacyId: 3, medicineId: 3, available: true },
        { id: 11, pharmacyId: 3, medicineId: 6, available: true },
        { id: 12, pharmacyId: 4, medicineId: 1, available: true },
        { id: 13, pharmacyId: 4, medicineId: 2, available: true },
        { id: 14, pharmacyId: 4, medicineId: 3, available: true },
        { id: 15, pharmacyId: 5, medicineId: 1, available: true },
        { id: 16, pharmacyId: 5, medicineId: 3, available: true },
        { id: 17, pharmacyId: 5, medicineId: 4, available: false },
        { id: 18, pharmacyId: 5, medicineId: 5, available: true },
        { id: 19, pharmacyId: 6, medicineId: 1, available: true },
        { id: 20, pharmacyId: 6, medicineId: 2, available: true },
        { id: 21, pharmacyId: 6, medicineId: 6, available: true },
        { id: 22, pharmacyId: 7, medicineId: 1, available: true },
        { id: 23, pharmacyId: 7, medicineId: 3, available: false },
        { id: 24, pharmacyId: 7, medicineId: 5, available: true },
        { id: 25, pharmacyId: 8, medicineId: 1, available: true },
        { id: 26, pharmacyId: 8, medicineId: 2, available: true },
        { id: 27, pharmacyId: 8, medicineId: 3, available: true },
        { id: 28, pharmacyId: 8, medicineId: 4, available: true },
        { id: 29, pharmacyId: 8, medicineId: 5, available: true },
        { id: 30, pharmacyId: 8, medicineId: 6, available: true }
    ],

    /* Night duty, repeated every week. weekday: 0 = Sunday, 1 = Monday ... 6 = Saturday.
       If "to" is earlier than "from", the duty ends the next morning. */
    dutySchedule: [
        { id: 1, pharmacyId: 1, weekday: 0, from: "20:00", to: "08:00" },
        { id: 2, pharmacyId: 2, weekday: 0, from: "20:00", to: "08:00" },
        { id: 3, pharmacyId: 5, weekday: 0, from: "20:00", to: "08:00" },
        { id: 4, pharmacyId: 2, weekday: 1, from: "20:00", to: "08:00" },
        { id: 5, pharmacyId: 3, weekday: 1, from: "21:00", to: "07:00" },
        { id: 6, pharmacyId: 6, weekday: 1, from: "20:00", to: "08:00" },
        { id: 7, pharmacyId: 3, weekday: 2, from: "21:00", to: "07:00" },
        { id: 8, pharmacyId: 4, weekday: 2, from: "20:00", to: "08:00" },
        { id: 9, pharmacyId: 5, weekday: 2, from: "20:00", to: "08:00" },
        { id: 10, pharmacyId: 4, weekday: 3, from: "20:00", to: "08:00" },
        { id: 11, pharmacyId: 1, weekday: 3, from: "20:00", to: "08:00" },
        { id: 12, pharmacyId: 6, weekday: 3, from: "20:00", to: "08:00" },
        { id: 13, pharmacyId: 1, weekday: 4, from: "20:00", to: "08:00" },
        { id: 14, pharmacyId: 2, weekday: 4, from: "20:00", to: "08:00" },
        { id: 15, pharmacyId: 5, weekday: 4, from: "20:00", to: "08:00" },
        { id: 16, pharmacyId: 2, weekday: 5, from: "20:00", to: "08:00" },
        { id: 17, pharmacyId: 3, weekday: 5, from: "21:00", to: "07:00" },
        { id: 18, pharmacyId: 6, weekday: 5, from: "20:00", to: "08:00" },
        { id: 19, pharmacyId: 3, weekday: 6, from: "21:00", to: "07:00" },
        { id: 20, pharmacyId: 4, weekday: 6, from: "20:00", to: "08:00" },
        { id: 21, pharmacyId: 5, weekday: 6, from: "20:00", to: "08:00" }
    ],
    admin: { id: 1, name: "Administrator" },
  patient: { id: 1, name: "Patient", email: "patient@example.com" },


  activity: [
    { id: 1, type: "New user", description: "A patient registered.", date: "10/11/2026" },
    { id: 2, type: "New pharmacy", description: "A pharmacy requested registration.", date: "10/11/2026" },
    { id: 3, type: "Medicine search", description: "A user searched for Paracetamol.", date: "10/11/2026" },
  ],

  searches: [
    { id: 1, medicine: "Paracetamol", date: "10/11/2026", found: true },
    { id: 2, medicine: "Vitamin C", date: "09/11/2026", found: true },
  ],

  searchesToday: 18,
};

/* =========================================================
   Fields read by the dashboards (admin-dashboard.js, user-dashboard.js).
   They are BUILT from the lists above, so the data is written only once.
     siteData.users     = the accounts (id, name, email, role)
     pharmacy.location  = "area, city"      pharmacy.status = "Approved" / "Pending"
     pharmacy.open      = true while the opening hours include the current time
     medicine.category, medicine.description, medicine.available, medicine.saved
   ========================================================= */
siteData.users = siteData.accounts;

siteData.pharmacies.forEach(function (pharmacy) {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const opens = Number(pharmacy.opensAt.slice(0, 2)) * 60 + Number(pharmacy.opensAt.slice(3));
    const closes = Number(pharmacy.closesAt.slice(0, 2)) * 60 + Number(pharmacy.closesAt.slice(3));
    pharmacy.location = pharmacy.area + ", " + pharmacy.city;
    pharmacy.status = pharmacy.id === 8 ? "Pending" : "Approved";   // one pending, to test "Approve"
    pharmacy.open = minutes >= opens && minutes < closes;
});

siteData.medicines.forEach(function (medicine) {
    medicine.category = medicine.form;
    medicine.description = medicine.name + " " + medicine.dosage + " (" + medicine.form + ")";
    medicine.available = siteData.availability.some(function (item) {
        return item.medicineId === medicine.id && item.available;
    });
    medicine.saved = false;
});

/* =========================================================
   Pharmacist changes.
   pages/dashboardpharmacy.html and the registration page save their
   changes in localStorage (the site has no server). This block replays
   them on EVERY page that loads data.js, so patients see them too:
     healpath-pharmacies    pharmacies created on the registration page
     healpath-pharmacy-data { open: {pharmacyId: true/false}, stock: [...] }
   ========================================================= */
const PHARMACY_STORE_KEY = "healpath-pharmacy-data";
const PHARMACY_CREATED_KEY = "healpath-pharmacies";

function readPharmacyStore() {
    try {
        const saved = JSON.parse(localStorage.getItem(PHARMACY_STORE_KEY)) || {};
        return { open: saved.open || {}, stock: saved.stock || [] };
    } catch (error) {
        return { open: {}, stock: [] };
    }
}

function writePharmacyStore(store) {
    try {
        localStorage.setItem(PHARMACY_STORE_KEY, JSON.stringify(store));
    } catch (error) { /* storage blocked: the change only lasts until the page is closed */ }
}

// entry = { pharmacyId, name, dosage, form, available, removed }
// Adds / updates / removes ONE medicine of ONE pharmacy in siteData.
function applyStockEntry(entry) {
    const sameText = function (a, b) { return a.toLowerCase() === b.toLowerCase(); };
    let medicine = siteData.medicines.find(function (m) {
        return sameText(m.name, entry.name) && sameText(m.dosage, entry.dosage);
    });

    if (!medicine && !entry.removed) {
        medicine = {
            id: siteData.medicines.reduce(function (max, m) { return Math.max(max, m.id); }, 0) + 1,
            name: entry.name,
            dosage: entry.dosage,
            form: entry.form,
            category: entry.form,
            description: entry.name + " " + entry.dosage + " (" + entry.form + ")",
            available: false,
            saved: false
        };
        siteData.medicines.push(medicine);
    }
    if (!medicine) return;

    const index = siteData.availability.findIndex(function (a) {
        return a.pharmacyId === entry.pharmacyId && a.medicineId === medicine.id;
    });

    if (entry.removed) {
        if (index !== -1) siteData.availability.splice(index, 1);
    } else if (index === -1) {
        siteData.availability.push({
            id: siteData.availability.reduce(function (max, a) { return Math.max(max, a.id); }, 0) + 1,
            pharmacyId: entry.pharmacyId,
            medicineId: medicine.id,
            available: entry.available
        });
    } else {
        siteData.availability[index].available = entry.available;
    }

    medicine.available = siteData.availability.some(function (a) {
        return a.medicineId === medicine.id && a.available;
    });
}

(function () {
    // 1) pharmacies created on the registration page (waiting for the admin)
    let created = [];
    try { created = JSON.parse(localStorage.getItem(PHARMACY_CREATED_KEY)) || []; } catch (error) { /* ignore */ }

    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const minutesOf = function (time) { return Number(time.slice(0, 2)) * 60 + Number(time.slice(3)); };

    created.forEach(function (pharmacy) {
        if (siteData.pharmacies.some(function (p) { return p.id === pharmacy.id; })) return;
        pharmacy.location = pharmacy.area + ", " + pharmacy.city;
        pharmacy.status = pharmacy.status || "Pending";
        pharmacy.open = minutes >= minutesOf(pharmacy.opensAt) && minutes < minutesOf(pharmacy.closesAt);
        siteData.pharmacies.push(pharmacy);
    });

    // 2) what the pharmacists changed in their dashboard
    const store = readPharmacyStore();
    store.stock.forEach(applyStockEntry);
    siteData.pharmacies.forEach(function (pharmacy) {
        if (store.open[pharmacy.id] !== undefined) pharmacy.open = store.open[pharmacy.id];
    });
})();
