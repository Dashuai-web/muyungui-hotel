/* 跨域盘点进度桥：用 URL #s= 在酒店域名与 github.io 之间传递状态 */
(function () {
  function enc(s) {
    return btoa(unescape(encodeURIComponent(s)))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function dec(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    return decodeURIComponent(escape(atob(s)));
  }
  function merge(a, b) {
    if (!b || typeof b !== "object") return;
    Object.keys(b).forEach(function (k) {
      if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) &&
          a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) {
        merge(a[k], b[k]);
      } else {
        a[k] = b[k];
      }
    });
  }
  function absorb() {
    var m = location.hash.match(/[#&]s=([^&]+)/);
    if (!m) return;
    try {
      var incoming = JSON.parse(dec(decodeURIComponent(m[1])));
      if (incoming && typeof incoming === "object") {
        merge(MG.state, incoming);
        MG.save();
      }
    } catch (e) { /* 无有效状态 */ }
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {}
  }
  function cross(url) {
    return url + (url.indexOf("#") > -1 ? "&" : "#") + "s=" + enc(JSON.stringify(MG.state));
  }
  function refresh() {
    document.querySelectorAll("[data-site]").forEach(function (a) {
      var site = a.getAttribute("data-site");
      var path = a.getAttribute("data-path") || "/";
      if (window.MG_SITES && MG_SITES[site]) a.setAttribute("href", cross(MG_SITES[site] + path));
    });
  }
  function goExternal(path) {
    location.href = cross(MG_SITES.external + path);
  }

  absorb();
  window.MG.bridge = { cross: cross, absorb: absorb, refresh: refresh, goExternal: goExternal };
  refresh();
  document.addEventListener("DOMContentLoaded", refresh);
  window.addEventListener("pageshow", function () { absorb(); refresh(); });
  window.addEventListener("hashchange", function () { absorb(); refresh(); });
})();
