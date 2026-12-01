function daysUntil(expiry, today) {
  var a = expiry.split("-");
  var b = today.split("-");
  var from = Date.UTC(Number(b[0]), Number(b[1]) - 1, Number(b[2]));
  var to = Date.UTC(Number(a[0]), Number(a[1]) - 1, Number(a[2]));
  return Math.round((to - from) / 86400000);
}

function todayISO(date) {
  var now = date || new Date();
  var month = String(now.getMonth() + 1).padStart(2, "0");
  var day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}

globalThis.daysUntil = daysUntil;
globalThis.todayISO = todayISO;

if (typeof module !== "undefined") {
  module.exports = { daysUntil: daysUntil, todayISO: todayISO };
}
