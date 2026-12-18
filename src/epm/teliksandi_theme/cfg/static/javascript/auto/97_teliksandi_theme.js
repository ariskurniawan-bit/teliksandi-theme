/* ==========================================================================
   Teliksandi Theme Bootstrap Loader (v2.0.1)
   Sets synchronous workspace mode before paint to prevent header flicker
   ========================================================================== */
(function () {
  "use strict";

  var THEME_VERSION = "2.0.4";

  function detectRelPath() {
    try {
      var nodes = document.querySelectorAll('link[rel="stylesheet"], script[src]');
      for (var i = 0; i < nodes.length; i++) {
        var url = nodes[i].getAttribute("href") || nodes[i].getAttribute("src") || "";
        if (!url) continue;
        if (url.indexOf("://") !== -1) {
          try {
            var u = new URL(url, window.location.origin);
            if (u.origin !== window.location.origin) continue;
            url = u.pathname;
          } catch (e) {
            continue;
          }
        }
        var m = url.match(/^(.*?)\/(?:style|javascript)\/(?:auto-[^/?#]+|custom\.css|teliksandi_theme)/);
        if (m) return m[1] || "";
      }
    } catch (err) {}
    return "";
  }

  function stripExternalFonts() {
    try {
      var links = document.querySelectorAll("link[href]");
      for (var i = 0; i < links.length; i++) {
        var href = (links[i].getAttribute("href") || "").toLowerCase();
        if (href.indexOf("fonts.googleapis.com") !== -1 || href.indexOf("fonts.gstatic.com") !== -1) {
          if (links[i].parentNode) links[i].parentNode.removeChild(links[i]);
        }
      }
    } catch (err) {}
  }

  function isWorkspaceRequest() {
    var path = (window.location.pathname || "/").toLowerCase();
    var search = (window.location.search || "").toLowerCase();
    if (path.indexOf("/cgi/users/login") !== -1) return false;
    if (path.indexOf("/cgi/users/") !== -1 || path.indexOf("/cgi/register") !== -1) return true;
    if (/[?&]ts_ws=1(?:&|$)/.test(search)) {
      if (
        path.indexOf("/cgi/stats") !== -1 ||
        path.indexOf("/cgi/teliksandi_subject_map") !== -1 ||
        path.indexOf("/cgi/search") !== -1 ||
        path.indexOf("/cgi/latest") !== -1
      ) {
        return true;
      }
    }
    return false;
  }

  var relPath = detectRelPath();
  var root = document.documentElement;
  if (root && root.classList) {
    root.classList.add("ts-theme-active");
    if (isWorkspaceRequest()) {
      root.classList.add("ts-mode-workspace");
      try {
        if (window.localStorage && window.localStorage.getItem("ts_sidebar_collapsed") === "1") {
          root.classList.add("ts-sidebar-collapsed");
        }
      } catch (e) {}
    } else {
      root.classList.add("ts-mode-public");
    }
  }

  stripExternalFonts();

  var head = document.head || document.getElementsByTagName("head")[0];
  if (head) {
    if (!document.getElementById("teliksandi-theme-css")) {
      var cssLink = document.createElement("link");
      cssLink.id = "teliksandi-theme-css";
      cssLink.rel = "stylesheet";
      cssLink.type = "text/css";
      cssLink.href = relPath + "/style/teliksandi_theme.css?v=" + THEME_VERSION;
      head.appendChild(cssLink);
    }

    if (!document.getElementById("teliksandi-theme-app-js") && !window.__TeliksandiThemeAppV2) {
      var appScript = document.createElement("script");
      appScript.id = "teliksandi-theme-app-js";
      appScript.type = "text/javascript";
      appScript.src = relPath + "/javascript/teliksandi_theme_app.js?v=" + THEME_VERSION;
      head.appendChild(appScript);
    }
  }
})();
