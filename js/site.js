// Golemite's website. The characters, their lines and the stones come from js/data.js, which is made from
// the app's own lists, and the mascot is the app's own drawing (js/golem.js), so nothing here is retyped.
(function () {
  "use strict";
  var doc = document.documentElement;
  var G = window.Golem;
  var D = window.GOLEMITE_DATA || { runes: [], stones: [] };
  var config = window.GOLEMITE_SITE || {};
  var RUNES = D.runes;
  var byId = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var rune = function (id) { return RUNES.filter(function (r) { return r.id === id; })[0] || RUNES[0]; };
  var tierOf = function (r) { return r.adult ? "adult" : r.plus ? "plus" : "free"; };
  var TIER_NAME = { free: "Free", plus: "Golemite Plus", adult: "Plus, 18+" };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (html != null) n.innerHTML = html;
    return n;
  }

  var current = rune(doc.dataset.temperament || "cheeky").id;
  var moment = "death";
  // The 18+ characters' lines stay covered until the visitor asks for them, for this visit only.
  var adult = false;
  try { adult = window.sessionStorage.getItem("golemite-18") === "1"; } catch (e) { /* no storage: stays off */ }

  // What happened in the little game for each moment: what the player said, or what the screen showed.
  var MOMENTS = {
    hello: { event: "Session started" },
    next: { you: "What should I do next?" },
    warn: {},
    death: { event: "You died" },
    win: { event: "Boss defeated" },
    unsure: { you: "What does that one drop?" },
    wrong: { you: "I can't find any iron here." },
  };

  // ---- a line being written out, the way captions arrive ----
  var typers = [];
  function write(node, text, spoken) {
    if (!node) return;
    typers = typers.filter(function (t) { if (t.node === node) { clearInterval(t.timer); return false; } return true; });
    node.classList.remove("typing");
    node.style.minHeight = "";
    if (!spoken || reduce) { node.textContent = text; return; }
    node.textContent = text;
    node.style.minHeight = node.offsetHeight + "px"; // the box does not jump while the words arrive
    var parts = text.split(/(\s+)/);
    var i = 0;
    node.textContent = "";
    node.classList.add("typing");
    var step = Math.max(30, Math.min(2400, 400 + text.length * 20) / Math.ceil(parts.length / 2));
    var timer = setInterval(function () {
      i += 2;
      node.textContent = parts.slice(0, i).join("");
      if (i >= parts.length) { clearInterval(timer); node.classList.remove("typing"); }
    }, step);
    typers.push({ node: node, timer: timer });
  }

  // ---- its mouth moves for about as long as the line would take to say ----
  var mouths = [];
  function mouth(node, text) {
    if (!node) return;
    mouths = mouths.filter(function (m) { if (m.node === node) { clearTimeout(m.timer); return false; } return true; });
    node.classList.add("talk");
    mouths.push({ node: node, timer: setTimeout(function () { node.classList.remove("talk"); }, Math.min(7000, 900 + text.length * 42)) });
  }

  // ---- recorded lines ----
  var sound = null;
  var soundBtn = null;
  var soundDone = null;
  function quiet() {
    if (sound) { sound.pause(); sound = null; }
    if (soundBtn) { soundBtn.classList.remove("playing"); soundBtn.querySelector("span").textContent = "Hear it"; soundBtn.querySelector("use").setAttribute("href", "#i-sound"); soundBtn = null; }
    if (soundDone) { var d = soundDone; soundDone = null; d(); }
  }
  function hear(id, key, btn, onStart, onDone) {
    var same = soundBtn === btn;
    quiet();
    if (same) return;
    try {
      sound = new Audio("audio/" + id + "-" + key + ".mp3");
      soundBtn = btn;
      soundDone = onDone || null;
      btn.classList.add("playing");
      btn.querySelector("span").textContent = "Stop";
      btn.querySelector("use").setAttribute("href", "#i-stop");
      sound.addEventListener("ended", quiet);
      sound.addEventListener("error", quiet);
      var p = sound.play();
      if (p && p.catch) p.catch(quiet);
      if (onStart) onStart();
    } catch (e) { quiet(); }
  }
  var heard = function (r, key) { return r.heard && r.heard.indexOf(key) >= 0; };
  var covered = function (r) { return r.adult && !adult; };
  var coverText = function (r) { return r.name + " is an 18+ character and swears constantly. Its lines are covered until you ask to see them."; };

  // ---- a portrait: the app's drawing in one costume, without the parts of the other fifteen ----
  function portrait(id) {
    var t = document.createElement("template");
    t.innerHTML = G.golemSvg(id);
    all(".only:not(." + id + ")", t.content).forEach(function (n) { n.parentNode.removeChild(n); });
    return t.innerHTML;
  }
  // A portrait holds still until the pointer is on it, as in the app's own picker.
  function wakeOnHover(node) {
    var m = node.querySelector(".mascot");
    if (!m) return;
    node.addEventListener("pointerenter", function () { m.classList.remove("still"); });
    node.addEventListener("pointerleave", function () { m.classList.add("still"); });
  }

  function build() {
    var hero = byId("heroGolem");
    if (hero) hero.innerHTML = G.golemSvg();
    var mini = byId("demoGolem");
    if (mini) mini.innerHTML = G.golemSvg();
    var closer = byId("closerGolem");
    if (closer) closer.innerHTML = G.golemSvg();

    // The cast on its three shelves.
    var cast = byId("cast");
    if (cast) {
      ["free", "plus", "adult"].forEach(function (tier) {
        var group = el("div", { class: "cast-group", "data-tier": tier });
        var figs = el("div", { class: "figs" });
        var names = el("div", { class: "names", "aria-hidden": "true" });
        RUNES.filter(function (r) { return tierOf(r) === tier; }).forEach(function (r) {
          var b = el("button", { type: "button", class: "cast-btn", role: "radio", "data-rune": r.id, "aria-label": r.name + ": " + r.blurb + " (" + TIER_NAME[tier] + ")", title: r.name, style: "--c:" + r.color }, '<span class="mascot still">' + portrait(r.id) + "</span>");
          wakeOnHover(b);
          figs.appendChild(b);
          var n = el("span", { "data-name": r.id, style: "--c:" + r.color });
          n.textContent = r.name;
          names.appendChild(n);
        });
        group.appendChild(figs);
        group.appendChild(el("div", { class: "slab" }));
        group.appendChild(names);
        var label = el("div", { class: "shelf-label" });
        label.textContent = TIER_NAME[tier];
        group.appendChild(label);
        cast.appendChild(group);
      });
    }

    // The rune buttons beside the little game.
    var grid = byId("runeGrid");
    if (grid) {
      RUNES.forEach(function (r) {
        grid.appendChild(el("button", { type: "button", class: "rune-btn", role: "radio", "data-rune": r.id, "aria-label": r.name + ": " + r.blurb, title: r.name, style: "--c:" + r.color }, G.runeSvg(r.id)));
      });
    }

    // A small speaker on the moments that have recordings.
    all("#moments [data-moment]").forEach(function (b) {
      var key = b.getAttribute("data-moment");
      if (RUNES.some(function (r) { return heard(r, key); })) b.insertAdjacentHTML("beforeend", '<svg class="icon snd" aria-label="with sound"><use href="#i-sound"/></svg>');
    });

    // The cast up close.
    all(".gallery").forEach(function (g) {
      var tier = g.getAttribute("data-tier");
      RUNES.filter(function (r) { return tierOf(r) === tier; }).forEach(function (r) {
        var card = el("article", { class: "char", "data-char": r.id, style: "--c:" + r.color });
        var pickBtn = el("button", { type: "button", class: "char-pick", role: "radio", "data-rune": r.id, "aria-label": r.name + ": " + r.blurb },
          '<span class="mascot still">' + portrait(r.id) + "</span>" +
          '<span class="char-name">' + G.runeSvg(r.id) + "<span></span></span>" +
          '<span class="char-blurb"></span>');
        pickBtn.querySelector(".char-name span").textContent = r.name;
        pickBtn.querySelector(".char-blurb").textContent = r.blurb;
        wakeOnHover(card);
        card.appendChild(pickBtn);
        card.appendChild(el("p", { class: "char-line" }));
        var foot = el("div", { class: "char-foot" });
        var key = heard(r, "sample") ? "sample" : heard(r, "hello") ? "hello" : "";
        if (key) {
          var h = el("button", { type: "button", class: "hear", "data-card-hear": key, "aria-label": "Hear " + r.name }, '<svg class="icon"><use href="#i-sound"/></svg><span>Hear it</span>');
          foot.appendChild(h);
        }
        var tag = el("span", { class: "tier" + (tier === "free" ? "" : " " + tier) });
        tag.textContent = tier === "adult" ? "Plus, 18+" : tier === "plus" ? "Plus" : "Free";
        foot.appendChild(tag);
        card.appendChild(foot);
        g.appendChild(card);
      });
    });

    // The free eight, in the free plan.
    var eight = byId("freeEight");
    if (eight) {
      RUNES.filter(function (r) { return tierOf(r) === "free"; }).forEach(function (r) {
        eight.appendChild(el("figure", { style: "--c:" + r.color }, '<span class="mascot still">' + portrait(r.id) + "</span>"));
      });
    }

    // The stone looks, worn by whichever character is picked.
    var stones = byId("stones");
    if (stones) {
      D.stones.forEach(function (s) {
        var f = el("figure", {}, '<span class="mascot still">' + G.golemSvg(undefined, s.id) + "</span>");
        var c = el("figcaption");
        c.textContent = s.name;
        f.appendChild(c);
        stones.appendChild(f);
      });
    }
  }

  function cardLine(r) { return covered(r) ? "This line is covered. " + r.name + " swears constantly." : "\u201C" + r.sample + "\u201D"; }

  function paintCards() {
    all(".char").forEach(function (card) {
      var r = rune(card.getAttribute("data-char"));
      var line = card.querySelector(".char-line");
      line.textContent = cardLine(r);
      var h = card.querySelector(".hear");
      if (h) h.hidden = covered(r);
      card.classList.toggle("on", r.id === current);
    });
    all("[data-adult-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", adult ? "true" : "false");
      b.textContent = adult ? "Cover their lines" : "Show their lines";
    });
  }

  function paintHero(spoken) {
    var r = rune(current);
    var tier = tierOf(r);
    var set = function (id, text) { var n = byId(id); if (n) n.textContent = text; };
    set("heroWho", r.name);
    set("heroBlurb", r.blurb);
    var tag = byId("heroTier");
    if (tag) { tag.textContent = TIER_NAME[tier]; tag.className = "tier" + (tier === "free" ? "" : " " + tier); }
    var text = covered(r) ? coverText(r) : r.lines.hello;
    write(byId("heroLine"), text, spoken && !covered(r));
    if (spoken && !covered(r)) mouth(byId("heroGolem"), text);
    var h = byId("heroHear");
    if (h) h.hidden = covered(r) || !heard(r, "hello");
  }

  function paintDemo(spoken) {
    var r = rune(current);
    var m = MOMENTS[moment] || {};
    var screen = byId("screen");
    if (screen) screen.setAttribute("data-moment", moment);
    all("#moments [data-moment]").forEach(function (b) {
      var on = b.getAttribute("data-moment") === moment;
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    var ev = byId("demoEvent");
    if (ev) { ev.textContent = m.event || ""; ev.classList.toggle("on", !!m.event); }
    var you = byId("demoYou");
    if (you) you.textContent = m.you || "";
    var set = function (id, text) { var n = byId(id); if (n) n.textContent = text; };
    set("demoWho", r.name);
    set("panelWho", r.name);
    set("panelBlurb", r.blurb);
    var text = covered(r) ? coverText(r) : r.lines[moment];
    write(byId("demoLine"), text, spoken && !covered(r));
    var mini = byId("demoGolem");
    if (mini) {
      mini.classList.toggle("happy", moment === "win" || moment === "hello");
      if (spoken && !covered(r)) mouth(mini, text);
    }
    var h = byId("demoHear");
    if (h) h.hidden = covered(r) || !heard(r, moment);
  }

  function paintGates() {
    var r = rune(current);
    all("[data-adult-on]").forEach(function (b) { b.hidden = !covered(r); });
  }

  /** Puts the whole page in one character: its light, its costume on the big mascots, its lines. */
  function pick(id, spoken) {
    var r = rune(id);
    current = r.id;
    quiet();
    doc.dataset.temperament = r.id;
    doc.style.setProperty("--rune", r.color);
    G.dressGolems(r.id);
    all("[data-rune]").forEach(function (b) {
      var on = b.getAttribute("data-rune") === r.id;
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    all("[data-name]").forEach(function (n) { n.classList.toggle("on", n.getAttribute("data-name") === r.id); });
    paintHero(spoken);
    paintDemo(spoken);
    paintCards();
    paintGates();
    var sr = byId("sr");
    if (sr && spoken) sr.textContent = r.name + ", " + r.blurb + ".";
  }

  function setAdult(on) {
    adult = on;
    try { window.sessionStorage.setItem("golemite-18", on ? "1" : "0"); } catch (e) { /* this visit only anyway */ }
    quiet();
    paintHero(false);
    paintDemo(false);
    paintCards();
    paintGates();
  }

  if (G && RUNES.length) {
    build();

    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target : null;
      if (!t) return;
      var cardHear = t.closest("[data-card-hear]");
      if (cardHear) {
        var card = cardHear.closest(".char");
        var r = rune(card.getAttribute("data-char"));
        var key = cardHear.getAttribute("data-card-hear");
        var line = card.querySelector(".char-line");
        var m = card.querySelector(".mascot");
        hear(r.id, key, cardHear, function () {
          if (key !== "sample") line.textContent = "“" + r.lines[key] + "”";
          m.classList.remove("still");
          m.classList.add("talk");
        }, function () {
          line.textContent = cardLine(r);
          m.classList.remove("talk");
          if (!card.matches(":hover")) m.classList.add("still");
        });
        return;
      }
      if (t.closest("#heroHear")) {
        var hm = byId("heroGolem");
        hear(current, "hello", byId("heroHear"), function () { hm.classList.add("talk"); }, function () { hm.classList.remove("talk"); });
        return;
      }
      if (t.closest("#demoHear")) {
        var dm = byId("demoGolem");
        hear(current, moment, byId("demoHear"), function () { dm.classList.add("talk"); }, function () { dm.classList.remove("talk"); });
        return;
      }
      if (t.closest("[data-adult-on]")) { setAdult(true); return; }
      if (t.closest("[data-adult-toggle]")) { setAdult(!adult); return; }
      var mo = t.closest("#moments [data-moment]");
      if (mo) { quiet(); moment = mo.getAttribute("data-moment"); paintDemo(true); return; }
      var ru = t.closest("[data-rune]");
      if (ru) pick(ru.getAttribute("data-rune"), true);
    });

    // Arrow keys move through a group of choices, as radio buttons do.
    document.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!step || !e.target.closest) return;
      var mo = e.target.closest("#moments [data-moment]");
      if (mo) {
        e.preventDefault();
        var keys = Object.keys(MOMENTS);
        moment = keys[(keys.indexOf(moment) + step + keys.length) % keys.length];
        quiet();
        paintDemo(true);
        var nb = document.querySelector('#moments [data-moment="' + moment + '"]');
        if (nb) nb.focus();
        return;
      }
      var ru = e.target.closest("[data-rune]");
      if (!ru) return;
      e.preventDefault();
      var scope = ru.closest("#cast, #runeGrid, #characters") || document;
      var i = RUNES.findIndex(function (r) { return r.id === current; });
      var next = RUNES[(i + step + RUNES.length) % RUNES.length].id;
      pick(next, true);
      var b = scope.querySelector('[data-rune="' + next + '"]');
      if (b) b.focus();
    });

    pick(current, false);
  }

  // ---- the newest installer, asked of GitHub once per visit ----
  var links = all("[data-download]");
  var notes = all("[data-version]");
  if (links.length && window.fetch) {
    fetch("https://api.github.com/repos/shedris-ship-it/golemite-releases/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (rel) {
        if (!rel || !rel.assets) return;
        var exe = rel.assets.filter(function (a) { return /^Golemite-Setup-.*\.exe$/.test(a.name); })[0];
        if (!exe) return;
        links.forEach(function (a) { a.href = exe.browser_download_url; });
        var version = String(rel.tag_name || "").replace(/^v/, "");
        var mb = Math.round(exe.size / 1048576);
        notes.forEach(function (n) { n.textContent = "Free. Version " + version + ", " + mb + " MB."; });
      })
      .catch(function () { /* the buttons already lead to the releases page */ });
  }

  // ---- Golemite Plus: the page already carries the live links; the config can move them without touching the page ----
  var buy = byId("plusBuy");
  if (buy && /^https:\/\//.test(config.checkoutUrl || "")) {
    buy.href = config.checkoutUrl;
    buy.removeAttribute("aria-disabled");
  }
  all("[data-portal]").forEach(function (a) {
    if (/^https:\/\//.test(config.portalUrl || "")) a.href = config.portalUrl;
  });

  // ---- where to write ----
  var mail = String(config.supportEmail || "");
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) {
    var text = byId("contactText");
    if (text) {
      text.textContent = "Found a bug, a wrong fact in a pack, or a question about Golemite Plus? Write to ";
      var a = el("a", { href: "mailto:" + mail });
      a.textContent = mail;
      text.appendChild(a);
      text.appendChild(document.createTextNode("."));
    }
    all("[data-support]").forEach(function (n) {
      n.textContent = "";
      var l = el("a", { href: "mailto:" + mail });
      l.textContent = mail;
      n.appendChild(l);
    });
  }
})();
