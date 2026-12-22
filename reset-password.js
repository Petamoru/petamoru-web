(function () {
  // Publishable keys are public by design; Row Level Security protects the data.
  var PRODUCTION = { url: "https://qhmnmunwzcaeilxfldlf.supabase.co", key: "sb_publishable_blkYYb3yGdjRQ2tXOpSrSA_cOBMXrno" };
  var STAGING = { url: "https://mhtvwvvaosghclwhufpb.supabase.co", key: "sb_publishable_fdN2Ah3_v8RvHSfonooltA_F89Te7r_" };
  var MIN_PASSWORD_LENGTH = 8;
  var TIMEOUT_MS = 20000;

  var params = new URLSearchParams(location.search);
  var isEnglishPage = document.documentElement.lang === "en";
  var prefersSpanish = /^es\b/i.test((navigator.languages && navigator.languages[0]) || navigator.language || "");
  if (isEnglishPage && prefersSpanish && params.get("lang") !== "en") {
    location.replace("/es/reset-password" + location.search);
    return;
  }

  // The other language keeps the token, so switching does not lose the link.
  document.querySelectorAll(".languages a").forEach(function (link) {
    var target = new URL(link.href);
    params.forEach(function (value, key) { if (key !== "lang") target.searchParams.set(key, value); });
    link.href = target.href;
  });

  var project = PRODUCTION;
  var tokenHash = params.get("token_hash");
  var accessToken = null;

  var form = document.getElementById("reset-form");
  var input = document.getElementById("new-password");
  var submit = document.getElementById("save-password");

  function show(id) {
    document.querySelectorAll(".status-card").forEach(function (card) { card.hidden = card.id !== id; });
  }

  function finish(id) {
    input.value = "";
    accessToken = null;
    history.replaceState(null, "", location.pathname);
    show(id);
    document.querySelector("#" + id + " h1").focus();
  }

  function showError(name) {
    document.querySelectorAll("#password-error [data-error]").forEach(function (message) {
      message.hidden = message.dataset.error !== name;
    });
    if (name === "too-short" || name === "too-weak" || name === "same-password") {
      input.setAttribute("aria-invalid", "true");
      input.focus();
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  function request(method, path, body) {
    var headers = { apikey: project.key, "Content-Type": "application/json" };
    if (accessToken) headers.Authorization = "Bearer " + accessToken;
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
    return fetch(project.url + "/auth/v1" + path, {
      method: method,
      headers: headers,
      body: body && JSON.stringify(body),
      signal: controller.signal
    }).then(function (response) {
      return response.text().then(function (text) {
        var data = {};
        try { data = JSON.parse(text); } catch (e) {}
        if (response.ok) return data;
        throw { status: response.status, code: data.error_code };
      });
    }).finally(function () { clearTimeout(timer); });
  }

  // Email scanners open the link before the user does, so the one-time token is only spent here, on submit (ADR-0040).
  function verifyOnce() {
    if (accessToken) return Promise.resolve();
    project = PRODUCTION;
    return verify().catch(function (error) {
      // Both projects send the same email, so a link that production does not know may come from staging.
      if (error.code !== "otp_expired") throw error;
      project = STAGING;
      return verify();
    }).then(function (session) {
      if (!session.access_token) throw { status: 500 };
      accessToken = session.access_token;
    });
  }

  function verify() {
    return request("POST", "/verify", { type: "recovery", token_hash: tokenHash });
  }

  function endSession() {
    return request("POST", "/logout?scope=local").catch(function () {});
  }

  function handleFailure(error) {
    if (error.status === undefined) showError("offline");
    else if (error.code === "same_password") showError("same-password");
    else if (error.code === "weak_password") showError("too-weak");
    else if (error.status === 429) showError("too-many");
    else if (error.status === 401 || error.status === 403) finish("link-failed");
    else showError("unexpected");
  }

  if (!tokenHash || params.get("type") !== "recovery") {
    show("link-failed");
    return;
  }
  show("choose-password");

  document.getElementById("show-password").addEventListener("change", function (event) {
    input.type = event.target.checked ? "text" : "password";
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (submit.disabled) return;
    if (input.value.length < MIN_PASSWORD_LENGTH) {
      showError("too-short");
      return;
    }
    showError(null);
    submit.disabled = true;
    var password = input.value;
    verifyOnce()
      .then(function () { return request("PUT", "/user", { password: password }); })
      .then(endSession)
      .then(function () { finish("password-saved"); })
      .catch(handleFailure)
      .finally(function () { submit.disabled = false; });
  });
})();
