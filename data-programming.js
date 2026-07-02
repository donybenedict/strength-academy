/* Modules 5 & 6 — Programming, and Recovery/Safety/Nutrition */
window.MODULES = window.MODULES || [];

window.MODULES.push({
  id: "programming",
  icon: "📋",
  title: "Programming Your Training",
  desc: "Sets, reps, weekly structure, and a complete beginner blueprint you could start tomorrow.",
  lessons: [
    {
      id: "p-setsreps",
      title: "Sets, reps & how heavy",
      tag: "Programming",
      lead: "Rep ranges are dials, not laws. Here's what each range does — and why effort matters more than any of them.",
      illo: `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="40" y1="190" x2="350" y2="190"/>
        <rect class="fl" x="50" y="60" width="80" height="130" rx="10" style="fill:rgba(255,106,61,.25)"/>
        <rect class="fl" x="145" y="40" width="110" height="150" rx="10" style="fill:rgba(255,176,61,.22)"/>
        <rect class="fl" x="270" y="70" width="80" height="120" rx="10" style="fill:rgba(56,214,196,.18)"/>
        <text class="txta" x="62" y="88">1–5 reps</text>
        <text class="txt" x="60" y="106">max</text>
        <text class="txt" x="60" y="120">strength</text>
        <text class="txta" x="160" y="68">6–12 reps</text>
        <text class="txt" x="158" y="86">muscle growth</text>
        <text class="txt" x="158" y="100">sweet spot</text>
        <text class="txta" x="280" y="98">13–30 reps</text>
        <text class="txt" x="280" y="116">endurance</text>
        <text class="txt" x="280" y="130">(still grows!)</text>
        <text class="txt" x="46" y="212">heavier ←</text>
        <text class="txt" x="280" y="212">→ lighter</text>
      </svg>`,
      caption: "The rep continuum. Ranges overlap heavily — effort near failure is the common ingredient.",
      body: [
        { h: "What each range is best at" },
        { table: {
          head: ["Range", "Best for", "Feels like"],
          rows: [
            ["1–5 reps", "Maximal strength, neural drive", "Heavy, short, long rests (3–5 min)"],
            ["6–12 reps", "Hypertrophy sweet spot — strength AND size", "The classic working set (2–3 min rest)"],
            ["13–30 reps", "Endurance; still builds muscle if taken near failure", "Burny, great for machines and small muscles"]
          ]
        }},
        { p: "The modern research consensus: <strong>muscle grows across the entire 5–30 rep spectrum</strong> as long as sets approach failure. Pick ranges for practicality — heavy compounds in lower ranges, isolation and machine work in higher ranges." },
        { h: "How hard should sets be?" },
        { p: "Most working sets should end at <strong>0–3 reps in reserve (RIR)</strong> — you stop when 0–3 more clean reps would be possible. Beginners tend to stop at 5+ RIR (too easy to grow); overeager lifters grind every set to absolute failure (fatigue snowballs). 1–2 RIR is the reliable middle." },
        { h: "How many sets per week?" },
        { list: [
          "<strong>Minimum effective:</strong> ~4–6 hard sets per muscle per week maintains and slowly builds.",
          "<strong>Growth zone:</strong> ~10–15 sets per muscle per week for most people.",
          "<strong>Diminishing returns:</strong> past ~20 weekly sets per muscle, recovery struggles to keep up."
        ]},
        { note: "<b>Simple starting recipe:</b> 3 sets of 8–12 reps per exercise, 1–2 RIR, 2 minutes rest. Adjust from there." }
      ],
      key: [
        "Muscle grows anywhere from ~5–30 reps if sets are near failure.",
        "Aim for 1–2 reps in reserve on most working sets.",
        "10–15 hard sets per muscle per week is the growth zone."
      ]
    },
    {
      id: "p-frequency",
      title: "Weekly structure — frequency & splits",
      tag: "Programming",
      lead: "How you divide muscles across the week matters far less than covering everything twice-ish. Pick the split that fits your calendar.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <text class="txta" x="24" y="26">Full body ×3</text>
        <g>
          <rect class="fl" x="24"  y="38" width="44" height="30" rx="7" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:1.5"/>
          <rect class="fl2" x="72" y="38" width="44" height="30" rx="7"/>
          <rect class="fl" x="120" y="38" width="44" height="30" rx="7" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:1.5"/>
          <rect class="fl2" x="168" y="38" width="44" height="30" rx="7"/>
          <rect class="fl" x="216" y="38" width="44" height="30" rx="7" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:1.5"/>
          <rect class="fl2" x="264" y="38" width="44" height="30" rx="7"/>
          <rect class="fl2" x="312" y="38" width="44" height="30" rx="7"/>
        </g>
        <text class="txt" x="30" y="58">FB</text><text class="txt" x="126" y="58">FB</text><text class="txt" x="222" y="58">FB</text>
        <text class="txta" x="24" y="106">Upper / Lower ×4</text>
        <g>
          <rect class="fl" x="24"  y="118" width="44" height="30" rx="7" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:1.5"/>
          <rect class="fl" x="72" y="118" width="44" height="30" rx="7" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:1.5"/>
          <rect class="fl2" x="120" y="118" width="44" height="30" rx="7"/>
          <rect class="fl" x="168" y="118" width="44" height="30" rx="7" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:1.5"/>
          <rect class="fl" x="216" y="118" width="44" height="30" rx="7" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:1.5"/>
          <rect class="fl2" x="264" y="118" width="44" height="30" rx="7"/>
          <rect class="fl2" x="312" y="118" width="44" height="30" rx="7"/>
        </g>
        <text class="txt" x="32" y="138">Up</text><text class="txt" x="78" y="138">Low</text><text class="txt" x="176" y="138">Up</text><text class="txt" x="222" y="138">Low</text>
        <text class="txt" x="24" y="180">Mon    Tue    Wed    Thu    Fri    Sat    Sun</text>
        <text class="txt" x="24" y="216">Both hit every muscle ~2× per week —</text>
        <text class="txt" x="24" y="232">the evidence-backed sweet spot.</text>
      </svg>`,
      caption: "Two beginner-proof weekly layouts. Orange = training day.",
      body: [
        { h: "The frequency rule" },
        { p: "Meta-analyses agree: training each muscle <strong>about twice per week</strong> beats once, mostly because it's easier to accumulate quality sets. Beyond twice, differences shrink. So the question is simply: which layout gets every muscle ~2× in YOUR week?" },
        { h: "The main splits, honestly compared" },
        { table: {
          head: ["Split", "Days", "Best for"],
          rows: [
            ["<strong>Full body</strong>", "2–3/week", "Beginners and busy people — most results per gym hour; miss a day and nothing is skipped for long"],
            ["<strong>Upper / Lower</strong>", "4/week", "The natural next step — more volume per muscle, still simple"],
            ["<strong>Push / Pull / Legs</strong>", "3–6/week", "Intermediate+; needs 6 days for 2× frequency, so run it as P/P/L repeated"],
            ["<strong>\"Bro split\"</strong> (one muscle/day)", "5/week", "Works, but each muscle waits a week between sessions — least efficient for beginners"]
          ]
        }},
        { h: "Choosing yours" },
        { list: [
          "Can you honestly train <strong>2–3 days</strong>? → Full body. This is the right answer for most people starting out.",
          "Reliably <strong>4 days</strong>? → Upper/Lower.",
          "The best split is the one that survives your busiest week of the year, not your most motivated one."
        ]},
        { note: "<b>Session length reality check:</b> a productive full-body session is 45–60 minutes: 5–6 exercises, 3 sets each. Marathon sessions usually signal too much resting-and-scrolling, not too much training." }
      ],
      key: [
        "Hit each muscle ~2× per week — layout is personal preference.",
        "2–3 days available → full body; 4 days → upper/lower.",
        "Pick the split that survives your busiest week."
      ]
    },
    {
      id: "p-blueprint",
      title: "The beginner blueprint — a complete program",
      tag: "Programming",
      lead: "Everything so far, assembled: a full-body program built from the six patterns, runnable with machines, free weights, or both.",
      illo: `<svg viewBox="0 0 380 260" xmlns="http://www.w3.org/2000/svg">
        <rect class="fl2" x="20" y="18" width="340" height="42" rx="10"/>
        <text class="txta" x="34" y="44">1 · SQUAT pattern — 3×8–12</text>
        <rect class="fl2" x="20" y="66" width="340" height="42" rx="10"/>
        <text class="txta" x="34" y="92">2 · PUSH — 3×8–12</text>
        <rect class="fl2" x="20" y="114" width="340" height="42" rx="10"/>
        <text class="txta" x="34" y="140">3 · HINGE — 3×8–12</text>
        <rect class="fl2" x="20" y="162" width="340" height="42" rx="10"/>
        <text class="txta" x="34" y="188">4 · PULL — 3×8–12</text>
        <rect class="fl2" x="20" y="210" width="340" height="42" rx="10"/>
        <text class="txta" x="34" y="236">5 · CORE or CARRY — 2–3 sets</text>
      </svg>`,
      caption: "The session skeleton: five slots, one per pattern, alternating emphasis between workouts A and B.",
      body: [
        { h: "The program: Full Body A/B, 3 days a week" },
        { p: "Alternate two workouts — A, B, A one week; B, A, B the next — on non-consecutive days (e.g., Mon/Wed/Fri). Every slot lists a machine option and a free-weight option; both are correct." },
        { h: "Workout A" },
        { table: {
          head: ["Slot", "Machine option", "Free-weight option"],
          rows: [
            ["Squat", "Leg press 3×10", "Goblet squat 3×8–10"],
            ["Push", "Chest press 3×10", "Push-up 3×max(−2)"],
            ["Hinge", "Back extension 3×12", "Romanian deadlift 3×8–10"],
            ["Pull", "Lat pulldown 3×10", "One-arm DB row 3×10/side"],
            ["Core", "Cable Pallof press 2×10/side", "Plank 3×30–45 s"]
          ]
        }},
        { h: "Workout B" },
        { table: {
          head: ["Slot", "Machine option", "Free-weight option"],
          rows: [
            ["Squat (single-leg)", "Leg extension 3×12 + leg curl 3×12", "Split squat 3×8/leg"],
            ["Push (vertical)", "Shoulder press machine 3×10", "DB overhead press 3×8–10"],
            ["Hinge (glute)", "Glute kickback machine 3×12", "Hip thrust 3×10–12"],
            ["Pull (horizontal)", "Seated cable row 3×10", "Inverted row 3×max(−2)"],
            ["Carry", "—", "Farmer carry 3×30 m"]
          ]
        }},
        { h: "The rules of the program" },
        { olist: [
          "Warm up 5 minutes (next module) plus 1–2 light \"rehearsal\" sets of the first exercise.",
          "Work at 1–2 RIR; rest ~2 minutes between sets.",
          "<strong>Progress:</strong> when you hit the top of the rep range on all sets, add weight next time (~2.5 kg upper / 5 kg lower, or one pin).",
          "Write down every weight and rep. The notebook is the program.",
          "Run it for 12+ weeks before changing anything. Boredom is not a plateau."
        ]}
      ],
      key: [
        "Full-body A/B, 3 days/week, one exercise per movement pattern.",
        "Top of rep range on all sets → add weight next session.",
        "Log everything; run it 12 weeks before changing anything."
      ]
    },
    {
      id: "p-progress",
      title: "Progressing past the beginner stage",
      tag: "Programming",
      lead: "Linear progress ends for everyone. What follows isn't failure — it's the normal next phase, with known tools.",
      illo: `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="36" y1="196" x2="352" y2="196"/>
        <line class="gr" x1="36" y1="196" x2="36" y2="26"/>
        <path class="ac" d="M36 190 L120 92 L150 86 L186 62 L214 60 L252 46 L286 44 L330 36" style="stroke-width:4"/>
        <circle cx="120" cy="92" r="5" fill="var(--accent2)"/>
        <text class="txt" x="52" y="134">fast \"newbie\"</text>
        <text class="txt" x="52" y="148">gains (~6–12 mo)</text>
        <text class="txta" x="180" y="110">progress continues —</text>
        <text class="txt" x="180" y="126">in waves, not lines</text>
        <text class="txt" x="150" y="218">Training age →</text>
        <text class="txt" x="8" y="34" transform="rotate(-90 14 110)">Strength →</text>
      </svg>`,
      caption: "The strength curve: steep at first, then stair-stepped. Plateaus are features, not bugs.",
      body: [
        { h: "When adding weight every session stops working" },
        { p: "For 6–12 months, beginners can add weight almost every workout (\"newbie gains\"). When reps stall for 2–3 consecutive sessions despite good sleep and food, you've simply graduated. Tools, in the order to try them:" },
        { olist: [
          "<strong>Double progression (the big one):</strong> instead of adding weight each session, work within a rep range. Example: 3×8–12. Stay at the same weight, adding reps session to session — 8,8,8 → 10,9,8 → 12,11,10 — and only when all sets hit 12 do you add weight and drop back to 8s.",
          "<strong>Add a set:</strong> move a lagging muscle from 10 to 12–15 weekly sets for a block.",
          "<strong>Deload:</strong> every 6–10 weeks, take one easy week (~60% of normal weights). Fatigue masks fitness; deloads reveal it.",
          "<strong>Rotate variations:</strong> swap goblet → barbell squat, pulldown → pull-up. Same pattern, fresh progress room — every 8–12 weeks, not every session.",
          "<strong>Audit recovery:</strong> most \"plateaus\" are sleep and protein problems wearing a gym costume."
        ]},
        { h: "Tracking: the non-negotiable habit" },
        { p: "Progression only works against a record. Log exercise, weight, reps, and RIR every session — an app or paper notebook both work. Look back monthly: <strong>if the 4-week trend is up, everything is working</strong>, whatever any single day felt like." },
        { note: "<b>Realistic first-year expectations:</b> beginners commonly add 50–100%+ to their starting lifts and 4–8 kg of muscle with consistent training and eating. The second year is slower. That's physiology, not failure." }
      ],
      key: [
        "Double progression: fill the rep range, then add weight and repeat.",
        "Deload every 6–10 weeks; audit sleep and protein at any plateau.",
        "Judge progress on 4-week trends in your log, not single sessions."
      ]
    }
  ],
  quiz: [
    {
      q: "According to current evidence, in which rep range can muscle grow?",
      options: [
        "Only 8–12 reps",
        "Only 1–5 reps",
        "Anywhere from ~5 to 30 reps, if sets are near failure",
        "Only above 20 reps"
      ],
      answer: 2,
      explain: "Hypertrophy is similar across ~5–30 reps when sets approach failure. Ranges are chosen for practicality: heavy compounds lower, machines/isolation higher."
    },
    {
      q: "How close to failure should most working sets be?",
      options: ["10+ reps in reserve", "1–2 reps in reserve", "Always to complete failure", "Effort doesn't matter"],
      answer: 1,
      explain: "1–2 RIR delivers nearly all the growth stimulus of failure with far less fatigue. Beginners usually err too easy; grinders err too hard."
    },
    {
      q: "How often should each muscle be trained per week for best beginner results?",
      options: ["Once", "About twice", "Every single day", "Once per month"],
      answer: 1,
      explain: "~2× per week per muscle beats 1× in meta-analyses, mainly by making quality volume easier to accumulate. Full-body ×3 or upper/lower ×4 both achieve it."
    },
    {
      q: "In double progression with 3×8–12, when do you add weight?",
      options: [
        "Every session no matter what",
        "When all three sets reach 12 reps",
        "When one set reaches 8 reps",
        "Never — reps only"
      ],
      answer: 1,
      explain: "You climb the rep range first (8s → 12s across sessions), then add weight and drop back to 8s. Progress continues even when weight can't jump every session."
    },
    {
      q: "You've stalled for three sessions. Sleep and food are fine. The FIRST sensible move is…",
      options: [
        "Quit the program and find a new one",
        "Switch to double progression / add reps within a range",
        "Max out to test your 1RM",
        "Train the lift every day until it moves"
      ],
      answer: 1,
      explain: "The gentlest tool comes first: progress by reps within a range at the same weight. Deloads, added sets, and variation swaps come later in the toolbox."
    }
  ]
});

window.MODULES.push({
  id: "recovery",
  icon: "🌙",
  title: "Recovery, Safety & Fuel",
  desc: "Warm-ups, injury-proofing, sleep, protein, and the mistakes that derail most beginners.",
  lessons: [
    {
      id: "r-warmup",
      title: "Warming up — the 5-minute version",
      tag: "Safety",
      lead: "A warm-up isn't 20 minutes of stretching. It's a short ramp that makes the first heavy set feel like the third.",
      illo: `<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg">
        <rect class="fl2" x="20" y="30" width="100" height="70" rx="12"/>
        <text class="txta" x="34" y="58">1. Raise</text>
        <text class="txt" x="34" y="76">2–3 min easy</text>
        <text class="txt" x="34" y="90">cardio</text>
        <path class="ln2" d="M126 65 h24 m-8 -6 l8 6 l-8 6"/>
        <rect class="fl2" x="156" y="30" width="100" height="70" rx="12"/>
        <text class="txta" x="170" y="58">2. Mobilize</text>
        <text class="txt" x="170" y="76">2 min dynamic</text>
        <text class="txt" x="170" y="90">moves</text>
        <path class="ln2" d="M262 65 h24 m-8 -6 l8 6 l-8 6"/>
        <rect class="fl2" x="292" y="30" width="72" height="70" rx="12"/>
        <text class="txta" x="302" y="58">3. Ramp</text>
        <text class="txt" x="302" y="76">light sets of</text>
        <text class="txt" x="302" y="90">exercise #1</text>
        <path class="ac2" d="M50 150 q40 -24 90 -12 q60 14 110 -8 q40 -16 80 -4"/>
        <text class="txt" x="60" y="190">cold → warm → ready: whole thing ≈ 5–8 minutes</text>
      </svg>`,
      caption: "Raise, mobilize, ramp — done in under ten minutes.",
      body: [
        { h: "The three-step warm-up" },
        { olist: [
          "<strong>Raise (2–3 min):</strong> easy bike, rower, brisk incline walk — enough to warm up and lightly elevate your heart rate.",
          "<strong>Mobilize (2 min):</strong> dynamic movements for what you're training. Lower day: leg swings, bodyweight squats, hip circles. Upper day: arm circles, band pull-aparts, wall slides.",
          "<strong>Ramp (2–3 min):</strong> your first exercise, lighter. E.g., before goblet squats with 20 kg: one set with body weight, one with 10 kg, then work. Heavier barbell lifts deserve 2–3 ramp sets."
        ]},
        { h: "What about stretching?" },
        { p: "Long <strong>static</strong> stretching before lifting doesn't reduce injury and can slightly blunt strength — save it for after training or separate sessions, where it's great for flexibility. <strong>Dynamic</strong> movement (swinging, circling, squatting through the range) is the pre-lift tool." },
        { h: "Safety rules that actually matter" },
        { list: [
          "<strong>Collars on every barbell</strong>, and safety pins/arms set at the right height in the rack.",
          "<strong>Know your bail-out:</strong> how to dump a squat, where the Smith hooks are, where the leg-press stops are — learn before loading.",
          "<strong>Sharp pain = stop.</strong> Muscular burn is fine; joint pain, pinching, or electric sensations are not. Ending a session early is cheap; a strain is expensive.",
          "<strong>Leave your ego at 1–2 RIR.</strong> Most gym injuries are technique breaking down on weights chosen for pride."
        ]}
      ],
      key: [
        "Warm-up = raise (cardio), mobilize (dynamic), ramp (light sets). ~5–8 min.",
        "Static stretching belongs after training, not before.",
        "Sharp joint pain means stop; muscle burn means training."
      ]
    },
    {
      id: "r-breathing",
      title: "Breathing — when to inhale & exhale",
      tag: "Technique",
      lead: "One rule covers almost every exercise: breathe IN as you lower, breathe OUT as you push or pull the hard part.",
      illo: `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
        <text class="txta" x="52" y="28">INHALE ↓ (easy phase)</text>
        <circle class="ln2" cx="90" cy="86" r="12"/>
        <path class="ln2" d="M90 98 L90 132"/>
        <path class="ln2" d="M90 108 L64 128 M90 108 L116 128"/>
        <path class="ln2" d="M90 132 L74 128 L60 160 M90 132 L108 130 L124 160"/>
        <path class="tl" d="M150 100 q22 -6 44 0" style="stroke-width:2.5"/>
        <path class="tl" d="M186 92 l10 8 l-10 8" style="stroke-width:2.5"/>
        <text class="txt" x="150" y="132">lowering into the</text>
        <text class="txt" x="150" y="146">rep — fill the belly</text>
        <line class="gr" x1="24" y1="176" x2="356" y2="176"/>
        <text class="txta" x="52" y="204" style="fill:var(--accent2)">EXHALE ↑ (the effort)</text>
        <path class="ac2" d="M266 214 q22 -6 44 0" style="stroke-width:2.5"/>
        <path class="ac2" d="M302 206 l10 8 l-10 8" style="stroke-width:2.5"/>
      </svg>`,
      caption: "Inhale on the way down (the easy phase), exhale through the sticking point (the effort).",
      body: [
        { h: "The one rule to remember" },
        { p: "<strong>Exhale on exertion.</strong> Breathe out during the hardest part of the rep — the pushing or lifting — and breathe in during the easier lowering part. That's it. If you remember nothing else, this covers you on every machine and free-weight exercise in this app." },
        { h: "It in action" },
        { table: {
          head: ["Exercise", "Inhale (down / easy)", "Exhale (the effort)"],
          rows: [
            ["Squat", "Lowering into the squat", "Standing back up"],
            ["Bench / push-up", "Lowering the weight to your chest", "Pressing away"],
            ["Overhead press", "Lowering to your shoulders", "Pressing overhead"],
            ["Row / pulldown", "Letting the weight stretch out", "Pulling toward you"],
            ["Deadlift / RDL", "Lowering the bar (hips back)", "Standing up / driving hips"],
            ["Biceps curl", "Lowering the weight", "Curling it up"]
          ]
        }},
        { h: "Why this way" },
        { list: [
          "Exhaling through the sticking point keeps a firm, braced core exactly when the load is heaviest.",
          "It stops you from unconsciously holding your breath the whole set, which spikes blood pressure and leaves you dizzy.",
          "It gives every rep a natural, repeatable rhythm — one breath cycle per rep."
        ]},
        { h: "Two practical notes" },
        { list: [
          "<strong>Never hold your breath for a whole set.</strong> Getting light-headed or seeing spots means you're holding too long — breathe.",
          "<strong>Planks and carries are the exception:</strong> there's no up/down phase, so just breathe slow and steady <em>behind</em> a braced core — don't hold.",
          "<strong>Don't overthink it.</strong> On lighter sets, natural breathing is fine. The exhale-on-effort cue matters most as weights get challenging."
        ]},
        { note: "<b>The pattern in four words:</b> inhale down, exhale up. Say it on your first few sessions and it becomes automatic fast." }
      ],
      key: [
        "Exhale on exertion: breathe out on the push/pull, in on the lowering.",
        "One breath cycle per rep — never hold your breath for a whole set.",
        "Planks & carries: breathe steadily behind a braced core instead."
      ]
    },
    {
      id: "r-sleep",
      title: "Sleep & rest days — where growth happens",
      tag: "Recovery",
      lead: "Training tears down; sleep rebuilds. Cutting sleep quietly cancels the workouts you fought to complete.",
      illo: `<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg">
        <path class="gr" d="M40 190 h300"/>
        <rect class="fl" x="60"  y="120" width="60" height="70" rx="8" style="fill:rgba(255,92,108,.2);stroke:var(--red);stroke-width:1.5"/>
        <rect class="fl" x="160" y="80" width="60" height="110" rx="8" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:1.5"/>
        <rect class="fl" x="260" y="46" width="60" height="144" rx="8" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:1.5"/>
        <text class="txt" x="66" y="210">&lt;6 h sleep</text>
        <text class="txt" x="164" y="210">7 h sleep</text>
        <text class="txt" x="262" y="210">8–9 h sleep</text>
        <text class="txta" x="60" y="30">Muscle gain &amp; recovery vs sleep duration</text>
      </svg>`,
      caption: "Same training, different sleep: recovery capacity scales with hours in bed.",
      body: [
        { h: "What sleep does for a lifter" },
        { list: [
          "Growth hormone pulses and most muscle-protein repair happen during deep sleep.",
          "Sleep restriction studies show blunted muscle gain, more fat retention, reduced training output, and higher injury rates in athletes.",
          "Target: <strong>7–9 hours</strong>. Lifters pushing hard do better at the upper end."
        ]},
        { h: "Rest days are training days for adaptation" },
        { p: "A muscle trained hard typically needs <strong>48–72 hours</strong> before it's ready for another hard session — which the full-body Mon/Wed/Fri layout respects automatically. Rest days aren't lost time; they're when the adaptation you trained for is actually constructed." },
        { h: "Active recovery beats the couch (slightly)" },
        { p: "Walking, easy cycling, swimming, or mobility work on off days improves blood flow and eases soreness without adding recovery debt. Rule of thumb: off-day activity should leave you feeling <em>better</em>, not tired." },
        { h: "Signs you're under-recovered" },
        { list: [
          "Weights that felt normal feel heavy for multiple sessions in a row.",
          "Resting heart rate creeping up; sleep quality falling.",
          "Persistent joint aches, irritability, dreading training you usually enjoy.",
          "The fix is boring and effective: an easy week, more sleep, more food."
        ]},
        { note: "<b>Priority order when time is scarce:</b> sleep ≥ protein ≥ training volume. An extra hour of sleep beats an extra half-session for most beginners." }
      ],
      key: [
        "7–9 hours of sleep is a training decision, not a lifestyle detail.",
        "Muscles need 48–72 h between hard sessions — full-body M/W/F handles this.",
        "Under-recovery shows up as heavy weights, bad sleep, and dread; the fix is rest."
      ]
    },
    {
      id: "r-protein",
      title: "Protein & eating to build",
      tag: "Nutrition",
      lead: "You can't build a wall without bricks. Protein is the brick; the rest of your diet is the delivery schedule.",
      illo: `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
        <text class="txta" x="24" y="30">Daily protein target: ~1.6 g per kg bodyweight</text>
        <rect class="fl2" x="24" y="48" width="332" height="34" rx="9"/>
        <rect class="fl" x="24" y="48" width="240" height="34" rx="9" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:1.5"/>
        <text class="txt" x="36" y="70">70 kg person ≈ 110 g protein/day</text>
        <text class="txta" x="24" y="118">Spread across the day:</text>
        <circle class="fl" cx="60" cy="160" r="24" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:1.5"/>
        <circle class="fl" cx="150" cy="160" r="24" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:1.5"/>
        <circle class="fl" cx="240" cy="160" r="24" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:1.5"/>
        <circle class="fl" cx="330" cy="160" r="24" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:1.5"/>
        <text class="txt" x="44" y="165">~30g</text>
        <text class="txt" x="134" y="165">~30g</text>
        <text class="txt" x="224" y="165">~30g</text>
        <text class="txt" x="314" y="165">~30g</text>
        <text class="txt" x="40" y="206">breakfast</text>
        <text class="txt" x="136" y="206">lunch</text>
        <text class="txt" x="224" y="206">dinner</text>
        <text class="txt" x="312" y="206">snack</text>
      </svg>`,
      caption: "Target ~1.6 g/kg/day, split into 3–4 protein-containing meals.",
      body: [
        { h: "The numbers that matter" },
        { list: [
          "<strong>Daily total: ~1.6 g protein per kg of body weight</strong> (0.7 g/lb) captures nearly all the muscle-building benefit; up to 2.2 g/kg is fine and useful when dieting.",
          "<strong>Per meal: 25–40 g</strong> of quality protein, 3–4 times a day, beats one giant protein dinner.",
          "<strong>Timing:</strong> the famous \"anabolic window\" is hours wide, not minutes. Total daily intake dominates; eat a normal protein meal within a few hours of training and you're covered."
        ]},
        { h: "Where to get it" },
        { table: {
          head: ["Food", "Protein (approx.)"],
          rows: [
            ["Chicken breast, 150 g", "~45 g"],
            ["Eggs, 3 large", "~19 g"],
            ["Greek yogurt, 200 g", "~20 g"],
            ["Lentils/beans, 1 cup cooked", "~18 g"],
            ["Paneer, 100 g", "~18 g"],
            ["Tofu, 150 g", "~18 g"],
            ["Whey shake, 1 scoop", "~24 g"],
            ["Milk, 1 large glass", "~10 g"]
          ]
        }},
        { h: "Calories: the direction setter" },
        { list: [
          "<strong>Building muscle fastest:</strong> small surplus (+200–400 kcal/day). Expect some fat gain alongside.",
          "<strong>Losing fat while keeping muscle:</strong> moderate deficit + high protein + keep lifting. The lifting is what tells your body to keep the muscle.",
          "<strong>Beginners' bonus:</strong> new lifters can gain muscle while losing fat (\"recomposition\") — eat around maintenance with high protein and let training do the work."
        ]},
        { note: "<b>Supplements in one line:</b> whey protein is convenient food, not magic; creatine monohydrate (3–5 g daily) is the only performance supplement with overwhelming evidence; everything else is optional at best." }
      ],
      key: [
        "~1.6 g protein per kg per day, spread over 3–4 meals.",
        "Total daily protein beats timing tricks — the \"window\" is hours wide.",
        "Creatine (3–5 g/day) is the one supplement with strong evidence."
      ]
    },
    {
      id: "r-soreness",
      title: "Soreness, pain & training around problems",
      tag: "Safety",
      lead: "Learning to tell productive discomfort from warning signs is what keeps you training for decades.",
      illo: `<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg">
        <rect class="fl" x="20" y="30" width="165" height="160" rx="14" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:1.5"/>
        <text class="txta" x="40" y="60" style="fill:var(--teal)">NORMAL ✓</text>
        <text class="txt" x="36" y="88">dull ache in the MUSCLE</text>
        <text class="txt" x="36" y="108">both sides equally</text>
        <text class="txt" x="36" y="128">starts 24–48 h after</text>
        <text class="txt" x="36" y="148">fades in 2–3 days</text>
        <text class="txt" x="36" y="168">eases as you move</text>
        <rect class="fl" x="195" y="30" width="165" height="160" rx="14" style="fill:rgba(255,92,108,.12);stroke:var(--red);stroke-width:1.5"/>
        <text class="txta" x="215" y="60" style="fill:var(--red)">WARNING ✗</text>
        <text class="txt" x="211" y="88">sharp / stabbing / electric</text>
        <text class="txt" x="211" y="108">IN a joint, one side</text>
        <text class="txt" x="211" y="128">during the rep itself</text>
        <text class="txt" x="211" y="148">swelling or instability</text>
        <text class="txt" x="211" y="168">worsens day by day</text>
      </svg>`,
      caption: "The two columns worth memorizing: muscle ache vs joint warning.",
      body: [
        { h: "DOMS — the normal one" },
        { p: "Delayed-onset muscle soreness peaks 24–72 hours after novel or hard training, lives in the belly of the muscle, hits both sides symmetrically, and fades within days. It's caused mainly by unaccustomed <em>lengthening</em> contractions, shrinks dramatically as you repeat the exercise (the \"repeated bout effect\"), and is <strong>not</strong> a measure of workout quality." },
        { list: [
          "Best treatment: light movement, normal sleep, patience. Gentle training of sore muscles is safe and often helps.",
          "Extremely sore? You escalated too fast — grow volume gradually.",
          "Never sore? Meaningless — check the logbook, not your soreness."
        ]},
        { h: "Warning-sign pain" },
        { p: "Sharp, localized, one-sided pain — especially <em>in a joint, during the movement</em> — is a stop signal for that exercise today. Most such flare-ups settle with a few days of avoiding the aggravating movement. See a professional for: pain that worsens over a week, swelling, numbness/tingling, instability, or anything from a specific \"pop.\"" },
        { h: "Training around, not through" },
        { list: [
          "A cranky joint rarely means stop training — it means modify. Shoulder grumbles during barbell bench? Try neutral-grip dumbbell or machine presses; keep training pain-free ranges.",
          "Reduce range of motion to the pain-free zone, lighten the load, slow the tempo — in that order.",
          "Keep training everything else. A tweaked shoulder doesn't excuse the legs.",
          "The habit of showing up modified, instead of quitting for a month, is what separates decade-lifters from serial restarters."
        ]}
      ],
      key: [
        "Muscle soreness 1–2 days after training = normal, fades, means little.",
        "Sharp one-sided joint pain during a rep = stop that exercise today.",
        "Modify (angle, range, load) and keep training the rest of the body."
      ]
    },
    {
      id: "r-mistakes",
      title: "The seven classic beginner mistakes",
      tag: "Synthesis",
      lead: "Every one of these is avoidable with what you now know. Consider this the final boss of the curriculum.",
      illo: `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
        <path class="ac" d="M60 190 Q120 60 320 44" style="stroke-width:4"/>
        <path class="ln2 dash" d="M60 190 Q200 180 250 120 Q270 84 240 70 Q210 62 214 96 Q222 140 320 150" style="stroke:var(--ink-faint)"/>
        <circle cx="60" cy="190" r="7" fill="var(--accent2)"/>
        <text class="txt" x="40" y="214">start</text>
        <text class="txta" x="252" y="30">consistent basics</text>
        <text class="txt" x="240" y="178">program-hopping,</text>
        <text class="txt" x="240" y="192">shortcuts, restarts</text>
      </svg>`,
      caption: "Two lifters, one year: the straight line of boring consistency beats the loops of optimization.",
      body: [
        { olist: [
          "<strong>Program hopping.</strong> Switching plans every 3 weeks resets progress each time. Any sensible program run for 6 months beats six perfect programs run for a month each.",
          "<strong>Training too easy.</strong> Sets stopped 5+ reps from failure feel like exercise but whisper too quietly for muscle to hear. Work at 1–2 RIR.",
          "<strong>Training too hard, too soon.</strong> The opposite crash: daily failure training, zero rest days, six-day splits in week one → burnout or injury by month two. Intensity is earned gradually.",
          "<strong>Skipping legs and back.</strong> The mirror shows chest and arms; health, strength, and posture live in the legs, glutes, and back — the biggest health-payoff muscles you studied in module one.",
          "<strong>Ignoring nutrition and sleep.</strong> Training 4 hours a week can't outvote 164 hours of under-eating and under-sleeping. Protein target + sleep target = half the results.",
          "<strong>Not tracking anything.</strong> No log means no progressive overload, just repeated workouts. The notebook is the difference between exercising and training.",
          "<strong>Waiting for perfect.</strong> Perfect program, perfect gym, perfect week — none exist. A mediocre workout done today beats an optimal one postponed forever."
        ]},
        { h: "The whole curriculum in four lines" },
        { list: [
          "Train the six patterns ~2× a week, mostly at 1–2 reps in reserve.",
          "Add a little weight or a rep whenever you can; log it.",
          "Eat ~1.6 g/kg protein; sleep 7–9 hours.",
          "Keep showing up for years. That's genuinely the entire secret."
        ]},
        { note: "<b>You've finished the curriculum.</b> Retake the quizzes to lock it in, and use the Body Map tab to review any muscle in seconds at the gym." }
      ],
      key: [
        "Consistency on a boring plan beats optimization loops every time.",
        "Most beginner failure is effort miscalibration: too easy or too much too soon.",
        "Patterns 2×/week + progression + protein + sleep = the entire formula."
      ]
    }
  ],
  quiz: [
    {
      q: "The right kind of warm-up before lifting is…",
      options: [
        "20 minutes of static stretching",
        "Raise (easy cardio) → mobilize (dynamic moves) → ramp (light sets)",
        "None — jump straight to heavy weights",
        "A full cardio workout first"
      ],
      answer: 1,
      explain: "Short and specific: raise the temperature, move through the ranges dynamically, then rehearse the first lift with lighter sets. Static stretching goes after training."
    },
    {
      q: "How long does a hard-trained muscle typically need before its next hard session?",
      options: ["6 hours", "24 hours", "48–72 hours", "One week"],
      answer: 2,
      explain: "48–72 hours covers repair and adaptation for most sessions — which is why Mon/Wed/Fri full-body works so neatly."
    },
    {
      q: "A solid daily protein target for someone building muscle is about…",
      options: ["0.4 g per kg bodyweight", "1.6 g per kg bodyweight", "5 g per kg bodyweight", "Protein doesn't matter"],
      answer: 1,
      explain: "~1.6 g/kg/day captures nearly all the benefit in research; spreading it across 3–4 meals of 25–40 g each is the practical pattern."
    },
    {
      q: "Which pain pattern is a warning sign rather than normal soreness?",
      options: [
        "Dull ache in both quads two days after squats",
        "Sharp pinch inside one shoulder during a pressing rep",
        "General muscle fatigue at the end of a set",
        "Mild stiffness that eases as you warm up"
      ],
      answer: 1,
      explain: "Sharp, one-sided, in-the-joint, during-the-rep pain says stop that exercise today and modify. Symmetric muscle ache a day or two later is ordinary DOMS."
    },
    {
      q: "Being very sore after a workout means…",
      options: [
        "It was a highly effective workout",
        "Mostly that the exercise was new or you escalated quickly — soreness doesn't measure quality",
        "You should skip the next two weeks",
        "You need more protein immediately"
      ],
      answer: 1,
      explain: "DOMS tracks novelty, not growth. The logbook — weights and reps trending up — is the real measure of whether training is working."
    },
    {
      q: "Which single supplement has overwhelming evidence for strength training?",
      options: ["BCAAs", "Fat burners", "Creatine monohydrate (3–5 g/day)", "Testosterone boosters"],
      answer: 2,
      explain: "Creatine monohydrate is cheap, safe, and consistently shown to improve strength and muscle gain. Whey is convenient food; most other supplements are marketing."
    }
  ]
});
