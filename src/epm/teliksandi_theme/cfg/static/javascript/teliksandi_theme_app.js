/* ==========================================================================
   Teliksandi Theme App-Shell & Icon Engine (v2.0.5)
   100% Consistent Hybrid Sidebar + Self-Hosted Fonts + Bundled SVG Icons
   ========================================================================== */
(function () {
  "use strict";

  if (window.__TeliksandiThemeAppV2) return;
  window.__TeliksandiThemeAppV2 = true;

  var SESSION_STORAGE_KEY = "ts_ws_session_v2_2";

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    records: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    review: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    package: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    barChart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    alertTriangle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    xCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
  };

  function iconSvg(name, cls) {
    var span = document.createElement("span");
    span.className = "ts-svg-wrap" + (cls ? " " + cls : "");
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = ICONS[name] || ICONS.settings;
    return span;
  }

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

  function getScreenParam(href) {
    try {
      var q = href ? (href.split("?")[1] || "") : (window.location.search || "");
      var m = q.match(/(?:^|[?&])screen=([^&#]+)/);
      return m ? decodeURIComponent(m[1]) : "";
    } catch (err) {
      return "";
    }
  }

  function isWorkspacePage() {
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

  function computeModes() {
    var path = (window.location.pathname || "/").toLowerCase();
    var screen = getScreenParam();
    var modes = ["ts-theme-active"];

    if (isWorkspacePage()) {
      modes.push("ts-mode-workspace");
      if (screen.indexOf("Admin::EPM") !== -1 || screen.indexOf("EPMC") !== -1) {
        modes.push("ts-mode-bazaar", "ts-mode-admin");
      } else if (
        screen.indexOf("Admin") !== -1 ||
        screen.indexOf("Subject") !== -1 ||
        screen.indexOf("Config") !== -1 ||
        screen.indexOf("User::Edit") !== -1 ||
        screen.indexOf("User::Find") !== -1 ||
        screen.indexOf("Staff") !== -1
      ) {
        modes.push("ts-mode-admin");
      } else if (screen.indexOf("Review") !== -1) {
        modes.push("ts-mode-review");
      } else if (
        screen.indexOf("EPrint::Edit") !== -1 ||
        screen.indexOf("NewEPrint") !== -1 ||
        screen.indexOf("Workflow") !== -1 ||
        screen.indexOf("EPrint::Deposit") !== -1
      ) {
        modes.push("ts-mode-deposit");
      } else if (screen.indexOf("Items") !== -1 || path === "/cgi/users/home") {
        modes.push("ts-mode-manage");
      } else if (path.indexOf("/cgi/stats") !== -1) {
        modes.push("ts-mode-stats");
      } else if (path.indexOf("/cgi/teliksandi_subject_map") !== -1) {
        modes.push("ts-mode-subjectmap");
      }
    } else {
      modes.push("ts-mode-public");
      if (path === "/" || path === "/index.html" || /\/index\.[a-z]+$/.test(path)) modes.push("ts-mode-home");
      else if (path.indexOf("/cgi/teliksandi_subject_map") !== -1) modes.push("ts-mode-subjectmap");
      else if (path.indexOf("/cgi/stats") !== -1) modes.push("ts-mode-stats");
      else if (path.indexOf("/cgi/search") !== -1 || path.indexOf("/cgi/latest") !== -1) modes.push("ts-mode-search");
      else if (path.indexOf("/view/") !== -1) modes.push("ts-mode-view");
      else if (/^\/\d+\/?$/.test(path) || /\/archive\/\d+\//.test(path)) modes.push("ts-mode-item");
    }

    return modes;
  }

  function applyClasses(el, list) {
    if (!el || !el.classList) return;
    for (var i = 0; i < list.length; i++) el.classList.add(list[i]);
  }

  function enforceCascade() {
    var head = document.head || document.getElementsByTagName("head")[0];
    if (!head) return;
    var themeCss = document.getElementById("teliksandi-theme-css");
    var varStyle = document.getElementById("teliksandi-theme-vars");
    if (themeCss && head.lastElementChild !== themeCss) {
      head.appendChild(themeCss);
    }
    if (varStyle && themeCss) {
      head.insertBefore(varStyle, themeCss);
    }
  }

  function hasSubjectMapPlugin() {
    try {
      if (!document.body) return false;
      var probe = document.createElement("span");
      probe.className = "tsm-tree-toolbar";
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      probe.style.pointerEvents = "none";
      document.body.appendChild(probe);
      var cs = window.getComputedStyle(probe);
      var ok = cs && (cs.display === "flex" || cs.borderRadius === "12px");
      document.body.removeChild(probe);
      return !!ok;
    } catch (err) {
      return false;
    }
  }

  function enhancePublicNav(relPath) {
    if (!hasSubjectMapPlugin()) return;
    var menus = document.querySelectorAll(".repo-navbar .dropdown-menu");
    for (var i = 0; i < menus.length; i++) {
      var menu = menus[i];
      if (menu.querySelector("#ts-browse-subject-map, a[href*='teliksandi_subject_map']")) continue;
      var subjLink = menu.querySelector("a[href*='/view/subjects']");
      if (!subjLink || !subjLink.parentNode) continue;

      var li = document.createElement("li");
      var a = document.createElement("a");
      a.id = "ts-browse-subject-map";
      a.className = "dropdown-item";
      a.href = relPath + "/cgi/teliksandi_subject_map";
      a.textContent = "Subject Map (Visual)";
      li.appendChild(a);

      var subjLi = subjLink.parentNode;
      if (subjLi.nextSibling) menu.insertBefore(li, subjLi.nextSibling);
      else menu.appendChild(li);
    }
  }

  function pickNavIcon(screen, href, text) {
    var s = ((screen || "") + " " + (href || "") + " " + (text || "")).toLowerCase();
    if (s.indexOf("review") !== -1) return "review";
    if (s.indexOf("datasets") !== -1 || s.indexOf("records") !== -1) return "records";
    if (s.indexOf("neweprint") !== -1 || s.indexOf("unggah") !== -1) return "plus";
    if (s.indexOf("items") !== -1 || s.indexOf("deposit") !== -1) return "inbox";
    if (s.indexOf("savedsearch") !== -1 || s.indexOf("saved") !== -1) return "bookmark";
    if (s.indexOf("admin::epm") !== -1 || s.indexOf("bazaar") !== -1) return "package";
    if (s.indexOf("admin") !== -1) return "settings";
    if (s.indexOf("user::view") !== -1 || s.indexOf("profile") !== -1) return "user";
    if (s.indexOf("search") !== -1) return "search";
    return "home";
  }

  function navOrder(screen, href, label) {
    var sc = (screen || "").toLowerCase();
    var h = (href || "").toLowerCase();
    if (sc === "items" || (h.indexOf("screen=") === -1 && h.indexOf("/cgi/users/home") !== -1)) return 10;
    if (sc === "datasets") return 20;
    if (sc === "review") return 30;
    if (sc === "user::savedsearches") return 40;
    if (sc === "user::view") return 50;
    if (sc === "admin") return 60;
    if (sc.indexOf("admin::epm") !== -1) return 65;
    return 90;
  }

  function pickAdminCardIcon(label, name) {
    var s = ((label || "") + " " + (name || "")).toLowerCase();
    if (s.indexOf("bazaar") !== -1 || s.indexOf("epm") !== -1) return "package";
    if (s.indexOf("subjectmap") !== -1 || s.indexOf("teliksandi") !== -1) return "network";
    if (s.indexOf("user") !== -1 || s.indexOf("staff") !== -1) return "users";
    if (s.indexOf("subject") !== -1) return "tag";
    if (s.indexOf("reload") !== -1 || s.indexOf("indexer") !== -1 || s.indexOf("regenerate") !== -1) return "refresh";
    if (s.indexOf("storage") !== -1 || s.indexOf("database") !== -1 || s.indexOf("status") !== -1) return "database";
    if (s.indexOf("phrase") !== -1 || s.indexOf("template") !== -1 || s.indexOf("config") !== -1 || s.indexOf("edit") !== -1) return "fileText";
    if (s.indexOf("search") !== -1) return "search";
    if (s.indexOf("security") !== -1 || s.indexOf("issue") !== -1) return "shield";
    return "settings";
  }

  function classifyActionIcon(src, name, title) {
    var s = ((src || "") + " " + (name || "") + " " + (title || "")).toLowerCase();
    if (s.indexOf("remove") !== -1 || s.indexOf("delete") !== -1 || s.indexOf("destroy") !== -1) return { icon: "trash", variant: "danger" };
    if (s.indexOf("move_archive") !== -1 || s.indexOf("approve") !== -1 || s.indexOf("deposit") !== -1) return { icon: "check", variant: "approve" };
    if (s.indexOf("move_inbox") !== -1 || s.indexOf("return") !== -1 || s.indexOf("reject") !== -1 || s.indexOf("retire") !== -1) return { icon: "undo", variant: "warn" };
    if (s.indexOf("edit") !== -1) return { icon: "edit", variant: "primary" };
    if (s.indexOf("view") !== -1 || s.indexOf("details") !== -1 || s.indexOf("preview") !== -1) return { icon: "eye", variant: "neutral" };
    if (s.indexOf("template") !== -1 || s.indexOf("new_version") !== -1 || s.indexOf("clone") !== -1 || s.indexOf("copy") !== -1) return { icon: "copy", variant: "neutral" };
    if (s.indexOf("move_buffer") !== -1 || s.indexOf("upload") !== -1) return { icon: "upload", variant: "primary" };
    return null;
  }

  function upgradeLegacyActionIcons(container) {
    if (!container) return;

    var imgInputs = container.querySelectorAll("input[type='image']");
    for (var i = 0; i < imgInputs.length; i++) {
      var inp = imgInputs[i];
      if (inp.classList.contains("ts-native-overlay")) continue;
      var meta = classifyActionIcon(inp.getAttribute("src"), inp.getAttribute("name"), inp.getAttribute("alt") || inp.getAttribute("title"));
      if (!meta || !inp.parentNode) continue;

      var wrap = document.createElement("span");
      wrap.className = "ts-action-icon ts-icon-" + meta.variant;
      var tip = inp.getAttribute("title") || inp.getAttribute("alt") || "";
      if (tip) wrap.setAttribute("title", tip);

      wrap.appendChild(iconSvg(meta.icon, "ts-action-svg"));
      inp.parentNode.insertBefore(wrap, inp);
      inp.classList.add("ts-native-overlay");
      wrap.appendChild(inp);
    }

    var linkImgs = container.querySelectorAll("td.ep_columns_cell_last a img, .ep_summary_page_actions a img, .ep_items_filters a img");
    for (var j = 0; j < linkImgs.length; j++) {
      var img = linkImgs[j];
      if (img.classList.contains("ts-replaced-img")) continue;
      var a = img.parentNode;
      if (!a || a.tagName !== "A") continue;

      var lmeta = classifyActionIcon(img.getAttribute("src"), a.getAttribute("href"), img.getAttribute("alt") || img.getAttribute("title") || a.getAttribute("title"));
      if (!lmeta) continue;

      img.classList.add("ts-replaced-img");
      a.classList.add("ts-action-icon", "ts-icon-" + lmeta.variant);
      if (!a.getAttribute("title")) {
        var alt = img.getAttribute("alt") || img.getAttribute("title") || "";
        if (alt) a.setAttribute("title", alt);
      }
      a.appendChild(iconSvg(lmeta.icon, "ts-action-svg"));
    }
  }

  function enhanceAdminActionLists(container) {
    if (!container) return;
    var lists = container.querySelectorAll("dl.ep_action_list");
    for (var i = 0; i < lists.length; i++) {
      var dl = lists[i];
      if (dl.getAttribute("data-ts-grid") === "1") continue;

      var grid = document.createElement("div");
      grid.className = "ts-admin-grid";

      var children = [];
      for (var c = 0; c < dl.children.length; c++) children.push(dl.children[c]);

      for (var k = 0; k < children.length; k++) {
        var node = children[k];
        if (node.tagName !== "DT") continue;
        var dd = k + 1 < children.length && children[k + 1].tagName === "DD" ? children[k + 1] : null;
        if (dd) k++;

        var btn = node.querySelector("input[type='submit'], button, a");
        var label = btn ? (btn.value || btn.textContent || "") : (node.textContent || "");
        var bName = btn ? (btn.getAttribute("name") || "") : "";
        var iconKey = pickAdminCardIcon(label, bName);

        var card = document.createElement("div");
        card.className = "ts-admin-card";

        var topRow = document.createElement("div");
        topRow.className = "ts-admin-card-head";
        topRow.appendChild(iconSvg(iconKey, "ts-admin-card-icon"));

        var titleWrap = document.createElement("div");
        titleWrap.className = "ts-admin-card-title";
        titleWrap.textContent = label.replace(/\s+/g, " ").trim() || "Tool";
        topRow.appendChild(titleWrap);
        card.appendChild(topRow);

        var desc = document.createElement("div");
        desc.className = "ts-admin-card-desc";
        if (dd) {
          while (dd.firstChild) desc.appendChild(dd.firstChild);
        }
        card.appendChild(desc);

        var footer = document.createElement("div");
        footer.className = "ts-admin-card-foot";
        while (node.firstChild) footer.appendChild(node.firstChild);
        card.appendChild(footer);

        grid.appendChild(card);
      }

      dl.setAttribute("data-ts-grid", "1");
      dl.style.display = "none";
      if (dl.parentNode) dl.parentNode.insertBefore(grid, dl.nextSibling);
    }
  }

  function enhanceStatusAndButtons(container) {
    if (!container) return;

    var statusCells = container.querySelectorAll("table.ep_columns td.ep_columns_cell_eprint_status");
    for (var s = 0; s < statusCells.length; s++) {
      var cell = statusCells[s];
      if (cell.querySelector(".ts-status-pill")) continue;
      var raw = (cell.textContent || "").replace(/\s+/g, " ").trim();
      if (!raw) continue;
      var lower = raw.toLowerCase();
      var cls = "ts-status-neutral";
      if (lower.indexOf("archive") !== -1 || lower.indexOf("live") !== -1) cls = "ts-status-archive";
      else if (lower.indexOf("review") !== -1 || lower.indexOf("buffer") !== -1) cls = "ts-status-buffer";
      else if (lower.indexOf("inbox") !== -1 || lower.indexOf("workarea") !== -1) cls = "ts-status-inbox";
      else if (lower.indexOf("deletion") !== -1 || lower.indexOf("retire") !== -1) cls = "ts-status-deletion";

      if (cell.children.length === 0) {
        var pill = document.createElement("span");
        pill.className = "ts-status-pill " + cls;
        pill.textContent = raw;
        cell.textContent = "";
        cell.appendChild(pill);
      }
    }

    var buttons = container.querySelectorAll(
      ".ep_form_action_button, .ep_form_internal_button, .ep_form_button_bar input[type='submit'], .ep_table_cell input[type='submit']"
    );
    for (var b = 0; b < buttons.length; b++) {
      var btn = buttons[b];
      if (btn.classList.contains("ts-native-overlay")) continue;
      var bName = (btn.getAttribute("name") || "").toLowerCase();
      var bVal = (btn.value || btn.textContent || "").toLowerCase();

      if (
        bName.indexOf("_action_move_archive") !== -1 ||
        bName.indexOf("_action_deposit") !== -1 ||
        bName === "_action_enable" ||
        /\b(approve|move to repository|deposit item now)\b/.test(bVal)
      ) {
        btn.classList.add("ts-btn-approve");
      } else if (
        bName.indexOf("_action_remove") !== -1 ||
        bName.indexOf("_action_delete") !== -1 ||
        bName.indexOf("_action_destroy") !== -1 ||
        bName === "_action_uninstall" ||
        bName === "_action_disable" ||
        /\b(remove|delete|destroy|uninstall)\b/.test(bVal)
      ) {
        btn.classList.add("ts-btn-danger");
      } else if (
        bName.indexOf("_action_move_inbox") !== -1 ||
        bName.indexOf("_action_return") !== -1 ||
        bName.indexOf("_action_reject") !== -1 ||
        bName.indexOf("_action_retire") !== -1 ||
        /\b(return to user|reject|retire)\b/.test(bVal)
      ) {
        btn.classList.add("ts-btn-warn");
      } else if (
        bName === "_action_prev" ||
        bName === "_action_cancel" ||
        bName === "_action_stop" ||
        bName === "_action_save" ||
        /\b(previous|cancel|save and return|back)\b/.test(bVal)
      ) {
        btn.classList.add("ts-btn-secondary");
      }
    }
  }

  function upgradeAlerts(container) {
    if (!container) return;
    var map = [
      { sel: ".ep_msg_message", icon: "checkCircle", cls: "ts-alert-ok" },
      { sel: ".ep_msg_warning", icon: "alertTriangle", cls: "ts-alert-warn" },
      { sel: ".ep_msg_error", icon: "xCircle", cls: "ts-alert-err" }
    ];
    for (var m = 0; m < map.length; m++) {
      var boxes = container.querySelectorAll(map[m].sel);
      for (var i = 0; i < boxes.length; i++) {
        var box = boxes[i];
        box.classList.add("ts-alert-modern", map[m].cls);
        var img = box.querySelector("img");
        if (img && !img.classList.contains("ts-replaced-img") && img.parentNode) {
          img.classList.add("ts-replaced-img");
          img.parentNode.insertBefore(iconSvg(map[m].icon, "ts-alert-svg"), img);
        }
      }
    }
  }

  function propagateWorkspaceLinks(container) {
    if (!container) return;
    var links = container.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (
        (href.indexOf("/cgi/stats") !== -1 ||
          href.indexOf("/cgi/teliksandi_subject_map") !== -1 ||
          href.indexOf("/cgi/search") !== -1) &&
        href.indexOf("ts_ws=") === -1
      ) {
        links[i].setAttribute("href", href + (href.indexOf("?") === -1 ? "?ts_ws=1" : "&ts_ws=1"));
      }
    }
    var forms = container.querySelectorAll("form[action]");
    for (var f = 0; f < forms.length; f++) {
      var act = (forms[f].getAttribute("action") || "").toLowerCase();
      if (
        (act.indexOf("/cgi/stats") !== -1 || act.indexOf("/cgi/search") !== -1) &&
        !forms[f].querySelector("input[name='ts_ws']")
      ) {
        var hid = document.createElement("input");
        hid.type = "hidden";
        hid.name = "ts_ws";
        hid.value = "1";
        forms[f].appendChild(hid);
      }
    }
  }

  function computeInitials(name) {
    var parts = (name || "U").replace(/\s+/g, " ").trim().split(" ");
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return (parts[0] || "U").substring(0, 2).toUpperCase();
  }

  function roleLabelFromType(utype) {
    var t = (utype || "").toLowerCase();
    if (t === "admin") return "Administrator";
    if (t === "editor") return "Editor / Reviewer";
    if (t === "user" || t === "depositor") return "Depositor";
    return "Repository Member";
  }

  function loadSessionCache() {
    try {
      if (!window.sessionStorage) return null;
      var raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSessionCache(data) {
    try {
      if (!window.sessionStorage) return;
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function clearSessionCache() {
    try {
      if (window.sessionStorage) window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (e) {}
  }

  function isTransientTool(href, screen, label) {
    var h = String(href || "");
    var s = String(screen || "");
    var l = String(label || "").replace(/\s+/g, " ").trim();
    if (/(?:[?&])edit_phrases=yes(?:&|$)/i.test(h)) return true;
    if (s.indexOf("Admin::Phrases") !== -1) return true;
    if (s.indexOf("Admin::Config::Edit::XPage") !== -1) return true;
    if (/(?:[?&])configfile=/i.test(h) && /edit/i.test(l)) return true;
    if (/^edit page( phrases)?$/i.test(l)) return true;
    return false;
  }

  function extractDomWorkspaceSession() {
    var toolsList = document.querySelector("ul.ep_tm_key_tools");
    var userSpan = document.querySelector("ul.ep_tm_key_tools .logged_in_as");
    var metaType = document.querySelector("meta[name='ts-user-type']");
    var metaName = document.querySelector("meta[name='ts-user-name']");
    var allLinks = toolsList ? toolsList.querySelectorAll("li a") : [];

    var isAuthOnPage = !!(userSpan || (metaType && metaType.getAttribute("content")) || allLinks.length > 1);
    if (!isAuthOnPage) return null;

    var userName = metaName ? metaName.getAttribute("content") : "";
    if (!userName && userSpan) {
      var rawUser = userSpan.textContent.replace(/\s+/g, " ").trim();
      userName = rawUser.replace(/^(logged in as|masuk sebagai)\s+/i, "") || rawUser;
    }
    userName = userName || "Authenticated User";

    var items = [];
    var seenKeys = {};
    var logoutHref = "";
    var logoutLabel = "Logout";
    var phraseTool = null;
    var hasAdminLink = false;
    var hasReviewLink = false;

    for (var i = 0; i < allLinks.length; i++) {
      var a = allLinks[i];
      var href = a.getAttribute("href") || "";
      var label = a.textContent.replace(/\s+/g, " ").trim();
      if (!href || !label) continue;

      if (href.indexOf("screen=Logout") !== -1 || /logout|keluar/i.test(label)) {
        logoutHref = href;
        logoutLabel = label;
        continue;
      }

      var screen = getScreenParam(href);

      // Move transient screen-only editors (Phrases / XPage) out of sidebar into topbar utility
      if (isTransientTool(href, screen, label)) {
        if (!phraseTool && !/(?:[?&])edit_phrases=yes(?:&|$)/i.test(window.location.search || "")) {
          phraseTool = { href: href, label: label };
        }
        continue;
      }

      // Skip duplicate Statistics link from key_tools (always pinned under REPOSITORY)
      if (screen.indexOf("IRStats2") !== -1 || href.indexOf("/cgi/stats") !== -1) {
        continue;
      }

      if (screen === "Admin" || screen.indexOf("Admin::") === 0) hasAdminLink = true;
      if (screen === "Review" || screen.indexOf("Review::") === 0) hasReviewLink = true;

      var key = screen || ("lbl:" + label.toLowerCase()) || href;
      if (seenKeys[key]) continue;
      seenKeys[key] = true;

      items.push({
        href: href,
        label: label,
        screen: screen,
        icon: pickNavIcon(screen, href, label),
        order: navOrder(screen, href, label)
      });
    }

    var userType = metaType ? metaType.getAttribute("content") : "";
    if (!userType) {
      userType = hasAdminLink ? "admin" : (hasReviewLink ? "editor" : "user");
    }

    return {
      userName: userName,
      userType: userType,
      items: items,
      logoutHref: logoutHref,
      logoutLabel: logoutLabel,
      phraseTool: phraseTool
    };
  }

  function mergeAndSortNavItems(freshItems, cachedItems) {
    var byKey = {};
    var orderList = [cachedItems || [], freshItems || []];
    for (var g = 0; g < orderList.length; g++) {
      var list = orderList[g];
      for (var i = 0; i < list.length; i++) {
        var it = list[i];
        if (isTransientTool(it.href, it.screen, it.label)) continue;
        var normLbl = String(it.label || "").replace(/\s+/g, " ").trim().toLowerCase();
        var key = it.screen || (normLbl ? "lbl:" + normLbl : "") || it.href;
        byKey[key] = {
          href: it.href,
          label: it.label,
          screen: it.screen || "",
          icon: it.icon || pickNavIcon(it.screen, it.href, it.label),
          order: typeof it.order === "number" ? it.order : navOrder(it.screen, it.href, it.label)
        };
      }
    }

    var merged = [];
    for (var k in byKey) {
      if (Object.prototype.hasOwnProperty.call(byKey, k)) merged.push(byKey[k]);
    }
    merged.sort(function (a, b) {
      if (a.order !== b.order) return a.order - b.order;
      return (a.label || "").localeCompare(b.label || "");
    });
    return merged;
  }

  function buildWorkspaceShell(relPath) {
    if (document.getElementById("tsAppShell")) return;

    var domSession = extractDomWorkspaceSession();
    var cached = loadSessionCache();
    var phraseTool = domSession ? domSession.phraseTool : null;

    var activeSession = null;
    if (domSession) {
      var sameUser = cached && cached.userName === domSession.userName && cached.userType === domSession.userType;
      activeSession = {
        userName: domSession.userName,
        userType: domSession.userType,
        items: mergeAndSortNavItems(domSession.items, sameUser ? cached.items : []),
        logoutHref: domSession.logoutHref || (sameUser ? cached.logoutHref : ""),
        logoutLabel: domSession.logoutLabel || (sameUser ? cached.logoutLabel : "Logout")
      };
      saveSessionCache(activeSession);
    } else if (cached && cached.items && cached.items.length) {
      // Authenticated session navigated to /cgi/stats/report?ts_ws=1 or /cgi/teliksandi_subject_map?ts_ws=1
      activeSession = cached;
    }

    if (!activeSession) {
      document.documentElement.classList.add("ts-no-shell");
      document.documentElement.classList.remove("ts-mode-workspace");
      document.documentElement.classList.add("ts-mode-public");
      return;
    }

    var mainContent =
      document.querySelector(".repo-content-card") ||
      document.querySelector(".ep_tm_page_content");
    if (!mainContent) return;

    var screen = getScreenParam();
    var path = (window.location.pathname || "").toLowerCase();
    var brandTitleEl = document.querySelector(".repo-brand-title");
    var brandName = brandTitleEl ? brandTitleEl.textContent.replace(/\s+/g, " ").trim() : "Repository Workspace";
    var pageTitleEl = document.querySelector(".repo-subhero-title, h1.ep_tm_pagetitle, h2.ep_tm_pagetitle");
    var pageTitle = pageTitleEl
      ? pageTitleEl.textContent.replace(/\s+/g, " ").trim()
      : (document.title || "Workspace").split(" - ")[0];

    var shell = document.createElement("div");
    shell.id = "tsAppShell";
    shell.className = "ts-app-shell";

    var backdrop = document.createElement("div");
    backdrop.className = "ts-sidebar-backdrop";
    backdrop.addEventListener("click", function () {
      document.documentElement.classList.remove("ts-sidebar-open");
    });

    // Sidebar (Consistent Hybrid Deep Navy UNSOED)
    var sidebar = document.createElement("aside");
    sidebar.className = "ts-sidebar";
    sidebar.setAttribute("aria-label", "Workspace navigation");

    var sbHead = document.createElement("div");
    sbHead.className = "ts-sb-head";

    var sbBrand = document.createElement("a");
    sbBrand.className = "ts-sb-brand";
    sbBrand.href = relPath + "/cgi/users/home";
    sbBrand.innerHTML = '<span class="ts-sb-mark">R</span><span class="ts-sb-brand-text"><span class="ts-sb-brand-title"></span><span class="ts-sb-brand-sub">Workspace Panel</span></span>';
    sbBrand.querySelector(".ts-sb-brand-title").textContent = brandName;

    var collapseBtn = document.createElement("button");
    collapseBtn.id = "tsSidebarCollapseBtn";
    collapseBtn.type = "button";
    collapseBtn.className = "ts-sb-collapse-btn";
    collapseBtn.setAttribute("title", "Toggle Sidebar");
    collapseBtn.setAttribute("aria-label", "Toggle Sidebar");
    collapseBtn.appendChild(iconSvg("chevronLeft", "ts-sb-collapse-icon"));
    collapseBtn.addEventListener("click", function () {
      var collapsed = document.documentElement.classList.toggle("ts-sidebar-collapsed");
      try {
        if (window.localStorage) window.localStorage.setItem("ts_sidebar_collapsed", collapsed ? "1" : "0");
      } catch (e) {}
    });

    var closeDrawerBtn = document.createElement("button");
    closeDrawerBtn.type = "button";
    closeDrawerBtn.className = "ts-sb-close-btn";
    closeDrawerBtn.setAttribute("title", "Tutup Menu");
    closeDrawerBtn.setAttribute("aria-label", "Tutup Menu");
    closeDrawerBtn.appendChild(iconSvg("close", "ts-sb-close-ico"));
    closeDrawerBtn.addEventListener("click", function () {
      document.documentElement.classList.remove("ts-sidebar-open");
      if (mobileBtn) mobileBtn.setAttribute("aria-expanded", "false");
    });

    sbHead.appendChild(sbBrand);
    sbHead.appendChild(collapseBtn);
    sbHead.appendChild(closeDrawerBtn);
    sidebar.appendChild(sbHead);

    var sbSearchForm = document.createElement("form");
    sbSearchForm.className = "ts-sb-search";
    sbSearchForm.method = "get";
    sbSearchForm.action = relPath + "/cgi/search";
    sbSearchForm.innerHTML =
      '<input type="hidden" name="_action_search" value="Search"/>' +
      '<input type="hidden" name="_order" value="bytitle"/>' +
      '<input type="hidden" name="basic_srchtype" value="ALL"/>' +
      '<input type="hidden" name="_satisfyall" value="ALL"/>' +
      '<input type="hidden" name="ts_ws" value="1"/>';
    sbSearchForm.appendChild(iconSvg("search", "ts-sb-search-ico"));
    var searchInp = document.createElement("input");
    searchInp.type = "search";
    searchInp.name = "q";
    searchInp.placeholder = "Cari koleksi...";
    searchInp.setAttribute("aria-label", "Quick repository search");
    sbSearchForm.appendChild(searchInp);
    sidebar.appendChild(sbSearchForm);

    var sbScroll = document.createElement("div");
    sbScroll.className = "ts-sb-scroll";

    function createNavGroup(title, items) {
      if (!items.length) return;
      var sec = document.createElement("div");
      sec.className = "ts-sb-group";
      var lbl = document.createElement("div");
      lbl.className = "ts-sb-group-label";
      lbl.textContent = title;
      sec.appendChild(lbl);

      for (var k = 0; k < items.length; k++) {
        var it = items[k];
        var link = document.createElement("a");
        link.className = "ts-nav-item" + (it.active ? " ts-nav-active" : "");
        link.href = it.href;
        link.setAttribute("data-ts-tip", it.label);
        link.setAttribute("title", it.label);
        link.appendChild(iconSvg(it.icon, "ts-nav-ico"));
        var txt = document.createElement("span");
        txt.className = "ts-nav-label";
        txt.textContent = it.label;
        link.appendChild(txt);
        sec.appendChild(link);
      }
      sbScroll.appendChild(sec);
    }

    var wsNav = [];
    for (var n = 0; n < activeSession.items.length; n++) {
      var item = activeSession.items[n];
      var lScreen = item.screen || "";
      var isAct = false;
      if (path.indexOf("/cgi/users/") !== -1) {
        if (screen && lScreen && (screen === lScreen || screen.indexOf(lScreen + "::") === 0)) {
          isAct = true;
        } else if (!screen && path.indexOf("/cgi/users/home") !== -1 && lScreen === "Items") {
          isAct = true;
        }
      }
      wsNav.push({
        href: item.href,
        label: item.label,
        icon: item.icon,
        active: isAct
      });
    }
    createNavGroup("WORKSPACE", wsNav);

    var repoLinks = [
      {
        href: relPath + "/cgi/stats/report?ts_ws=1",
        label: "Statistik IRStats2",
        icon: "barChart",
        active: path.indexOf("/cgi/stats") !== -1
      }
    ];
    if (hasSubjectMapPlugin()) {
      repoLinks.push({
        href: relPath + "/cgi/teliksandi_subject_map?ts_ws=1",
        label: "Subject Map",
        icon: "network",
        active: path.indexOf("/cgi/teliksandi_subject_map") !== -1
      });
    }
    repoLinks.push({
      href: relPath + "/",
      label: "Beranda Publik",
      icon: "globe",
      active: false
    });
    createNavGroup("REPOSITORY", repoLinks);
    sidebar.appendChild(sbScroll);

    var sbFoot = document.createElement("div");
    sbFoot.className = "ts-sb-foot";
    var userCard = document.createElement("div");
    userCard.className = "ts-user-card";
    var avatar = document.createElement("div");
    avatar.className = "ts-user-avatar";
    avatar.textContent = computeInitials(activeSession.userName);
    var uInfo = document.createElement("div");
    uInfo.className = "ts-user-info";
    var uNameEl = document.createElement("div");
    uNameEl.className = "ts-user-name";
    uNameEl.textContent = activeSession.userName;
    var uRoleEl = document.createElement("div");
    uRoleEl.className = "ts-user-role";
    uRoleEl.textContent = roleLabelFromType(activeSession.userType);
    uInfo.appendChild(uNameEl);
    uInfo.appendChild(uRoleEl);
    userCard.appendChild(avatar);
    userCard.appendChild(uInfo);
    sbFoot.appendChild(userCard);

    if (activeSession.logoutHref) {
      var lo = document.createElement("a");
      lo.className = "ts-logout-btn";
      lo.href = activeSession.logoutHref;
      lo.setAttribute("title", activeSession.logoutLabel || "Logout");
      lo.setAttribute("data-ts-tip", activeSession.logoutLabel || "Logout");
      lo.addEventListener("click", clearSessionCache);
      lo.appendChild(iconSvg("logout", "ts-logout-ico"));
      var loTxt = document.createElement("span");
      loTxt.className = "ts-logout-label";
      loTxt.textContent = activeSession.logoutLabel || "Logout";
      lo.appendChild(loTxt);
      sbFoot.appendChild(lo);
    }
    sidebar.appendChild(sbFoot);

    // Main Area
    var mainWrap = document.createElement("div");
    mainWrap.className = "ts-workspace-main";

    var topbar = document.createElement("header");
    topbar.className = "ts-topbar";

    var topLeft = document.createElement("div");
    topLeft.className = "ts-topbar-left";

    var mobileBtn = document.createElement("button");
    mobileBtn.type = "button";
    mobileBtn.className = "ts-mobile-menu-btn";
    mobileBtn.setAttribute("aria-label", "Buka Menu Workspace");
    mobileBtn.setAttribute("aria-expanded", "false");
    mobileBtn.appendChild(iconSvg("menu"));
    var mobileLbl = document.createElement("span");
    mobileLbl.className = "ts-mobile-menu-label";
    mobileLbl.textContent = "Menu";
    mobileBtn.appendChild(mobileLbl);
    mobileBtn.addEventListener("click", function () {
      var isOpen = document.documentElement.classList.toggle("ts-sidebar-open");
      mobileBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    backdrop.addEventListener("click", function () {
      mobileBtn.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && document.documentElement.classList.contains("ts-sidebar-open")) {
        document.documentElement.classList.remove("ts-sidebar-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });

    var crumb = document.createElement("nav");
    crumb.className = "ts-breadcrumb";
    crumb.setAttribute("aria-label", "Breadcrumb");
    crumb.innerHTML =
      '<span class="ts-crumb-root"></span>' +
      '<span class="ts-crumb-sep">/</span>' +
      '<span class="ts-crumb-mid">Workspace</span>' +
      '<span class="ts-crumb-sep">/</span>' +
      '<span class="ts-crumb-cur"></span>';
    crumb.querySelector(".ts-crumb-root").textContent = brandName;
    crumb.querySelector(".ts-crumb-cur").textContent = pageTitle;

    topLeft.appendChild(mobileBtn);
    topLeft.appendChild(crumb);

    var topRight = document.createElement("div");
    topRight.className = "ts-topbar-right";

    if (phraseTool) {
      var ptBtn = document.createElement("a");
      ptBtn.className = "ts-top-btn ts-top-btn-subtle";
      ptBtn.href = phraseTool.href;
      ptBtn.appendChild(iconSvg("fileText", "ts-top-btn-ico"));
      var ptLbl = document.createElement("span");
      ptLbl.textContent = phraseTool.label;
      ptBtn.appendChild(ptLbl);
      topRight.appendChild(ptBtn);
    }

    var origBack = document.getElementById("repoBackBtn");
    var backLink = document.createElement("a");
    backLink.className = "ts-top-btn";
    backLink.href = origBack ? origBack.getAttribute("href") : relPath + "/cgi/users/home";
    backLink.appendChild(iconSvg("arrowLeft", "ts-top-btn-ico"));
    var backLbl = document.createElement("span");
    var origBackLbl = document.getElementById("repoBackLabel");
    backLbl.textContent = origBackLbl ? origBackLbl.textContent : "Kembali";
    backLink.appendChild(backLbl);
    if (origBack && document.referrer && window.history && window.history.length > 1) {
      backLink.addEventListener("click", function (e) {
        try {
          var ru = new URL(document.referrer);
          if (ru.hostname === window.location.hostname && document.referrer !== window.location.href) {
            e.preventDefault();
            window.history.back();
          }
        } catch (err) {}
      });
    }

    var pubBtn = document.createElement("a");
    pubBtn.className = "ts-top-btn ts-top-btn-primary";
    pubBtn.href = relPath + "/";
    pubBtn.appendChild(iconSvg("external", "ts-top-btn-ico"));
    var pubLbl = document.createElement("span");
    pubLbl.textContent = "Lihat Katalog";
    pubBtn.appendChild(pubLbl);

    topRight.appendChild(backLink);
    topRight.appendChild(pubBtn);
    topbar.appendChild(topLeft);
    topbar.appendChild(topRight);

    var mainScroll = document.createElement("div");
    mainScroll.className = "ts-main-scroll";

    var pageHead = document.createElement("div");
    pageHead.className = "ts-page-header";
    var h1 = document.createElement("h1");
    h1.className = "ts-page-title";
    h1.textContent = pageTitle;
    pageHead.appendChild(h1);

    var bodyCard = document.createElement("div");
    bodyCard.className = "ts-workspace-body";
    bodyCard.appendChild(mainContent);

    var wsFoot = document.createElement("footer");
    wsFoot.className = "ts-ws-footer";
    wsFoot.innerHTML = '<span>Teliksandi Theme &bull; EPrints 3.3 Workspace</span>';

    mainScroll.appendChild(pageHead);
    mainScroll.appendChild(bodyCard);
    mainScroll.appendChild(wsFoot);

    mainWrap.appendChild(topbar);
    mainWrap.appendChild(mainScroll);

    shell.appendChild(backdrop);
    shell.appendChild(sidebar);
    shell.appendChild(mainWrap);

    document.body.insertBefore(shell, document.body.firstChild);
    document.documentElement.classList.add("ts-shell-ready");
    document.body.classList.add("ts-shell-ready");

    propagateWorkspaceLinks(bodyCard);
    enhanceAdminActionLists(bodyCard);
    upgradeLegacyActionIcons(bodyCard);
    enhanceStatusAndButtons(bodyCard);
    upgradeAlerts(bodyCard);
  }

  function init() {
    stripExternalFonts();
    var relPath = detectRelPath();
    var modes = computeModes();

    if (document.querySelector(".ep_summary_content, .ep_summary_content_main")) {
      modes.push("ts-mode-item");
    }
    if (document.querySelector(".repo-home-hero-band")) {
      modes.push("ts-mode-home");
    }
    if (document.querySelector(".ep_epm_pkg, img[src*='images/epm/']")) {
      modes.push("ts-mode-bazaar", "ts-mode-admin");
    }

    applyClasses(document.documentElement, modes);
    applyClasses(document.body, modes);
    enforceCascade();

    if (document.documentElement.classList.contains("ts-mode-workspace")) {
      buildWorkspaceShell(relPath);
    } else {
      enhancePublicNav(relPath);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
