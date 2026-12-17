/* =========================================================
   js/site.js : the SAME header + dark mode on EVERY page.
   Add these two lines in the <head> of a page (pages/ uses ../):
     <link rel="stylesheet" href="../css/site.css">
     <script src="../js/site.js"></script>
   Do NOT add defer: the theme must be applied before the page
   is painted, otherwise it flashes white for a moment.

   It also keeps the (fake) login session of the lab:
     HealPath.login({ name, email, role })   HealPath.logout()
   A page can be protected with  <body data-roles="admin">
   ========================================================= */
(function () {
    var THEME_KEY = "healpath-theme";
    var SESSION_KEY = "healpath-session";
    var root = document.documentElement;

    // Root folder of the site = frontend/ (the folder that contains /js/)
    var base = new URL("../", document.currentScript.src).href;

    // path = from the root (frontend/). match = text found in the address of the page.
    // The Home page has no match: see isActive() (pages/index.html is the LOGIN page).
    var LOGIN_PATH = "pages/index.html";
    var LINKS = [
        { label: "Home",       path: "index.html",              home: true },
        { label: "Pharmacies", path: "pages/pharmacy.html",     match: "pharmacy" },
        { label: "Medicines",  path: "pages/medicines.html",    match: "medicines.html" },
        { label: "Night Duty", path: "pages/night-duty.html",   match: "night-duty.html" }
    ];

    function isActive(item) {
        var here = location.pathname;
        if (item.home) {
            return here.slice(-1) === "/" || (/\/index\.html$/.test(here) && here.indexOf("/pages/") === -1);
        }
        return here.indexOf(item.match) !== -1;
    }


    /* ---------- Storage (never crashes if the browser blocks it) ---------- */
    function readStorage(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }
    function writeStorage(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
    }
    function removeStorage(key) {
        try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }


    /* ---------- Dark mode ---------- */
    var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

    // Saved choice first, otherwise the theme of the device
    function currentTheme() {
        return readStorage(THEME_KEY) || (darkQuery.matches ? "dark" : "light");
    }

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
    }

    applyTheme(currentTheme());          // runs immediately, before the first paint

    function paintToggle(button) {
        var dark = root.getAttribute("data-theme") === "dark";
        button.textContent = dark ? "☀" : "☾";
        button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
        button.title = dark ? "Light theme" : "Dark theme";
    }

    function refreshToggle() {
        var button = document.getElementById("theme-toggle");
        if (button) paintToggle(button);
    }

    // Another tab changed the theme, or the device theme changed
    window.addEventListener("storage", function (event) {
        if (event.key === THEME_KEY) { applyTheme(currentTheme()); refreshToggle(); }
    });
    darkQuery.addEventListener("change", function () {
        if (!readStorage(THEME_KEY)) { applyTheme(currentTheme()); refreshToggle(); }
    });


    /* ---------- Session (fake login of the lab) ---------- */
    function getSession() {
        try { return JSON.parse(readStorage(SESSION_KEY)); } catch (e) { return null; }
    }

    function dashboardFor(role) {
        if (role === "admin") return "pages/dashboardadmin.html";
        if (role === "pharmacy") return "pages/dashboardpharmacy.html";
        return "pages/dashboarduser.html";
    }

    function login(session) {
        writeStorage(SESSION_KEY, JSON.stringify(session));
    }

    function logout() {
        removeStorage(SESSION_KEY);
        location.href = base + LOGIN_PATH;
    }

    // <body data-roles="admin"> : only these roles may stay on the page
    function guard() {
        var allowed = document.body.getAttribute("data-roles");
        if (!allowed) return;
        var session = getSession();
        if (!session || allowed.split(/\s+/).indexOf(session.role) === -1) {
            location.replace(base + LOGIN_PATH);
        }
    }

    // The dashboards write a demo name; show the real name of the logged in account
    function fillUserNames() {
        var session = getSession();
        if (!session || !session.name) return;
        [["userName", "userAvatar"], ["adminName", "adminAvatar"]].forEach(function (ids) {
            var name = document.getElementById(ids[0]);
            var avatar = document.getElementById(ids[1]);
            if (name) name.textContent = session.name;
            if (avatar) avatar.textContent = session.name.charAt(0);
        });
    }


    /* ---------- The header ---------- */
    function make(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function buildHeader() {
        if (!document.body || document.getElementById("site-header")) return;

        var session = getSession();
        var header = make("header", "hp-header");
        header.id = "site-header";

        var logo = make("a", "hp-logo");
        logo.href = base + "index.html";
        var image = make("img", "hp-logo-img");
        image.src = base + "assets/icon.png";
        image.alt = "";
        logo.append(image, "HealPath");

        var nav = make("nav", "hp-nav");
        nav.setAttribute("aria-label", "Main navigation");
        var list = make("ul");
        LINKS.forEach(function (item) {
            var li = make("li");
            var link = make("a", "", item.label);
            link.href = base + item.path;
            if (isActive(item)) {
                link.className = "is-active";
                link.setAttribute("aria-current", "page");
            }
            li.append(link);
            list.append(li);
        });
        nav.append(list);

        var actions = make("div", "hp-actions");

        var toggle = make("button", "hp-btn hp-btn-outline");
        toggle.id = "theme-toggle";
        toggle.type = "button";
        paintToggle(toggle);
        toggle.addEventListener("click", function () {
            var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(next);
            writeStorage(THEME_KEY, next);
            paintToggle(toggle);
        });
        actions.append(toggle);

        if (session) {
            var dashboard = make("a", "hp-btn hp-btn-outline", "Dashboard");
            dashboard.href = base + dashboardFor(session.role);
            var out = make("button", "hp-btn", "Log out");
            out.id = "auth-link";
            out.type = "button";
            out.addEventListener("click", logout);
            actions.append(dashboard, out);
        } else {
            var enter = make("a", "hp-btn", "Login");
            enter.id = "auth-link";
            enter.href = base + LOGIN_PATH;
            actions.append(enter);
        }

        header.append(logo, nav, actions);
        document.body.insertBefore(header, document.body.firstChild);
    }


    function start() {
        guard();
        buildHeader();
        fillUserNames();
    }

    // Runs after the deferred scripts of the page, so fillUserNames() wins
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }

    window.HealPath = {
        base: base,
        getSession: getSession,
        login: login,
        logout: logout,
        dashboardFor: dashboardFor
    };
})();
