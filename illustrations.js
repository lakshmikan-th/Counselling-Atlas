// Small, self-contained scenes for each stage of an illustrated technique.
(() => {
  const palette = {
    Grounding: '#317e71', Cognitive: '#7364a1', Behavioural: '#9b7439',
    Emotional: '#b26a63', Relational: '#487995', Values: '#70804d'
  };
  // The motif is drawn in a common 180-by-105 coordinate space.
  const scenes = {
    breath: '<path d="M23 76 Q52 76 68 60 T104 45 T145 64"/><path d="M22 82 Q53 83 73 68 T110 56 T150 71" opacity=".3"/><g class="at-breathe"><circle cx="92" cy="40" r="22" fill="var(--wash)"/><circle cx="92" cy="40" r="16" stroke-dasharray="2 4"/></g>',
    sense: '<path d="M28 55 Q55 17 89 24 Q122 20 151 54 Q126 82 93 82 Q56 86 28 55Z" fill="var(--wash)"/><circle cx="90" cy="53" r="18"/><circle class="at-drift" cx="89" cy="53" r="8" fill="var(--ink)"/><path d="M44 26l-5-7m23-6-2-7m74 25 5-6"/>',
    listen: '<path d="M62 50 C54 19 92 6 108 28 Q122 49 101 64 Q91 70 87 82 Q78 98 65 81" fill="var(--wash)"/><path d="M69 47 Q68 30 83 29 Q101 28 103 42 Q105 50 93 57 Q81 60 83 69"/><g class="at-pulse"><path d="M124 37q12 13 0 26m10-36q22 22 0 46"/></g>',
    touch: '<path d="M39 74q14-12 30-7l20 4q9 2 19-5l18-12q12-6 14 2 0 5-10 14l-25 17q-9 5-25 2l-24-4-11 5" fill="var(--wash)"/><path d="M64 67l21 11q11 6 21-1"/><g class="at-settle"><path d="M66 51q-4-11 8-18 8-9 22-7 16 0 23 15 6 13-13 17-30 8-40-7z" fill="var(--wash)"/><path d="M78 38q7-7 15-7" opacity=".5"/></g>',
    feet: '<path d="M23 89q48-5 75-2t59-1" opacity=".6"/><path d="m55 17 6 42q-1 10-15 14-11 4-12 10h49q6-9-1-22l-2-44m24-1 4 45q-1 9-11 15-6 3-7 8h46q4-8-5-22l-4-46" fill="var(--wash)"/><g class="at-pulse"><path d="m37 92-6 4m47-3 3 4m36-5 4 5"/></g>',
    notebook: '<path d="m45 17 73 1-5 76-74-3z" fill="var(--wash)"/><path d="m52 22-5 62m12-51 41 1m-42 12 27 1m-28 12 34 2" opacity=".55"/><g class="at-write"><path d="m90 69 35-48 8 6-36 47-10 4z" fill="var(--paper)"/><path d="m91 69 6 5m23-46 8 6"/></g>',
    balance: '<path d="M89 29v52m-20 5h40m-34-4h27"/><circle cx="89" cy="26" r="5" fill="var(--wash)"/><g class="at-balance"><path d="m41 37 96-10M48 38 35 61h28L48 38zm83-9-14 24h27l-13-24z"/><path d="M35 61q13 18 28 0m54-8q13 18 27 0" fill="var(--wash)"/></g>',
    thought: '<path d="M39 65q-16-15-3-29 5-8 16-8 10-19 29-13 15-13 31 1 19-2 24 15 16 4 14 19-2 14-20 15z" fill="var(--wash)"/><circle cx="49" cy="75" r="4"/><circle cx="40" cy="85" r="2"/><g class="at-drift"><circle cx="74" cy="42" r="2"/><circle cx="90" cy="42" r="2"/><circle cx="106" cy="42" r="2"/></g>',
    steps: '<path d="M20 89h33V72h30V55h28V38h34" fill="none"/><path d="M62 77h14m16-15h12m15-17h14" opacity=".4"/><g class="at-step"><path d="M48 60q-5-5 1-14 3-5 6-2 6 5-2 15z" fill="var(--wash)"/><circle cx="47" cy="65" r="2"/></g>',
    schedule: '<path d="M45 23h86v65H45z" fill="var(--wash)"/><path d="M45 40h86M60 16v14m55-14v14m-57 24h9m13 0h9m13 0h9m-53 16h9m13 0h9"/><circle class="at-pulse" cx="106" cy="69" r="9"/><path d="m102 70 3 3 5-7"/>',
    wave: '<path d="M20 69q17 0 31-14 16-15 32-23 25-12 34 3 6 11-12 12-6 17 9 23 16 7 43-1" fill="var(--wash)"/><path d="M20 80q26 4 53-8m39 7q22 7 45-2" opacity=".65"/><circle class="at-drift" cx="84" cy="29" r="4" fill="var(--ink)"/>',
    talk: '<path d="M29 21h67q9 0 9 9v19q0 9-9 9H60L44 71l2-13h-8q-9 0-9-9z" fill="var(--wash)"/><path d="M80 67v4q0 9 9 9h29l14 11-1-11h7q9 0 9-9V52q0-8-9-8h-24"/><g class="at-pulse"><circle cx="53" cy="40" r="2"/><circle cx="67" cy="40" r="2"/><circle cx="81" cy="40" r="2"/></g><path d="M97 68h33"/>',
    compass: '<circle cx="90" cy="53" r="36" fill="var(--wash)"/><circle cx="90" cy="53" r="30" stroke-dasharray="1 8"/><g class="at-needle"><path d="m72 74 11-28 26-17-12 30z" fill="var(--paper)"/><path d="m83 46 26-17-12 30z" fill="var(--ink)"/></g><circle cx="90" cy="53" r="2"/>',
    map: '<path d="m32 31 37-9 37 8 38-8 2 55-38 9-38-8-37 9z" fill="var(--wash)"/><path d="m69 22 1 56m36-48 2 56" opacity=".4"/><path class="at-route" d="M46 67q16-24 28-9 12 12 21-4t28-11" stroke-dasharray="3 4"/><path d="m119 36 10 11m1-11-11 12"/>',
    labels: '<path d="M28 26h48l16 16-17 17H28z" fill="var(--wash)"/><circle cx="76" cy="42" r="3"/><path d="m83 60 24-5 37 20-10 16-39-15z"/><circle cx="96" cy="65" r="2"/><g class="at-pulse"><path d="M41 39h21m-21 7h12"/></g>',
    support: '<path d="M30 65q13-8 22 2l19 14 18 1m60-17q-13-8-22 2l-19 14-18 1M26 75l29 16q7 3 23 1m76-17-29 16q-7 3-23 1"/><g class="at-breathe"><path d="M90 66Q57 47 65 32q10-16 25 0 17-17 26 0 8 15-26 34z" fill="var(--wash)"/></g>',
    scale: '<path d="M30 59h120m-120-4v9m30-9v9m30-9v9m30-9v9m30-9v9"/><g class="at-drift"><circle cx="90" cy="55" r="10" fill="var(--wash)"/><path d="M90 34v6"/></g>'
  };
  const rules = [
    [/breath|inhale|exhale/, 'breath'], [/feet|floor|sole of|heels/, 'feet'],
    [/sight|look around|colou?r|see around|visible/, 'sense'], [/listen|hear|sound/, 'listen'],
    [/texture|touch|hold an object|surface|temperature/, 'touch'], [/urge|wave|let .*pass/, 'wave'],
    [/rate |rating|scale|0.to.10|intensity/, 'scale'], [/compass|value|what matters|important to/, 'compass'],
    [/calendar|diary|schedule|time and place|when and where/, 'schedule'],
    [/evidence|balanced|weigh|both sides|compare/, 'balance'], [/write|note down|record|list |jot/, 'notebook'],
    [/name the|label|emotion word/, 'labels'], [/kind|compassion|comfort/, 'support'],
    [/ask|reflect back|say |repeat back|conversation|share/, 'talk'],
    [/first step|small step|small action|practi[cs]e|rehearse/, 'steps'],
    [/plan|choose a route|obstacle|direction|option/, 'map'], [/thought|mind|belief|imagine/, 'thought']
  ];
  const familyScenes = {
    Grounding: ['feet', 'sense', 'touch'], Cognitive: ['thought', 'balance', 'notebook'],
    Behavioural: ['map', 'steps', 'schedule'], Emotional: ['labels', 'wave', 'support'],
    Relational: ['listen', 'talk', 'support'], Values: ['compass', 'map', 'steps']
  };
  window.illustrate = (technique, stepIndex = 0) => {
    const index = Math.max(0, Math.min((technique.steps?.length || 1)-1, Number(stepIndex) || 0));
    const step = String(technique.steps?.[index] || '').toLowerCase();
    const name = String(technique.name || '').toLowerCase();
    const scene = rules.find(([pattern]) => pattern.test(step))?.[1]
      || rules.find(([pattern]) => pattern.test(name))?.[1]
      || (familyScenes[technique.originalFamily||technique.family] || familyScenes.Grounding)[index % 3];
    const ink = palette[technique.originalFamily||technique.family] || palette.Grounding;
    return `<svg viewBox="0 0 320 128" width="100%" height="128" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" style="display:block;--ink:${ink};--paper:#faf7ef;--wash:color-mix(in srgb,var(--ink) 16%,var(--paper));background:var(--paper)">
      <style>
        @keyframes atlasBreath{0%,100%{transform:scale(.93)}50%{transform:scale(1.06)}}
        @keyframes atlasDrift{0%,100%{transform:translateX(-3px)}50%{transform:translateX(3px)}}
        @keyframes atlasSettle{0%,100%{transform:translateY(1px)}50%{transform:translateY(-4px)}}
        @keyframes atlasTilt{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
        @keyframes atlasPulse{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes atlasTrack{to{stroke-dashoffset:-28}}
        .at-breathe,.at-needle,.at-balance{transform-box:fill-box;transform-origin:center}
        .at-breathe{animation:atlasBreath 5s ease-in-out infinite}.at-needle,.at-balance{animation:atlasTilt 5s ease-in-out infinite}
        .at-drift,.at-write{animation:atlasDrift 4s ease-in-out infinite}.at-settle,.at-step{animation:atlasSettle 4s ease-in-out infinite}
        .at-pulse{animation:atlasPulse 4s ease-in-out infinite}.at-route{animation:atlasTrack 8s linear infinite}
        @media(prefers-reduced-motion:reduce){[class^="at-"]{animation:none!important}}
      </style>
      <g transform="translate(57 3) scale(1.15)" fill="none" stroke="var(--ink)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">${scenes[scene]}</g>
    </svg>`;
  };
})();
