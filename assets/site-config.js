/*
 * Get More6 site config: analytics IDs.
 *
 * ==> PASTE YOUR REAL IDs BELOW. <==
 * While an ID is an empty string, that tracker is NOT loaded at all (no-op).
 *
 *   metaPixelId      Meta Events Manager > Data sources > your Pixel > "Pixel ID" (digits only, e.g. "1234...")
 *   gaMeasurementId  Google Analytics > Admin > Data streams > your web stream > "Measurement ID" (starts with "G-")
 *
 * Before turning these on, update privacy.html (cookies / tracking section) and get it reviewed.
 */
window.GM6_CONFIG = {
  metaPixelId: "",      // TODO: Meta Pixel ID
  gaMeasurementId: ""   // TODO: Google Analytics 4 Measurement ID ("G-XXXXXXXXXX")
};

(function () {
  var cfg = window.GM6_CONFIG || {};

  // ---- Meta Pixel (only if an ID is set) ----
  if (/^\d{5,}$/.test(String(cfg.metaPixelId || ""))) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", cfg.metaPixelId);
    window.fbq("track", "PageView");
  }

  // ---- Google Analytics 4 (only if an ID is set) ----
  if (/^G-[A-Z0-9]+$/i.test(String(cfg.gaMeasurementId || ""))) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.gaMeasurementId);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", cfg.gaMeasurementId);
  }

  // Safe helper for the site's buttons: does nothing until a tracker is loaded.
  window.gm6Track = function (name) {
    if (window.fbq) window.fbq("track", name === "start_trial" ? "Lead" : "Contact");
    if (window.gtag) window.gtag("event", name);
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-track]");
    if (a) window.gm6Track(a.getAttribute("data-track"));
  });
})();
