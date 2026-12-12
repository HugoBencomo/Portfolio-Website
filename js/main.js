/* Builds the whole site from content.js. You normally never need to edit this file. */
(function () {
  function banner(msg) {
    var d = document.createElement("div"); d.setAttribute("role", "alert");
    d.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99;background:#ff6700;color:#111;padding:1rem 1.5rem;font:600 1rem/1.4 Arial,sans-serif";
    d.textContent = msg; document.body.appendChild(d);
  }
  window.addEventListener("error", function (e) {
    banner("Something went wrong: " + e.message + ". Check the lines you edited last in content.js (a missing comma, quote or bracket is the usual cause).");
  });
  if (!window.SITE) { banner("content.js could not be read. In VS Code look for red underlines in content.js: a comma, quote or bracket is probably missing or extra."); return; }
  var S = window.SITE, $ = function (id) { return document.getElementById(id); };
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) { if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function pic(src, label) {
    if (!src) return h("div", { "class": "ph", role: "img", "aria-label": label, text: label });
    var im = h("img", { src: src, alt: label, loading: "lazy" });
    im.onerror = function () {
      var d = h("div", { "class": "ph", role: "img", "aria-label": label, text: "Can’t load " + src + " (check the file name, and that it is a .jpg, .png or .webp)" });
      if (im.parentNode) im.parentNode.replaceChild(d, im);
    };
    return im;
  }
  /* videos (.mp4 .webm .mov .m4v .ogv) play muted and looped, only while visible and on the current slide */
  var VIDEO = /\.(mp4|m4v|webm|mov|ogv)(\?.*)?$/i;
  function isVideo(src) { return VIDEO.test(src || ""); }
  function sync(v) {
    var sl = v.closest ? v.closest(".sl") : null, active = !sl || sl.classList.contains("on");
    if (v._seen !== false && active) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
  }
  function syncIn(el) { el.querySelectorAll("video").forEach(sync); }
  var vio = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target._seen = e.isIntersecting; sync(e.target); });
  }, { threshold: 0.35 }) : null;
  function media(src, label, o) {
    if (!isVideo(src)) return pic(src, label);
    var v = h("video", { src: src + "#t=0.001", "aria-label": label, muted: "", loop: "", playsinline: "", preload: "metadata" });
    v.muted = true; v.loop = true; v.setAttribute("playsinline", "");
    if (o && o.controls) v.controls = true;
    v.onerror = function () {
      var d = h("div", { "class": "ph", role: "img", "aria-label": label, text: "Can’t load video " + src + " (check the file name; .mp4 or .webm works best)" });
      if (v.parentNode) v.parentNode.replaceChild(d, v);
    };
    if (vio) { v._seen = false; vio.observe(v); } else v.autoplay = true;
    return v;
  }
  var BLUE = "58,110,165", LIGHT = "235,235,235";
  function applyBg(el, id) {
    var b = (S.backgrounds || {})[id]; if (!b) return false;
    var d = S.backgroundDim == null ? 0.45 : S.backgroundDim, c = "rgba(0,0,0," + d + ")";
    var v = S.vignette == null ? 0.35 : S.vignette;
    var vig = v > 0 ? "radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(0,0,0," + v + ") 100%)," : "";
    el.style.backgroundImage = vig + "linear-gradient(" + c + "," + c + "),url(\"" + b + "\")";
    el.style.backgroundSize = "cover"; el.style.backgroundPosition = "center";
    return true;
  }
  function asList(v) { return Array.isArray(v) ? v.filter(Boolean) : (v ? [v] : []); }
  function photo(it, href) {
    var l = asList(it.images); if (!l.length) l = asList(it.image);
    return l.length > 1 ? slideshow(l, it.title, !href) : media(l[0] || "", it.title, { controls: !href });
  }
  function slideshow(list, label, manual) {
    list = list.filter(Boolean);
    if (list.length < 2) return media(list[0] || "", label, { controls: manual });
    var ms = (S.slideSeconds || 3.5) * 1000, cur = 0, timer = null, hold = false, x0 = null;
    var box = h("div", { "class": "slides" + (manual ? " manual" : "") }), dots = h("div", { "class": "dots" });
    if (manual) { box.setAttribute("role", "group"); box.setAttribute("aria-roledescription", "carousel"); box.setAttribute("aria-label", label + " photos"); }
    else dots.setAttribute("aria-hidden", "true");
    var slides = list.map(function (src, i) {
      var w = h("div", { "class": "sl" + (i ? "" : " on") }, [media(src, label + " photo " + (i + 1), { controls: manual })]);
      box.appendChild(w);
      var d = manual ? h("button", { type: "button", "class": i ? "" : "on", "aria-label": "Show photo " + (i + 1) + " of " + list.length })
                     : h("span", { "class": i ? "" : "on" });
      if (manual) d.onclick = function () { go(i); };
      dots.appendChild(d); return w;
    });
    box.classList.toggle("vid", !!slides[0].querySelector("video"));
    function preloadNext() {
      var nx = slides[(cur + 1) % slides.length].querySelector("video");
      if (nx && nx.preload !== "auto") nx.preload = "auto";
    }
    function go(n) {
      var old = slides[cur];
      old.classList.remove("on"); dots.children[cur].classList.remove("on");
      cur = n; slides[cur].classList.add("on"); dots.children[cur].classList.add("on");
      box.classList.toggle("vid", !!slides[cur].querySelector("video"));
      slides[cur].querySelectorAll("video").forEach(function (v) { try { v.currentTime = 0; } catch (err) {} });
      syncIn(old); syncIn(slides[cur]); preloadNext();
      if (!manual) schedule();
    }
    if (manual) {
      /* click-through carousel: arrow handles, clickable dots, arrow keys and swipe */
      var prev = h("button", { type: "button", "class": "shbtn left", "aria-label": "Previous photo", text: "‹" });
      var next = h("button", { type: "button", "class": "shbtn right", "aria-label": "Next photo", text: "›" });
      var step = function (d) { go((cur + d + slides.length) % slides.length); };
      prev.onclick = function () { step(-1); }; next.onclick = function () { step(1); };
      box.appendChild(prev); box.appendChild(next); box.appendChild(dots);
      box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") step(-1); else if (e.key === "ArrowRight") step(1); });
      box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", function (e) {
        if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      });
      preloadNext();
      return box;
    }
    /* auto-advancing carousel (Featured Work): photos stay slideSeconds, videos play to the end */
    box.appendChild(dots);
    function advance() {
      if (hold) return;
      if (box.offsetParent === null) { schedule(); return; }   // page not showing: wait
      var n = (cur + 1) % slides.length, v = slides[n].querySelector("video");
      if (v && v.readyState < 3 && !v.error) {                  // next video still loading: wait up to 2s, never show a black gap
        v.preload = "auto"; var done = false, w;
        var show = function () { if (done) return; done = true; clearTimeout(w); v.removeEventListener("canplay", show); go(n); };
        w = setTimeout(show, 2000); v.addEventListener("canplay", show); return;
      }
      go(n);
    }
    function schedule() {
      clearTimeout(timer); if (hold) return;
      var v = slides[cur].querySelector("video");
      if (!v) { timer = setTimeout(advance, ms); return; }
      /* a video plays until it ends, but never longer than videoSeconds */
      var cap = (S.videoSeconds || 6) * 1000, t0 = Date.now();
      v.loop = false; v.onended = advance;
      (function poll() {
        if (hold) return;
        var waited = Date.now() - t0;
        if (waited >= cap || (v.paused && v._seen !== false && waited > 2500)) advance(); else timer = setTimeout(poll, 300);
      })();
    }
    function pause() { hold = true; clearTimeout(timer); }
    function resume() { hold = false; schedule(); }
    box.addEventListener("mouseenter", pause); box.addEventListener("mouseleave", resume);
    box.addEventListener("focusin", pause); box.addEventListener("focusout", resume);
    schedule(); return box;
  }
  function ptab(t) { return h("div", { "class": "ptab" }, [h("h2", { text: t })]); }
  function section(cls, kids) { return h("div", { "class": "wrap" }, kids); }
  function entry(it, n, href) {
    var info = [h("strong", { text: it.title })];
    if (it.caption) info.push(h("small", { text: it.caption }));
    if (it.role) info.push(h("small", { text: it.role }));
    var f = h("figure", { "class": "entry" }, [photo(it, href),
      h("div", { "class": "cap" }, [h("span", { "class": "num", text: (n < 10 ? "0" : "") + n }), h("div", {}, info)])]);
    if (it.fit === "cover") f.classList.add("cover");
    return href ? h("a", { "class": "elink", href: "#" + href }, [f]) : f;
  }
  function squig(cls) {
    var d = h("div", { "class": "squig " + cls, "aria-hidden": "true" });
    d.innerHTML = '<svg viewBox="0 0 90 70"><path d="M5 62 L26 8 L36 42 L56 5 L63 38 L86 28" fill="none" stroke="#ff6700" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>';
    return d;
  }

  /* fonts */
  var F = S.fonts || {}, fams = [];
  ["display", "body"].forEach(function (k) {
    var f = F[k]; if (!f || !f.name) return;
    fams.push("family=" + encodeURIComponent(f.name).replace(/%20/g, "+") + (f.weights ? ":wght@" + f.weights : ""));
    document.documentElement.style.setProperty(k === "display" ? "--serif" : "--sans",
      '"' + f.name + '",' + (k === "display" ? "Georgia,serif" : "Arial,sans-serif"));
  });
  if (fams.length) document.head.appendChild(h("link", { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?" + fams.join("&") + "&display=swap" }));
  document.title = S.name + " Portfolio";
  if (S.photoRatio) document.documentElement.style.setProperty("--photo-ratio", S.photoRatio);
  if (S.imageFit === "cover") document.body.classList.add("fit-cover");
  $("footer").textContent = S.footer || "";
  var logo = $("logo"), words = S.name.split(" ").filter(Boolean);
  var initials = S.logoText || (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : ""));
  if (S.logo) { var lg = h("img", { src: S.logo, alt: "" }); lg.onerror = function () { logo.textContent = initials; }; logo.appendChild(lg); }
  else logo.textContent = initials;

  /* menu */
  var pageById = {}; S.pages.forEach(function (p) { pageById[p.id] = p; });
  var nl = $("navlist"), dds = [];
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function findPage(c) {
    if (pageById[c]) return pageById[c];
    var n = norm(c), f = null;
    S.pages.forEach(function (p) { if (norm(p.id) === n || norm(p.menu || "") === n || norm(p.title) === n) f = p; });
    return f;
  }
  function item(label, target) {
    var ext = /^(https?:|mailto:)/.test(target), a = h("a", { href: ext ? target : "#" + target, text: label });
    if (ext) { a.target = "_blank"; a.rel = "noopener"; } else a.setAttribute("data-v", target);
    return h("li", {}, [a]);
  }
  S.menu.forEach(function (m) {
    if (!m.children) { nl.appendChild(item(m.label, m.url || m.page)); return; }
    var ul = h("ul", { "class": "menu" }), ids = [];
    m.children.forEach(function (c) {
      if (typeof c === "string") {
        var p = findPage(c);
        if (!p) { console.warn("Menu item has no matching page:", c); return; }
        ids.push(p.id); ul.appendChild(item(p.menu || p.title, p.id));
      }
      else ul.appendChild(item(c.label, c.url || c.page));
    });
    var btn = h("button", { "class": "work", "aria-expanded": "false", "aria-haspopup": "true", text: m.label + " " });
    btn.appendChild(h("span", { "class": "caret", "aria-hidden": "true", text: "▾" }));
    var li = h("li", { "class": "dd" }, [btn, ul]); nl.appendChild(li);
    dds.push({ li: li, btn: btn, ids: ids });
  });

  /* pages */
  var main = $("main"), ids = ["home", "about", "contact"];
  function view(id, cls, kids) {
    var s = h("section", { "class": "view " + cls, id: "v-" + id }, kids); main.appendChild(s);
    if (/blue|light/.test(cls) && applyBg(s, id)) s.classList.add("has-bg");
    return s;
  }

  var hero = h("div", { "class": "hero" });
  if (S.heroVideo) { var v = h("video", { "class": "herobg", src: S.heroVideo, muted: "", loop: "", playsinline: "" }); v.muted = true; v.autoplay = true; hero.appendChild(v); }
  else if (S.heroImage) hero.style.backgroundImage = 'url("' + S.heroImage + '")';
  hero.style.setProperty("--dim", S.heroDim == null ? 0.6 : S.heroDim);
  hero.style.setProperty("--vig", S.vignette == null ? 0.35 : S.vignette);
  if (S.imageShadow === false) document.body.classList.add("no-shadow");
  hero.appendChild(h("div", { "class": "wrap" }, [
    h("div", {}, [h("h1", { text: S.name }), h("p", { "class": "tag", text: S.tagline }), h("p", { "class": "loc", text: S.location })]),
    h("div", { "class": "archwrap" }, [h("div", { "class": "arch" }, [pic(S.portrait, "Replace with your portrait")]), squig("s1"), squig("s2")])
  ]));
  hero.appendChild(h("div", { "class": "socials" }, S.socials.map(function (s) {
    return h("span", {}, [document.createTextNode(s.label + ": "), h("a", { href: s.url, text: s.handle })]);
  })));
  var feat = h("div", { "class": "blue" }, [ptab(S.featuredTitle),
    h("div", { "class": "wrap" }, [h("div", { "class": "entries" }, S.featured.map(function (it, i) { return entry(it, i + 1, it.link); }))])]);
  applyBg(feat, "home");
  view("home", "", [hero, feat]);

  /* photo gallery: 2 columns x 3 rows per screen; more photos continue on the next screen */
  function gallery(items) {
    var per = 6, slides = [];
    for (var i = 0; i < items.length; i += per) slides.push(items.slice(i, i + per));
    var track = h("div", { "class": "gtrack", tabindex: "0" }, slides.map(function (chunk, si) {
      return h("div", { "class": "gslide" }, [h("div", { "class": "ggrid" }, chunk.map(function (it, k) { return entry(it, si * per + k + 1); }))]);
    }));
    var box = h("div", { "class": "gal" }, [track]);
    if (slides.length > 1) {
      var prev = h("button", { "class": "gbtn", "aria-label": "Previous photos", text: "‹" });
      var next = h("button", { "class": "gbtn", "aria-label": "Next photos", text: "›" });
      var count = h("span", { text: "1 / " + slides.length });
      var step = function (d) { return function () { track.scrollBy({ left: d * track.clientWidth, behavior: "smooth" }); }; };
      prev.onclick = step(-1); next.onclick = step(1);
      track.addEventListener("scroll", function () { count.textContent = (Math.round(track.scrollLeft / track.clientWidth) + 1) + " / " + slides.length; });
      box.appendChild(h("div", { "class": "gnav" }, [prev, count, next]));
    }
    return box;
  }

  S.pages.forEach(function (p) {
    ids.push(p.id);
    var kids = [h("p", { "class": "lede", text: p.intro || "" }), gallery(p.items)];
    if (p.notes) kids.push(h("div", { "class": "cols", style: "margin-top:3rem" }, p.notes.map(function (n) { return h("div", {}, [h("h3", { text: n.heading }), h("p", { text: n.text })]); })));
    view(p.id, "page blue", [ptab(p.title), h("div", { "class": "wrap wide" }, kids)]);
  });

  /* archive: a wall of photos, caption fades in on hover */
  ids.push("archive");
  var AR = S.archive || { photos: [] };
  view("archive", "page blue", [ptab(AR.title || "Archive"), h("div", { "class": "wrap wide" }, [
    h("p", { "class": "lede", text: AR.intro || "" }),
    h("div", { "class": "wall" }, AR.photos.map(function (p) {
      var it = typeof p === "string" ? { image: p, caption: "" } : p;
      var fig = h("figure", { "class": "wtile" }, [media(it.image, it.caption || "Archive photo")]);
      if (it.caption) { fig.setAttribute("tabindex", "0"); fig.appendChild(h("figcaption", { text: it.caption })); }
      return fig;
    }))])]);

  var A = S.about, right = A.paragraphs.map(function (t) { return h("p", { text: t }); });
  if (A.experience && A.experience.length) {
    right.push(h("h3", { text: "Experience", style: "margin-top:1.5rem;font-size:1.6rem" }));
    A.experience.forEach(function (t) { right.push(h("p", { text: t, style: "margin:.2rem 0" })); });
  }
  view("about", "page light", [ptab("About Me"), h("div", { "class": "wrap" }, [h("div", { "class": "cols" },
    [h("div", { "class": "about-photo" }, [pic(A.photo, "Replace with a photo of you at work")]), h("div", {}, right)])])]);

  /* contact page */
  function row(k, v, href) {
    return h("li", {}, [h("span", { text: k }), href ? h("a", { href: href, text: v }) : document.createTextNode(v)]);
  }
  var rows = [row("Email", S.email, "mailto:" + S.email)];
  S.socials.forEach(function (s) { rows.push(row(s.label, s.handle, s.url)); });
  if (S.location) rows.push(row("Based", S.location.replace(/^Based in /i, "")));
  var leftCol = [h("h3", { "class": "chead", text: S.contactHeading || "Get in touch" }), h("p", { text: S.contactIntro || "" })];
  if (S.contactServices && S.contactServices.length)
    leftCol.push(h("ul", { "class": "chips" }, S.contactServices.map(function (t) { return h("li", { text: t }); })));
  leftCol.push(h("ul", { "class": "clines" }, rows));
  if (S.contactNote) leftCol.push(h("p", { "class": "cnote", text: S.contactNote }));

  var fName = h("input", { type: "text", name: "name", required: "", autocomplete: "name" });
  var fMail = h("input", { type: "email", name: "email", required: "", autocomplete: "email" });
  var fTopic = h("select", { name: "topic" }, (S.contactTopics || ["General question"]).map(function (t) { return h("option", { value: t, text: t }); }));
  var fMsg = h("textarea", { name: "message", rows: "5", required: "" });
  function field(label, input) { return h("label", { "class": "f" }, [h("span", { text: label }), input]); }
  var form = h("form", { "class": "cform" }, [
    h("h3", { text: "Send a message" }),
    field("Your name", fName), field("Your email", fMail), field("What do you need?", fTopic), field("Tell me about your project", fMsg),
    h("button", { type: "submit", text: "Send message" }),
    h("small", { text: S.contactFormUrl ? "Your message is sent straight to my inbox." : "This opens your email app with your message ready to send." })
  ]);
  if (S.contactFormUrl) { form.setAttribute("action", S.contactFormUrl); form.setAttribute("method", "post"); }
  form.onsubmit = function (e) {
    if (S.contactFormUrl) return;
    e.preventDefault();
    var body = "Name: " + fName.value + "\nEmail: " + fMail.value + "\nProject type: " + fTopic.value + "\n\n" + fMsg.value;
    location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Portfolio inquiry: " + fTopic.value) + "&body=" + encodeURIComponent(body);
  };
  view("contact", "page light", [ptab("Contact"), h("div", { "class": "wrap wide" }, [h("div", { "class": "contact" }, [h("div", {}, leftCol), form])])]);

  /* routing and menu behavior */
  var nav = $("nav"), burger = $("burger");
  function closeAll() {
    nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false");
    dds.forEach(function (d) { d.li.classList.remove("open"); d.btn.setAttribute("aria-expanded", "false"); });
  }
  function show() {
    var id = (location.hash || "#home").slice(1);
    if (ids.indexOf(id) < 0) id = "home";
    ids.forEach(function (v) { $("v-" + v).classList.toggle("show", v === id); });
    document.body.setAttribute("data-page", id);
    document.querySelectorAll("nav a[data-v]").forEach(function (a) {
      if (a.getAttribute("data-v") === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    dds.forEach(function (d) { d.btn.classList.toggle("on", d.ids.indexOf(id) > -1); });
    closeAll(); window.scrollTo(0, 0);
  }
  burger.onclick = function () { burger.setAttribute("aria-expanded", nav.classList.toggle("open")); };
  dds.forEach(function (d) {
    d.btn.onclick = function (e) { e.stopPropagation(); var o = !d.li.classList.contains("open"); closeAll(); if (o) d.li.classList.add("open"); d.btn.setAttribute("aria-expanded", o); };
    d.li.onmouseenter = function () { if (innerWidth > 860) d.li.classList.add("open"); };
    d.li.onmouseleave = function () { if (innerWidth > 860) d.li.classList.remove("open"); };
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".dd")) dds.forEach(function (d) { d.li.classList.remove("open"); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
  window.addEventListener("hashchange", show); show();
})();
