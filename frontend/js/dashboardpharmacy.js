"use strict";

/* =========================================================
   dashboardpharmacy.js : dashboard of the pharmacist
   Needs, loaded before: site.js (HealPath), data.js (siteData and the
   pharmacist helpers at its end), ui.js (el, badge, row, fillTable...).
   What the pharmacist changes is saved in localStorage by data.js's
   helpers, so patients see it on the other pages.
   ========================================================= */

const stats = document.querySelector("#stats");
const statusPanel = document.querySelector("#statusPanel");
const medicinesBody = document.querySelector("#medicinesBody");
const infoCard = document.querySelector("#infoCard");
const addForm = document.querySelector("#addForm");
const formMessage = document.querySelector("#formMessage");
const pageMessage = document.querySelector("#pageMessage");

// The demo pharmacy account of data.js owns "Pharmacie El Amal"
const DEMO_OWNERS = { "elamal@example.com": 1 };

function findMyPharmacy() {
  const session = HealPath.getSession();
  const email = ((session && session.email) || "").toLowerCase();

  return (
    siteData.pharmacies.find((p) => (p.ownerEmail || "").toLowerCase() === email) ||
    siteData.pharmacies.find((p) => p.id === DEMO_OWNERS[email])
  );
}

const pharmacy = findMyPharmacy();


/* ---------- 1. Data of this pharmacy ---------- */

// The medicines this pharmacy lists, with their availability here
function myStock() {
  return siteData.availability
    .filter((item) => item.pharmacyId === pharmacy.id)
    .map((item) => {
      const medicine = siteData.medicines.find((m) => m.id === item.medicineId);
      return { medicine, available: item.available };
    })
    .filter((item) => item.medicine);
}

function saveStock(entry) {
  const store = readPharmacyStore();
  const sameEntry = (e) =>
    e.pharmacyId === entry.pharmacyId &&
    e.name.toLowerCase() === entry.name.toLowerCase() &&
    e.dosage.toLowerCase() === entry.dosage.toLowerCase();

  store.stock = store.stock.filter((e) => !sameEntry(e));
  store.stock.push(entry);
  writePharmacyStore(store);
}

function saveStatus(open) {
  const store = readPharmacyStore();
  store.open[pharmacy.id] = open;
  writePharmacyStore(store);
}

function setMessage(box, text, success) {
  box.textContent = text;
  box.classList.toggle("is-ok", success);
  box.hidden = text === "";
}


/* ---------- 2. Render ---------- */

function renderStats() {
  const stock = myStock();
  const inStock = stock.filter((item) => item.available).length;

  fillStats(stats, [
    { value: stock.length, label: "Medicines listed" },
    { value: inStock, label: "In stock" },
    { value: stock.length - inStock, label: "Out of stock" },
    { value: pharmacy.open ? "Open" : "Closed", label: "Current status" },
  ]);
}

function renderStatus() {
  const text = el("div", "", "status-text");
  text.append(
    el("h3", pharmacy.open ? "You are open" : "You are closed"),
    el("p", pharmacy.open
      ? "Patients see your pharmacy as open."
      : "Patients see your pharmacy as closed.")
  );

  const toggle = el("button", "", `switch${pharmacy.open ? " is-on" : ""}`);
  toggle.type = "button";
  toggle.dataset.action = "toggle-status";
  toggle.setAttribute("role", "switch");
  toggle.setAttribute("aria-checked", String(pharmacy.open));
  toggle.append(el("span", "", "switch-knob"), pharmacy.open ? "Open" : "Closed");

  statusPanel.replaceChildren(text, toggle);
}

function renderMedicines() {
  fillTable(medicinesBody, myStock().map(({ medicine, available }) => row([
    medicine.id,
    medicine.name,
    `${medicine.dosage} · ${medicine.form}`,
    badge(available ? "In stock" : "Out of stock", available ? "ok" : "no"),
    [
      actionButton(
        available ? "Mark out of stock" : "Mark in stock",
        "toggle-stock", "medicines", medicine.id, "btn-ghost"
      ),
      actionButton("Remove", "remove", "medicines", medicine.id, "btn-danger"),
    ],
  ])), 5, "No medicines yet. Use the form above to add your first one.");
}

function renderInfo() {
  const lines = [
    ["Name: ", pharmacy.name],
    ["Address: ", pharmacy.location],
    ["Phone: ", pharmacy.phone],
    ["Opening hours: ", `${pharmacy.opensAt} – ${pharmacy.closesAt}`],
  ];
  if (pharmacy.license) lines.push(["License number: ", pharmacy.license]);
  if (pharmacy.status) lines.push(["Account status: ", pharmacy.status === "Approved" ? "Approved" : "Waiting for approval"]);

  infoCard.replaceChildren(
    ...lines.map(([label, value]) => {
      const line = el("p");
      line.append(el("strong", label), value);
      return line;
    })
  );
}

function renderAll() {
  renderStats();
  renderStatus();
  renderMedicines();
  renderInfo();
}


/* ---------- 3. Events ---------- */

addForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = addForm.elements;
  const entry = {
    pharmacyId: pharmacy.id,
    name: fields.name.value.trim(),
    dosage: fields.dosage.value.trim(),
    form: fields.form.value,
    available: fields.available.checked,
  };

  if (!entry.name || !entry.dosage) {
    setMessage(formMessage, "Please enter the medicine name and its dosage.", false);
    return;
  }

  const alreadyListed = myStock().some(({ medicine }) =>
    medicine.name.toLowerCase() === entry.name.toLowerCase() &&
    medicine.dosage.toLowerCase() === entry.dosage.toLowerCase()
  );
  if (alreadyListed) {
    setMessage(formMessage, `${entry.name} ${entry.dosage} is already in your list.`, false);
    return;
  }

  applyStockEntry(entry);
  saveStock(entry);
  addForm.reset();
  setMessage(formMessage, `${entry.name} ${entry.dosage} added to your pharmacy.`, true);
  renderAll();
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const { action } = button.dataset;
  const id = Number(button.dataset.id);

  if (action === "toggle-status") {
    pharmacy.open = !pharmacy.open;
    saveStatus(pharmacy.open);
    renderAll();
    return;
  }

  const item = myStock().find(({ medicine }) => medicine.id === id);
  if (!item) return;

  const entry = {
    pharmacyId: pharmacy.id,
    name: item.medicine.name,
    dosage: item.medicine.dosage,
    form: item.medicine.form,
    available: item.available,
  };

  if (action === "toggle-stock") {
    entry.available = !item.available;
  }

  if (action === "remove") {
    if (!confirm("Remove this medicine from your pharmacy?")) return;
    entry.removed = true;
  }

  if (action === "toggle-stock" || action === "remove") {
    applyStockEntry(entry);
    saveStock(entry);
    setMessage(formMessage, "", false);
    renderAll();
  }
});


/* ---------- 4. Start ---------- */

if (pharmacy) {
  document.querySelector("#welcomeTitle").textContent = `Welcome, ${pharmacy.name}!`;
  renderAll();
} else {
  // A pharmacist account without a pharmacy: nothing to manage yet
  setMessage(pageMessage, "No pharmacy is linked to this account yet. Create a new pharmacist account to register your pharmacy.", false);
  document.querySelectorAll("main > section:not(.welcome)").forEach((section) => { section.hidden = true; });
}
