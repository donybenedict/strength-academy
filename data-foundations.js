/* Module 1 — Foundations */
window.MODULES = window.MODULES || [];

window.MODULES.push({
  id: "foundations",
  icon: "🏛️",
  title: "Foundations",
  desc: "Why strength training matters, how muscle actually grows, and the language of the gym.",
  lessons: [
    {
      id: "f-why",
      title: "Why strength training matters",
      tag: "Big picture",
      lead: "Resistance training is one of the highest-return health habits known — and the biggest gains come from the first small doses.",
      illo: `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="40" y1="190" x2="360" y2="190"/>
        <line class="gr" x1="40" y1="190" x2="40" y2="20"/>
        <path class="ac" d="M40 185 Q90 70 160 48 Q240 30 350 38" style="stroke-width:4"/>
        <circle cx="120" cy="58" r="6" fill="var(--accent2)"/>
        <line class="tl dash" x1="120" y1="58" x2="120" y2="190"/>
        <text class="txta" x="128" y="52">Biggest gains happen here</text>
        <text class="txt" x="60" y="212">0</text>
        <text class="txt" x="95" y="212">1–2 sessions/week</text>
        <text class="txt" x="255" y="212">More training →</text>
        <text class="txt" x="8" y="30" transform="rotate(-90 14 110)" >Health benefit →</text>
      </svg>`,
      caption: "The dose–response curve: going from zero to 1–2 sessions per week produces the steepest health improvement.",
      body: [
        { h: "What the evidence shows" },
        { p: "Large population studies consistently link regular resistance training with <strong>10–20% lower all-cause mortality</strong>, lower rates of cardiovascular disease, and reduced risk of type 2 diabetes. Crucially, most of that benefit appears with just <strong>30–60 minutes per week</strong> — you do not need to live in the gym." },
        { list: [
          "<strong>Muscle is metabolic armor.</strong> Skeletal muscle is your largest site of glucose disposal. More muscle = better blood sugar control and insulin sensitivity.",
          "<strong>Bone density.</strong> Loading bones through lifting stimulates them to stay dense — the best-known defense against osteoporosis and fractures later in life.",
          "<strong>Sarcopenia insurance.</strong> Adults lose roughly 3–8% of muscle mass per decade after 30, accelerating after 60. Training slows, stops, or reverses this.",
          "<strong>Function and independence.</strong> Getting off the floor, carrying groceries, climbing stairs — leg and grip strength strongly predict independence in old age.",
          "<strong>Mental health.</strong> Resistance training reliably reduces symptoms of anxiety and depression in trials, comparable in effect to aerobic exercise."
        ]},
        { h: "Strength vs. cardio — not either/or" },
        { p: "Aerobic exercise and strength training protect health through different pathways, and the combination beats either alone. But if you currently do neither, resistance training is arguably the higher-leverage place to start, because muscle and bone are the tissues that decline by default with age." },
        { note: "<b>Minimum effective dose:</b> two full-body sessions per week, covering all major muscle groups, is enough to capture most of the health benefit. Everything beyond that is refinement." }
      ],
      key: [
        "30–60 min/week of lifting is linked with 10–20% lower all-cause mortality.",
        "Muscle protects blood sugar, bones, joints, mood, and independence.",
        "The first 1–2 weekly sessions give the steepest benefit — start small."
      ]
    },
    {
      id: "f-how",
      title: "How muscle actually grows",
      tag: "Physiology",
      lead: "Muscle doesn't grow in the gym — it grows in the 24–72 hours after, when your body repairs the stress you applied.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <text class="txta" x="20" y="24">1. Stimulus</text>
        <rect class="fl2" x="20" y="34" width="100" height="44" rx="10"/>
        <path class="ln2" d="M35 56 h70" style="stroke:var(--accent)"/>
        <path class="ln2" d="M45 48 v16 M95 48 v16" style="stroke:var(--accent)"/>
        <text class="txt" x="28" y="94">Hard sets create</text>
        <text class="txt" x="28" y="107">micro-stress in fibers</text>
        <path class="ln2" d="M130 56 h30 m-8 -6 l8 6 l-8 6"/>
        <text class="txta" x="170" y="24">2. Recovery</text>
        <rect class="fl2" x="170" y="34" width="100" height="44" rx="10"/>
        <path class="tl" d="M185 62 q10 -14 20 0 q10 14 20 0 q10 -14 20 0"/>
        <text class="txt" x="176" y="94">Sleep + protein fuel</text>
        <text class="txt" x="176" y="107">the repair process</text>
        <path class="ln2" d="M280 56 h30 m-8 -6 l8 6 l-8 6"/>
        <text class="txta" x="318" y="24">3. Adaptation</text>
        <rect class="fl2" x="315" y="34" width="55" height="44" rx="10"/>
        <path class="ln2" d="M328 68 v-20 m8 20 v-26 m8 26 v-32" style="stroke:var(--accent2)"/>
        <text class="txt" x="300" y="94">Fiber rebuilt slightly</text>
        <text class="txt" x="300" y="107">bigger &amp; stronger</text>
        <text class="txt" x="20" y="140">Muscle fiber cross-section over months of training:</text>
        <circle cx="70" cy="185" r="22" class="fl2"/>
        <circle cx="70" cy="185" r="12" class="fl"/>
        <circle cx="180" cy="185" r="30" class="fl2"/>
        <circle cx="180" cy="185" r="19" class="fl"/>
        <circle cx="300" cy="185" r="38" class="fl2"/>
        <circle cx="300" cy="185" r="27" class="fl"/>
        <path class="ln2" d="M100 185 h40 m-8 -5 l8 5 l-8 5 M218 185 h40 m-8 -5 l8 5 l-8 5"/>
      </svg>`,
      caption: "Stimulus → recovery → adaptation. Repeat the cycle and fibers thicken over months.",
      body: [
        { h: "The adaptation cycle" },
        { p: "When you take a set close to the point where you couldn't do another clean rep, muscle fibers experience <strong>mechanical tension</strong> — the primary growth signal. Your body responds by adding contractile protein to the stressed fibers, making them slightly thicker (hypertrophy) and better coordinated (strength)." },
        { h: "Two kinds of \"getting stronger\"" },
        { list: [
          "<strong>Neural adaptation (weeks 1–8):</strong> your nervous system learns to recruit more fibers and coordinate them. Beginners gain strength fast without visible muscle change — this is normal and real progress.",
          "<strong>Hypertrophy (months+):</strong> actual fiber thickening. Slower, requires consistent training, adequate protein, and sleep."
        ]},
        { h: "What the muscle needs from you" },
        { list: [
          "<strong>Tension:</strong> sets taken within ~0–4 reps of failure. Easy sets barely count.",
          "<strong>Volume:</strong> roughly 5–15 hard sets per muscle per week is the productive zone for most people.",
          "<strong>Protein:</strong> ~1.6 g per kg of body weight daily gives the raw material.",
          "<strong>Rest:</strong> a muscle typically needs 48–72 hours before it's ready to be trained hard again."
        ]},
        { note: "<b>Soreness is not the goal.</b> DOMS (delayed-onset muscle soreness) mostly reflects novelty, not growth. You can build muscle for years while rarely getting very sore." }
      ],
      key: [
        "Growth = stimulus (hard sets) + recovery (protein, sleep) repeated over months.",
        "Early strength gains are mostly your nervous system learning — keep going.",
        "5–15 challenging sets per muscle per week is the productive range."
      ]
    },
    {
      id: "f-principles",
      title: "The four rules that drive results",
      tag: "Principles",
      lead: "Every effective program, no matter how it looks, obeys the same four principles.",
      illo: `<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg">
        <path class="gr" d="M30 200 h320"/>
        <rect class="fl2" x="40" y="160" width="70" height="40" rx="6"/>
        <rect class="fl2" x="120" y="130" width="70" height="70" rx="6"/>
        <rect class="fl2" x="200" y="95" width="70" height="105" rx="6"/>
        <rect class="fl" x="280" y="55" width="70" height="145" rx="6" style="stroke:var(--accent);stroke-width:2"/>
        <text class="txt" x="52" y="185">Week 1</text>
        <text class="txt" x="132" y="185">Week 4</text>
        <text class="txt" x="212" y="185">Week 8</text>
        <text class="txta" x="290" y="185">Week 12</text>
        <path class="ac2" d="M75 150 L155 120 L235 85 L315 45" class="dash" style="stroke-dasharray:6 5"/>
        <text class="txta" x="120" y="30">Progressive overload: small, steady increases</text>
      </svg>`,
      caption: "Progress comes from gradually doing a little more over time — not from any single heroic workout.",
      body: [
        { h: "1 · Progressive overload" },
        { p: "The master principle. Your body adapts to what you ask of it, then stops adapting unless you ask for slightly more: an extra rep, a little more weight, one more set, or better form through a fuller range of motion. Track your lifts — if the numbers slowly climb over months, the program is working." },
        { h: "2 · Specificity" },
        { p: "You get better at exactly what you practice. Want stronger legs? Train legs. Want a stronger squat specifically? Squat. This is also why machines, free weights, and bodyweight all \"work\" — they're just different ways of loading the same muscles." },
        { h: "3 · Recovery is where growth happens" },
        { p: "Training provides the signal; food and sleep provide the construction. Chronically under-slept or under-fed lifters plateau no matter how hard they train. Recovery is a skill, not a rest day you feel guilty about." },
        { h: "4 · Consistency beats intensity" },
        { p: "An unspectacular program done every week for a year crushes a perfect program abandoned in March. Muscle responds to accumulated work. Design your training around the schedule you can actually keep." },
        { note: "<b>Rule of thumb:</b> when you can complete all prescribed reps with good form, add ~2.5 kg (upper body) or ~5 kg (lower body), or add one rep per set. Small steps, forever." }
      ],
      key: [
        "Progressive overload: gradually do a bit more — that IS the program.",
        "Specificity: train the muscles and movements you want to improve.",
        "Recovery and consistency matter more than any single workout."
      ]
    },
    {
      id: "f-outsized",
      title: "The muscles with outsized health payoffs",
      tag: "Prioritization",
      lead: "All muscles matter, but a handful punch far above their weight for long-term health. If time is limited, bias toward these.",
      illo: { view: "front", highlight: ["quads", "abs", "forearms", "shoulders"] },
      caption: "Front view — and on the back: glutes, hamstrings and the entire back chain (next module has each in detail).",
      body: [
        { h: "The health-priority hierarchy" },
        { table: {
          head: ["Rank", "Muscle group", "Why it's outsized"],
          rows: [
            ["1", "<strong>Legs &amp; glutes</strong> (quads, glutes, hamstrings)", "Largest muscle mass in the body → biggest metabolic effect on blood sugar; leg strength predicts mobility, fall risk, and independence in aging."],
            ["2", "<strong>Back chain</strong> (lats, traps, erectors)", "Counteracts sitting posture, protects the spine, prevents the most common source of disability — low-back pain."],
            ["3", "<strong>Core</strong> (abs, obliques, deep stabilizers)", "Transfers force between upper and lower body and braces the spine in every real-world lift."],
            ["4", "<strong>Grip &amp; forearms</strong>", "Grip strength is one of the strongest simple predictors of all-cause mortality in large studies — a proxy for total-body strength."],
            ["5", "<strong>Chest, shoulders, arms</strong>", "Important for pushing function and aesthetics, but smaller systemic health impact than the groups above."]
          ]
        }},
        { h: "Why legs top the list" },
        { p: "Your thighs and glutes hold more muscle than the rest of your body combined. Training them consumes the most glucose, stimulates the largest hormonal and metabolic response, and directly maintains your ability to walk, climb, and get up from the ground — the abilities people lose first with age." },
        { h: "Why grip is a famous marker" },
        { p: "Grip strength itself isn't magic — it's a convenient window into total muscle health, which is why doctors use hand dynamometers in longevity research. Deadlifts, rows, and carries train it automatically; you rarely need dedicated grip work as a beginner." },
        { note: "<b>Practical rule:</b> in any week, make sure you've done a squat pattern, a hinge pattern, a pull, and a carry or grip challenge. That covers ranks 1–4 automatically." }
      ],
      key: [
        "Legs & glutes are #1: biggest mass, biggest metabolic and longevity payoff.",
        "Back and core protect the spine — the most common site of disability.",
        "Grip strength is a top predictor of healthy aging; deadlifts and rows train it free."
      ]
    },
    {
      id: "f-language",
      title: "Gym vocabulary, decoded",
      tag: "Reference",
      lead: "Learn these terms once and every program, article, and lesson in this app becomes readable.",
      illo: `<svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg">
        <rect class="fl2" x="25" y="30" width="330" height="56" rx="12"/>
        <circle cx="60" cy="58" r="14" class="fl"/><text class="txta" x="54" y="63">1</text>
        <circle cx="100" cy="58" r="14" class="fl"/><text class="txta" x="94" y="63">2</text>
        <circle cx="140" cy="58" r="14" class="fl"/><text class="txta" x="132" y="63">3</text>
        <text class="txt" x="170" y="50">3 repetitions ("reps")</text>
        <text class="txt" x="170" y="68">= 1 set of 3</text>
        <rect class="fl2" x="25" y="110" width="330" height="56" rx="12"/>
        <rect class="fl" x="45" y="126" width="60" height="24" rx="6"/><text class="txta" x="58" y="143">Set 1</text>
        <text class="txt" x="115" y="143">rest 2 min</text>
        <rect class="fl" x="185" y="126" width="60" height="24" rx="6"/><text class="txta" x="198" y="143">Set 2</text>
        <text class="txt" x="255" y="143">rest 2 min</text>
        <rect class="fl" x="45" y="170" width="0" height="0"/>
        <text class="txt" x="25" y="192">"3×8" means: 3 sets of 8 reps, resting between sets.</text>
      </svg>`,
      caption: "Reps live inside sets; rest separates sets. \"3×8\" = three sets of eight reps.",
      body: [
        { table: {
          head: ["Term", "Meaning"],
          rows: [
            ["<strong>Rep</strong>", "One complete movement — e.g., lowering into a squat and standing back up."],
            ["<strong>Set</strong>", "A group of reps done back-to-back before resting. \"3×8\" = 3 sets of 8 reps."],
            ["<strong>1RM</strong>", "One-rep max — the heaviest weight you could lift once. Programs often prescribe percentages of it."],
            ["<strong>Failure</strong>", "The point where you can't complete another rep with good form."],
            ["<strong>RIR</strong>", "Reps in reserve — how many reps you had left. \"2 RIR\" = stopped 2 short of failure. The sweet spot for most training is 0–3 RIR."],
            ["<strong>RPE</strong>", "Rate of perceived exertion, 1–10. RPE 8 ≈ 2 reps left in the tank."],
            ["<strong>Compound lift</strong>", "Multi-joint exercise using several muscle groups (squat, deadlift, press, row)."],
            ["<strong>Isolation lift</strong>", "Single-joint exercise targeting one muscle (biceps curl, leg extension)."],
            ["<strong>Hypertrophy</strong>", "Muscle growth in size."],
            ["<strong>Concentric / eccentric</strong>", "Lifting (muscle shortens) / lowering (muscle lengthens) phase. Control the eccentric — it drives growth."],
            ["<strong>Tempo</strong>", "Speed of a rep, e.g. \"3-1-1\" = 3s lowering, 1s pause, 1s lifting."],
            ["<strong>Superset</strong>", "Two exercises done back-to-back without rest, usually for opposite muscles."],
            ["<strong>Working set</strong>", "A genuinely hard set — as opposed to warm-up sets with lighter weight."],
            ["<strong>PR</strong>", "Personal record — your best-ever weight, reps, or time."],
            ["<strong>Deload</strong>", "A planned easy week (~50–60% of normal work) to shed fatigue."],
            ["<strong>ROM</strong>", "Range of motion — how far a joint travels during a rep. Fuller ROM generally builds more muscle."]
          ]
        }},
        { note: "<b>Most used in this app:</b> reps, sets, RIR, compound vs isolation. If you know those four, you can read any beginner program." }
      ],
      key: [
        "\"3×8\" = 3 sets of 8 reps with rest between sets.",
        "RIR (reps in reserve) is how effort is measured — train mostly at 0–3 RIR.",
        "Compound lifts work many muscles at once; isolation lifts target one."
      ]
    }
  ],
  quiz: [
    {
      q: "Roughly how much weekly resistance training captures most of the mortality-risk benefit seen in studies?",
      options: ["30–60 minutes per week", "5–6 hours per week", "At least an hour every day", "10 minutes per month"],
      answer: 0,
      explain: "Population studies show the biggest drop in all-cause mortality risk at just 30–60 minutes of lifting per week — the dose–response curve is steepest at the start."
    },
    {
      q: "In your first two months of lifting, strength jumps quickly but muscles barely look different. Why?",
      options: [
        "The program isn't working yet",
        "Early gains are mostly your nervous system learning to recruit fibers",
        "Muscle can only grow after one year of training",
        "You're losing fat at the same rate you're gaining muscle"
      ],
      answer: 1,
      explain: "Neural adaptation dominates the first ~8 weeks: better fiber recruitment and coordination. Visible hypertrophy takes months of consistent training."
    },
    {
      q: "What is progressive overload?",
      options: [
        "Training to complete exhaustion every session",
        "Gradually increasing weight, reps, or sets over time",
        "Switching exercises every workout to confuse the muscle",
        "Only lifting maximal weights"
      ],
      answer: 1,
      explain: "Progressive overload means asking slightly more of your body over time — an extra rep here, 2.5 kg there. It's the master principle behind all progress."
    },
    {
      q: "Which muscle group offers the biggest metabolic and longevity payoff per hour of training?",
      options: ["Biceps and triceps", "Chest", "Legs and glutes", "Neck"],
      answer: 2,
      explain: "The thighs and glutes hold more muscle than the rest of the body combined — training them has the largest effect on glucose metabolism, mobility, and independent aging."
    },
    {
      q: "Grip strength shows up in longevity research because…",
      options: [
        "Strong hands directly prevent heart disease",
        "It's an easy-to-measure proxy for total-body muscle health",
        "Forearms are the body's largest muscle group",
        "Weak grip causes poor posture"
      ],
      answer: 1,
      explain: "Grip is measured with a simple dynamometer and correlates strongly with overall strength and muscle mass — which is what actually drives the health association."
    },
    {
      q: "\"3×8 at 2 RIR\" means:",
      options: [
        "3 reps of 8 sets, resting 2 minutes",
        "3 sets of 8 reps, stopping each set 2 reps short of failure",
        "8 sets of 3 reps at 2% of your max",
        "3 exercises, 8 minutes each, 2 rest days"
      ],
      answer: 1,
      explain: "3 sets × 8 reps, with each set ending when you could still do about 2 more clean reps (2 reps in reserve)."
    }
  ]
});
