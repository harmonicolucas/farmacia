function createPharmacy(list) {
  var source = list || globalThis.MEDICINES;
  return {
    medicines: source.map(function (med) {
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

function medicineStatus(med, today) {
  if (med.stock <= 0) return "esgotado";
  var days = globalThis.daysUntil(med.expiry, today);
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

function porValidade(shop) {
  return shop.medicines.slice().sort(function (a, b) {
    return a.expiry < b.expiry ? -1 : a.expiry > b.expiry ? 1 : 0;
  });
}

globalThis.createPharmacy = createPharmacy;
globalThis.medicineStatus = medicineStatus;
globalThis.searchMedicines = searchMedicines;
globalThis.sellMedicine = sellMedicine;
globalThis.porValidade = porValidade;

if (typeof module !== "undefined") {
  module.exports = {
    createPharmacy: createPharmacy,
    medicineStatus: medicineStatus,
    searchMedicines: searchMedicines,
    sellMedicine: sellMedicine,
    porValidade: porValidade
  };
}
