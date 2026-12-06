(function () {
  var match = /^\/join\/([^/]+)\/?$/i.exec(location.pathname);
  var show = function (id) { document.getElementById(id).hidden = false; };
  if (!match) { show("not-found"); return; }

  var raw = "";
  try { raw = decodeURIComponent(match[1]); } catch (e) { raw = ""; }
  var code = raw.replace("-", "").toUpperCase();
  if (!/^[A-HJ-NP-Z2-9]{8}$/.test(code)) { show("join-invalid"); return; }

  var formatted = code.slice(0, 4) + "-" + code.slice(4);
  var store = "https://play.google.com/store/apps/details?id=com.petamoru&referrer=" + encodeURIComponent("join=" + formatted);
  if (/Android/i.test(navigator.userAgent)) {
    location.replace(store);
    return;
  }
  document.getElementById("join-code").textContent = formatted;
  document.getElementById("join-store").href = store;
  show("join");
})();
