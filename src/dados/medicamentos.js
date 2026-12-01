var MEDICINES = [
  { id: "paracetamol", name: "Paracetamol 500 mg", stock: 40, expiry: "2027-06-01" },
  { id: "soro", name: "Soro oral", stock: 18, expiry: "2027-01-20" },
  { id: "vitamina", name: "Vitamina C", stock: 10, expiry: "2026-12-20" },
  { id: "ibuprofeno", name: "Ibuprofeno 400 mg", stock: 6, expiry: "2024-03-01" },
  { id: "amoxicilina", name: "Amoxicilina 500 mg", stock: 0, expiry: "2027-02-01" }
];

globalThis.MEDICINES = MEDICINES;

if (typeof module !== "undefined") {
  module.exports = { MEDICINES: MEDICINES };
}
