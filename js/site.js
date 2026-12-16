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
  // Move a lit patch of the map to x, y (in #main's own coordinates) and keep its lines on the ground's lines.
  var litMap = function (node, x, y) {
    var h = node.offsetWidth / 2 || 280;
    var lx = Math.round(x - h), ly = Math.round(y - h);
    if (!node.firstChild) node.appendChild(document.createElement("b"));
    node.style.display = "";
    node.style.transform = "translate(" + lx + "px," + ly + "px)";
    node.firstChild.style.transform = "translate(" + -(((lx % 1200) + 1200) % 1200) + "px," + -(((ly % 1200) + 1200) % 1200) + "px)";
  };

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (html != null) n.innerHTML = html;
    return n;
  }

  var current = rune(doc.dataset.temperament || "cheeky").id;
  var moment = "death";
  var watchers = []; // the golems whose eyes follow the pointer
  var heroKey = "hello"; // which of its lines the big one is saying; pressing it moves on
  var HERO_KEYS = ["hello", "next", "win", "warn", "unsure", "wrong", "death"];
  // The four 18+ characters are not on the page at all until the visitor reads the warning and says they are
  // an adult. That holds for this tab only.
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
  var shown = function (r) { return adult || !r.adult; };
  var visible = function () { return RUNES.filter(shown); };

  // ---- a portrait: the app's drawing in one costume, without the parts of the other fifteen ----
  function portrait(id) {
    var t = document.createElement("template");
    t.innerHTML = G.golemSvg(id);
    all(".only:not(." + id + ")", t.content).forEach(function (n) { n.parentNode.removeChild(n); });
    return t.innerHTML;
  }
  // The same golem with no costume at all: what stands on the 18+ shelf while it is hidden.
  function blank() {
    var t = document.createElement("template");
    t.innerHTML = G.golemSvg("steady");
    all(".only", t.content).forEach(function (n) { n.parentNode.removeChild(n); });
    return t.innerHTML;
  }
  // A portrait holds still until the pointer is on it, as in the app's own picker.
  function wakeOnHover(node) {
    var m = node.querySelector(".mascot");
    if (!m) return;
    node.addEventListener("pointerenter", function () { m.classList.remove("still"); });
    node.addEventListener("pointerleave", function () { m.classList.add("still"); });
  }

  // Everything that lists the characters. It is made again when the 18+ four are shown or hidden, so while they
  // are hidden nothing of them is in the page.
  function buildCast() {
    // The cast on its three shelves.
    var cast = byId("cast");
    if (cast) {
      cast.textContent = "";
      ["free", "plus", "adult"].forEach(function (tier) {
        var group = el("div", { class: "cast-group", "data-tier": tier });
        var figs = el("div", { class: "figs" });
        var names = el("div", { class: "names", "aria-hidden": "true" });
        if (tier === "adult" && !adult) {
          var one = '<span class="mascot still">' + blank() + "</span>";
          figs.appendChild(el("button", { type: "button", class: "cast-lock", "data-adult-ask": "", "aria-label": "Four 18+ characters, hidden. Press to read the warning." },
            one + one + one + one + '<span class="lock-badge"><svg class="icon"><use href="#i-lock"/></svg>Adults only</span>'));
          var hid = el("span", {});
          hid.textContent = "Hidden until you ask";
          names.appendChild(hid);
        }
        visible().filter(function (r) { return tierOf(r) === tier; }).forEach(function (r) {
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
      grid.textContent = "";
      visible().forEach(function (r) {
        grid.appendChild(el("button", { type: "button", class: "rune-btn", role: "radio", "data-rune": r.id, "aria-label": r.name + ": " + r.blurb, title: r.name, style: "--c:" + r.color }, G.runeSvg(r.id)));
      });
      if (!adult) grid.appendChild(el("button", { type: "button", class: "rune-btn rune-lock", "data-adult-ask": "", "aria-label": "Four 18+ characters, hidden. Press to read the warning.", title: "18+ characters" }, "18+"));
    }

    // The characters in orbit round whichever one is picked.
    var oring = byId("orbitRing");
    if (oring) {
      oring.textContent = "";
      visible().forEach(function (r) {
        var ob = el("button", { type: "button", class: "orbit-btn", role: "radio", "data-rune": r.id, "aria-label": r.name + ": " + r.blurb + " (" + TIER_NAME[tierOf(r)] + ")", title: r.name, style: "--c:" + r.color },
          '<span class="mascot still">' + portrait(r.id) + "</span><b></b>");
        ob.querySelector("b").textContent = r.name;
        wakeOnHover(ob);
        oring.appendChild(ob);
      });
      placeOrbit();
    }

    // The companion's wheel of runes.
    var wheel = byId("buddyWheel");
    if (wheel) {
      wheel.textContent = "";
      visible().forEach(function (r) {
        wheel.appendChild(el("button", { type: "button", class: "rune-btn", role: "radio", "data-rune": r.id, "aria-label": r.name + ": " + r.blurb, title: r.name, style: "--c:" + r.color }, G.runeSvg(r.id)));
      });
    }

    // The cast up close.
    all(".gallery").forEach(function (g) {
      var tier = g.getAttribute("data-tier");
      g.textContent = "";
      g.hidden = tier === "adult" && !adult;
      visible().filter(function (r) { return tierOf(r) === tier; }).forEach(function (r) {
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
  }

  // ---- the orbit: the cast circles slowly, and whoever is picked comes round to the front ----
  var orbitT = 0, orbitTo = null, orbitHold = false, orbitSeen = false, orbitLast = 0;
  function placeOrbit() {
    var ring = byId("orbitRing");
    if (!ring) return;
    var items = all(".orbit-btn", ring);
    var flat = window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
    ring.classList.toggle("flat", !!flat);
    if (flat) { items.forEach(function (b) { b.style.transform = ""; b.style.zIndex = ""; b.style.opacity = ""; }); return; }
    var w = ring.clientWidth / 2 - 56, h = ring.clientHeight / 2 - 60, n = items.length;
    items.forEach(function (b, i) {
      var a = orbitT + i / n * Math.PI * 2;
      var front = (Math.sin(a) + 1) / 2;
      b.style.transform = "translate(" + (Math.cos(a) * w).toFixed(1) + "px," + (Math.sin(a) * h).toFixed(1) + "px) scale(" + (0.78 + 0.4 * front).toFixed(3) + ")";
      b.style.zIndex = Math.sin(a) > 0.05 ? 3 : 1;
      b.style.opacity = (0.55 + 0.45 * front).toFixed(2);
    });
  }
  function orbitFront(id) {
    var list = visible();
    var i = list.findIndex(function (r) { return r.id === id; });
    if (i < 0) return;
    orbitTo = Math.PI / 2 - i / list.length * Math.PI * 2;
  }
  function orbitLoop(now) {
    requestAnimationFrame(orbitLoop);
    var dt = Math.min(0.05, (now - orbitLast) / 1000 || 0);
    orbitLast = now;
    if (!orbitSeen) return;
    if (orbitTo != null) {
      var diff = Math.atan2(Math.sin(orbitTo - orbitT), Math.cos(orbitTo - orbitT));
      if (Math.abs(diff) < 0.004) { orbitT = orbitTo; orbitTo = null; }
      else orbitT += diff * Math.min(1, dt * 4.5);
    } else if (!orbitHold && !reduce) orbitT += dt * 0.07;
    else return;
    placeOrbit();
  }
  function paintOrbit() {
    var r = rune(current);
    var tier = tierOf(r);
    var set = function (id, text) { var n = byId(id); if (n) n.textContent = text; };
    set("orbitWho", r.name);
    set("orbitBlurb", r.blurb);
    set("orbitLine", "\u201C" + r.sample + "\u201D");
    var tag = byId("orbitTier");
    if (tag) { tag.textContent = TIER_NAME[tier]; tag.className = "tier" + (tier === "free" ? "" : " " + tier); }
    var h = byId("orbitHear");
    if (h) h.hidden = !heard(r, "hello");
    orbitFront(r.id);
    if (reduce || !orbitSeen) { if (orbitTo != null) { orbitT = orbitTo; orbitTo = null; } placeOrbit(); }
  }

  function build() {
    var hero = byId("heroGolem");
    if (hero) hero.innerHTML = G.golemSvg();
    var mini = byId("demoGolem");
    if (mini) mini.innerHTML = G.golemSvg();
    // The twelve that anyone may see, lined up above the last download button.
    var fin = byId("finaleRow");
    if (fin) {
      RUNES.filter(function (r) { return !r.adult; }).forEach(function (r, i) {
        fin.appendChild(el("span", { class: "mascot still", style: "--c:" + r.color + ";--i:" + i }, portrait(r.id)));
      });
    }
    // Runes adrift behind the headline.
    var drift = byId("drift");
    if (drift && !reduce) {
      RUNES.filter(function (r) { return !r.adult; }).forEach(function (r, i) {
        drift.appendChild(el("i", { style: "--c:" + r.color + ";--x:" + ((i * 37 + 11) % 96) + "%;--d:" + (22 + (i * 7) % 16) + "s;--w:" + (-(i * 5.3) % 30) + "s;--s:" + (18 + (i * 11) % 22) + "px" }, G.runeSvg(r.id)));
      });
    }
    var og = byId("orbitGolem");
    if (og) og.innerHTML = G.golemSvg();
    var side = byId("faqGolem");
    if (side) side.innerHTML = G.golemSvg();

    buildCast();

    // A small speaker on the moments that have recordings.
    all("#moments [data-moment]").forEach(function (b) {
      var key = b.getAttribute("data-moment");
      if (RUNES.some(function (r) { return heard(r, key); })) b.insertAdjacentHTML("beforeend", '<svg class="icon snd" aria-label="with sound"><use href="#i-sound"/></svg>');
    });

    // The free eight, in the free plan.
    var eight = byId("freeEight");
    if (eight) {
      RUNES.filter(function (r) { return tierOf(r) === "free"; }).forEach(function (r) {
        var f8 = el("figure", { style: "--c:" + r.color }, '<span class="mascot still">' + portrait(r.id) + "</span>");
        var c8 = el("figcaption");
        c8.textContent = r.name;
        f8.appendChild(c8);
        eight.appendChild(f8);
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

  function cardLine(r) { return "\u201C" + r.sample + "\u201D"; }

  function paintCards() {
    all(".char").forEach(function (card) {
      var r = rune(card.getAttribute("data-char"));
      var line = card.querySelector(".char-line");
      line.textContent = cardLine(r);
      card.classList.toggle("on", r.id === current);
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
    var text = r.lines[heroKey];
    write(byId("heroLine"), text, spoken);
    if (spoken) mouth(byId("heroGolem"), text);
    var h = byId("heroHear");
    if (h) h.hidden = !heard(r, heroKey);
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
    var text = r.lines[moment];
    write(byId("demoLine"), text, spoken);
    var mini = byId("demoGolem");
    if (mini) {
      mini.classList.toggle("happy", moment === "win" || moment === "hello");
      if (spoken) mouth(mini, text);
    }
    var h = byId("demoHear");
    if (h) h.hidden = !heard(r, moment);
  }

  function paintGates() {
    all("[data-adult-gate]").forEach(function (n) { n.hidden = adult; });
    all("[data-adult-hide]").forEach(function (n) { n.hidden = !adult; });
  }

  /** Puts the whole page in one character: its light, its costume on the big mascots, its lines. */
  function pick(id, spoken) {
    var r = rune(id);
    current = r.id;
    heroKey = "hello";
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
    paintOrbit();
    paintGates();
    var sr = byId("sr");
    if (sr && spoken) sr.textContent = r.name + ", " + r.blurb + ".";
  }

  function setAdult(on) {
    adult = on;
    try { window.sessionStorage.setItem("golemite-18", on ? "1" : "0"); } catch (e) { /* this visit only anyway */ }
    quiet();
    buildCast();
    pick(shown(rune(current)) ? current : "cheeky", false);
    var sr = byId("sr");
    if (sr) sr.textContent = on ? "The four 18+ characters are shown." : "The four 18+ characters are hidden.";
  }

  // Pressing the big one: it says the next of its lines and is pleased to be asked.
  var pokeTimer = 0;
  function poke() {
    var hm = byId("heroGolem");
    if (!hm) return;
    quiet();
    heroKey = HERO_KEYS[(HERO_KEYS.indexOf(heroKey) + 1) % HERO_KEYS.length];
    paintHero(true);
    hm.classList.add("happy");
    clearTimeout(pokeTimer);
    pokeTimer = setTimeout(function () { hm.classList.remove("happy"); }, 1200);
  }

  // The little game played through by itself: one session from hello to the boss going down.
  var TOUR = ["hello", "next", "warn", "death", "win"];
  var tour = null;
  function stopTour() {
    if (!tour) return;
    clearTimeout(tour.timer);
    tour = null;
    var b = byId("demoPlay");
    if (b) { b.classList.remove("playing"); b.querySelector("span").textContent = "Play a whole session"; b.querySelector("use").setAttribute("href", "#i-play"); }
    var ms = byId("moments");
    if (ms) ms.classList.remove("touring");
  }
  function startTour() {
    quiet();
    tour = { i: 0, timer: 0 };
    var b = byId("demoPlay");
    if (b) { b.classList.add("playing"); b.querySelector("span").textContent = "Stop"; b.querySelector("use").setAttribute("href", "#i-stop"); }
    var ms = byId("moments");
    (function step() {
      moment = TOUR[tour.i];
      var len = rune(current).lines[moment].length;
      var ms_ = reduce ? 3500 : Math.min(2400, 400 + len * 20) + 1700 + len * 26;
      if (ms) { ms.classList.remove("touring"); ms.style.setProperty("--dur", ms_ + "ms"); void ms.offsetWidth; ms.classList.add("touring"); }
      paintDemo(true);
      tour.timer = setTimeout(function () {
        if (!tour) return;
        tour.i += 1;
        if (tour.i >= TOUR.length) { stopTour(); return; }
        step();
      }, ms_);
    })();
  }

  // Every visible character says hello in turn.
  var roll = null;
  function stopRoll() {
    if (!roll) return;
    roll = null;
    quiet();
    all(".char.speaking").forEach(function (c) { c.classList.remove("speaking"); });
    var b = byId("hearAll");
    if (b) { b.classList.remove("playing"); b.querySelector("span").textContent = "Hear them one after another"; b.querySelector("use").setAttribute("href", "#i-sound"); }
  }
  function startRoll() {
    stopTour();
    quiet();
    var list = visible().filter(function (r) { return heard(r, "hello"); });
    roll = { i: 0 };
    var mine = roll;
    var b = byId("hearAll");
    if (b) { b.classList.add("playing"); b.querySelector("span").textContent = "Stop"; b.querySelector("use").setAttribute("href", "#i-stop"); }
    (function next() {
      if (roll !== mine) return;
      var r = list[mine.i];
      if (!r) { stopRoll(); return; }
      pick(r.id, false);
      if (roll !== mine) return;
      orbitHello(function () {
        if (roll !== mine) return;
        mine.i += 1;
        setTimeout(next, 450);
      });
    })();
  }
  function orbitHello(after) {
    var r = rune(current);
    var line = byId("orbitLine"), m = byId("orbitGolem");
    hear(r.id, "hello", byId("orbitHear"), function () {
      line.textContent = "\u201C" + r.lines.hello + "\u201D";
      m.classList.add("talk");
    }, function () {
      m.classList.remove("talk");
      if (rune(current).id === r.id) line.textContent = "\u201C" + r.sample + "\u201D";
      if (after) after();
    });
  }

  // The warning, asked from the shelf or the rune row. The characters' section carries the same words in the page.
  var gate = byId("adultGate");
  var gateFrom = null;
  function ask(from) {
    gateFrom = from;
    if (gate && gate.showModal) gate.showModal();
    else { var g = document.querySelector("[data-adult-gate]"); if (g) g.scrollIntoView({ block: "center" }); }
  }
  function answer(yes) {
    var scope = gateFrom && gateFrom.closest ? gateFrom.closest("#cast, #runeGrid") : null;
    if (gate && gate.open) gate.close();
    if (!yes) { if (gateFrom && gateFrom.focus) gateFrom.focus(); gateFrom = null; return; }
    setAdult(true);
    var first = visible().filter(function (r) { return r.adult; })[0];
    var to = first && (scope || document.querySelector('.gallery[data-tier="adult"]'));
    var b = to && to.querySelector('[data-rune="' + first.id + '"]');
    if (b) b.focus({ preventScroll: !!scope });
    gateFrom = null;
  }

  if (G && RUNES.length) {
    build();

    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target : null;
      if (!t) return;
      if (t.closest("#hearAll")) { if (roll) stopRoll(); else startRoll(); return; }
      if (roll) stopRoll();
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
      if (t.closest("#orbitHear")) { orbitHello(); return; }
      if (t.closest("#heroHear")) {
        var hm = byId("heroGolem");
        hear(current, heroKey, byId("heroHear"), function () { hm.classList.add("talk"); }, function () { hm.classList.remove("talk"); });
        return;
      }
      if (t.closest("#demoHear")) {
        var dm = byId("demoGolem");
        hear(current, moment, byId("demoHear"), function () { dm.classList.add("talk"); }, function () { dm.classList.remove("talk"); });
        return;
      }
      var asks = t.closest("[data-adult-ask]");
      if (asks) { ask(asks); return; }
      var yes = t.closest("[data-adult-yes]");
      if (yes) { if (!gateFrom) gateFrom = yes; answer(true); return; }
      if (t.closest("[data-adult-no]")) { answer(false); return; }
      if (t.closest("[data-adult-hide]")) { setAdult(false); var hg = document.querySelector("[data-adult-gate] [data-adult-yes]"); if (hg) hg.focus({ preventScroll: true }); return; }
      if (gate && t === gate) { answer(false); return; }
      if (t.closest("#demoPlay")) { if (tour) stopTour(); else startTour(); return; }
      if (t.closest("#heroGolem")) { poke(); return; }
      var mo = t.closest("#moments [data-moment]");
      if (mo) { stopTour(); quiet(); moment = mo.getAttribute("data-moment"); paintDemo(true); return; }
      var ru = t.closest("[data-rune]");
      if (ru) pick(ru.getAttribute("data-rune"), true);
    });

    // Arrow keys move through a group of choices, as radio buttons do.
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.id === "heroGolem") { e.preventDefault(); poke(); return; }
      var step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!step || !e.target.closest) return;
      var mo = e.target.closest("#moments [data-moment]");
      if (mo) {
        e.preventDefault();
        stopTour();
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
      var scope = ru.closest("#cast, #runeGrid, #orbitRing, #buddyWheel") || document;
      var list = visible();
      var i = list.findIndex(function (r) { return r.id === current; });
      var next = list[(i + step + list.length) % list.length].id;
      pick(next, true);
      var b = scope.querySelector('[data-rune="' + next + '"]');
      if (b) b.focus();
    });

    // ---- the companion: your Golemite comes down the page with you ----
    var buddy = el("div", { class: "buddy", id: "buddy" },
      '<div class="buddy-wheel" id="buddyWheel" role="radiogroup" aria-label="Change character" hidden></div>' +
      '<button type="button" class="buddy-btn" id="buddyBtn" aria-expanded="false" aria-label="Your Golemite. Press to change character."><span class="mascot" id="buddyGolem" data-golem></span></button>');
    document.body.appendChild(buddy);
    var buddyG = byId("buddyGolem");
    buddyG.innerHTML = G.golemSvg();
    watchers.push(buddyG);
    buildCast();
    var setWheel = function (open) {
      byId("buddyWheel").hidden = !open;
      byId("buddyBtn").setAttribute("aria-expanded", open ? "true" : "false");
      buddy.classList.toggle("open", open);
    };
    document.addEventListener("click", function (e) {
      if (!e.target.closest) return;
      if (e.target.closest("#buddyBtn")) { setWheel(byId("buddyWheel").hidden); return; }
      if (!e.target.closest("#buddyWheel") || e.target.closest("[data-rune]")) setWheel(false);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setWheel(false); });
    if (window.IntersectionObserver) {
      var heroSec = document.querySelector(".hero");
      new IntersectionObserver(function (en) { buddy.classList.toggle("here", !en[0].isIntersecting); if (en[0].isIntersecting) setWheel(false); }, { threshold: 0.25 }).observe(heroSec);
    }
    // It dozes off when nothing happens for a while, and is glad when you reach for the download.
    var doze = 0;
    var stir = function () {
      buddyG.classList.remove("sleep");
      clearTimeout(doze);
      doze = setTimeout(function () { buddyG.classList.add("sleep"); }, 30000);
    };
    ["pointermove", "scroll", "keydown", "touchstart"].forEach(function (ev) {
      var wait = false;
      window.addEventListener(ev, function () { if (wait) return; wait = true; setTimeout(function () { wait = false; }, 1000); stir(); }, { passive: true });
    });
    stir();
    document.addEventListener("pointerover", function (e) {
      if (e.target.closest && e.target.closest("[data-download], #plusBuy")) buddyG.classList.add("happy");
    });
    document.addEventListener("pointerout", function (e) {
      if (e.target.closest && e.target.closest("[data-download], #plusBuy")) buddyG.classList.remove("happy");
    });

    if (!shown(rune(current))) current = "cheeky";
    pick(current, false);

    // The orbit turns only while it is on screen, and waits while you point at someone.
    var orb = byId("orbit");
    if (orb) {
      if (window.IntersectionObserver) new IntersectionObserver(function (en) { orbitSeen = en[0].isIntersecting; if (orbitSeen) placeOrbit(); }).observe(orb);
      else orbitSeen = true;
      var oringEl = byId("orbitRing");
      oringEl.addEventListener("pointerenter", function () { orbitHold = true; });
      oringEl.addEventListener("pointerleave", function () { orbitHold = false; });
      oringEl.addEventListener("focusin", function () { orbitHold = true; });
      oringEl.addEventListener("focusout", function () { orbitHold = false; });
      window.addEventListener("resize", placeOrbit);
      requestAnimationFrame(orbitLoop);
    }

    // ---- the trail: a stone path winds down the page, sections stand to either side of it, and your
    // Golemite walks it as you scroll ----
    var mainEl = byId("main");
    if (mainEl && window.ResizeObserver) {
      var NS = "http://www.w3.org/2000/svg";
      var mk = function (tag, cls) { var n = document.createElementNS(NS, tag); if (cls) n.setAttribute("class", cls); return n; };
      var tsvg = mk("svg", "trail");
      tsvg.setAttribute("aria-hidden", "true");
      // No road is drawn. The route is only where he walks, and what shows is the footprints he leaves.
      var lit = mk("path", "trail-route");
      tsvg.appendChild(lit);
      var tprints = mk("g", "trail-prints");
      tsvg.appendChild(tprints);
      var prints = [], printsOn = 0, STEP = 30;
      // A waystone stands beside each section, carved with what the section is about, and motes drift round the route.
      var MARK = { does: "i-gamepad", talk: "i-mic", knows: "i-scroll", brains: "i-brain", privacy: "i-lock", install: "i-down", faq: "i-chat", help: "i-key" };
      var scenery = el("div", { class: "scenery", "aria-hidden": "true" });
      mainEl.insertBefore(scenery, mainEl.firstChild);
      var tnodes = mk("g", "trail-nodes");
      tsvg.appendChild(tnodes);
      mainEl.insertBefore(tsvg, mainEl.firstChild);
      var WIDE = { demo: 1, characters: 1, price: 1, end: 1 };
      var secs = all("#main > section").slice(1);
      var tlen = 0, tcur = 0, tgoal = 0, stops = [], journey = false, mainTop = 0;
      // the map's lines light up round the walker (and round the pointer, further down)
      var walkLit = el("i", { class: "map-lit", "aria-hidden": "true", style: "display:none" });
      mainEl.insertBefore(walkLit, mainEl.firstChild);
      var walker = byId("buddy");
      var lenAtY = function (y) {
        var lo = 0, hi = tlen;
        for (var i = 0; i < 18; i += 1) { var mid = (lo + hi) / 2; if (lit.getPointAtLength(mid).y < y) lo = mid; else hi = mid; }
        return lo;
      };
      var layTrail = function () {
        journey = window.innerWidth >= 1100;
        doc.classList.toggle("journey", journey);
        var side = 0, afterWide = false, hadNarrow = false;
        secs.forEach(function (sec) {
          sec.classList.remove("j-l", "j-r", "j-wide");
          if (!journey) return;
          if (WIDE[sec.id]) { sec.classList.add("j-wide"); afterWide = true; return; }
          // after a full-width section the route is still on the edge it came down, so the next lane stays on that side
          if (afterWide && hadNarrow) side = 1 - side;
          sec.classList.add(side ? "j-r" : "j-l");
          side = 1 - side; afterWide = false; hadNarrow = true;
        });
        if (!journey) {
          // without the trail the chapters still carry their numbers
          secs.forEach(function (sec, i) {
            var k = sec.querySelector(".sec-head .kicker");
            if (k) k.setAttribute("data-no", (i < 9 ? "0" : "") + (i + 1));
          });
          tsvg.style.display = "none";
          if (walker.parentNode !== document.body) document.body.appendChild(walker);
          walker.classList.remove("walker", "moving");
          walker.style.transform = "";
          walkLit.style.display = "none";
          placeOrbit();
          return;
        }
        if (walker.parentNode !== mainEl) mainEl.appendChild(walker);
        walker.classList.add("walker");
        tsvg.style.display = "";
        var W = mainEl.clientWidth, H = mainEl.offsetHeight;
        var mr = mainEl.getBoundingClientRect();
        mainTop = mr.top + window.scrollY;
        var wr = secs[0].querySelector(".wrap").getBoundingClientRect();
        var wl = wr.left - mr.left, ww = wr.width;
        tsvg.setAttribute("viewBox", "0 0 " + W + " " + H);
        tsvg.style.height = H + "px";
        // the room each side gets: text on one, the route on the other
        var cw = Math.min(700, Math.round(ww * 0.6)), laneHalf = (ww - cw) / 2, kk = Math.min(1, laneHalf / 240);
        doc.style.setProperty("--jw", cw + "px");
        // The route is one line, x as a smooth function of y: a few anchors per section, joined so that the
        // line never kinks or doubles back. It drifts across between sections over a long stretch, not in a swerve.
        var pts = [], marks = [], edge = 1, ended = false;
        secs.forEach(function (sec, k) {
          var r = sec.getBoundingClientRect();
          var top = r.top - mr.top, bot = r.bottom - mr.top;
          if (bot - top < 200 || ended) return;
          if (sec.id === "end") {
            var fr = sec.querySelector(".campfire").getBoundingClientRect();
            pts.push({ x: fr.left - mr.left - 50, y: fr.bottom - mr.top - 6, amp: 0 });
            marks.push({ sec: sec, y: fr.bottom - mr.top - 8 });
            ended = true;
            return;
          }
          if (!pts.length) pts.push({ x: W / 2, y: top - 90, amp: 0 });
          marks.push({ sec: sec, y: top + 70 });
          var ease = Math.min(360, (bot - top) * 0.24); // how far into the section the drift across still runs
          if (sec.classList.contains("j-wide")) {
            var room = wl + (W <= 1560 ? 84 : 0); // from the window's edge to the section's content
            var m = Math.max(46, room / 2);
            var x = edge ? wl + ww + wl - m : m;
            var eamp = Math.max(0, Math.min(90, room / 2 - 60));
            pts.push({ x: x, y: top + 60, amp: eamp });
            pts.push({ x: x, y: bot - 60, amp: eamp });
          } else {
            var left = sec.classList.contains("j-l");
            var lane = left ? wl + ww - laneHalf * 0.9 : wl + laneHalf * 0.9;
            edge = left ? 1 : 0;
            var y0 = top + ease, y1 = bot - ease;
            var n = Math.max(1, Math.round((y1 - y0) / 620));
            for (var j = 0; j <= n; j += 1) {
              var sway = (26 + ((k * 37 + j * 53) % 34)) * kk; // a slow, uneven wander, the same on every visit
              pts.push({ x: lane + (j % 2 ? -1 : 1) * (left ? 1 : -1) * sway, y: y0 + (y1 - y0) * j / n, amp: 82 * kk });
            }
          }
        });
        // slopes that keep the curve smooth and free of overshoot (monotone cubic)
        var np = pts.length, dy = [], sl = [], tan = [];
        for (var a = 0; a < np - 1; a += 1) { dy.push(pts[a + 1].y - pts[a].y); sl.push((pts[a + 1].x - pts[a].x) / dy[a]); }
        tan.push(sl[0]);
        for (var b = 1; b < np - 1; b += 1) {
          if (sl[b - 1] * sl[b] <= 0) tan.push(0);
          else { var w1 = 2 * dy[b] + dy[b - 1], w2 = dy[b] + 2 * dy[b - 1]; tan.push((w1 + w2) / (w1 / sl[b - 1] + w2 / sl[b])); }
        }
        tan.push(sl[np - 2]);
        // On top of that line, a meander: two slow waves of different lengths, so it never runs straight and
        // never repeats. How wide it swings depends on the room there is (wide in a lane, narrow along an edge).
        var d = "", seg = 0;
        for (var yy = pts[0].y; ; yy += 14) {
          var last = yy >= pts[np - 1].y;
          if (last) yy = pts[np - 1].y;
          while (seg < np - 2 && yy > pts[seg + 1].y) seg += 1;
          var t = (yy - pts[seg].y) / dy[seg], t2 = t * t, t3 = t2 * t;
          var bx = (2 * t3 - 3 * t2 + 1) * pts[seg].x + (t3 - 2 * t2 + t) * dy[seg] * tan[seg] + (-2 * t3 + 3 * t2) * pts[seg + 1].x + (t3 - t2) * dy[seg] * tan[seg + 1];
          var st = t2 * (3 - 2 * t);
          var amp = pts[seg].amp + (pts[seg + 1].amp - pts[seg].amp) * st;
          var wave = 0.62 * Math.sin(yy / 560 * 6.2832 + 1.3) + 0.38 * Math.sin(yy / 910 * 6.2832 + 4.1);
          d += (d ? " L" : "M") + (bx + amp * wave).toFixed(1) + " " + yy.toFixed(1);
          if (last) break;
        }
        lit.setAttribute("d", d);
        tlen = lit.getTotalLength();
        tprints.textContent = "";
        prints = [];
        printsOn = 0;
        for (var L = 40, f = 0; L < tlen - 10; L += STEP, f += 1) {
          var a0 = lit.getPointAtLength(L), a1 = lit.getPointAtLength(L + 6);
          var ang = Math.atan2(a1.y - a0.y, a1.x - a0.x);
          var off = (f % 2 ? 1 : -1) * 11;
          var fp = mk("path", "print");
          fp.setAttribute("d", "M-5.500 4.500v-6a5.500 5.500 0 0 1 11 0v6a5.500 4.500 0 0 1-11 0zM-5-11.500a2 2 0 1 1 .01 0zM0-13a2 2 0 1 1 .01 0zM5-11.500a2 2 0 1 1 .01 0z");
          fp.setAttribute("transform", "translate(" + (a0.x - Math.sin(ang) * off).toFixed(1) + " " + (a0.y + Math.cos(ang) * off).toFixed(1) + ") rotate(" + (ang * 180 / Math.PI + 90 + (f % 2 ? 8 : -8)).toFixed(1) + ")");
          tprints.appendChild(fp);
          prints.push(fp);
        }
        tnodes.textContent = "";
        scenery.textContent = "";
        stops = [];
        marks.forEach(function (mk0) {
          var mp0 = lit.getPointAtLength(lenAtY(mk0.y));
          var p = { x: mp0.x, y: mp0.y, sec: mk0.sec };
          var g = mk("g", "trail-stop");
          g.setAttribute("transform", "translate(" + p.x + " " + p.y + ")");
          var ring = mk("circle", "stop-ring"); ring.setAttribute("r", 22);
          var dot = mk("circle", "stop-dot"); dot.setAttribute("r", 15);
          var t = mk("text"); t.setAttribute("text-anchor", "middle"); t.setAttribute("dy", "5");
          t.textContent = (stops.length + 1 < 10 ? "0" : "") + (stops.length + 1);
          g.appendChild(ring); g.appendChild(dot); g.appendChild(t);
          tnodes.appendChild(g);
          var st = { g: g, sec: p.sec, at: lenAtY(p.y), on: false, stone: null };
          stops.push(st);
          var kick = p.sec.querySelector(".sec-head .kicker");
          if (kick) kick.setAttribute("data-no", (stops.length < 10 ? "0" : "") + stops.length);
          if (p.sec.classList.contains("j-wide")) return;
          // the waystone: in the lane, on whichever side of the route has more room
          var r = p.sec.getBoundingClientRect();
          var sy = r.top - mr.top + Math.min(r.height * 0.42, 420);
          var left = p.sec.classList.contains("j-l");
          var lane = left ? wl + ww - laneHalf * 0.9 : wl + laneHalf * 0.9;
          var rp = lit.getPointAtLength(lenAtY(sy));
          var sx = rp.x > lane ? lane - 120 * kk : lane + 120 * kk;
          var stone = el("div", { class: "waystone", style: "left:" + sx.toFixed(0) + "px;top:" + sy.toFixed(0) + "px;--tilt:" + ((stops.length * 7) % 9 - 4) + "deg;scale:" + Math.max(0.6, kk).toFixed(2) },
            '<svg class="icon"><use href="#' + (MARK[p.sec.id] || "i-sparkle") + '"/></svg>');
          // behind it: a pool of light and the chapter's number, both waking with the stone
          var no = (stops.length < 10 ? "0" : "") + stops.length;
          var glade = el("div", { class: "glade", style: "left:" + sx.toFixed(0) + "px;top:" + sy.toFixed(0) + "px;--gx:" + (380 - sx).toFixed(0) + "px;--gy:" + (380 - sy).toFixed(0) + "px" });
          var numeral = el("div", { class: "chapter", style: "left:" + sx.toFixed(0) + "px;top:" + sy.toFixed(0) + "px;scale:" + Math.max(0.6, kk).toFixed(2) }, no);
          scenery.appendChild(glade);
          if (window.innerWidth >= 1360) scenery.appendChild(numeral); // on a narrow lane the big number would crowd the trail
          scenery.appendChild(stone);
          st.stone = stone;
          st.extra = [glade, numeral];
        });
        // motes: a few lights adrift near the route, the same on every visit
        if (!reduce) {
          for (var q = 0; q < 46; q += 1) {
            var mp = lit.getPointAtLength(tlen * (q + 0.5) / 46);
            var mx = mp.x + (((q * 97) % 260) - 130), my = mp.y + (((q * 53) % 160) - 80);
            scenery.appendChild(el("i", { class: "mote", style: "left:" + mx.toFixed(0) + "px;top:" + my.toFixed(0) + "px;--d:" + (5 + (q * 7) % 6) + "s;--w:" + (-(q * 1.3) % 7).toFixed(1) + "s;--s:" + (3 + (q * 5) % 4) + "px" }));
          }
        }
        placeOrbit();
        aim();
        tcur = tgoal;
        paintTrail(true);
      };
      var aim = function () { if (journey && tlen) tgoal = lenAtY(window.scrollY + window.innerHeight * 0.56 - mainTop); };
      var happyTimer = 0;
      var paintTrail = function (quietly) {
        var want = Math.max(0, Math.min(prints.length, Math.floor((tcur - 40 - 34) / STEP) + 1)); // a little behind him
        while (printsOn < want) { prints[printsOn].classList.add("on"); printsOn += 1; }
        while (printsOn > want) { printsOn -= 1; prints[printsOn].classList.remove("on"); }
        var pt = lit.getPointAtLength(tcur), ahead = lit.getPointAtLength(Math.min(tlen, tcur + 30));
        var lean = Math.max(-9, Math.min(9, (ahead.x - pt.x) * 0.45));
        walker.style.transform = "translate(" + pt.x.toFixed(1) + "px," + pt.y.toFixed(1) + "px)";
        litMap(walkLit, pt.x, pt.y - 40);
        walker.style.setProperty("--lean", lean.toFixed(1) + "deg");
        stops.forEach(function (st) {
          var on = st.at <= tcur + 2;
          if (on === st.on) return;
          st.on = on;
          st.g.classList.toggle("on", on);
          st.sec.classList.toggle("reached", on);
          if (st.stone) st.stone.classList.toggle("on", on);
          if (st.extra) st.extra.forEach(function (x) { x.classList.toggle("on", on); });
          if (on && !quietly) {
            var bg = byId("buddyGolem");
            bg.classList.add("happy");
            clearTimeout(happyTimer);
            happyTimer = setTimeout(function () { bg.classList.remove("happy"); }, 900);
          }
        });
      };
      var walkAt = 0;
      var walk = function (now) {
        requestAnimationFrame(walk);
        var dt = Math.min(100, now - walkAt || 16.7);
        walkAt = now;
        if (!journey || !tlen) return;
        var diff = tgoal - tcur;
        if (Math.abs(diff) < 0.6) { if (walker.classList.contains("moving")) walker.classList.remove("moving"); return; }
        tcur += reduce ? diff : diff * (1 - Math.pow(0.89, dt / 16.7)); // the same pace whatever the screen's frame rate
        walker.classList.add("moving");
        paintTrail(false);
      };
      var tTimer = 0;
      new ResizeObserver(function () { clearTimeout(tTimer); tTimer = setTimeout(layTrail, 160); }).observe(mainEl);
      window.addEventListener("scroll", aim, { passive: true });
      layTrail();
      requestAnimationFrame(walk);
    }

    // ---- the opening: a sleeping stone, and a ring of runes to carve into it ----
    if (doc.classList.contains("asleep")) {
      var wake = el("div", { class: "wake", id: "wake", role: "dialog", "aria-modal": "true", "aria-labelledby": "wakeTitle" },
        '<div class="wake-inner">' +
        '<p class="wake-brand"><img src="img/icon-64.png" alt="" width="26" height="26">Golemite</p>' +
        '<h2 class="wake-title" id="wakeTitle">Carve a rune to wake it.</h2>' +
        '<p class="wake-sub" id="wakeSub">Every rune is a different character. You can change your mind any time.</p>' +
        '<div class="wake-ring" id="wakeRing"><div class="wake-burst"></div><div class="mascot sleep" id="wakeGolem"></div></div>' +
        '<button type="button" class="wake-skip" id="wakeSkip">Skip the opening</button>' +
        "</div>");
      document.body.appendChild(wake);
      var wg = byId("wakeGolem");
      wg.innerHTML = blank();
      var ring = byId("wakeRing");
      var wTitle = byId("wakeTitle"), wSub = byId("wakeSub");
      var twelve = RUNES.filter(function (r) { return !r.adult; });
      var REST = { title: wTitle.textContent, sub: wSub.textContent };
      var done = false;
      var remember = function () { try { window.sessionStorage.setItem("golemite-awake", "1"); } catch (e) { /* this visit only */ } };
      var close = function (after) {
        wake.classList.add("gone");
        doc.classList.remove("asleep");
        setTimeout(function () { if (wake.parentNode) wake.parentNode.removeChild(wake); }, 1000);
        if (after) after();
      };
      var choose = function (r) {
        if (done) return;
        done = true;
        remember();
        wake.classList.add("chosen");
        wake.style.setProperty("--c", r.color);
        wg.innerHTML = portrait(r.id);
        wg.classList.remove("sleep");
        wg.classList.add("happy");
        pick(r.id, false);
        wTitle.textContent = r.name;
        write(wSub, "\u201C" + r.lines.hello + "\u201D", true);
        var hm = byId("heroGolem");
        if (heard(r, "hello") && byId("heroHear")) {
          hear(r.id, "hello", byId("heroHear"), function () { wg.classList.add("talk"); hm.classList.add("talk"); }, function () { wg.classList.remove("talk"); hm.classList.remove("talk"); });
        }
        setTimeout(function () { close(); }, 3000);
      };
      twelve.forEach(function (r, i) {
        var b = el("button", { type: "button", class: "wake-rune", "aria-label": r.name + ": " + r.blurb, style: "--c:" + r.color + ";--i:" + i + ";--n:" + twelve.length }, "<span>" + G.runeSvg(r.id) + "</span>");
        var show = function () { if (done) return; wake.style.setProperty("--c", r.color); wTitle.textContent = r.name; wSub.textContent = r.blurb; };
        var rest = function () { if (done) return; wake.style.removeProperty("--c"); wTitle.textContent = REST.title; wSub.textContent = REST.sub; };
        b.addEventListener("pointerenter", show);
        b.addEventListener("focus", show);
        b.addEventListener("pointerleave", rest);
        b.addEventListener("blur", rest);
        b.addEventListener("click", function () { choose(r); });
        ring.appendChild(b);
      });
      var skip = function () { if (done) return; done = true; remember(); close(); };
      byId("wakeSkip").addEventListener("click", skip);
      wake.addEventListener("keydown", function (e) { if (e.key === "Escape") skip(); });
      wake.tabIndex = -1;
      wake.focus({ preventScroll: true });
    }
  }

  // ---- they keep an eye on the pointer, and a torch follows it ----
  var pointLit = null, lastPX = -1, lastPY = -1;
  var pointMap = function () {
    if (!pointLit || lastPX < 0) return;
    var b = pointLit.parentNode.getBoundingClientRect();
    litMap(pointLit, lastPX - b.left, lastPY - b.top);
  };
  var fine = !reduce && window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  if (fine) {
    var lamp = el("div", { class: "lamp", "aria-hidden": "true" });
    document.body.appendChild(lamp);
    if (byId("main")) {
      pointLit = el("i", { class: "map-lit pointer", "aria-hidden": "true", style: "display:none" });
      byId("main").insertBefore(pointLit, byId("main").firstChild);
      window.addEventListener("scroll", pointMap, { passive: true });
    }
    var eyeWait = false;
    window.addEventListener("pointermove", function (e) {
      if (eyeWait) return;
      eyeWait = true;
      requestAnimationFrame(function () {
        eyeWait = false;
        lamp.style.setProperty("--px", e.clientX + "px");
        lamp.style.setProperty("--py", e.clientY + "px");
        lastPX = e.clientX; lastPY = e.clientY;
        pointMap();
        watchers.forEach(function (g) {
          var b = g.getBoundingClientRect();
          if (!b.width || b.bottom < 0 || b.top > window.innerHeight) return;
          var dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height * 0.38);
          var d = Math.sqrt(dx * dx + dy * dy) || 1;
          var k = Math.min(1, d / 260);
          g.style.setProperty("--ex", (dx / d * k * 1.5).toFixed(2) + "px");
          g.style.setProperty("--ey", (dy / d * k * 1.0).toFixed(2) + "px");
        });
      });
    }, { passive: true });
  }
  if (byId("heroGolem")) watchers.push(byId("heroGolem"));

  // ---- the numbers count up once ----
  if (window.IntersectionObserver && !reduce) {
    var counted = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        counted.unobserve(en.target);
        var to = +en.target.getAttribute("data-count"), t0 = performance.now();
        (function tick(now) {
          var p = Math.min(1, (now - t0) / 900);
          en.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.6 });
    all("[data-count]").forEach(function (n) { counted.observe(n); });
  }

  // ---- the phone menu, and how far down the page you are ----
  var top = document.querySelector(".top");
  var menuBtn = byId("menuBtn");
  if (top && menuBtn) {
    var setMenu = function (open) { top.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open ? "true" : "false"); };
    menuBtn.addEventListener("click", function () { setMenu(!top.classList.contains("open")); });
    top.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("nav a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }
  var bar = byId("progress");
  if (bar) {
    var barWait = false;
    var paintBar = function () {
      barWait = false;
      var max = doc.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ")";
      if (top) top.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", function () { if (!barWait) { barWait = true; requestAnimationFrame(paintBar); } }, { passive: true });
    paintBar();
  }

  // ---- is my game on the list? ----
  var find = byId("find");
  var findSay = byId("findSay");
  if (find && findSay) {
    var chips = all("#knows .chips li");
    find.addEventListener("input", function () {
      var q = find.value.trim().toLowerCase();
      var hits = [];
      chips.forEach(function (c) {
        var hit = q.length > 0 && c.textContent.toLowerCase().indexOf(q) >= 0;
        c.classList.toggle("hit", hit);
        c.classList.toggle("miss", q.length > 0 && !hit);
        if (hit) hits.push(c.textContent);
      });
      if (!q) findSay.textContent = "";
      else if (hits.length === 1) findSay.textContent = "Yes. Golemite has a pack for " + hits[0] + ".";
      else if (hits.length > 1 && hits.length <= 3) findSay.textContent = "Yes. Golemite has packs for " + hits.slice(0, -1).join(", ") + " and " + hits[hits.length - 1] + ".";
      else if (hits.length > 3) findSay.textContent = hits.length + " packs match so far.";
      else if (q.length < 2) findSay.textContent = "";
      else findSay.textContent = "No pack for \u201C" + find.value.trim() + "\u201D yet. Golemite still watches it and talks with you about it, and it looks things up on the game\u2019s own wiki when you ask.";
    });
  }

  // ---- sections arrive as you reach them, and the menu shows where you are ----
  if (window.IntersectionObserver) {
    if (!reduce) {
      var rv = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
      all("section:not(.hero) > .wrap > *").forEach(function (n) {
        if (n.getBoundingClientRect().top < window.innerHeight) return; // already in view: leave it be
        n.classList.add("rv");
        rv.observe(n);
      });
    }
    var navLinks = all('.top nav a[href^="#"]');
    var seen = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { seen[en.target.id] = en.isIntersecting; });
      var on = "";
      navLinks.forEach(function (a) { var id = a.getAttribute("href").slice(1); if (!on && seen[id]) on = id; });
      navLinks.forEach(function (a) {
        if (a.getAttribute("href").slice(1) === on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    navLinks.forEach(function (a) { var sec = byId(a.getAttribute("href").slice(1)); if (sec) spy.observe(sec); });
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
