require("../src/dominio/datas.js");
require("../src/dados/medicamentos.js");
var lib = require("../src/dominio/estoque.js");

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
assert(globalThis.daysUntil("2026-12-20", "2026-12-01") === 19, "days");
assert(lib.porValidade(shop)[0].id === "ibuprofeno", "oldest expiry first");

if (!process.exitCode) console.log("farmacia ok");
