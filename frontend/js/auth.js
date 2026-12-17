"use strict";

/* =========================================================
   auth.js : login + registration of the lab (simulation only,
   there is no real security: the passwords are in data.js).
   Needs, loaded BEFORE this file:
     shared/site.js        (creates HealPath: session + dashboards)
     frontend/js/data.js   (creates siteData.accounts)
   Accounts created on the registration page are kept in localStorage.
   ========================================================= */

const ACCOUNTS_KEY = "healpath-accounts";


/* ---------- 1. Accounts ---------- */

// The accounts created with createaccount.html
function storedAccounts() {
    try {
        return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || [];
    } catch (error) {
        return [];
    }
}

// Accounts of data.js + accounts created on the registration page
function allAccounts() {
    return siteData.accounts.concat(storedAccounts());
}

function findByEmail(email) {
    return allAccounts().find(function (account) {
        return account.email.toLowerCase() === email.toLowerCase();
    });
}


/* ---------- 2. Message above the form ---------- */
const message = document.querySelector("#form-message");

function showMessage(text, success) {
    message.textContent = text;
    message.classList.toggle("is-ok", success);
    message.hidden = text === "";
}


/* ---------- 3. Login page ---------- */
const loginForm = document.querySelector("#login-form");

if (loginForm) {
    // Arriving from the registration page
    if (new URLSearchParams(location.search).get("registered")) {
        showMessage("Account created. You can sign in now.", true);
    }

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = loginForm.elements.email.value.trim();
        const password = loginForm.elements.password.value;
        const account = findByEmail(email);

        if (!account || account.password !== password) {
            showMessage("Wrong email or password.", false);
            return;
        }

        HealPath.login({ name: account.name, email: account.email, role: account.role });
        location.href = HealPath.base + HealPath.dashboardFor(account.role);
    });
}


/* ---------- 4. Registration page ---------- */
const registerForm = document.querySelector("#register-form");

if (registerForm) {
    // The pharmacy fields only exist for the "Pharmacist" role
    const pharmacyFields = registerForm.querySelector("#pharmacy-fields");

    function updateRoleFields() {
        const isPharmacist = registerForm.elements.role.value === "pharmacist";
        pharmacyFields.hidden = !isPharmacist;
        pharmacyFields.disabled = !isPharmacist;   // a disabled fieldset is skipped by the validation
    }

    registerForm.querySelectorAll('[name="role"]').forEach(function (radio) {
        radio.addEventListener("change", updateRoleFields);
    });
    updateRoleFields();

    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fields = registerForm.elements;
        const email = fields.email.value.trim();

        if (fields.password.value !== fields.confirm_password.value) {
            showMessage("The two passwords are not the same.", false);
            return;
        }
        if (findByEmail(email)) {
            showMessage("An account with this email already exists.", false);
            return;
        }

        const isPharmacist = fields.role.value === "pharmacist";
        const accounts = storedAccounts();
        accounts.push({
            id: Date.now(),
            name: fields.fullname.value.trim(),
            address: isPharmacist ? fields.pharmacy_address.value.trim() : "",
            email: email,
            phone: fields.phone.value.trim(),
            username: email,
            password: fields.password.value,
            // the form says "pharmacist", the accounts of data.js say "pharmacy"
            role: isPharmacist ? "pharmacy" : "patient"
        });
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));

        // A pharmacist also creates a pharmacy: data.js shows it on every page
        // (the admin approves it from the admin dashboard)
        if (isPharmacist) {
            const created = JSON.parse(localStorage.getItem(PHARMACY_CREATED_KEY) || "[]");
            created.push({
                id: Date.now(),
                name: fields.pharmacy_name.value.trim(),
                license: fields.license.value.trim(),
                city: fields.pharmacy_city.value.trim(),
                area: fields.pharmacy_address.value.trim(),
                phone: fields.pharmacy_phone.value.trim(),
                opensAt: fields.opens_at.value,
                closesAt: fields.closes_at.value,
                ownerEmail: email,
                status: "Pending"
            });
            localStorage.setItem(PHARMACY_CREATED_KEY, JSON.stringify(created));
        }

        location.href = "index.html?registered=1";
    });
}
