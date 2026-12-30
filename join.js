(function () {
  // Set it when Petamoru is published on the App Store: the page then stops saying it is not on iPhone.
  var APP_STORE_URL = "";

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

  var copy = document.getElementById("join-copy");
  if (navigator.clipboard) {
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(formatted).then(
        function () { copy.textContent = "Código copiado"; },
        function () { copy.textContent = "No se ha podido copiar: escribe el código"; }
      );
    });
  } else {
    copy.parentNode.hidden = true;
  }

  if (APP_STORE_URL) {
    document.getElementById("join-app-store").href = APP_STORE_URL;
    document.getElementById("join-not-on-iphone").hidden = true;
    document.getElementById("join-on-iphone").hidden = false;
  }
  show("join");
})();
