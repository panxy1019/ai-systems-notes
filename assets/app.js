/* ===========================================================
   AI Systems Notes — site behaviour
   =========================================================== */
(function () {
  "use strict";

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("asn-theme"); } catch (e) {}
  if (stored === "dark" || stored === "light") root.setAttribute("data-theme", stored);

  function syncThemeIcon() {
    var dark = root.getAttribute("data-theme") === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.textContent = dark ? "☀" : "☾";
      b.setAttribute("aria-label", dark ? "切换到浅色模式" : "切换到深色模式");
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") === "dark";
      root.setAttribute("data-theme", dark ? "light" : "dark");
      try { localStorage.setItem("asn-theme", dark ? "light" : "dark"); } catch (e) {}
      syncThemeIcon();
    });
  });
  syncThemeIcon();

  /* ---------- mobile sidebar ---------- */
  var sb = document.querySelector(".sidebar");
  var toggle = document.querySelector("[data-sidebar-toggle]");
  if (toggle && sb) {
    toggle.addEventListener("click", function () { sb.classList.toggle("open"); });
    document.addEventListener("click", function (e) {
      if (!sb.classList.contains("open")) return;
      if (sb.contains(e.target) || toggle.contains(e.target)) return;
      sb.classList.remove("open");
    });
  }

  /* ---------- heading anchors ---------- */
  document.querySelectorAll(".article-inner h2[id], .article-inner h3[id]").forEach(function (h) {
    var a = document.createElement("a");
    a.className = "anchor";
    a.href = "#" + h.id;
    a.textContent = "#";
    a.setAttribute("aria-hidden", "true");
    h.appendChild(a);
  });

  /* ---------- copy buttons ---------- */
  document.querySelectorAll("pre").forEach(function (pre) {
    var btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "复制";
    btn.addEventListener("click", function () {
      var code = pre.querySelector("code");
      var text = code ? code.innerText : pre.innerText;
      var done = function () {
        btn.textContent = "已复制";
        setTimeout(function () { btn.textContent = "复制"; }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
    pre.appendChild(btn);
  });

  /* ---------- TOC scroll spy ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  if (tocLinks.length) {
    var map = {};
    tocLinks.forEach(function (a) { map[decodeURIComponent(a.getAttribute("href").slice(1))] = a; });
    var targets = Object.keys(map)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    var current = null;
    var onScroll = function () {
      var y = window.scrollY + 120;
      var active = targets[0];
      for (var i = 0; i < targets.length; i++) {
        if (targets[i].offsetTop <= y) active = targets[i];
        else break;
      }
      if (active && active.id !== current) {
        current = active.id;
        tocLinks.forEach(function (a) { a.classList.remove("active"); });
        if (map[current]) map[current].classList.add("active");
      }
    };
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();
  }

  /* ---------- sidebar active link ---------- */
  var here = location.pathname.replace(/\/index\.html$/, "/");
  document.querySelectorAll(".sidebar a[href]").forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;
    try {
      var u = new URL(href, location.href);
      var p = u.pathname.replace(/\/index\.html$/, "/");
      if (p === here) a.classList.add("active");
    } catch (e) {}
  });

  /* ---------- keyboard: / focuses search-ish, t toggles theme ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.target.matches("input, textarea")) return;
    if (e.key === "t" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      var btn = document.querySelector("[data-theme-toggle]");
      if (btn) btn.click();
    }
  });
})();
