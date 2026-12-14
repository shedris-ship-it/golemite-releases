(()=>{var o={steady:"M8 2 L12 6.5 L4 14 M8 2 L4 6.5 L12 14",gruff:"M5.5 2 V14 M5.5 4.8 L10.8 8 L5.5 11.2",cheeky:"M10.8 3.2 L5.4 8 L10.8 12.8",hype:"M10.6 2.4 L5.4 6 L10.6 10 L5.4 13.6",sage:"M5.5 2 V14 M5.5 2.4 L10.8 6 M5.5 6.6 L10.8 10.2",righteous:"M8 2 V14 M3.4 6.6 L8 2 L12.6 6.6",bard:"M5.5 2 V14 M5.5 2 L10.6 5 L5.5 8 L10.6 11 L5.5 14",wicked:"M4 3 V13 L12 3 V13 Z"},m=Object.keys(o);function h(a){return`<svg class="rune-glyph" viewBox="0 0 16 16" aria-hidden="true"><path d="${o[a]}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`}var u=0;function g(a,e){var i,n;let l=`g${u++}`,M=(i=document.documentElement.dataset.temperament)!=null?i:"steady",d=(n=e!=null?e:document.documentElement.dataset.stone)!=null?n:"",y=`${d?` data-stone="${d}"`:""}${e!==void 0?" data-fixed-stone":""}`,t=`url(#${l}-stone)`,p=`url(#${l}-stone2)`,c=`url(#${l}-brass)`,s=(r,q)=>`<g class="only ${r}">${q}</g>`;return`
<svg class="golem" ${a?`data-t="${a}" data-fixed`:`data-t="${M}"`}${y} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Golemite">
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
    <linearGradient id="${l}-brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#d9a93c"/><stop offset="1" stop-color="#8a6420"/>
    </linearGradient>
  </defs>

  <circle class="aura" cx="60" cy="64" r="56" fill="url(#${l}-aura)"/>
  <ellipse class="ground" cx="60" cy="110" rx="27" ry="3.6" fill="#000" opacity=".5"/>

  <!-- Wicked: a high-collared cape, behind everything -->
  ${s("wicked",'<path class="cape" d="M27 107 Q22 82 28 62 L22 34 L44 52 L76 52 L98 34 L92 62 Q98 82 93 107 Q60 113 27 107 Z"/><path class="cape-collar" d="M28 62 L22 34 L44 52 L40 60 Z M92 62 L98 34 L76 52 L80 60 Z"/><path class="cape-lining" d="M27 107 Q22 82 28 62 L22 34 L44 52 M93 107 Q98 82 92 62 L98 34 L76 52" fill="none"/>')}

  <g class="pebbles">
    <path class="pebble p1" d="M15 44 l5.5 -3.5 l4.5 3 l-2 5.5 l-6.5 .5 z" fill="${p}"/>
    <path class="pebble p2" d="M98 35 l4.5 -2.2 l3.2 3.2 l-2.2 4.2 l-4.5 0 z" fill="${p}"/>
    <path class="pebble p3" d="M104 74 l3.2 -2 l3 2.2 l-1.2 3.2 l-4 0 z" fill="${p}"/>
  </g>
  <!-- Sage: shards of crystal float where the pebbles were -->
  ${s("sage",'<g class="crystals"><path class="pebble p1 crystal" d="M19 37 l3.6 7 l-3.6 7 l-3.6 -7 z"/><path class="pebble p2 crystal" d="M102 29 l2.8 5.5 l-2.8 5.5 l-2.8 -5.5 z"/><path class="pebble p3 crystal" d="M107 71 l2.2 4.4 l-2.2 4.4 l-2.2 -4.4 z"/></g>')}
  <!-- Hype: sparks of joy -->
  ${s("hype",'<g class="sparkles"><path class="pebble p1" d="M17 26 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 z"/><path class="pebble p2" d="M103 22 l1.1 3 l3 1.1 l-3 1.1 l-1.1 3 l-1.1 -3 l-3 -1.1 l3 -1.1 z"/><path class="pebble p3" d="M108 80 l.9 2.4 l2.4 .9 l-2.4 .9 l-.9 2.4 l-.9 -2.4 l-2.4 -.9 l2.4 -.9 z"/></g>')}
  <!-- Bard: a note or two in the air -->
  ${s("bard",'<g class="notes"><g class="pebble p1"><path d="M17 45 v-9.5 l6.5 -1.8 v9.5" fill="none"/><ellipse cx="15" cy="45" rx="2.2" ry="1.7"/><ellipse cx="21.5" cy="43.2" rx="2.2" ry="1.7"/></g><g class="pebble p3"><path d="M108 78 v-8.5 l3.6 1.8" fill="none"/><ellipse cx="106.1" cy="78" rx="2" ry="1.6"/></g></g>')}

  <g class="body">
    <!-- torso -->
    <path d="M36 102 q-6 -26 4 -42 q10 -10 20 -10 q10 0 20 10 q10 16 4 42 q-24 6 -48 0 z" fill="${t}"/>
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
    <!-- moss on the shoulder -->
    <g class="mosses"><path class="moss" d="M70 54 q3 -4 7 -2 q3 -2 5 2 q2 2 2.5 5 q-3 0 -5 -2.5 q-3 1 -5 -1 q-3 1 -4.5 -1.5 z"/><path class="moss-hi" d="M73 53 q2 -2 4 -1 M79 55.5 q1.5 .5 2 2"/></g>

    <!-- the rune in its chest -->
    <circle class="core-glow" cx="60" cy="76" r="17" fill="url(#${l}-glow)"/>
    <circle class="socket" cx="60" cy="76" r="9.6"/>
    <path class="glow-crack" d="M68.3 81 l4 2.6 l-.4 4 M52 70.5 l-3.5 -3"/>
    <g class="rune-mark" transform="translate(52 68)" fill="none">
      ${m.map(r=>`<path class="only ${r}" d="${o[r]}"/>`).join("")}
    </g>

    <!-- fists: the outer group is the temperament's pose, the inner one floats -->
    <g class="arm left"><g class="fist left">
      <path d="M14 70 q-2 -9 7 -12 q9 -1 11 7 q1 9 -7 11 q-9 2 -11 -6 z" fill="${t}"/>
      <path d="M16.5 66 q1 -5.5 6 -6.5 q-2.5 3 -2.5 8 z" fill="#fff" opacity=".13"/>
      <path d="M19 62 q4 -2 8 0 M17.5 67 q3 -1.4 6 -.4" class="crack"/>
      ${s("righteous",`<g class="shield"><path d="M11 58 L35 58 L35 70 Q34 80 23 85 Q12 80 11 70 Z" fill="${c}" stroke="#6b4d18" stroke-width="1.1" stroke-linejoin="round"/><path d="M14.2 61.2 L31.8 61.2 L31.8 70 Q31.2 77.2 23 81.2 Q14.8 77.2 14.2 70 Z" class="shield-face"/><path d="M23 64.5 V77 M18.5 69 L23 64.5 L27.5 69" class="shield-rune"/></g>`)}
    </g></g>
    <g class="arm right"><g class="fist right">
      ${s("righteous",`<g class="lance"><path d="M97 78 V24" stroke="#6f5a3c" stroke-width="2.2" stroke-linecap="round"/><path class="pennant" d="M98 25 L113 29 L98 34 Z"/><path d="M97 24 l-2.4 -6 l2.4 -4.5 l2.4 4.5 z" fill="${c}"/></g>`)}
      <path d="M106 70 q2 -9 -7 -12 q-9 -1 -11 7 q-1 9 7 11 q9 2 11 -6 z" fill="${t}"/>
      <path d="M101 62 q-4 -2 -8 0 M102.5 67 q-3 -1.4 -6 -.4" class="crack"/>
      <path class="rim" d="M106 70 q2 -9 -7 -12" fill="none"/>
    </g></g>

    <!-- Bard: a ruff collar -->
    ${s("bard",'<g class="ruff"><ellipse cx="45.5" cy="52.5" rx="4.6" ry="3.3"/><ellipse cx="52.8" cy="53.8" rx="4.6" ry="3.5"/><ellipse cx="60" cy="54.3" rx="4.6" ry="3.6"/><ellipse cx="67.2" cy="53.8" rx="4.6" ry="3.5"/><ellipse cx="74.5" cy="52.5" rx="4.6" ry="3.3"/><path d="M43 51.5 q17 4.5 34 0" fill="none"/></g>')}

    <!-- head -->
    <g class="look" transform="translate(0 3.5)"><g class="head">
      ${s("cheeky",`<g class="ears"><path d="M45 26 L22 13 L43.5 38 Z" fill="${t}"/><path d="M42.5 28.5 L29 20 L42 34.5 Z" class="ear-in"/><path d="M75 26 L98 13 L76.5 38 Z" fill="${t}"/><path d="M77.5 28.5 L91 20 L78 34.5 Z" class="ear-in"/></g>`)}
      ${s("wicked",'<g class="horns"><path d="M49 22 Q38 18 38 4 Q45 13 56 18 Z"/><path d="M71 22 Q82 18 82 4 Q75 13 64 18 Z"/><path class="horn-tip" d="M38.5 9.5 Q38 7 38 4 Q40 7 42.3 9.6 Z"/><path class="horn-tip" d="M81.5 9.5 Q82 7 82 4 Q80 7 77.7 9.6 Z"/></g>')}
      ${s("sage",'<path class="beard" d="M49 39.5 L71 39.5 L68.5 48 L64 51.5 L60 58 L56 51.5 L51.5 48 Z"/><path class="beard-line" d="M55.5 44 l1.5 6 M60 44.5 v9 M64.5 44 l-1.5 6"/>')}

      <path d="M42 40 q-2 -16 10 -21 q8 -3 16 0 q12 5 10 21 q-18 7 -36 0 z" fill="${t}"/>
      <path d="M45 37 q-1 -12 8 -16 q-6 6 -5 17 z" fill="#fff" opacity=".14"/>
      <path d="M49 21.5 q5.5 -3.5 11 -3.5 q5.5 0 11 3.5 q-11 -2.5 -22 0 z" fill="#fff" opacity=".13"/>
      <path d="M42 40 q18 7 36 0 q.3 -2.5 .1 -5 q-18 6.5 -36.2 0 q-.2 2.5 .1 5 z" fill="#000" opacity=".16"/>
      <path d="M66 22 l-3 4 l2 3" class="crack"/>
      <path class="rim" d="M74 24 q5 6 4 16" fill="none"/>
      <g class="mosses"><path class="moss" d="M48 21.5 q2 -4 6 -3 q3 -3 6 0 q-1 3 -6 3 q-4 2 -6 0 z"/><path class="moss-hi" d="M51 19.6 q2 -1.6 4 -.6 M56 18.6 q1.5 -1 3 0"/></g>
      ${s("steady",'<g class="sprout"><path d="M66 20 q-.5 -6 2.5 -9.5" fill="none"/><path class="leaf" d="M68.5 10.5 q4.5 -4 8.5 -1 q-4 4 -8.5 1 z"/><path class="leaf" d="M67 14 q-4.5 -3 -7.5 0 q4 3 7.5 0 z"/></g>')}

      <circle class="eye-glow" cx="52" cy="33.2" r="7.5" fill="url(#${l}-glow)"/>
      <circle class="eye-glow" cx="68" cy="33.2" r="7.5" fill="url(#${l}-glow)"/>
      <g class="eyes">
        <rect class="eye" x="48.5" y="31.5" width="7" height="3.4" rx="1.7"/>
        <rect class="eye" x="64.5" y="31.5" width="7" height="3.4" rx="1.7"/>
      </g>
      <!-- mini Golemite reactions: happy ^ ^ eyes and dizzy x x eyes -->
      <g class="eyes-happy" fill="none" stroke-width="2" stroke-linecap="round"><path d="M48.5 34.4 q3.5 -4 7 0"/><path d="M64.5 34.4 q3.5 -4 7 0"/></g>
      <g class="eyes-dizzy" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M49.5 31 l5 4.6 M54.5 31 l-5 4.6"/><path d="M65.5 31 l5 4.6 M70.5 31 l-5 4.6"/></g>
      <!-- one brow shape per temperament -->
      <g class="brows" fill="none">
        <g class="only steady"><path d="M48 28.2 h7.5"/><path d="M64.5 28.2 h7.5"/></g>
        <g class="only gruff"><path d="M47 26.8 l9 3"/><path d="M73 26.8 l-9 3"/></g>
        <g class="only cheeky"><path d="M48 29 l7.5 -1.4"/><path d="M64.5 26.4 q3.8 -2.6 7.5 0"/></g>
        <g class="only hype"><path d="M48 27.8 q3.8 -2.6 7.5 0"/><path d="M64.5 27.8 q3.8 -2.6 7.5 0"/></g>
        <g class="only sage"><path d="M47.5 26.6 l8 1.2"/><path d="M72.5 26.6 l-8 1.2"/></g>
        <g class="only righteous"><path d="M48 28.6 l7.5 -1.8"/><path d="M72 28.6 l-7.5 -1.8"/></g>
        <g class="only bard"><path d="M48 28 q3.8 -2 7.5 -.4"/><path d="M64.5 26 q3.8 -2.6 7.5 .6"/></g>
        <g class="only wicked"><path d="M47 25.8 l9.5 4.2"/><path d="M73 25.8 l-9.5 4.2"/></g>
      </g>
      <!-- and a mouth, carved until it speaks -->
      <g class="mouth" fill="none">
        <path class="only steady" d="M57 38.2 q3 1.5 6 0"/>
        <path class="only gruff" d="M56 39.4 q4 -2 8 0"/>
        <g class="only cheeky"><path class="fill" d="M52.5 37 L67.5 37 Q66.5 40.8 60 40.8 Q53.5 40.8 52.5 37 Z"/><path class="teeth" d="M54.3 37 l1.4 2 l1.4 -2 M58.2 37 l1.4 2 l1.4 -2 M64 37 l1.1 1.7 l1.1 -1.7"/></g>
        <path class="only hype fill" d="M55.5 37 L64.5 37 Q63.8 40.8 60 40.8 Q56.2 40.8 55.5 37 Z"/>
        <path class="only sage" d="M58 38.4 h4"/>
        <path class="only righteous" d="M56.5 38.6 q3.5 1 7 -.3"/>
        <path class="only bard" d="M56 37.8 q3.5 2.8 8 -.6"/>
        <path class="only wicked" d="M55.5 38 q5.5 2.8 10 -1.8"/>
      </g>
      ${s("gruff",'<path class="scar" d="M69.5 25.5 l-1.5 4.5 M68.8 36 l-1.3 3.6"/>')}
      ${s("hype",'<g class="blush"><ellipse cx="47.2" cy="37.2" rx="2" ry="1.1"/><ellipse cx="72.8" cy="37.2" rx="2" ry="1.1"/></g>')}
      ${s("sage",'<g class="specs" fill="none"><circle cx="52" cy="33.2" r="5.2"/><circle cx="68" cy="33.2" r="5.2"/><path d="M57.2 32.6 q2.8 -1.6 5.6 0"/></g><g class="crown-crystals"><path class="crystal" d="M60 6.5 l3.6 6.5 l-3.6 6 l-3.6 -6 z"/><path class="crystal" d="M51.5 13 l2.4 4 l-2.4 3.6 l-2.4 -3.6 z"/><path class="crystal" d="M68.5 13 l2.4 4 l-2.4 3.6 l-2.4 -3.6 z"/></g>')}

      <!-- hats -->
      ${s("gruff",`<g class="hat"><ellipse cx="60" cy="22.5" rx="27" ry="4.4" class="hat-brim"/><path d="M47 22 Q48 9.5 54.5 8 Q60 11 65.5 8 Q72 9.5 73 22 Q60 25 47 22 Z" class="hat-crown"/><path d="M54.5 8 Q60 11 65.5 8 Q61 14 60 20 Q59 14 54.5 8 Z" class="hat-dent"/><path d="M47.2 19.5 Q60 22.7 72.8 19.5 L73 22 Q60 25 47 22 Z" class="hat-band"/><circle cx="60" cy="21.7" r="2" fill="${c}"/></g>`)}
      ${s("cheeky",'<g class="shroom"><path d="M65.5 20 q-.5 -4.5 1.2 -7 l3.2 .4 q-.8 3.5 0 7 z" class="shroom-stem"/><path d="M60.5 14 Q63 5.5 70 7 Q77 8.8 76.5 16 Q68.5 16.5 60.5 14 Z" class="shroom-cap"/><circle cx="66.5" cy="10.8" r="1.2" class="shroom-dot"/><circle cx="72.2" cy="12.3" r=".9" class="shroom-dot"/></g>')}
      ${s("hype",'<g class="headband"><path class="tail" d="M75.5 22.5 q8 -3.5 13 1.5 q-6 0 -11 3 z"/><path class="tail" d="M76 25 q7 2 9 8 q-5 -3.5 -10 -4.5 z"/><path d="M44.6 26 Q60 20.3 75.4 26 L76.2 22.6 Q60 16.5 43.8 22.6 Z"/></g>')}
      ${s("righteous",`<g class="helm"><ellipse cx="60" cy="22" rx="23.5" ry="3.8" fill="${c}" stroke="#6b4d18" stroke-width=".8"/><path d="M47 21 Q47.5 8.5 60 8.5 Q72.5 8.5 73 21 Q60 24 47 21 Z" fill="${c}" stroke="#6b4d18" stroke-width=".8"/><path d="M50.5 18.5 Q51.5 12.5 57.5 11" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".55"/><path class="plume" d="M60 9 Q62 1 71 2 Q78 3.5 80 10 Q74.5 6.5 69.5 8.2 Q65 9.8 62 9.8 Z"/></g>`)}
      ${s("bard",'<g class="cap"><path d="M44 24.5 Q39 11.5 54 10 Q70 8 76 17.5 Q78 22 76 24.5 Q60 19.5 44 24.5 Z" class="cap-top"/><path d="M43.6 24.8 Q60 19.5 76.4 24.8 L76.8 27.3 Q60 22 43.2 27.3 Z" class="cap-band"/><g class="feather"><path d="M71 17.5 Q76 2 92 -1 Q89.5 12 74 20 Z"/><path d="M72.5 18.8 Q80 8.5 90.5 1" fill="none"/></g></g>')}
    </g></g>
  </g>
  <g class="zz"><text x="84" y="22">z</text><text x="92" y="13" font-size="8">z</text></g>
</svg>`}function f(a,e=document){for(let l of e.querySelectorAll(".golem:not([data-fixed])"))l.dataset.t=a}window.Golem={golemSvg:g,runeSvg:h,dressGolems:f,RUNE_PATHS:o};})();
