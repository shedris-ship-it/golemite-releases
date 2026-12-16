(()=>{var e={steady:"M8 2 L12 6.5 L4 14 M8 2 L4 6.5 L12 14",gruff:"M5.5 2 V14 M5.5 4.8 L10.8 8 L5.5 11.2",cheeky:"M10.8 3.2 L5.4 8 L10.8 12.8",hype:"M10.6 2.4 L5.4 6 L10.6 10 L5.4 13.6",sage:"M5.5 2 V14 M5.5 2.4 L10.8 6 M5.5 6.6 L10.8 10.2",righteous:"M8 2 V14 M3.4 6.6 L8 2 L12.6 6.6",bard:"M5.5 2 V14 M5.5 2 L10.6 5 L5.5 8 L10.6 11 L5.5 14",wicked:"M4 3 V13 L12 3 V13 Z",eldritch:"M8 2 V14 M8 2 L11.5 5.5 M8 14 L4.5 10.5",stack:"M4 5.2 L8 2.2 L12 5.2 M4 9.6 L8 6.6 L12 9.6 M4 14 L8 11 L12 14",salty:"M4.5 2 V14 M11.5 2 V14 M4.5 6 L11.5 10",meemaw:"M4 14 V2 L12 9 M12 14 V2 L4 9",don:"M5.5 2 V14 M5.5 7.2 L11 3.2 M5.5 11.4 L11 7.4",narrator:"M5.5 14 V2 L10.6 5 L5.5 8 L11 14",crashout:"M4.6 14 V2 L11.4 6.4 V14",stoner:"M6 14 V2 L11 6.6"},y=Object.keys(e);function q(t){return`<svg class="rune-glyph" viewBox="0 0 16 16" aria-hidden="true"><path d="${e[t]}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`}var u=0;function f(t,o){let l=`g${u++}`,m=document.documentElement.dataset.temperament??"steady",n=o??document.documentElement.dataset.stone??"",L=`${n?` data-stone="${n}"`:""}${o!==void 0?" data-fixed-stone":""}`,r=`url(#${l}-stone)`,h=`url(#${l}-stone2)`,a=`url(#${l}-brass)`,p=`url(#${l}-vol)`,s=(c,i)=>`<g class="only ${c}">${i}</g>`,M=(...c)=>c.map(([i,Q,d])=>{let g=Math.max(1.3,d*.42);return`${d>=3.4?`<circle class="eye-glow" cx="${i}" cy="${Q}" r="${(d*.95).toFixed(1)}" fill="url(#${l}-glow)"/>`:""}<rect class="eye more" x="${(i-d/2).toFixed(1)}" y="${(Q-g/2).toFixed(1)}" width="${d}" height="${g.toFixed(1)}" rx="${(g/2).toFixed(1)}"/>`}).join("");return`
<svg class="golem" ${t?`data-t="${t}" data-fixed`:`data-t="${m}"`}${L} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Golemite">
  <defs>
    <linearGradient id="${l}-stone" x1="0" y1="0" x2="1" y2="1">
      <stop class="s-hi" offset="0" stop-color="#cbc2b1"/>
      <stop class="s-mid" offset=".55" stop-color="#8e8576"/>
      <stop class="s-lo" offset="1" stop-color="#585146"/>
    </linearGradient>
    <linearGradient id="${l}-stone2" x1="0" y1="0" x2="0" y2="1">
      <stop class="s-hi2" offset="0" stop-color="#a99f8f"/>
      <stop class="s-lo" offset="1" stop-color="#585146"/>
    </linearGradient>
    <radialGradient id="${l}-aura" cx=".5" cy=".55" r=".5">
      <stop class="rune-stop" offset="0" stop-opacity=".42"/>
      <stop class="rune-stop" offset=".55" stop-opacity=".12"/>
      <stop class="rune-stop" offset="1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${l}-glow" cx=".5" cy=".5" r=".5">
      <stop class="rune-stop" offset="0" stop-opacity=".9"/>
      <stop class="rune-stop" offset=".4" stop-opacity=".38"/>
      <stop class="rune-stop" offset="1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${l}-vol" cx=".34" cy=".22" r=".88">
      <stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/>
    </radialGradient>
    <radialGradient id="${l}-ground" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".62" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${l}-brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#d9a93c"/><stop offset="1" stop-color="#8a6420"/>
    </linearGradient>
  </defs>

  <circle class="aura" cx="60" cy="64" r="56" fill="url(#${l}-aura)"/>
  <ellipse class="ground" cx="60" cy="110" rx="33" ry="5" fill="url(#${l}-ground)"/>
  <ellipse class="ground-light" cx="60" cy="110" rx="20" ry="2.6" fill="url(#${l}-glow)"/>

  <!-- Wicked: a high-collared cape, behind everything -->
  ${s("wicked",'<path class="cape" d="M27 107 Q22 82 28 62 L22 34 L44 52 L76 52 L98 34 L92 62 Q98 82 93 107 Q60 113 27 107 Z"/><path class="cape-collar" d="M28 62 L22 34 L44 52 L40 60 Z M92 62 L98 34 L76 52 L80 60 Z"/><path class="cape-fold" d="M33.5 104 Q31 84 34.5 66 M86.5 104 Q89 84 85.5 66 M30 100 Q28 86 30 72 M90 100 Q92 86 90 72"/><path class="cape-lining" d="M27 107 Q22 82 28 62 L22 34 L44 52 M93 107 Q98 82 92 62 L98 34 L76 52" fill="none"/>')}

  <!-- Eldritch: what is really in the pebble reaches out behind it -->
  ${s("eldritch",'<g class="wings"><path d="M44 62 L27 20 L27.5 36 L13 26 L19 43 L6 42 L18 55 L9 61 L24 66 L40 74 Z"/><path d="M76 62 L93 20 L92.5 36 L107 26 L101 43 L114 42 L102 55 L111 61 L96 66 L80 74 Z"/><path class="wing-rib" d="M43 63 L27 21 M42 65 L14 27 M41 68 L7 42 M40 71 L10 61 M77 63 L93 21 M78 65 L106 27 M79 68 L113 42 M80 71 L110 61"/></g><g class="tentacles" transform="matrix(.93 0 0 .97 4.2 2.4)"><g class="tentacle t1"><path class="t-base" d="M38 86 Q20 80 9 90"/><path class="t-hi" d="M38 86 Q20 80 9 90"/><path class="t-tip" d="M9 90 Q2 97 8 103 Q13 105 13.5 99.5"/><circle cx="27" cy="83.2" r="1.1"/><circle cx="17.5" cy="85" r="1"/></g><g class="tentacle t2"><path class="t-base" d="M42 99 Q32 114 19 110"/><path class="t-hi" d="M42 99 Q32 114 19 110"/><path class="t-tip" d="M19 110 Q10 107 13 99.5 Q16.5 96 19 100.5"/><circle cx="33.5" cy="108" r="1.1"/><circle cx="25" cy="111" r="1"/></g><g class="tentacle t3"><path class="t-base" d="M82 86 Q100 80 111 90"/><path class="t-hi" d="M82 86 Q100 80 111 90"/><path class="t-tip" d="M111 90 Q118 97 112 103 Q107 105 106.5 99.5"/><circle cx="93" cy="83.2" r="1.1"/><circle cx="102.5" cy="85" r="1"/></g><g class="tentacle t4"><path class="t-base" d="M78 99 Q88 114 101 110"/><path class="t-hi" d="M78 99 Q88 114 101 110"/><path class="t-tip" d="M101 110 Q110 107 107 99.5 Q103.5 96 101 100.5"/><circle cx="86.5" cy="108" r="1.1"/><circle cx="95" cy="111" r="1"/></g></g>')}
  <!-- Stack: the one on the bottom has feet, and somebody's ear is out -->
  ${s("stack",'<g class="goblin-feet"><path d="M38.5 107.4 q-.6 -5.4 8.6 -5.6 q7.4 0 7.6 5.2 q-8 2.8 -16.2 .4 z"/><path d="M81.5 107.4 q.6 -5.4 -8.6 -5.6 q-7.4 0 -7.6 5.2 q8 2.8 16.2 .4 z"/><path class="toes" d="M41.6 107.6 v-2 M44.8 108 v-2.2 M75.2 108 v-2.2 M78.4 107.6 v-2"/></g>')}

  
  ${s("stoner",'<g class="flops"><path d="M38.5 108.4 q8 -2.8 17 -.4 q-8.5 2.6 -17 .4 z"/><path d="M81.5 108.4 q-8 -2.8 -17 -.4 q8.5 2.6 17 .4 z"/><path class="flop-strap" d="M43 107.2 q3.5 -3.6 4.5 .2 q1 -3.8 5 -.4 M77 107.2 q-3.5 -3.6 -4.5 .2 q-1 -3.8 -5 -.4"/></g>')}
  <!-- Meemaw: fuzzy slippers -->
  ${s("meemaw",'<g class="slippers" transform="translate(0 2.2)"><path d="M40.5 107 q0 -5 8 -5 q6.5 .2 6.5 5 q-7 2.6 -14.5 0 z"/><path d="M79.5 107 q0 -5 -8 -5 q-6.5 .2 -6.5 5 q7 2.6 14.5 0 z"/><circle class="pom" cx="48" cy="102.8" r="2.3"/><circle class="pom" cx="72" cy="102.8" r="2.3"/></g>')}

  <g class="pebbles">
    <g class="pebble p1"><path class="st" d="M15 44 l5.5 -3.5 l4.5 3 l-2 5.5 l-6.5 .5 z" fill="${h}"/><path class="facet-hi" d="M15 44 l5.5 -3.5 l4.5 3 l-5 1.6 z"/><path class="facet-lo" d="M20 45.1 l5 -1.6 l-2 5.5 l-6.5 .5 z"/></g>
    <g class="pebble p2"><path class="st" d="M98 35 l4.5 -2.2 l3.2 3.2 l-2.2 4.2 l-4.5 0 z" fill="${h}"/><path class="facet-hi" d="M98 35 l4.5 -2.2 l3.2 3.2 l-4 .8 z"/></g>
    <g class="pebble p3"><path class="st" d="M107.4 78 l3.2 -2 l3 2.2 l-1.2 3.2 l-4 0 z" fill="${h}"/><path class="facet-hi" d="M107.4 78 l3.2 -2 l3 2.2 l-3.2 .7 z"/></g>
  </g>
  <!-- Sage: shards of crystal float where the pebbles were -->
  ${s("sage",`<g class="crystals"><g class="pebble p1"><circle cx="19" cy="44" r="9" fill="url(#${l}-glow)" opacity=".4"/><path class="crystal" d="M19 37 l3.6 7 l-3.6 7 l-3.6 -7 z"/><path class="facet-lo" d="M19 37 l3.6 7 l-3.6 7 z"/></g><g class="pebble p2"><circle cx="102" cy="34.5" r="7" fill="url(#${l}-glow)" opacity=".4"/><path class="crystal" d="M102 29 l2.8 5.5 l-2.8 5.5 l-2.8 -5.5 z"/><path class="facet-lo" d="M102 29 l2.8 5.5 l-2.8 5.5 z"/></g><g class="pebble p3"><path class="crystal" d="M107 71 l2.2 4.4 l-2.2 4.4 l-2.2 -4.4 z"/><path class="facet-lo" d="M107 71 l2.2 4.4 l-2.2 4.4 z"/></g></g>`)}
  <!-- Hype: sparks of joy -->
  ${s("hype",`<g class="sparkles"><g class="pebble p1"><circle cx="10" cy="23.5" r="8" fill="url(#${l}-glow)" opacity=".45"/><path d="M10 18 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 z"/></g><path class="pebble p2" d="M103 22 l1.1 3 l3 1.1 l-3 1.1 l-1.1 3 l-1.1 -3 l-3 -1.1 l3 -1.1 z"/><path class="pebble p3" d="M108 80 l.9 2.4 l2.4 .9 l-2.4 .9 l-.9 2.4 l-.9 -2.4 l-2.4 -.9 l2.4 -.9 z"/></g>`)}
  <!-- Bard: a note or two in the air -->
  ${s("bard",'<g class="notes"><g class="pebble p1"><path d="M17 45 v-9.5 l6.5 -1.8 v9.5" fill="none"/><ellipse cx="15" cy="45" rx="2.2" ry="1.7"/><ellipse cx="21.5" cy="43.2" rx="2.2" ry="1.7"/></g><g class="pebble p3"><path d="M108 78 v-8.5 l3.6 1.8" fill="none"/><ellipse cx="106.1" cy="78" rx="2" ry="1.6"/></g></g>')}

  ${s("righteous",'<g class="hero-cape"><path d="M40 56 Q28 80 30.5 105 Q37 110 43.5 105.5 Q52 109.5 60 106 Q68 109.5 76.5 105.5 Q83 110 89.5 105 Q92 80 80 56 Z"/><path class="cape-fold" d="M33.5 103 Q31.5 84 36 66 M86.5 103 Q88.5 84 84 66"/></g>')}
  <g class="motes"><circle class="mote m1" cx="33" cy="52" r=".8"/><circle class="mote m2" cx="89" cy="50" r=".65"/><circle class="mote m3" cx="29" cy="94" r=".6"/><circle class="mote m4" cx="92" cy="96" r=".8"/><circle class="mote m2" cx="60" cy="46.5" r=".55"/></g>

  <g class="body">
    ${s("crashout",'<g class="flame sh l"><path class="f-out" d="M35.5 66 q-5.5 -6 -1.5 -13 q.6 4.4 3.2 4.8 q-1.4 -7 4.6 -10.6 q-.8 5.6 3 7.6 q.6 -2.6 0 -4.4 q4.6 4 3 9.6 z"/><path class="f-in" d="M38 62.5 q-2.4 -3.4 -.4 -6.6 q.8 2.4 2.4 2.6 q-.2 -3 2 -4.8 q0 3.4 2 5 z"/></g><g class="flame sh r"><path class="f-out" d="M84.5 66 q5.5 -6 1.5 -13 q-.6 4.4 -3.2 4.8 q1.4 -7 -4.6 -10.6 q.8 5.6 -3 7.6 q-.6 -2.6 0 -4.4 q-4.6 4 -3 9.6 z"/><path class="f-in" d="M82 62.5 q2.4 -3.4 .4 -6.6 q-.8 2.4 -2.4 2.6 q.2 -3 -2 -4.8 q0 3.4 -2 5 z"/></g>')}
    <!-- torso -->
    <path class="st" d="M36 102 q-6 -26 4 -42 q10 -10 20 -10 q10 0 20 10 q10 16 4 42 q-24 6 -48 0 z" fill="${r}"/>
    <path d="M36 102 q-6 -26 4 -42 q10 -10 20 -10 q10 0 20 10 q10 16 4 42 q-24 6 -48 0 z" fill="${p}"/>
    <path d="M45 63 l9.5 -5.5 l4.5 6.5 l-6 9.5 l-8.5 -3 z" fill="#fff" opacity=".055"/>
    <path d="M65 89 l10 -6.5 l7.5 3.5 l-1.5 12 l-11.5 3 z" fill="#000" opacity=".05"/>
    <path class="edge-hi" d="M42 58 q8.8 -7.6 18 -7.6 q9.2 0 18 7.6"/>
    <path class="strata" d="M35.4 83 q24.6 5.6 49.2 -.4 M37.4 66.6 q22.6 -4 45.2 .2"/><path class="strata-hi" d="M35.5 84 q24.6 5.6 49 -.4 M37.2 67.6 q22.6 -4 45.6 .2"/>
    <g class="sigil"><circle cx="60" cy="76" r="12.4"/><circle class="sigil-dot" cx="60" cy="63.6" r=".8"/><circle class="sigil-dot" cx="72.4" cy="76" r=".8"/><circle class="sigil-dot" cx="60" cy="88.4" r=".8"/><circle class="sigil-dot" cx="47.6" cy="76" r=".8"/></g>
    <path class="tufts" d="M39.2 103.4 l-1.4 -3.6 M40.8 104 l0 -4.4 M42.4 104.3 l1.5 -3.2 M77.8 104.3 l-1.3 -3 M79.4 104 l.3 -4.2 M81 103.4 l1.6 -3.4"/>
    <path d="M40 60 q10 -10 20 -10 q-14 8 -16 26 q-2 14 2 27 q-4 0 -10 -1 q-6 -26 4 -42 z" fill="#fff" opacity=".1"/>
    <path d="M44 57 q8 -7 16 -7 q8 0 16 7 q-16 -4 -32 0 z" fill="#fff" opacity=".12"/>
    <path d="M36 102 q24 6 48 0 q1 -5 1.5 -10 q-25 7 -51 0 q.5 5 1.5 10 z" fill="#000" opacity=".18"/>
    <ellipse cx="60" cy="53.5" rx="15" ry="3.2" fill="#000" opacity=".16"/>
    <path d="M47 88 l5 3 l-1 5 M74 70 l4 4 M70 96 l3 -4 l4 1 M41 72 l2.5 3" class="crack"/>
    <g class="speckles">
      <circle cx="44" cy="70" r=".9"/><circle cx="51" cy="64" r=".6"/><circle cx="76" cy="86" r=".8"/>
      <circle cx="69" cy="62" r=".6"/><circle cx="42" cy="94" r=".7"/><circle cx="79" cy="96" r=".6"/>
    </g>
    <!-- rim light from its own rune -->
    <path class="rim" d="M80 60 q10 16 4 42" fill="none"/>
    <path class="rim kick" d="M36.4 100 q-3.4 -16 0 -30" fill="none"/>
    <!-- moss on the shoulder -->
    <g class="mosses on-body"><path class="moss-lo" d="M70.4 54.6 q2 2.6 4.8 1.8 q2 2 4.6 1 q2.2 2.4 5.2 2.4 l.6 2.2 q-3.4 .2 -5.6 -2.2 q-2.8 1 -5 -1 q-3.2 .6 -4.6 -4.2 z"/><path class="moss" d="M70 54 q3 -4 7 -2 q3 -2 5 2 q2 2 2.5 5 q-3 0 -5 -2.5 q-3 1 -5 -1 q-3 1 -4.5 -1.5 z"/><path class="moss-hi" d="M73 53 q2 -2 4 -1 M79 55.5 q1.5 .5 2 2"/></g>

    ${s("steady",'<g class="vine"><path d="M81.4 58.4 Q85 68 83 80 Q81.8 88 83.4 96"/><path class="leaf" d="M84.4 66.4 q3.4 -2 5 .8 q-3 2 -5 -.8 z"/><path class="leaf" d="M83 78.4 q-3.6 -1.8 -5 1 q3.2 1.8 5 -1 z"/><path class="leaf" d="M82.6 89 q3.2 -2.2 5 .4 q-3 2.2 -5 -.4 z"/></g><g class="bloom"><circle cx="75.2" cy="53" r="1.2"/><circle class="bloom-eye" cx="75.2" cy="53" r=".5"/><circle cx="80.8" cy="56.2" r="1"/><circle class="bloom-eye" cx="80.8" cy="56.2" r=".42"/></g>')}
    ${s("hype",`<g class="medal"><path class="ribbon" d="M51.5 53.6 L60 61.4 L68.5 53.6"/><circle cx="60" cy="62.4" r="2.9" fill="${a}" stroke="#6b4d18" stroke-width=".5"/><path class="medal-star" d="M60 60.6 l.55 1.2 l1.3 .15 l-.95 .9 l.25 1.3 l-1.15 -.65 l-1.15 .65 l.25 -1.3 l-.95 -.9 l1.3 -.15 z"/></g>`)}
    ${s("gruff",`<g class="whistle"><path class="cord" d="M46.5 57 Q50 63.5 54 65 M73.5 57 Q66 66.5 58.8 66.6"/><path d="M52.6 63.8 h5 q1.7 0 1.7 1.7 q0 1.7 -1.7 1.7 h-2.2 l-1 1.4 h-1.8 z" fill="${a}" stroke="#6b4d18" stroke-width=".4" stroke-linejoin="round"/></g>`)}
    ${s("cheeky",'<g class="necklace"><path class="cord" d="M44.5 56.5 Q60 64.5 75.5 56.5"/><path class="tooth" d="M50.6 59.6 l2.2 .7 l-1.7 3.2 z M58.9 61 h2.2 l-1.1 3.6 z M67.2 60.3 l2.2 -.7 l-.5 3.9 z"/></g><g class="shroom small"><path class="shroom-stem" d="M76.7 53.4 v-3.6 h1.5 v3.6 z"/><path class="shroom-cap" d="M74.4 50.2 q3 -4.4 6.2 0 z"/><circle class="shroom-dot" cx="77" cy="48.8" r=".5"/></g>')}
    ${s("sage",'<g class="rope"><path class="rope-lo" d="M35.3 92.6 Q60 99.6 84.7 92.6"/><path class="rope-line" d="M35.3 91.6 Q60 98.6 84.7 91.6"/><path class="rope-tail" d="M47.6 96 l-1.4 5.2 M49 96.2 l.8 5"/><circle class="rope-knot" cx="48.2" cy="95.4" r="1.7"/><g transform="rotate(-10 73 95.6)"><rect class="scroll" x="68.4" y="93.4" width="9.6" height="4.4" rx="2.2"/><path class="scroll-end" d="M70 93.8 v3.6 M76.4 93.8 v3.6"/><path class="scroll-tie" d="M73.2 93.4 v4.4"/></g></g>')}
    ${s("don",'<g class="suit"><path d="M40.5 59.5 Q46 54 52.5 51.5 L51 72 Q50 88 51.5 103.6 Q43 103.4 36.3 102 Q31.5 79 40.5 59.5 Z"/><path d="M79.5 59.5 Q74 54 67.5 51.5 L69 72 Q70 88 68.5 103.6 Q77 103.4 83.7 102 Q88.5 79 79.5 59.5 Z"/><path class="pin" d="M38.6 64 Q36.6 82 38.8 101.6 M 81.4 64 Q 83.4 82 81.2 101.6 M42.5 58.6 Q40.2 82 42.6 102.8 M 77.5 58.6 Q 79.8 82 77.4 102.8 M46.5 55.6 Q44.6 82 46.6 103.3 M 73.5 55.6 Q 75.4 82 73.4 103.3"/><path class="shade" d="M79.5 59.5 Q88.5 79 83.7 102 Q80.5 102.8 77 103.2 Q81.5 80 75.5 56 Z"/><path class="lapel" d="M52.5 51.5 L51.2 71 L44.6 60.8 Z M67.5 51.5 L68.8 71 L75.4 60.8 Z"/><path class="shirt" d="M52.5 51.5 L57.4 55.6 L53.6 58.6 Z M67.5 51.5 L62.6 55.6 L66.4 58.6 Z"/><path class="tie" d="M58.5 53 h3 l-.5 2.2 l1.5 6 l-2.5 3.2 l-2.5 -3.2 l1.5 -6 z"/><g class="carnation"><circle cx="46.8" cy="63" r="2"/><circle cx="46.3" cy="62.6" r=".9"/></g><path class="hanky" d="M70.6 63 l4.4 -1 l.4 2.4 l-4.4 .8 z"/></g>')}
    ${s("narrator",`<g class="waistcoat"><path d="M40.5 59.5 Q46 54 52.5 51.5 L51 72 Q50 88 51.5 103.6 Q43 103.4 36.3 102 Q31.5 79 40.5 59.5 Z"/><path d="M79.5 59.5 Q74 54 67.5 51.5 L69 72 Q70 88 68.5 103.6 Q77 103.4 83.7 102 Q88.5 79 79.5 59.5 Z"/><path class="tweed" d="M36.5 74 L50 86 M34.6 86 L50.4 99 M49.8 76 L35.2 90 M50.4 89 L37.6 101.6 M83.5 74 L70 86 M85.4 86 L69.6 99 M70.2 76 L84.8 90 M69.6 89 L82.4 101.6"/><path class="shade" d="M79.5 59.5 Q88.5 79 83.7 102 Q80.5 102.8 77 103.2 Q81.5 80 75.5 56 Z"/><circle class="button" cx="49.6" cy="78" r="1" fill="${a}"/><circle class="button" cx="49.5" cy="87" r="1" fill="${a}"/><circle class="button" cx="49.9" cy="96" r="1" fill="${a}"/><path class="watch-chain" d="M49.5 87 Q44.5 92.5 40.4 88.6"/></g><g class="bowtie"><path d="M60 55.6 l-5.4 -2.8 v5.6 z M60 55.6 l5.4 -2.8 v5.6 z"/><circle cx="60" cy="55.6" r="1.3"/></g>`)}
    ${s("crashout",'<g class="lava under"><path d="M51.5 69.5 l-5 -3.5 l-1 -5 M68.5 69.5 l5.5 -4 l.5 -4.5 M50.8 81 l-6.5 3 l-2 6 M69 82.5 l6 3.5 l1 6.5 M56 85.2 l-2 6 l2.5 5 M64 85.4 l3 5 l-1.5 6 M37.6 72 l4.4 2.4 l1 5.2 l-3 3.4 M82.4 74 l-4.2 2 l-1.4 5.6 l2.6 3 M45 57 l4.4 3 l-.6 4.2 M75 57 l-4.4 3.2 l.8 3.8 M59 52 l1.6 4 l-1.2 3 M60 96.4 l-1.4 5 M39 96 l4.4 -2.2 l3 2 M81 96.4 l-4.6 -2.4 M44.5 66 l-4 -1 M75.5 66.5 l4.5 -1.4 M47 90 l3.5 2.4 M73.5 92.5 l-3.5 1.5"/></g><g class="lava"><path d="M51.5 69.5 l-5 -3.5 l-1 -5 M68.5 69.5 l5.5 -4 l.5 -4.5 M50.8 81 l-6.5 3 l-2 6 M69 82.5 l6 3.5 l1 6.5 M56 85.2 l-2 6 l2.5 5 M64 85.4 l3 5 l-1.5 6 M37.6 72 l4.4 2.4 l1 5.2 l-3 3.4 M82.4 74 l-4.2 2 l-1.4 5.6 l2.6 3 M45 57 l4.4 3 l-.6 4.2 M75 57 l-4.4 3.2 l.8 3.8 M59 52 l1.6 4 l-1.2 3 M60 96.4 l-1.4 5 M39 96 l4.4 -2.2 l3 2 M81 96.4 l-4.6 -2.4 M44.5 66 l-4 -1 M75.5 66.5 l4.5 -1.4 M47 90 l3.5 2.4 M73.5 92.5 l-3.5 1.5"/></g>')}
    ${s("stoner",'<g class="baja"><path d="M40.5 59.5 Q46 54 52.5 51.5 L51 72 Q50 88 51.5 103.6 Q43 103.4 36.3 102 Q31.5 79 40.5 59.5 Z"/><path d="M79.5 59.5 Q74 54 67.5 51.5 L69 72 Q70 88 68.5 103.6 Q77 103.4 83.7 102 Q88.5 79 79.5 59.5 Z"/><path class="stripe a wide" d="M37.6 66.5 Q44.5 68.5 51.3 68.4 M 82.4 66.5 Q 75.5 68.5 68.7 68.4"/><path class="stripe b" d="M36.4 70.5 Q44 72.8 51.1 72.6 M 83.6 70.5 Q 76 72.8 68.9 72.6"/><path class="stripe c wide" d="M34.7 82 Q43 85 50.4 85 M 85.3 82 Q 77 85 69.6 85"/><path class="stripe a" d="M34.6 86.2 Q43 89.2 50.4 89.2 M 85.4 86.2 Q 77 89.2 69.6 89.2"/><path class="stripe b wide" d="M35.3 96.5 Q43 99.4 50.9 99.6 M 84.7 96.5 Q 77 99.4 69.1 99.6"/><path class="shade" d="M79.5 59.5 Q88.5 79 83.7 102 Q80.5 102.8 77 103.2 Q81.5 80 75.5 56 Z"/><path class="drawstring" d="M55.4 53.6 q-1.2 5.4 .4 9.6 M64.6 53.6 q1.2 5.4 -.4 9.6"/><circle class="string-end" cx="55.8" cy="63.8" r=".9"/><circle class="string-end" cx="64.2" cy="63.8" r=".9"/></g>')}
    <!-- Salty: hi-vis vest and a tool belt -->
    ${s("salty",`<g class="vest"><path d="M40.5 59.5 Q46 54 52.5 51.5 L51 72 Q50 88 51.5 103.6 Q43 103.4 36.3 102 Q31.5 79 40.5 59.5 Z"/><path d="M79.5 59.5 Q74 54 67.5 51.5 L69 72 Q70 88 68.5 103.6 Q77 103.4 83.7 102 Q88.5 79 79.5 59.5 Z"/><path class="vest-tape" d="M45.4 56.6 Q42 78 44 92 M74.6 56.6 Q78 78 76 92 M35.8 84.9 Q43 87 50.2 87.2 M84.2 84.9 Q77 87 69.8 87.2"/><rect class="name-patch" x="45.6" y="63.2" width="4.8" height="3.2" rx=".6"/><path class="name-line" d="M46.5 64.8 h3"/><path class="vest-edge" d="M52.5 51.5 L51 72 Q50 88 51.5 103.6 M67.5 51.5 L69 72 Q70 88 68.5 103.6"/><path class="shade" d="M79.5 59.5 Q88.5 79 83.7 102 Q80.5 102.8 77 103.2 Q81.5 80 75.5 56 Z"/></g><g class="toolbelt"><path class="belt" d="M34.9 92 Q60 99.5 85.1 92 L85 97.4 Q60 105 35.2 97.4 Z"/><path class="belt-stitch" d="M35.6 93.6 Q60 101 84.4 93.6"/><rect class="buckle" x="56.6" y="95.6" width="6.8" height="5.4" rx="1" fill="${a}"/><path class="pouch" d="M40 95.2 l8.5 1.7 l-.3 8 q-4.6 1 -8.4 -1.3 z"/><path class="hammer-grip" d="M76.5 96.5 V108"/><path class="hammer-head" d="M72 92.6 h8.6 v3.6 h-4 l-1.2 1.4 h-3.4 z"/></g>`)}
    <!-- Meemaw: a quilted housecoat with flowers on it, and her pearls -->
    ${s("meemaw",'<g class="housecoat"><path d="M40.5 59.5 Q46 54 52.5 51.5 L50.5 72 Q49.5 88 51 103.6 Q43 103.4 36.3 102 Q31.5 79 40.5 59.5 Z"/><path d="M79.5 59.5 Q74 54 67.5 51.5 L69.5 72 Q70.5 88 69 103.6 Q77 103.4 83.7 102 Q88.5 79 79.5 59.5 Z"/><path class="quilt" d="M36.5 74 L50 86 M34.6 86 L50.4 99 M37 98 L43.5 103.2 M49.8 76 L35.2 90 M50.4 89 L37.6 101.6 M83.5 74 L70 86 M85.4 86 L69.6 99 M83 98 L76.5 103.2 M70.2 76 L84.8 90 M69.6 89 L82.4 101.6"/><path class="trim" d="M50.5 72 Q49.5 88 51 103.6 M69.5 72 Q70.5 88 69 103.6 M36.3 102 Q43 103.4 51 103.6 M83.7 102 Q77 103.4 69 103.6"/><path class="lapel" d="M40.5 59.5 Q46 54 52.5 51.5 L50.8 72.5 Q48.6 68.4 46.6 68.6 Q45.4 64.6 43 65 Q42.4 61.4 40.5 59.5 Z M79.5 59.5 Q74 54 67.5 51.5 L69.2 72.5 Q71.4 68.4 73.4 68.6 Q74.6 64.6 77 65 Q77.6 61.4 79.5 59.5 Z"/><g class="flowers"><circle cx="40.5" cy="80" r="2.1"/><circle cx="45.5" cy="93.5" r="2.1"/><circle cx="79.5" cy="80" r="2.1"/><circle cx="81" cy="96" r="1.7"/></g><g class="flower-eyes"><circle cx="40.5" cy="80" r=".8"/><circle cx="45.5" cy="93.5" r=".8"/><circle cx="79.5" cy="80" r=".8"/><circle cx="81" cy="96" r=".65"/></g><g class="pocket"><path class="smokes" d="M72.6 86.6 l5.6 -.8 l.8 5.4 l-5.6 .8 z"/><path class="smokes-top" d="M72.6 86.6 l5.6 -.8 l.25 1.7 l-5.6 .8 z"/><path class="pocket-face" d="M71 90 Q75.5 91.4 80.6 89.6 L80 97.6 Q75.5 99.6 71.6 98 Z"/></g></g><g class="pearls"><circle cx="49.5" cy="54.6" r="1.35"/><circle cx="52.9" cy="56" r="1.35"/><circle cx="56.4" cy="56.9" r="1.35"/><circle cx="60" cy="57.2" r="1.35"/><circle cx="63.6" cy="56.9" r="1.35"/><circle cx="67.1" cy="56" r="1.35"/><circle cx="70.5" cy="54.6" r="1.35"/></g>')}
    <!-- Stack: a seam down the middle, a patch, and somebody looking out of the belly -->
    ${s("stack",'<path class="other-half" d="M60 50 q10 0 20 10 q10 16 4 42 q-12 3 -24 3 z"/><path class="seam" d="M60 51 V65 M60 87.5 V89"/><path class="stitches" d="M57.6 54 h4.8 M57.6 58 h4.8 M57.6 62 h4.8"/><g class="grip"><path d="M49.2 53.6 q-.4 -3.4 1.4 -3.6 q1.8 0 1.6 3.2 M52.4 52.8 q-.2 -3.4 1.6 -3.5 q1.8 .1 1.5 3.3 M66 52.8 q-.3 -3.2 1.5 -3.3 q1.8 .1 1.6 3.5 M69.2 53.2 q-.2 -3.2 1.6 -3.2 q1.8 .2 1.4 3.6"/></g><g class="patch" transform="translate(28.5 -3.5) rotate(14 45.5 70.2)"><path d="M40.5 67 l8.5 -1.6 l1.5 8 l-8.6 1.6 z"/><path class="stitches" d="M41.6 68.6 l-1.8 .4 M43.3 75.6 l.3 1.7 M48.6 66.6 l-.3 -1.7 M50.2 71.6 l1.8 -.4"/></g><g class="peek"><path class="peek-hole" d="M47.5 96.2 l2.2 -5 l3 1.6 l2.3 -3.6 l2.8 2.4 l2.4 -3 l2.6 3.2 l2.8 -2.6 l1.8 3.4 l3.2 -1.2 l1.9 4.8 q-12.5 6.6 -25 0 z"/><g class="peek-eyes"><ellipse cx="55.6" cy="94.2" rx="2.1" ry="1.9"/><ellipse cx="64.4" cy="94.2" rx="2.1" ry="1.9"/><circle class="peek-pupil" cx="55.9" cy="94.4" r=".8"/><circle class="peek-pupil" cx="64.7" cy="94.4" r=".8"/></g><path class="peek-nose" d="M58.6 97.4 q1.4 -1.8 2.8 0 q-1.4 1.2 -2.8 0 z"/><path class="peek-fingers" d="M47.8 95.4 q-1.6 -2.4 .2 -3 q1.6 0 1.4 2.6 M70.8 94.2 q-.4 -2.6 1.2 -2.8 q1.8 .4 .8 3.2"/></g>')}
    <!-- Eldritch: more eyes than a pebble should have -->
    ${s("eldritch",`<path class="void-crack" d="M41 76 l5 -3 l2 4 M78 74 l-4 3 l2 5 M48 97 l4 -4 M72 60 l3 3 l-1 4 M45 60 l3 4"/><g class="more-eyes">${M([44.5,68,5.6],[77,91.5,5],[43.5,91,4.2],[77,66.5,4],[52,100,3.2],[69,100.5,2.8],[39.5,80,3],[81,79,3.6],[51,57.5,2.8],[68.5,57,2.4])}</g>`)}

    <!-- the rune in its chest -->
    <circle class="core-glow" cx="60" cy="76" r="17" fill="url(#${l}-glow)"/>
    <circle class="socket" cx="60" cy="76" r="9.6"/>
    <path class="socket-lo" d="M50.8 78.6 A9.6 9.6 0 0 0 69.2 78.6"/><path class="socket-hi" d="M51.4 72 A9.6 9.6 0 0 1 68.6 72"/>
    <path class="glow-crack" d="M68.3 81 l4 2.6 l-.4 4 M52 70.5 l-3.5 -3"/>
    <!-- Eldritch: a clock face that runs backwards -->
    ${s("eldritch",'<g class="clock"><circle class="clock-rim" cx="60" cy="76" r="13.8"/><path class="clock-ticks" d="M60.0 65.1 L60.0 62.8 M65.5 66.6 L66.2 65.3 M69.4 70.5 L70.7 69.8 M70.9 76.0 L73.2 76.0 M69.4 81.5 L70.7 82.1 M65.5 85.4 L66.2 86.7 M60.0 86.9 L60.0 89.2 M54.6 85.4 L53.9 86.7 M50.6 81.5 L49.3 82.2 M49.1 76.0 L46.8 76.0 M50.6 70.5 L49.3 69.8 M54.5 66.6 L53.8 65.3"/><g class="clock-hand"><path d="M60 62.4 l1.9 4 h-3.8 z"/></g></g>')}
    <g class="rune-mark" transform="translate(52 68)" fill="none">
      ${y.map(c=>`<path class="only ${c} under" d="${e[c]}"/>`).join("")}
      ${y.map(c=>`<path class="only ${c}" d="${e[c]}"/>`).join("")}
    </g>

    <!-- fists: the outer group is the temperament's pose, the inner one floats -->
    <g class="arm left"><g class="fist left">
      ${s("crashout",'<g class="flame fi l"><path class="f-out" d="M14.5 66 q-4 -8 1.5 -13 q0 4.4 3 4.6 q-.6 -7 5 -10 q-1 5.6 3 8 q1.6 -2.4 1.2 -4.6 q5 5 2.6 12 z"/><path class="f-in" d="M18.5 61 q-1.6 -3.6 1 -6 q.4 2.4 2.2 2.6 q.2 -3.2 2.6 -4.6 q-.2 3.6 2.4 5.6 z"/></g>')}
      ${s("stack",'<path class="stick" d="M41 84 L24 68"/><path class="stick-hand" d="M38.6 80.4 q2 -2.6 4 -.6 q1.6 2.2 -.8 4.2 q-2.4 1.4 -3.8 -.6 q-.8 -1.6 .6 -3 z"/>')}
      ${s("meemaw",'<path class="bag-strap" d="M17.4 68 Q14 78 18.6 85.4 M28.6 68 Q32 78 27.4 85.4"/>')}
      ${s("bard",'<g class="lute"><path class="lute-neck" d="M27.5 79 L13.5 56"/><path class="lute-head" d="M13.5 56 l-2.4 -2"/><path class="lute-peg" d="M14.6 53.6 l2.2 -1.4 M10.8 56.4 l-2.2 1.4 M12 52.2 l1 -2.2"/><ellipse class="lute-body" cx="29" cy="82.5" rx="6.8" ry="8.6" transform="rotate(-31 29 82.5)"/><circle class="lute-hole" cx="28.4" cy="81.4" r="2.1"/><path class="lute-string" d="M30.6 86 L13.8 56.4 M32 85 L14.6 55.6"/><path class="gloss" d="M24.6 80 q-.6 -3 1.6 -5.2"/></g>')}
      <path class="st" d="M14 70 q-2 -9 7 -12 q9 -1 11 7 q1 9 -7 11 q-9 2 -11 -6 z" fill="${r}"/>
      <path d="M14 70 q-2 -9 7 -12 q9 -1 11 7 q1 9 -7 11 q-9 2 -11 -6 z" fill="${p}"/>
      <path d="M16.5 66 q1 -5.5 6 -6.5 q-2.5 3 -2.5 8 z" fill="#fff" opacity=".1"/>
      <path class="edge-hi" d="M16.6 61.4 q2.8 -3 7.4 -3.2"/>
      <path class="rim kick" d="M31.8 64 q1.6 6.4 -3.4 10.2" fill="none"/>
      <path d="M19 62 q4 -2 8 0 M17.5 67 q3 -1.4 6 -.4" class="crack"/>
      ${s("eldritch",M([23,68.5,5.2]))}
      ${s("narrator",'<g class="storybook" transform="translate(-1 5.5)"><path class="book-cover" d="M9.6 65 L9.6 80.2 Q17 78.4 23 80.6 Q29 78.4 36.4 80.2 L36.4 65 Z"/><path class="page" d="M23 64.6 Q17.5 62.6 11 64.2 L11 78.6 Q17.5 77 23 79 Z M23 64.6 Q28.5 62.6 35 64.2 L35 78.6 Q28.5 77 23 79 Z"/><path class="print" d="M13 67.4 q3.8 -.9 7.6 0 M13 70 q3.8 -.9 7.6 0 M13 72.6 q3.8 -.9 7.6 0 M13 75.2 q2.5 -.6 5 -.2 M25.4 67.4 q3.8 -.9 7.6 0 M25.4 70 q3.8 -.9 7.6 0 M25.4 72.6 q3.8 -.9 7.6 0"/><path class="ribbon" d="M22.2 79 v5.4 l1.3 -1.3 l1.3 1.3 v-5.2 z"/></g>')}
      ${s("stoner",'<g class="chips"><path class="bag" d="M15.4 72.2 l11.2 -2.2 l2.6 13.2 l-11.8 2.2 z"/><path class="crimp" d="M15.4 72.2 l11.2 -2.2 l.4 2 l-11.2 2.2 z"/><circle class="chip" cx="22" cy="79.6" r="2.7"/></g>')}
      ${s("meemaw",'<g class="handbag"><path class="bag" d="M14.6 84.4 Q23 82.4 31.4 84.4 L32.6 95 Q23 97.6 13.4 95 Z"/><path class="bag-flap" d="M14.6 84.4 Q23 82.4 31.4 84.4 L31 88.6 Q23 91.6 15 88.6 Z"/><circle class="bag-clasp" cx="23" cy="89.6" r="1.3"/></g>')}
      ${s("righteous",`<g class="shield" transform="translate(-2.5 5.5)"><path d="M11 58 L35 58 L35 70 Q34 80 23 85 Q12 80 11 70 Z" fill="${a}" stroke="#6b4d18" stroke-width="1.1" stroke-linejoin="round"/><path d="M14.2 61.2 L31.8 61.2 L31.8 70 Q31.2 77.2 23 81.2 Q14.8 77.2 14.2 70 Z" class="shield-face"/><path d="M23 64.5 V77 M18.5 69 L23 64.5 L27.5 69" class="shield-rune"/><path class="gloss-fill" d="M14.2 61.2 L21.5 61.2 L14.2 71.5 Z"/></g>`)}
    </g></g>
    <g class="arm right"><g class="fist right">
      ${s("crashout",'<g class="flame fi r"><path class="f-out" d="M105.5 66 q4 -8 -1.5 -13 q0 4.4 -3 4.6 q.6 -7 -5 -10 q1 5.6 -3 8 q-1.6 -2.4 -1.2 -4.6 q-5 5 -2.6 12 z"/><path class="f-in" d="M101.5 61 q1.6 -3.6 -1 -6 q-.4 2.4 -2.2 2.6 q-.2 -3.2 -2.6 -4.6 q.2 3.6 -2.4 5.6 z"/></g>')}
      ${s("righteous",`<g class="lance"><path d="M97 78 V24" stroke="#6f5a3c" stroke-width="2.2" stroke-linecap="round"/><path d="M96.5 76 V26" stroke="#a88c5e" stroke-width=".6" stroke-linecap="round"/><path class="pennant" d="M98 25 L113 29 L98 34 Z"/><path d="M97 24 l-2.4 -6 l2.4 -4.5 l2.4 4.5 z" fill="${a}"/></g>`)}
      ${s("narrator",'<g class="quill"><path class="vane" d="M109 38 Q100.5 45 100.6 57 Q107 52 109.6 44 Q110.3 40.5 109 38 Z"/><path class="shaft" d="M97.5 67.5 L109 38"/></g>')}
      ${s("meemaw",'<g class="yarn"><path class="needle" d="M92.6 49.6 l11.4 9.4 M105.8 49.4 l-10.6 10.6"/><circle class="needle-end" cx="92.6" cy="49.6" r="1"/><circle class="needle-end" cx="105.8" cy="49.4" r="1"/><circle class="ball" cx="99" cy="56" r="5.2"/><path class="wrap" d="M94.6 54 q4.4 -3.4 8.8 0 M94 57 q5 -3 10 .2 M96.4 51.8 q-1.4 4.4 1.2 8.8 M100.4 51 q2.4 4.6 .4 9.8"/></g>')}
      ${s("salty",'<g class="thermos" transform="translate(0 7.5)"><rect class="thermos-cup" x="95.3" y="38.6" width="7.4" height="5.6" rx="1.4"/><rect class="thermos-body" x="94.4" y="43.4" width="9.2" height="20" rx="2"/><path class="thermos-band" d="M94.4 48.5 h9.2 M94.4 58.5 h9.2"/><path class="gloss" d="M96.4 45.5 v16"/></g>')}
      <path class="st" d="M106 70 q2 -9 -7 -12 q-9 -1 -11 7 q-1 9 7 11 q9 2 11 -6 z" fill="${r}"/>
      <path d="M106 70 q2 -9 -7 -12 q-9 -1 -11 7 q-1 9 7 11 q9 2 11 -6 z" fill="${p}"/>
      <path class="edge-hi" d="M90.6 61.4 q2.8 -3 7.4 -3.4"/>
      ${s("stack",'<g class="mitten"><path d="M107.5 70.5 q2.4 -10.6 -8.2 -14.2 q-10.6 -1.2 -13 8.3 q-1.2 10.6 8.2 13 q10.6 2.4 13 -7.1 z"/><path class="stitches" d="M89 61 l3 2.4 M93.4 58.4 l2 3.2 M98.6 58 l.6 3.6 M88 74.5 l3.2 -1.8"/><path class="mitten-cuff" d="M88.6 75.6 q5.6 4.8 14.6 1.2"/></g>')}
      <path d="M101 62 q-4 -2 -8 0 M102.5 67 q-3 -1.4 -6 -.4" class="crack"/>
      ${s("eldritch",M([97,68.5,5.2]))}
      ${s("don",`<g class="ring"><path d="M89.6 69.4 q3.2 2 6.6 .5" stroke="${a}"/><circle cx="92.8" cy="70.6" r="1.4"/></g>`)}
      <path class="rim" d="M106 70 q2 -9 -7 -12" fill="none"/>
    </g></g>

    ${s("wicked",`<g class="orb"><circle cx="60" cy="94.5" r="10" fill="url(#${l}-glow)" opacity=".7"/><circle class="orb-ball" cx="60" cy="94.5" r="4.6"/><circle class="orb-core" cx="60" cy="94.5" r="2"/><path class="gloss" d="M57 93 q.6 -2.2 2.6 -2.6"/></g>`)}
    ${s("righteous",`<g class="gorget"><path d="M44.6 56.2 Q60 49.8 75.4 56.2 L74.2 59.4 Q60 54.4 45.8 59.4 Z" fill="${a}" stroke="#6b4d18" stroke-width=".7" stroke-linejoin="round"/><circle cx="60" cy="55.3" r="1.3" fill="#d2473f" stroke="#6b4d18" stroke-width=".4"/></g>`)}
    ${s("wicked",'<g class="clasp"><path d="M43.5 56.6 Q60 63.4 76.5 56.6"/><path class="gem" d="M60 56.4 l2.6 3 l-2.6 3 l-2.6 -3 z"/><path class="gem-hi" d="M60 56.4 l2.6 3 h-5.2 z"/></g>')}
    <!-- Bard: a ruff collar -->
    ${s("bard",'<g class="ruff"><ellipse cx="45.5" cy="52.5" rx="4.6" ry="3.3"/><ellipse cx="52.8" cy="53.8" rx="4.6" ry="3.5"/><ellipse cx="60" cy="54.3" rx="4.6" ry="3.6"/><ellipse cx="67.2" cy="53.8" rx="4.6" ry="3.5"/><ellipse cx="74.5" cy="52.5" rx="4.6" ry="3.3"/><path d="M43 51.5 q17 4.5 34 0" fill="none"/><path class="ruff-lo" d="M42 54.4 Q60 60.4 78 54.4"/></g>')}

    <!-- head -->
    <g class="look" transform="translate(0 3.5)"><g class="head">
      ${s("crashout",'<g class="flame crown"><path class="f-out" d="M44.5 27 q-6 -9 -.5 -17 q.4 5.6 4 6.6 q-2.4 -9.6 5 -15.6 q-1.4 7.6 3.6 10.6 q1 -6 5.4 -9.6 q-.6 6.6 4 10 q2 -3 1.4 -6.4 q8 7 4 16 q2.6 -1 3.4 -4 q3 5.4 -.8 9.4 z"/><path class="f-in" d="M50.5 23 q-3 -5 0 -9.6 q.6 3.4 3 4 q-.6 -5.6 3.6 -9 q-.4 5 3 7.4 q1.4 -3 3.6 -4.6 q-.4 4.4 2.6 6.6 q1.4 -1.6 1.2 -3.6 q4 4.4 1.6 9 z"/></g>')}
      ${s("cheeky",`<g class="ears"><path class="ear" d="M46 24 Q34 14.5 21.5 12.5 Q26.5 27 44 38.5 Z" fill="${r}"/><path d="M42.5 27.6 Q35 21 27.6 18.4 Q32 27.6 42.4 34.6 Z" class="ear-in"/><path class="ear" d="M74 24 Q86 14.5 98.5 12.5 Q93.5 27 76 38.5 Z" fill="${h}"/><path d="M77.5 27.6 Q85 21 92.4 18.4 Q88 27.6 77.6 34.6 Z" class="ear-in"/></g>`)}
      ${s("wicked",'<g class="horns"><path d="M49 22 Q38 18 38 4 Q45 13 56 18 Z"/><path d="M71 22 Q82 18 82 4 Q75 13 64 18 Z"/><path class="horn-tip" d="M38.5 9.5 Q38 7 38 4 Q40 7 42.3 9.6 Z"/><path class="horn-tip" d="M81.5 9.5 Q82 7 82 4 Q80 7 77.7 9.6 Z"/><path class="horn-ridge" d="M40.2 12.4 l3.4 -1.4 M42.8 15.8 l3.8 -1.8 M46.6 18.6 l3.2 -1.8 M79.8 12.4 l-3.4 -1.4 M77.2 15.8 l-3.8 -1.8 M73.4 18.6 l-3.2 -1.8"/></g>')}
      ${s("eldritch",`<g class="mantle"><path d="M44.5 30 Q34 9 51 3.6 Q60 .8 69 3.6 Q86 9 75.5 30 Z" fill="${h}"/><path class="gloss" d="M47 11 Q50 6 56 4.8"/><path class="mantle-vein" d="M50 6 q-5 6 -4 15 M70 6 q5 6 4 15 M60 2.5 v9"/></g>`)}
      ${s("stack",'<g class="goblin-ear"><path d="M47 25.5 Q37.5 21.6 28.6 23.4 Q31.4 25.4 32.2 26.6 L31 27.2 Q38 31.6 47 34.5 Z"/><path class="ear-in" d="M45 27.6 Q39 25.2 33.8 25.6 Q38.6 29.6 45 32 Z"/><circle class="ear-ring" cx="36.6" cy="30.6" r="1.5"/></g>')}
      ${s("meemaw",'<path class="cig" d="M76.5 29.5 L87 24.6"/><path class="cig-filter" d="M76.5 29.5 L79.6 28"/>')}
      ${s("sage",'<path class="beard" d="M48.4 38.5 Q60 43 71.6 38.5 Q71.6 45.6 67 49 Q62.6 52 60 59 Q57.4 52 53 49 Q48.4 45.6 48.4 38.5 Z"/><path class="beard-line" d="M55.4 45 q.4 3.4 2 5.8 M60 45.5 v8.5 M64.6 45 q-.4 3.4 -2 5.8"/>')}

      <path class="st" d="M42 40 q-2 -16 10 -21 q8 -3 16 0 q12 5 10 21 q-18 7 -36 0 z" fill="${r}"/>
      <path d="M42 40 q-2 -16 10 -21 q8 -3 16 0 q12 5 10 21 q-18 7 -36 0 z" fill="${p}"/>
      <path class="edge-hi" d="M49.6 20.4 q5.2 -2.6 10.4 -2.6 q5.2 0 10.4 2.6"/>
      <path class="rim under" d="M47 41.6 q13 4 26 0" fill="none"/>
      <path class="hat-shade" d="M43.4 27 Q60 22.5 76.6 27 L77.3 31 Q60 26 42.7 31 Z"/>
      <path d="M45 37 q-1 -12 8 -16 q-6 6 -5 17 z" fill="#fff" opacity=".14"/>
      <path d="M49 21.5 q5.5 -3.5 11 -3.5 q5.5 0 11 3.5 q-11 -2.5 -22 0 z" fill="#fff" opacity=".13"/>
      <path d="M42 40 q18 7 36 0 q.3 -2.5 .1 -5 q-18 6.5 -36.2 0 q-.2 2.5 .1 5 z" fill="#000" opacity=".16"/>
      <path d="M66 22 l-3 4 l2 3" class="crack"/>
      <path class="rim" d="M74 24 q5 6 4 16" fill="none"/>
      <g class="mosses"><path class="moss" d="M48 21.5 q2 -4 6 -3 q3 -3 6 0 q-1 3 -6 3 q-4 2 -6 0 z"/><path class="moss-hi" d="M51 19.6 q2 -1.6 4 -.6 M56 18.6 q1.5 -1 3 0"/></g>
      ${s("steady",'<g class="bloom"><circle cx="57.2" cy="18.4" r="1.1"/><circle class="bloom-eye" cx="57.2" cy="18.4" r=".45"/></g><g class="sprout"><path d="M66 20 q-.5 -6 2.5 -9.5" fill="none"/><path class="leaf" d="M68.5 10.5 q4.5 -4 8.5 -1 q-4 4 -8.5 1 z"/><path class="leaf" d="M67 14 q-4.5 -3 -7.5 0 q4 3 7.5 0 z"/></g>')}

      ${s("stack",'<g class="eyeholes"><ellipse cx="52" cy="33" rx="5.6" ry="4.2"/><ellipse cx="68" cy="33" rx="5.2" ry="3.8"/></g>')}
      ${s("meemaw",'<g class="cat-eyes"><path class="lens" d="M45.2 28.2 L56.8 30.6 Q57.2 36.6 52 36.9 Q47.4 36.7 47 32.2 Z M74.8 28.2 L63.2 30.6 Q62.8 36.6 68 36.9 Q72.6 36.7 73 32.2 Z"/></g>')}
      ${s("crashout",'<path class="rage-crease" d="M46.6 38.2 q3 1.6 6.2 1 M73.4 38.2 q-3 1.6 -6.2 1 M58.4 35 q1.6 1 3.2 0"/>')}
      <g class="eye-sockets"><ellipse cx="52" cy="33.2" rx="5.2" ry="3.3"/><ellipse cx="68" cy="33.2" rx="5.2" ry="3.3"/></g>
      <circle class="eye-glow" cx="52" cy="33.2" r="7.5" fill="url(#${l}-glow)"/>
      <circle class="eye-glow" cx="68" cy="33.2" r="7.5" fill="url(#${l}-glow)"/>
      <g class="eyes">
        <rect class="eye" x="48.5" y="31.5" width="7" height="3.4" rx="1.7"/>
        <rect class="eye" x="64.5" y="31.5" width="7" height="3.4" rx="1.7"/>
        <path class="eye only crashout" d="M49.7 27.4 A5.1 5.1 0 0 0 57.5 32.7 Z"/><path class="eye only crashout" d="M70.3 27.4 A5.1 5.1 0 0 1 62.5 32.7 Z"/>
        <g class="eye-glints"><rect x="49.9" y="32.4" width="1.9" height=".9" rx=".45"/><rect x="66.1" y="32.4" width="1.9" height=".9" rx=".45"/></g>
      </g>
      <!-- mini Golemite reactions: happy ^ ^ eyes and dizzy x x eyes -->
      <g class="eyes-happy" fill="none" stroke-width="2" stroke-linecap="round"><path d="M48.5 34.4 q3.5 -4 7 0"/><path d="M64.5 34.4 q3.5 -4 7 0"/></g>
      <g class="eyes-dizzy" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M49.5 31 l5 4.6 M54.5 31 l-5 4.6"/><path d="M65.5 31 l5 4.6 M70.5 31 l-5 4.6"/></g>
      <!-- one brow shape per temperament -->
      <g class="brows" fill="none">
        <g class="only steady"><path d="M48 28.2 h7.5"/><path d="M64.5 28.2 h7.5"/></g>
        <g class="only gruff"><path d="M47.2 27.4 l8.8 2.8"/><path d="M72.8 27.4 l-8.8 2.8"/></g>
        <g class="only cheeky"><path d="M48 29 l7.5 -1.4"/><path d="M64.5 26.4 q3.8 -2.6 7.5 0"/></g>
        <g class="only hype"><path d="M48 27.8 q3.8 -2.6 7.5 0"/><path d="M64.5 27.8 q3.8 -2.6 7.5 0"/></g>
        <g class="only sage"><path d="M47.5 26.6 l8 1.2"/><path d="M72.5 26.6 l-8 1.2"/></g>
        <g class="only righteous"><path d="M48 28.6 l7.5 -1.8"/><path d="M72 28.6 l-7.5 -1.8"/></g>
        <g class="only bard"><path d="M48 28 q3.8 -2 7.5 -.4"/><path d="M64.5 26 q3.8 -2.6 7.5 .6"/></g>
        <g class="only wicked"><path d="M47 25.8 l9.5 4.2"/><path d="M73 25.8 l-9.5 4.2"/></g>
        <g class="only eldritch"><path d="M48 28.6 l7.5 -1.6"/><path d="M72 28.6 l-7.5 -1.6"/></g>
        <g class="only stack"><path d="M48 28.4 h7.5"/><path d="M64.5 26.2 l7.5 1.8"/></g>
        <g class="only salty"><path d="M47 27 l9.2 2"/><path d="M73 27 l-9.2 2"/></g>
        <g class="only meemaw"><path d="M48 26.6 q3.8 -2.2 7.5 -.2"/><path d="M64.5 26.4 q3.8 -2 7.5 .2"/></g>
        <g class="only don"><path d="M48 28.2 l7.5 -.4"/><path d="M64.5 27.2 q3.8 -1.8 7.5 .6"/></g>
        <g class="only narrator"><path d="M48 28.4 h7.5"/><path d="M63.8 25.4 q4 -2.6 8 .5"/></g>
        <g class="only crashout"><path class="scowl" d="M45.2 24.3 L58.3 30.4 L57.8 32.9 Z"/><path class="scowl" d="M74.8 24.3 L61.7 30.4 L62.2 32.9 Z"/></g>
        <g class="only stoner"><path d="M48 28.4 q3.8 -2.2 7.5 -.2"/><path d="M64.5 28.2 q3.8 -2 7.5 .2"/></g>
      </g>
      <!-- and a mouth, carved until it speaks -->
      <g class="mouth" fill="none">
        <path class="only steady" d="M57 38.2 q3 1.5 6 0"/>
        <path class="only gruff" d="M56 39.4 q4 -2 8 0"/>
        <g class="only cheeky"><path class="fill" d="M52.5 37 L67.5 37 Q66.5 40.8 60 40.8 Q53.5 40.8 52.5 37 Z"/><path class="teeth" d="M54.3 37 l1.4 2 l1.4 -2 M58.2 37 l1.4 2 l1.4 -2 M64 37 l1.1 1.7 l1.1 -1.7"/></g>
        <path class="only hype fill" d="M55.5 37 L64.5 37 Q63.8 40.8 60 40.8 Q56.2 40.8 55.5 37 Z"/>
        <path class="only sage" d="M58.2 41 h3.6"/>
        <path class="only righteous" d="M56.5 38.6 q3.5 1 7 -.3"/>
        <path class="only bard" d="M56 37.8 q3.5 2.8 8 -.6"/>
        <path class="only wicked" d="M55.5 38 q5.5 2.8 10 -1.8"/>
        <path class="only eldritch" d="M57.5 38.6 h5"/>
        <path class="only stack" d="M55.5 38.6 q1.5 -1.5 3 0 q1.5 1.5 3 0 q1.5 -1.5 3 0"/>
        <path class="only salty" d="M55.5 39.2 q3 -1.6 8.5 -.6"/>
        <path class="only don" d="M56.5 39.6 q3.5 1.3 7 -.2"/>
        <path class="only narrator" d="M57.8 38.8 q2.2 -1 4.4 0"/>
        <g class="only crashout"><path class="snarl" d="M51.4 37.6 l-1.8 2 M68.6 37.6 l1.8 2"/><path class="grit" d="M51.9 39 Q52 37 54.6 37.2 Q60 36.4 65.4 37.2 Q68 37 68.1 39 Q68.3 41.5 65.8 41.6 Q60 42.3 54.2 41.6 Q51.7 41.5 51.9 39 Z"/><path class="grit-line" d="M54.7 37.3 v4.3 M57.4 37 v4.9 M60 36.9 v5.1 M62.6 37 v4.9 M65.3 37.3 v4.3 M52 39.4 q8 .9 16 0"/></g>
        <path class="only stoner fill" d="M54.6 37.6 Q60 39.2 65.4 37.6 Q64.4 41.4 60 41.4 Q55.6 41.4 54.6 37.6 Z"/>
        <path class="only meemaw lips" d="M55.4 37.6 q2.3 -1.1 4.6 -.1 q2.3 -1 4.6 .1 q-4.6 4.8 -9.2 0 z"/>
      </g>
      ${s("don",'<path class="tache" d="M54.2 37.2 q2.9 -1.8 5.8 -.2 q2.9 -1.6 5.8 .2 q-2.9 1.1 -5.8 .2 q-2.9 .9 -5.8 -.2 z"/><g class="cigar"><path class="smoke" d="M73.8 39.4 q2.4 -2.6 .6 -5.4 q-1.8 -2.8 .8 -5.6"/><path class="leaf" d="M64 39.6 L72.6 41.5"/><path class="band" d="M66.6 40.2 l1.4 .3"/><circle class="ember" cx="73" cy="41.6" r="1.2"/></g>')}
      ${s("narrator",`<g class="hair"><path d="M43.4 29 Q42.6 24.5 45.6 21.4 Q45.4 25.4 46.4 28.6 Z M76.6 29 Q77.4 24.5 74.4 21.4 Q74.6 25.4 73.6 28.6 Z"/><path d="M46.5 21.6 Q52 15.4 60.5 15.7 Q69.5 15.5 73.8 22 Q66 18.4 58 19.3 Q51.5 19.8 46.5 21.6 Z"/><path class="parting" d="M56 16.6 q-2.2 1.6 -3.4 3.6"/></g><g class="monocle"><circle class="glass" cx="68" cy="33.2" r="5.5"/><circle cx="68" cy="33.2" r="5.5" fill="none" stroke="${a}" stroke-width="1.1"/><path class="glint" d="M64.9 31 l1.8 -1.6"/><path class="monocle-chain" d="M72.8 36.2 Q77.5 43 74.8 50"/></g>`)}
      ${s("stoner",'<g class="lids"><path d="M47.5 30.6 h9 v2.5 q-4.5 -1.3 -9 0 z M63.5 30.6 h9 v2.5 q-4.5 -1.3 -9 0 z"/><path class="lid-line" d="M47.5 33.1 q4.5 -1.3 9 0 M63.5 33.1 q4.5 -1.3 9 0"/><path class="eye-bag" d="M48.8 36.4 q3.2 1.2 6.4 0 M64.8 36.4 q3.2 1.2 6.4 0"/></g><g class="joint"><path class="smoke" d="M46.2 40.8 q-2.6 -2.4 -1 -5.4 q1.8 -3 -.8 -5.8"/><path class="paper" d="M55.4 39.8 L47.8 42.5"/><circle class="ember" cx="47.3" cy="42.7" r=".95"/></g>')}
      ${s("crashout",'<g class="lava under"><path d="M60 24 l-1.2 -2.4 l1.4 -2.2 M52.2 19.6 l1.2 2 M43.4 33.6 l1.2 2.6 l-.6 2 M76.6 33.6 l-1.2 2.6 l.6 2 M48 42 l2 -1 M72 42 l-2 -1"/></g><g class="lava"><path d="M60 24 l-1.2 -2.4 l1.4 -2.2 M52.2 19.6 l1.2 2 M43.4 33.6 l1.2 2.6 l-.6 2 M76.6 33.6 l-1.2 2.6 l.6 2 M48 42 l2 -1 M72 42 l-2 -1"/></g><g class="embers"><circle class="ember e0" cx="31" cy="34" r="0.9"/><circle class="ember e1" cx="91" cy="36" r="0.8"/><circle class="ember e2" cx="26" cy="24" r="0.6"/><circle class="ember e3" cx="96" cy="12" r="0.7"/><circle class="ember e0" cx="70" cy="2" r="0.7"/><circle class="ember e1" cx="49" cy="0" r="0.6"/><circle class="ember e2" cx="101" cy="30" r="0.6"/><circle class="ember e3" cx="20" cy="44" r="0.7"/></g><path class="vein" d="M67.2 19 l1.8 1.8 l-1 1.6 M69 20.8 l2 -.4"/><g class="anger-mark"><path d="M80.5 13.4 q2.4 .4 2.6 -2.2 M85.9 11.2 q-.4 2.4 2.2 2.6 M88.1 16.6 q-2.4 -.4 -2.6 2.2 M82.7 18.8 q.4 -2.4 -2.2 -2.6"/></g>')}
      ${s("gruff",'<path class="scar" d="M69.5 25.5 l-1.5 4.5 M68.8 36 l-1.3 3.6"/>')}
      ${s("hype",'<g class="blush"><ellipse cx="47.2" cy="37.2" rx="2" ry="1.1"/><ellipse cx="72.8" cy="37.2" rx="2" ry="1.1"/></g>')}
      ${s("sage",'<g class="specs" fill="none"><circle class="glass" cx="52" cy="33.2" r="5.2"/><circle class="glass" cx="68" cy="33.2" r="5.2"/><path d="M57.2 32.6 q2.8 -1.6 5.6 0"/><path class="glint" d="M48.8 31 l1.8 -1.6 M64.8 31 l1.8 -1.6"/></g><path class="tache" d="M60 37.4 Q56.4 35.8 52.6 39.8 Q57 40.8 60 38.8 Q63 40.8 67.4 39.8 Q63.6 35.8 60 37.4 Z"/><g class="crown-crystals"><path class="crystal" d="M60 6.5 l3.6 6.5 l-3.6 6 l-3.6 -6 z"/><path class="facet-lo" d="M60 6.5 l3.6 6.5 l-3.6 6 z"/><path class="crystal" d="M51.5 13 l2.4 4 l-2.4 3.6 l-2.4 -3.6 z"/><path class="facet-lo" d="M51.5 13 l2.4 4 l-2.4 3.6 z"/><path class="crystal" d="M68.5 13 l2.4 4 l-2.4 3.6 l-2.4 -3.6 z"/><path class="facet-lo" d="M68.5 13 l2.4 4 l-2.4 3.6 z"/></g>')}

      ${s("salty",'<g class="stubble"><circle cx="50.5" cy="39.6" r=".55"/><circle cx="53" cy="41" r=".55"/><circle cx="56" cy="41.8" r=".55"/><circle cx="64" cy="41.8" r=".55"/><circle cx="67" cy="41" r=".55"/><circle cx="69.5" cy="39.6" r=".55"/><circle cx="60" cy="42.1" r=".55"/><circle cx="48.6" cy="37.6" r=".55"/><circle cx="71.4" cy="37.6" r=".55"/></g><path class="toothpick" d="M63.4 38.6 l8.2 2.6"/>')}
      ${s("meemaw",'<g class="blush"><ellipse cx="46.8" cy="38.6" rx="2.4" ry="1.3"/><ellipse cx="73.2" cy="38.6" rx="2.4" ry="1.3"/></g><path class="wrinkles" d="M53.4 39.6 q-1.3 1.6 -.5 3.2 M66.6 39.6 q1.3 1.6 .5 3.2 M56.5 21.6 q3.5 -1 7 0 M57.5 24 q2.5 -.7 5 0"/><circle class="mole" cx="67.8" cy="41.2" r=".7"/><g class="cat-eyes"><path class="frame" d="M42.2 25.6 Q44.6 28.6 47.2 29 L56.8 30.6 Q57.2 36.6 52 36.9 Q47.4 36.7 47 32.2 Q46.6 29.6 42.2 25.6 Z M77.8 25.6 Q75.4 28.6 72.8 29 L63.2 30.6 Q62.8 36.6 68 36.9 Q72.6 36.7 73 32.2 Q73.4 29.6 77.8 25.6 Z M56.9 31.8 q3.1 -1.5 6.2 0"/><path class="glint" d="M48.6 30.8 l2.2 .4 M69.2 31.2 l2.2 -.4"/><circle class="gem" cx="44.6" cy="27.7" r=".75"/><circle class="gem" cx="75.4" cy="27.7" r=".75"/><path class="chain" d="M46 31 Q40 39 45 46.5 M74 31 Q80 39 75 46.5"/></g>')}
      ${s("eldritch",`<g class="more-eyes">${M([50,24,3.4],[70,24,3.4],[46.4,37.4,2.6],[73.6,37.4,2.6],[53.5,9.5,3.4],[66.5,8.5,3.8],[60,14,2.6],[45.5,16,2.2],[74.5,16,2.2])}<rect class="eye more third" x="58.6" y="20.6" width="2.8" height="6" rx="1.4"/></g><g class="feelers"><path class="f1" d="M51.5 37 Q48 44 50.5 49.5 Q52 52.5 49.6 54"/><path class="f2" d="M55.8 38.4 Q54.6 47 56.8 52.5 Q57.6 55.6 55.2 57"/><path class="f3" d="M60 38.8 Q60.6 46 59.6 51 Q59.2 54 61.4 55"/><path class="f2" d="M64.2 38.4 Q65.4 47 63.2 52.5 Q62.4 55.6 64.8 57"/><path class="f1" d="M68.5 37 Q72 44 69.5 49.5 Q68 52.5 70.4 54"/></g>`)}
      ${s("stack",'<path class="seam" d="M60 18.2 V27"/><path class="stitches" d="M57.8 20.4 h4.4 M57.8 23.6 h4.4"/><path class="tape" d="M68.6 19.2 l6.6 3.4 l-1.5 3 l-6.6 -3.4 z"/><g class="fake-moss"><path d="M46 21.5 q1 -4.5 5.5 -4 q3 -2.5 6 .5 q-1.5 3 -6 3 q-3 1.8 -5.5 .5 z"/><path class="pin" d="M51.5 16.8 v3.6"/><circle class="pin-head" cx="51.5" cy="16.5" r="1"/></g><path class="chin-strap" d="M44.5 39.5 Q43 45 46.5 48.5 M75.5 39.5 Q77 45 73.5 48.5"/>')}

      ${s("gruff",'<path class="chin-cord" d="M45.2 24.5 Q43.8 34 46.8 41.6 M74.8 24.5 Q76.2 34 73.2 41.6"/>')}
      ${s("salty",'<path class="pencil" d="M74.5 30 L82.5 26.8"/><path class="pencil-tip" d="M82.5 26.8 l1.7 -.7"/>')}
      <!-- hats -->
      ${s("don",'<g class="fedora" transform="rotate(-5 60 21)"><ellipse class="fed-brim" cx="60" cy="22" rx="23.5" ry="3.9"/><path class="shade" d="M36.5 22 A23.5 3.9 0 0 0 83.5 22 Q60 24.8 36.5 22 Z"/><path class="fed-crown" d="M47.5 21.6 Q46.5 9.5 53.5 8.4 Q60 11 66.5 8.4 Q73.5 9.5 72.5 21.6 Q60 24.4 47.5 21.6 Z"/><path class="fed-dent" d="M53.5 8.4 Q60 11 66.5 8.4 Q61.5 13.5 60 18.5 Q58.5 13.5 53.5 8.4 Z"/><path class="shade" d="M66.5 8.4 Q73.5 9.5 72.5 21.6 Q69 22.5 65.5 23 Q67 15 63.5 12 Z"/><path class="fed-band" d="M47.3 18.4 Q60 21.7 72.7 18.4 L72.5 21.6 Q60 24.4 47.5 21.6 Z"/><path class="gloss" d="M49.6 17.4 Q50 11.8 53.8 10.4"/></g>')}
      ${s("stoner",'<g class="beanie"><path class="beanie-top" d="M43.4 27.5 Q41 10 58 9.4 Q69 9 74 13.5 Q80.5 15 81.8 22.5 Q78.8 21 76.8 23 Q77 25.6 76.6 27.5 Q60 22.6 43.4 27.5 Z"/><path class="rib" d="M50 12.5 Q47.5 18 47.8 25.4 M57 10 Q55.5 16 56 23.4 M64 10 Q64.5 16 64.4 23.4 M70.5 12 Q72.5 17 72.6 25.4"/><path class="shade" d="M69.5 11 Q80.5 14.5 81.8 22.5 Q78.8 21 76.8 23 Q77 25.6 76.6 27.5 Q73 26.2 69.5 25.3 Q73.5 18 69.5 11 Z"/><path class="beanie-cuff" d="M43 27.8 Q60 22.4 77 27.8 L77.4 31.6 Q60 26.4 42.6 31.6 Z"/><path class="gloss" d="M46 22 Q46.5 15 52.5 12.2"/></g>')}
      ${s("salty",'<g class="hardhat"><path class="hh-brim" d="M39.5 23.2 Q60 18.4 80.5 23.2 Q82 25.8 79.5 26.4 Q60 21.8 40.5 26.4 Q38 25.8 39.5 23.2 Z"/><path class="hh-dome" d="M44.6 23.4 Q44 7 60 7 Q76 7 75.4 23.4 Q60 20 44.6 23.4 Z"/><path class="hh-ridge" d="M57.2 7.4 Q60 6.2 62.8 7.4 L63.2 21.2 Q60 20.7 56.8 21.2 Z"/><path class="shade" d="M60 7 Q76 7 75.4 23.4 Q71.6 22.5 67.6 21.9 Q70 12 63 7.2 Z"/><path class="shade" d="M39.5 24.6 Q60 20 80.5 24.6 Q81.2 25.9 79.5 26.4 Q60 21.8 40.5 26.4 Q38.8 25.9 39.5 24.6 Z"/><path class="hh-shine" d="M48.6 19.5 Q48.6 12 54 9.6"/></g>')}
      ${s("meemaw",'<g class="hairdo"><path class="hair" d="M43.4 31 Q39.4 30.4 40 26.4 Q37.4 23.6 40.2 20.6 Q39.4 16.6 43.4 15.4 Q44.6 11.4 49 11.8 Q51.6 8.4 55.6 10 Q60 7.4 64.4 10 Q68.4 8.4 71 11.8 Q75.4 11.4 76.6 15.4 Q80.6 16.6 79.8 20.6 Q82.6 23.6 80 26.4 Q80.6 30.4 76.6 31 Q76.6 24 71 22.4 Q60 19.6 49 22.4 Q43.4 24 43.4 31 Z"/><path class="curl" d="M43 26 q1.8 -2 3.6 0 M42.6 21 q2 -1.6 3.8 .2 M73.4 26 q1.8 -2 3.6 0 M73.6 21.2 q1.8 -1.8 3.8 -.2 M48 15.5 q2 -1.5 4 0 M68 15.5 q2 -1.5 4 0"/><g class="curlers"><g transform="rotate(-24 49 12.6)"><rect x="45" y="10" width="8" height="5.2" rx="2.6"/><path d="M46.4 12.6 h5.2"/></g><g><rect x="56" y="6.8" width="8" height="5.2" rx="2.6"/><path d="M57.4 9.4 h5.2"/></g><g transform="rotate(24 71 12.6)"><rect x="67" y="10" width="8" height="5.2" rx="2.6"/><path d="M68.4 12.6 h5.2"/></g></g><path class="hairnet" d="M40.6 24 Q60 -2 79.4 24 M45 27 Q60 6 75 27 M52 9.5 L48.5 23 M60 7 V20.5 M68 9.5 L71.5 23 M41.5 18.5 Q60 12 78.5 18.5"/></g>')}
      ${s("gruff",`<g class="hat" transform="translate(0 -1.6)"><ellipse cx="60" cy="22.5" rx="27" ry="4.4" class="hat-brim"/><path class="hat-edge" d="M34.5 21.2 Q60 17 85.5 21.2"/><path d="M47 22 Q48 9.5 54.5 8 Q60 11 65.5 8 Q72 9.5 73 22 Q60 25 47 22 Z" class="hat-crown"/><path d="M54.5 8 Q60 11 65.5 8 Q61 14 60 20 Q59 14 54.5 8 Z" class="hat-dent"/><path class="shade" d="M33 22.5 A27 4.4 0 0 0 87 22.5 Q60 25.4 33 22.5 Z"/><path class="shade" d="M65.5 8 Q72 9.5 73 22 Q69 23.2 65 23.6 Q66.5 15 62.8 12 Z"/><path class="gloss" d="M49.6 18.6 Q50.4 11.8 54.4 10.2"/><path d="M47.2 19.5 Q60 22.7 72.8 19.5 L73 22 Q60 25 47 22 Z" class="hat-band"/><path class="hat-cord" d="M47.1 22.3 Q60 25.4 72.9 22.3"/><circle cx="60" cy="21.7" r="2" fill="${a}"/></g>`)}
      ${s("cheeky",'<g class="shroom"><path d="M65.5 20 q-.5 -4.5 1.2 -7 l3.2 .4 q-.8 3.5 0 7 z" class="shroom-stem"/><path d="M60.5 14 Q63 5.5 70 7 Q77 8.8 76.5 16 Q68.5 16.5 60.5 14 Z" class="shroom-cap"/><circle cx="66.5" cy="10.8" r="1.2" class="shroom-dot"/><circle cx="72.2" cy="12.3" r=".9" class="shroom-dot"/><circle cx="69.8" cy="9" r=".7" class="shroom-dot"/><path class="shroom-gills" d="M60.5 14 Q68.5 16.5 76.5 16 Q68.5 18.6 60.5 14 Z"/><path class="gloss" d="M62.8 11.8 Q64.6 8.4 68.2 8"/></g>')}
      ${s("hype",'<g class="headband"><path class="tail" d="M75.5 22.5 q7 -3.6 11.5 .2 q-5.4 .6 -9.5 4.3 z"/><path class="tail" d="M76 25 q5.6 1.8 7 6.6 q-4 -2.8 -8 -3.4 z"/><path d="M44.6 26 Q60 20.3 75.4 26 L76.2 22.6 Q60 16.5 43.8 22.6 Z"/><path class="gloss" d="M46.4 23.3 Q60 18.3 73.6 23.3"/><circle class="knot" cx="76" cy="24.3" r="1.9"/></g>')}
      ${s("righteous",`<g class="helm"><ellipse cx="60" cy="22" rx="23.5" ry="3.8" fill="${a}" stroke="#6b4d18" stroke-width=".8"/><path d="M47 21 Q47.5 8.5 60 8.5 Q72.5 8.5 73 21 Q60 24 47 21 Z" fill="${a}" stroke="#6b4d18" stroke-width=".8"/><path d="M50.5 18.5 Q51.5 12.5 57.5 11" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".55"/><path class="shade" d="M36.5 22 A23.5 3.8 0 0 0 83.5 22 Q60 24.6 36.5 22 Z"/><path class="shade" d="M60 8.5 Q72.5 8.5 73 21 Q69.6 21.9 66 22.3 Q68.5 13.5 60 8.5 Z"/><path class="plume" d="M60 9 Q62 1 71 2 Q78 3.5 80 10 Q74.5 6.5 69.5 8.2 Q65 9.8 62 9.8 Z"/><path class="plume-hi" d="M62.4 8 Q65 3.8 71.4 3.8"/></g>`)}
      ${s("bard",`<g class="cap"><path d="M44 24.5 Q39 11.5 54 10 Q70 8 76 17.5 Q78 22 76 24.5 Q60 19.5 44 24.5 Z" class="cap-top"/><path d="M43.6 24.8 Q60 19.5 76.4 24.8 L76.8 27.3 Q60 22 43.2 27.3 Z" class="cap-band"/><path class="shade" d="M69.5 12 Q76.5 17 76 24.5 Q72 23 68 22.2 Q72 17.5 69.5 12 Z"/><path class="gloss" d="M46.4 19.5 Q46.6 13.6 53.6 12"/><g class="feather"><path d="M71 17.5 Q76 2 92 -1 Q89.5 12 74 20 Z"/><path d="M72.5 18.8 Q80 8.5 90.5 1" fill="none"/><path class="barbs" d="M76.6 13.6 l-2.6 -2.2 M79.8 10 l-2.8 -2.4 M83.4 6.6 l-2.4 -2.4 M77.2 13.2 l3.8 1 M80.6 9.6 l4 .6 M84.2 6.2 l3.4 .2"/></g><circle cx="72.8" cy="22.6" r="1.7" fill="${a}" stroke="#6b4d18" stroke-width=".4"/></g>`)}
    </g></g>
  </g>
  <g class="zz"><text x="84" y="22">z</text><text x="92" y="13" font-size="8">z</text></g>
</svg>`}function x(t,o=document){for(let l of o.querySelectorAll(".golem:not([data-fixed])"))l.dataset.t=t}window.Golem={golemSvg:f,runeSvg:q,dressGolems:x,RUNE_PATHS:e};})();
