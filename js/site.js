// Golemite's website: the live mascot, the character picker, the newest download and the Plus button.
(function () {
  "use strict";
  var G = window.Golem;
  var config = window.GOLEMITE_SITE || {};
  var doc = document.documentElement;

  // The eight runes, as the app has them (src/shared.ts, RUNES): the names, blurbs and sample lines are the app's own.
  var RUNES = [
    { id: "steady", color: "#6fb3d9", name: "Steady", blurb: "Calm, patient mentor", sample: "Easy now. Pull back to town, bandage up, then we try again. No rush." },
    { id: "gruff", color: "#e07b45", name: "Gruff", blurb: "Over-the-top drill sergeant", sample: "Did I give you permission to bleed, recruit? Fall back to the gate. Bandage. Then we flank them." },
    { id: "cheeky", color: "#8fd16a", name: "Gremlin", blurb: "Crude little gremlin who laughs at you", sample: "Hee hee! Master fight bone puppies with one arm. How other arm doing, master? Run. Wrap arm. Bite later." },
    { id: "hype", color: "#ff6fae", name: "Hype", blurb: "Ride-or-die best friend", sample: "That bonedog started it, and I'll swear to that. Back off, heal up, and get back in there. Remember who you are!" },
    { id: "sage", color: "#8b5cf6", name: "Sage", blurb: "Scholar who teaches you a little more", sample: "Curious. Bonedogs hunt in packs and choose the weakest. Fall back and bandage first: a splinted limb no longer marks you as prey." },
    { id: "righteous", color: "#f2c94c", name: "Righteous", blurb: "Knight who makes every chore a quest", sample: "Those villagers cannot hold that gate alone. Draw your blade, champion. We stand with them!" },
    { id: "bard", color: "#2dd4bf", name: "Bard", blurb: "Tells your tale like Shakespeare", sample: "Alas, our one-armed hero flees the bonedogs into the night. Bind thy wounds: the next act needs thee alive." },
    { id: "wicked", color: "#e5484d", name: "Wicked", blurb: "Calculating supervillain", sample: "The merchant has turned his back. An opening. Take it all. Sentiment is for those who can afford it." },
  ];
  var STONES = [["obsidian", "Obsidian"], ["crystal", "Crystal"], ["ember", "Ember"], ["moss", "Mossback"], ["gold", "Gold"], ["frost", "Frost"]];
  var byId = function (id) { return document.getElementById(id); };
  var rune = function (id) { for (var i = 0; i < RUNES.length; i++) if (RUNES[i].id === id) return RUNES[i]; return RUNES[2]; };
  var current = doc.dataset.temperament || "cheeky";
  var talkTimer = 0;

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  // ---- the mascot ----
  if (G) {
    var hero = byId("heroGolem");
    if (hero) hero.innerHTML = G.golemSvg();

    var row = byId("runeRow");
    var cards = byId("runeCards");
    RUNES.forEach(function (r) {
      if (row) {
        var b = el("button", { type: "button", class: "rune-btn", role: "radio", "aria-label": r.name + ": " + r.blurb, title: r.name, "data-rune": r.id, style: "--c:" + r.color }, G.runeSvg(r.id));
        row.appendChild(b);
      }
      if (cards) {
        var c = el("button", { type: "button", class: "rune-card", role: "radio", "data-rune": r.id, style: "--c:" + r.color },
          '<span class="mascot still">' + G.golemSvg(r.id) + "</span>" +
          '<span class="name">' + G.runeSvg(r.id) + r.name + "</span>" +
          '<span class="blurb">' + r.blurb + "</span>");
        // A portrait holds still until the pointer is on it, as in the app's own picker.
        c.addEventListener("pointerenter", function () { c.querySelector(".mascot").classList.remove("still"); });
        c.addEventListener("pointerleave", function () { c.querySelector(".mascot").classList.add("still"); });
        cards.appendChild(c);
      }
    });

    var stones = byId("stones");
    if (stones) {
      STONES.forEach(function (s) {
        stones.appendChild(el("figure", {}, '<span class="mascot still">' + G.golemSvg(undefined, s[0]) + "</span><figcaption>" + s[1] + "</figcaption>"));
      });
    }

    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-rune]") : null;
      if (t) pick(t.getAttribute("data-rune"), true);
    });
    // Arrow keys move through a group of characters, as radio buttons do.
    [row, cards].forEach(function (group) {
      if (!group) return;
      group.addEventListener("keydown", function (e) {
        var step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        var i = RUNES.findIndex(function (r) { return r.id === current; });
        var next = RUNES[(i + step + RUNES.length) % RUNES.length].id;
        pick(next, true);
        var b = group.querySelector('[data-rune="' + next + '"]');
        if (b) b.focus();
      });
    });
    pick(current, false);
  }

  /** Puts the whole page in one character: its light, its costume on the big mascot, its line in the bubble. */
  function pick(id, spoken) {
    var r = rune(id);
    current = r.id;
    doc.dataset.temperament = r.id;
    doc.style.setProperty("--rune", r.color);
    G.dressGolems(r.id);
    document.querySelectorAll("[data-rune]").forEach(function (b) {
      var on = b.getAttribute("data-rune") === r.id;
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    var set = function (elId, text) { var n = byId(elId); if (n) n.textContent = text; };
    set("heroWho", r.name);
    set("heroBlurb", r.blurb);
    set("heroLine", r.sample);
    set("quoteWho", r.name);
    set("quoteLine", "“" + r.sample + "”");
    var m = byId("heroGolem");
    if (m && spoken) {
      // Its mouth moves for about as long as the line would take to say.
      m.classList.add("talk");
      clearTimeout(talkTimer);
      talkTimer = setTimeout(function () { m.classList.remove("talk"); }, Math.min(5200, 900 + r.sample.length * 38));
    }
  }

  // ---- the newest installer, asked of GitHub once per visit ----
  var links = document.querySelectorAll("[data-download]");
  var notes = document.querySelectorAll("[data-version]");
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

  // ---- Golemite Plus: the button is live once the store is ----
  // The page already carries the live link; the config can move it without touching the page.
  var buy = byId("plusBuy");
  if (buy && /^https:\/\//.test(config.checkoutUrl || "")) {
    buy.href = config.checkoutUrl;
    buy.removeAttribute("aria-disabled");
  }
  document.querySelectorAll("[data-portal]").forEach(function (a) {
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
    document.querySelectorAll("[data-support]").forEach(function (n) {
      n.textContent = "";
      var l = el("a", { href: "mailto:" + mail });
      l.textContent = mail;
      n.appendChild(l);
    });
  }
})();
