var MEDICINES = [
  { id: "paracetamol", name: "Paracetamol 500 mg", stock: 40, expiry: "2027-06-01" },
  { id: "soro", name: "Soro oral", stock: 18, expiry: "2027-01-20" },
  { id: "vitamina", name: "Vitamina C", stock: 10, expiry: "2026-12-20" },
  { id: "ibuprofeno", name: "Ibuprofeno 400 mg", stock: 6, expiry: "2024-03-01" },
  { id: "amoxicilina", name: "Amoxicilina 500 mg", stock: 0, expiry: "2027-02-01" }
];

function createPharmacy(list) {
  return {
    medicines: (list || MEDICINES).map(function (med) {
      return { id: med.id, name: med.name, stock: med.stock, expiry: med.expiry };
    })
  };
}

function findMedicine(shop, id) {
  for (var i = 0; i < shop.medicines.length; i++) {
    if (shop.medicines[i].id === id) return shop.medicines[i];
  }
  return null;
}

function daysUntil(expiry, today) {
  var a = expiry.split("-");
  var b = today.split("-");
  var from = Date.UTC(Number(b[0]), Number(b[1]) - 1, Number(b[2]));
  var to = Date.UTC(Number(a[0]), Number(a[1]) - 1, Number(a[2]));
  return Math.round((to - from) / 86400000);
}

function medicineStatus(med, today) {
  if (med.stock <= 0) return "esgotado";
  var days = daysUntil(med.expiry, today);
  if (days < 0) return "expirado";
  if (days <= 30) return "a-expirar";
  return "ok";
}

function searchMedicines(shop, query) {
  var q = String(query || "").trim().toLowerCase();
  if (!q) return shop.medicines.slice();
  var found = [];
  for (var i = 0; i < shop.medicines.length; i++) {
    if (shop.medicines[i].name.toLowerCase().indexOf(q) !== -1) found.push(shop.medicines[i]);
  }
  return found;
}

function sellMedicine(shop, id, today) {
  var med = findMedicine(shop, id);
  if (!med) return { ok: false, error: "Medicamento inexistente." };
  var status = medicineStatus(med, today);
  if (status === "esgotado") return { ok: false, error: "Sem stock." };
  if (status === "expirado") return { ok: false, error: "Medicamento fora de validade." };
  med.stock -= 1;
  return { ok: true, status: medicineStatus(med, today) };
}

if (typeof module !== "undefined") {
  module.exports = {
    MEDICINES: MEDICINES,
    createPharmacy: createPharmacy,
    medicineStatus: medicineStatus,
    searchMedicines: searchMedicines,
    sellMedicine: sellMedicine,
    daysUntil: daysUntil
  };
}
