var lib = require("./logic.js");

function assert(cond, message) {
  if (!cond) {
    console.error("FAIL", message);
    process.exitCode = 1;
  }
}

var shop = lib.createPharmacy();
assert(lib.medicineStatus(lib.searchMedicines(shop, "Paracetamol")[0], "2026-12-01") === "ok", "ok");
assert(lib.medicineStatus(lib.searchMedicines(shop, "Vitamina")[0], "2026-12-01") === "a-expirar", "soon");
assert(lib.sellMedicine(shop, "ibuprofeno", "2026-12-01").ok === false, "expired");
assert(lib.sellMedicine(shop, "amoxicilina", "2026-12-01").ok === false, "empty");
assert(lib.sellMedicine(shop, "paracetamol", "2026-12-01").ok, "sell");
assert(lib.daysUntil("2026-12-20", "2026-12-01") === 19, "days");

if (!process.exitCode) console.log("farmacia ok");
