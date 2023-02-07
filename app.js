var shop = createPharmacy(MEDICINES);
var message = document.getElementById("message");

function todayISO() {
  var now = new Date();
  var month = String(now.getMonth() + 1).padStart(2, "0");
  var day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}

var LABELS = {
  ok: "Valido",
  "a-expirar": "Expira em breve",
  expirado: "Fora de validade",
  esgotado: "Sem stock"
};

function render() {
  var today = todayISO();
  var list = document.getElementById("list");
  list.textContent = "";
  searchMedicines(shop, document.getElementById("q").value).forEach(function (med) {
    var status = medicineStatus(med, today);
    var item = document.createElement("li");
    var name = document.createElement("strong");
    name.textContent = med.name;
    var meta = document.createElement("span");
    meta.textContent = "Stock " + med.stock + " · validade " + med.expiry + " · " + LABELS[status];
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = "Vender 1";
    button.disabled = status === "expirado" || status === "esgotado";
    button.addEventListener("click", function () {
      var result = sellMedicine(shop, med.id, todayISO());
      message.textContent = result.ok ? "Venda registada." : result.error;
      render();
    });
    item.append(name, meta, button);
    list.appendChild(item);
  });
}

document.getElementById("q").addEventListener("input", render);
render();
