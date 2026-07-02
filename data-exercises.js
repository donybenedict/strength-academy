/* Module 3 — Essential Exercises */
window.MODULES = window.MODULES || [];

window.MODULES.push({
  id: "exercises",
  icon: "🏋️",
  title: "Essential Exercises",
  desc: "One flagship exercise per movement pattern — setup, form cues, mistakes, and alternatives.",
  lessons: [
    {
      id: "e-squat",
      title: "The Squat",
      tag: "Pattern · squat",
      lead: "Sit down, stand up — against gravity plus load. The most complete lower-body exercise there is.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="30" y1="216" x2="350" y2="216"/>
        <circle class="ln" cx="152" cy="60" r="13"/>
        <path class="ln" d="M146 74 L128 152"/>
        <path class="ln" d="M128 152 L188 160"/>
        <path class="ln" d="M188 160 L172 212"/>
        <path class="ln" d="M158 212 L200 212"/>
        <path class="ln" d="M148 84 L186 106"/>
        <rect class="fl" x="180" y="92" width="22" height="28" rx="5" style="fill:var(--accent)"/>
        <line class="ac2 dash" x1="60" y1="155" x2="320" y2="155"/>
        <text class="txta" x="228" y="148">hip crease at/below knee</text>
        <path class="tl" d="M128 190 v18"/>
        <text class="txt" x="60" y="205">weight mid-foot</text>
        <path class="ac2" d="M110 120 q-18 20 -6 44 m-4 -12 l4 12 l10 -6"/>
        <text class="txt" x="42" y="112">sit hips</text>
        <text class="txt" x="42" y="126">down &amp; back</text>
      </svg>`,
      caption: "Goblet squat, bottom position: chest tall, knees tracking over toes, hip crease near knee level.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Quads and glutes</strong> as prime movers; adductors, hamstrings, erectors, and core as the support crew. One movement, half the body." },
        { h: "How to do it (goblet squat — the best first version)" },
        { olist: [
          "Hold one dumbbell vertically against your chest, elbows tucked.",
          "Stand with feet shoulder-width, toes turned out slightly (10–20°).",
          "Take a breath, brace your core, and sit down and back — knees travel forward over the toes; that's normal and safe.",
          "Descend as deep as you can while your heels stay down and back stays tall — ideally hip crease to knee level.",
          "Drive the whole foot into the floor and stand up. Exhale at the top."
        ]},
        { h: "Form cues that fix 90% of problems" },
        { list: [
          "<strong>\"Whole foot\":</strong> pressure spread across heel and forefoot — never on tiptoes.",
          "<strong>\"Knees out\":</strong> knees track in line with the toes, not caving inward.",
          "<strong>\"Proud chest\":</strong> keeps the spine neutral without over-arching."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Cutting depth: half squats train half the muscle. Go as deep as your mobility allows with heels down.",
          "Knees caving in on the way up — think \"push the floor apart\".",
          "Rushing the descent: 2 seconds down, controlled, builds more muscle and better positions."
        ]},
        { h: "Progression path" },
        { p: "Bodyweight squat → goblet squat → barbell back squat (or hack squat/leg press if barbells aren't your goal). When a goblet squat with a third of your body weight feels solid for 10 reps, you're ready for the barbell." }
      ],
      key: [
        "Quads + glutes + core in one lift; the goblet squat is the ideal entry version.",
        "Whole foot down, knees over toes, chest proud, full depth.",
        "Knees traveling forward is normal — knees caving inward is the real fault."
      ]
    },
    {
      id: "e-hinge",
      title: "The Deadlift & Romanian Deadlift",
      tag: "Pattern · hinge",
      lead: "Picking a weight off the floor with hips, not spine — the most direct rehearsal of real life in the gym.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="30" y1="216" x2="350" y2="216"/>
        <circle class="ln" cx="250" cy="60" r="13"/>
        <path class="ln" d="M240 72 L168 122"/>
        <path class="ln" d="M168 122 L226 160"/>
        <path class="ln" d="M226 160 L240 212"/>
        <path class="ln" d="M228 212 L262 212"/>
        <path class="ln" d="M238 78 L247 180"/>
        <circle class="ac" cx="249" cy="186" r="26"/>
        <circle cx="249" cy="186" r="4" fill="var(--accent)"/>
        <line class="tl dash" x1="150" y1="108" x2="262" y2="60"/>
        <text class="txt" x="52" y="94">flat back,</text>
        <text class="txt" x="52" y="108">hinge at hips</text>
        <path class="ac2" d="M150 150 q20 -26 46 -34 m-14 -2 l14 2 l-4 13"/>
        <text class="txta" x="60" y="176">hips push back</text>
        <text class="txt" x="286" y="196">bar stays</text>
        <text class="txt" x="286" y="210">close to legs</text>
      </svg>`,
      caption: "Hinge position: flat back, hips back, shoulders over the bar, bar against the shins.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Glutes, hamstrings, and spinal erectors</strong> — the entire posterior chain — plus lats, traps, and grip just from holding the bar. No exercise trains more muscle at once." },
        { h: "How to do it (Romanian deadlift — learn this first)" },
        { olist: [
          "Stand holding a bar or two dumbbells at your thighs, feet hip-width.",
          "Soften the knees slightly and lock that knee angle.",
          "Push your hips straight back — the weight slides down your thighs, back stays flat.",
          "Stop when you feel a strong hamstring stretch (usually just below the knee).",
          "Drive hips forward to stand. Squeeze glutes at the top; don't lean back."
        ]},
        { p: "The <strong>conventional deadlift</strong> is the same hinge, starting from the floor with more knee bend. Master the RDL pattern first — it teaches the hip-back motion with lighter load." },
        { h: "Form cues" },
        { list: [
          "<strong>\"Close the car door with your hips\":</strong> the movement is hips back, not torso down.",
          "<strong>\"Proud chest, long spine\":</strong> neutral back from tailbone to skull.",
          "<strong>\"Bar shaves the legs\":</strong> the farther the weight drifts forward, the more your low back pays for it."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Rounding the back to reach lower — depth comes from hamstring flexibility, not spine flexion.",
          "Squatting the weight up (knees forward, hips dropping) instead of hinging.",
          "Yanking the bar off the floor — take the slack out, then push the floor away."
        ]}
      ],
      key: [
        "The hinge trains glutes, hamstrings, erectors, and grip in one lift.",
        "Hips back, flat back, weight close to the legs.",
        "Learn the Romanian deadlift before the from-the-floor deadlift."
      ]
    },
    {
      id: "e-pushup",
      title: "The Push-Up & Bench Press",
      tag: "Pattern · horizontal push",
      lead: "The push-up is a moving plank with a press attached; the bench press is the same motion with a loadable barbell.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="20" y1="216" x2="360" y2="216"/>
        <circle class="ln" cx="76" cy="102" r="12"/>
        <path class="ln" d="M88 112 L210 146 L318 176"/>
        <path class="ln" d="M318 176 L330 212"/>
        <path class="ln" d="M96 116 L98 168 L96 212"/>
        <line class="tl dash" x1="62" y1="94" x2="336" y2="170"/>
        <text class="txt" x="120" y="86">one straight line: head → heel</text>
        <path class="ac2" d="M60 140 v40 m-8 -12 l8 12 l8 -12"/>
        <text class="txta" x="24" y="132">chest to</text>
        <text class="txta" x="24" y="146">floor</text>
        <text class="txt" x="150" y="205">elbows ~45° from torso, hands under shoulders</text>
      </svg>`,
      caption: "Push-up top position: rigid plank from head to heel, hands under shoulders.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Chest, front delts, triceps</strong> — plus the entire core, which must hold the plank while you press." },
        { h: "How to do a real push-up" },
        { olist: [
          "Hands under shoulders, body in one rigid line — squeeze glutes and brace abs.",
          "Lower under control until your chest is a fist-height from the floor, elbows about 45° from your torso.",
          "Press the floor away until arms are straight. The body moves as one plank — hips never sag or pike."
        ]},
        { h: "Scale it to your level" },
        { table: {
          head: ["Level", "Version"],
          rows: [
            ["Easier", "Hands on a bench/counter (the higher, the easier) — <em>not</em> knees-down, which breaks the plank skill"],
            ["Standard", "Floor push-up"],
            ["Harder", "Feet elevated, slow tempo, or weighted (plate on back)"]
          ]
        }},
        { h: "The bench press" },
        { p: "Same pressing pattern, lying on a bench with a barbell — the easiest push to load progressively. Setup essentials: shoulder blades pinched back and down onto the bench, feet planted, bar touching mid-chest, elbows ~45°. <strong>Always use a spotter or safety bars</strong> when going heavy; never bench heavy alone with collars on." },
        { h: "Common mistakes" },
        { list: [
          "Sagging hips (push-up) — the core fails before the chest; brace harder or elevate hands.",
          "Flaring elbows to 90° — cranks the shoulder; keep ~45°.",
          "Half reps — touch chest (bench) or fist-depth (push-up) for full muscle growth."
        ]}
      ],
      key: [
        "Push-ups scale from counter-height to weighted — a lifetime exercise.",
        "Rigid plank + elbows ~45° is the form core for both push-up and bench.",
        "Bench heavy only with a spotter or safety bars."
      ]
    },
    {
      id: "e-ohp",
      title: "The Overhead Press",
      tag: "Pattern · vertical push",
      lead: "Pressing weight overhead builds shoulders, triceps, and upper back — and preserves the overhead reach people lose with age.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="60" y1="222" x2="320" y2="222"/>
        <line class="ac" x1="120" y1="42" x2="260" y2="42"/>
        <rect class="fl" x="106" y="28" width="14" height="28" rx="4" style="fill:var(--accent)"/>
        <rect class="fl" x="260" y="28" width="14" height="28" rx="4" style="fill:var(--accent)"/>
        <circle class="ln" cx="190" cy="84" r="13"/>
        <path class="ln" d="M190 98 L190 152"/>
        <path class="ln" d="M190 152 L176 218 M190 152 L204 218"/>
        <path class="ln" d="M190 104 L162 74 L156 46"/>
        <path class="ln" d="M190 104 L218 74 L224 46"/>
        <line class="tl dash" x1="190" y1="30" x2="190" y2="160"/>
        <text class="txt" x="238" y="130">bar over mid-foot,</text>
        <text class="txt" x="238" y="144">arms locked out</text>
        <text class="txt" x="52" y="180">glutes &amp; abs</text>
        <text class="txt" x="52" y="194">squeezed tight</text>
      </svg>`,
      caption: "Lockout: bar (or dumbbells) stacked over shoulders, hips, and mid-foot in one vertical line.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>All three delt heads (front especially), triceps, upper traps</strong> — plus serious core work, since your trunk must brace to keep the weight stacked overhead." },
        { h: "How to do it (dumbbell version first)" },
        { olist: [
          "Stand with dumbbells at shoulder height, palms forward or neutral, feet hip-width.",
          "Squeeze glutes and brace abs — this prevents the lower-back lean.",
          "Press straight up until arms are locked and the weights are over your shoulders/ears.",
          "Lower under control back to shoulder height."
        ]},
        { h: "Form cues" },
        { list: [
          "<strong>\"Ribs down\":</strong> if your ribcage flares and lower back arches, the weight is too heavy.",
          "<strong>\"Head through the window\":</strong> at lockout, biceps end up beside the ears.",
          "<strong>\"Squeeze a coin between your glutes\":</strong> a rigid body is a strong pressing base."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Turning it into a standing incline press by leaning way back — that's the lower back begging you to lighten the load.",
          "Pressing in front of the head instead of finishing overhead.",
          "Using legs to bounce the weight up (that's a push press — a different, valid exercise, but not this one)."
        ]},
        { note: "<b>Mobility check:</b> if you can't raise straight arms overhead against a wall without arching your back, work on shoulder mobility while pressing lighter — don't force it." }
      ],
      key: [
        "Overhead pressing preserves overhead reach — a use-it-or-lose-it ability.",
        "Brace glutes and abs; finish with biceps by the ears.",
        "A big backward lean means the weight is too heavy."
      ]
    },
    {
      id: "e-row",
      title: "The Row",
      tag: "Pattern · horizontal pull",
      lead: "Rows build the mid-back, lats, and biceps — the direct counterweight to a life of sitting and pressing.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="30" y1="216" x2="350" y2="216"/>
        <rect class="fl2" x="60" y="140" width="120" height="16" rx="6"/>
        <path class="gr" d="M75 156 v58 M165 156 v58"/>
        <path class="ln" d="M96 128 L200 116"/>
        <circle class="ln" cx="86" cy="122" r="12"/>
        <path class="ln" d="M200 116 L232 168 L246 214"/>
        <path class="ln" d="M120 132 L120 150"/>
        <path class="ln" d="M148 128 L152 172"/>
        <rect class="fl" x="136" y="172" width="32" height="12" rx="5" style="fill:var(--accent)"/>
        <path class="ac2" d="M152 196 v-16 m-7 10 l7 -10 l7 10"/>
        <text class="txta" x="196" y="196">pull elbow to hip</text>
        <line class="tl dash" x1="76" y1="118" x2="212" y2="104"/>
        <text class="txt" x="222" y="88">back flat,</text>
        <text class="txt" x="222" y="102">supported on bench</text>
      </svg>`,
      caption: "One-arm dumbbell row: knee and hand braced on a bench, flat back, elbow driving toward the hip.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Lats, mid-traps, rhomboids, rear delts, biceps, grip.</strong> If pressing builds the mirror muscles, rowing builds the ones that hold you upright." },
        { h: "How to do it (one-arm dumbbell row)" },
        { olist: [
          "Put your left knee and left hand on a bench; right foot on the floor. Back flat like a table.",
          "Let the dumbbell hang from a straight right arm, shoulder relaxed toward the floor.",
          "Pull the elbow up and back toward your hip — not straight up toward the ceiling.",
          "Squeeze the shoulder blade at the top for a beat; lower with control to a full stretch."
        ]},
        { h: "Form cues" },
        { list: [
          "<strong>\"Elbow to hip pocket\":</strong> targets lats; elbow flaring high turns it into a rear-delt row (fine, but different).",
          "<strong>\"Start every rep from a dead hang\":</strong> full stretch = full range = more growth.",
          "<strong>\"Quiet torso\":</strong> minimal twisting; the arm and back move, the spine doesn't."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Heaving with the whole body — if the dumbbell needs momentum, it's too heavy.",
          "Shrugging the shoulder toward the ear instead of pulling the blade back.",
          "Cutting the bottom stretch to move bigger numbers."
        ]},
        { note: "<b>Balance rule from the muscles module:</b> across a week, do at least as many rowing/pulling sets as pressing sets. Your shoulders and posture will thank you for decades." }
      ],
      key: [
        "Rows train the entire upper back plus biceps and grip.",
        "Cue: pull the elbow to the hip, squeeze the blade, full stretch at the bottom.",
        "Weekly pulling volume should match or beat pressing volume."
      ]
    },
    {
      id: "e-pullup",
      title: "The Pull-Up",
      tag: "Pattern · vertical pull",
      lead: "Lifting your entire body with your hands — the gold-standard test and builder of relative upper-body strength.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <line class="ac" x1="90" y1="36" x2="290" y2="36"/>
        <path class="gr" d="M100 36 v-14 M280 36 v-14"/>
        <circle class="ln" cx="190" cy="66" r="13"/>
        <path class="ln" d="M190 80 L190 148"/>
        <path class="ln" d="M190 96 L152 62 L146 38"/>
        <path class="ln" d="M190 96 L228 62 L234 38"/>
        <path class="ln" d="M190 148 L174 186 L182 214"/>
        <path class="ln" d="M190 148 L208 186 L200 214"/>
        <path class="ac2" d="M268 120 v-44 m-9 12 l9 -12 l9 12"/>
        <text class="txta" x="284" y="96">chin over bar</text>
        <text class="txt" x="46" y="150">think: pull elbows</text>
        <text class="txt" x="46" y="164">down to your ribs</text>
      </svg>`,
      caption: "Top of a pull-up: chin over the bar, elbows driven down and back, body quiet.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Lats above all</strong>, plus biceps, rear delts, mid-back, core, and grip. Chin-ups (palms facing you) shift a little more work to the biceps and are usually slightly easier." },
        { h: "The path to your first pull-up" },
        { olist: [
          "<strong>Dead hang</strong> — hang from the bar with straight arms. Build to 30–45 seconds.",
          "<strong>Scapular pulls</strong> — from a hang, pull the shoulder blades down without bending elbows. 2×8.",
          "<strong>Negatives</strong> — jump or step to the top, then lower yourself as slowly as possible (aim 5 seconds). 3–5 singles.",
          "<strong>Band or machine assistance</strong> — assisted pull-up machine or a resistance band under the foot; reduce help over weeks.",
          "<strong>First full rep</strong> — from a dead hang, chin clearly over the bar, no kicking."
        ]},
        { h: "Form cues" },
        { list: [
          "<strong>\"Elbows to ribs\":</strong> drives the lats instead of arm-curling yourself up.",
          "<strong>Start every rep from straight arms:</strong> half pull-ups build half strength.",
          "<strong>Quiet legs:</strong> squeeze glutes to stop the swing."
        ]},
        { note: "<b>In the meantime:</b> the lat pulldown machine (next module) trains the same muscles with adjustable weight — use it in parallel while you work the progression above." }
      ],
      key: [
        "Pull-ups = lats, biceps, core, grip — the top relative-strength test.",
        "Progression: dead hang → scapular pulls → negatives → assisted → full rep.",
        "Lat pulldowns build the same muscles while you get there."
      ]
    },
    {
      id: "e-lunge",
      title: "The Split Squat & Lunge",
      tag: "Pattern · single-leg",
      lead: "Life happens one leg at a time — walking, stairs, tripping. Single-leg training builds strength plus the balance to use it.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="30" y1="216" x2="350" y2="216"/>
        <circle class="ln" cx="185" cy="58" r="13"/>
        <path class="ln" d="M185 72 L185 148"/>
        <path class="ln" d="M185 148 L242 158 L238 212"/>
        <path class="ln" d="M222 212 L256 212"/>
        <path class="ln" d="M185 148 L172 200 L128 208"/>
        <path class="ln" d="M185 88 L166 140"/>
        <rect class="fl" x="154" y="138" width="20" height="12" rx="4" style="fill:var(--accent)"/>
        <path class="ln" d="M185 88 L206 140"/>
        <rect class="fl" x="198" y="138" width="20" height="12" rx="4" style="fill:var(--accent)"/>
        <line class="tl dash" x1="185" y1="44" x2="185" y2="160"/>
        <text class="txt" x="252" y="110">torso tall,</text>
        <text class="txt" x="252" y="124">straight down</text>
        <text class="txt" x="46" y="188">rear knee dips</text>
        <text class="txt" x="46" y="202">toward floor</text>
      </svg>`,
      caption: "Split squat, bottom position: tall torso, front shin near vertical, rear knee dropping straight down.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Quads and glutes of the front leg</strong>, glute medius for balance, plus a stretch-and-strengthen effect on the rear leg's hip flexors — a bonus for people who sit all day." },
        { h: "How to do it (split squat — stationary version first)" },
        { olist: [
          "Take a long stride position: front foot flat, back heel up. Feet hip-width apart for balance (train tracks, not tightrope).",
          "Drop the back knee straight down toward the floor, torso tall.",
          "Lightly touch (or come close to) the floor, then drive through the front foot to stand.",
          "All reps on one side, then switch. Hold dumbbells at your sides to load it."
        ]},
        { h: "The family tree" },
        { table: {
          head: ["Variation", "What changes"],
          rows: [
            ["Split squat", "Feet stay planted — learn this first"],
            ["Reverse lunge", "Step back each rep — knee-friendliest moving version"],
            ["Walking lunge", "Continuous steps forward — most demanding for balance"],
            ["Bulgarian split squat", "Rear foot elevated on a bench — brutal and effective"],
            ["Step-up", "Onto a box — closest to stair-climbing strength"]
          ]
        }},
        { h: "Common mistakes" },
        { list: [
          "Narrow base — wobbling usually means feet are on a tightrope; widen side-to-side.",
          "Lunging the torso forward — drop straight down, don't dive.",
          "Pushing off the back foot — the front leg should do the work."
        ]}
      ],
      key: [
        "Single-leg work adds balance and fixes left-right strength gaps.",
        "Split squat first; feet hip-width apart like train tracks.",
        "Torso tall, drop straight down, front leg drives."
      ]
    },
    {
      id: "e-hipthrust",
      title: "The Hip Thrust & Glute Bridge",
      tag: "Pattern · hinge (glute-focused)",
      lead: "The most direct way to load the strongest muscle you own — full glute contraction at the exact top of the movement.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="20" y1="216" x2="360" y2="216"/>
        <rect class="fl2" x="46" y="146" width="76" height="70" rx="8"/>
        <circle class="ln" cx="92" cy="120" r="13"/>
        <path class="ln" d="M104 128 L206 138"/>
        <path class="ln" d="M206 138 L258 148 L262 214"/>
        <circle class="ac" cx="206" cy="122" r="22"/>
        <circle cx="206" cy="122" r="4" fill="var(--accent)"/>
        <path class="ac2" d="M206 190 v-24 m-8 12 l8 -12 l8 12"/>
        <text class="txta" x="230" y="188">drive hips up,</text>
        <text class="txt" x="230" y="202">squeeze glutes</text>
        <line class="tl dash" x1="96" y1="126" x2="216" y2="138"/>
        <text class="txt" x="30" y="80">upper back on bench,</text>
        <text class="txt" x="30" y="94">chin tucked</text>
      </svg>`,
      caption: "Hip thrust, top position: shoulders on the bench, body a straight line from knees to shoulders, shins vertical.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Glutes, maximally</strong> — with hamstrings assisting. Unlike squats and deadlifts (hardest at the bottom), the hip thrust is hardest exactly where the glutes contract fully, which is why it isolates them so well." },
        { h: "How to do it (start with the floor glute bridge)" },
        { olist: [
          "<strong>Glute bridge:</strong> lie on your back, knees bent, feet flat near your hips. Drive through the heels and lift hips until knees–hips–shoulders form a line. Squeeze hard for 2 seconds at the top. When 15 reps is easy, move up:",
          "<strong>Hip thrust:</strong> upper back on a bench edge, feet planted so shins are vertical at the top.",
          "Rest a dumbbell or barbell (with a pad) across your hips.",
          "Drive hips up to a full line, chin tucked, ribs down — squeeze, then lower with control."
        ]},
        { h: "Form cues" },
        { list: [
          "<strong>\"Shins vertical at the top\":</strong> feet too close turns it quad-y; too far, hamstring-y.",
          "<strong>\"Chin tucked, look at your knees\":</strong> stops the lower back from arching.",
          "<strong>\"Posterior tilt at the top\":</strong> finish the rep with glutes, not spine."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Arching the lower back to fake extra height — height comes from hips only.",
          "Bouncing reps without the top squeeze — the squeeze <em>is</em> the exercise.",
          "Skipping it because it looks odd. Everyone at the gym doing it knows exactly why it's there."
        ]}
      ],
      key: [
        "Hip thrusts load the glutes at their point of full contraction.",
        "Chin tucked, ribs down, shins vertical, 2-second squeeze on top.",
        "Progress: glute bridge → dumbbell hip thrust → barbell hip thrust."
      ]
    },
    {
      id: "e-plank",
      title: "The Plank & Dead Bug",
      tag: "Pattern · core (anti-extension)",
      lead: "Teaching your trunk to stay rigid under pressure — the skill that makes every other lift safer.",
      illo: `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="20" y1="206" x2="360" y2="206"/>
        <circle class="ln" cx="84" cy="118" r="12"/>
        <path class="ln" d="M96 126 L212 148 L322 172"/>
        <path class="ln" d="M322 172 L334 202"/>
        <path class="ln" d="M102 130 L102 178 L102 202 M102 178 L138 200"/>
        <line class="tl dash" x1="70" y1="110" x2="340" y2="166"/>
        <text class="txt" x="120" y="96">glutes squeezed, abs braced — dead straight</text>
        <path class="ac2" d="M212 178 v-14 m-7 8 l7 -8 l7 8 M212 122 v14 m-7 -8 l7 8 l7 -8"/>
        <text class="txta" x="236" y="128">hips neither sag nor pike</text>
      </svg>`,
      caption: "Forearm plank: elbows under shoulders, one rigid line, breathing behind the brace.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Rectus abdominis, transverse abdominis, obliques</strong> — working isometrically against gravity trying to pull your hips into the floor. This \"anti-extension\" strength is the core's number-one real-world job." },
        { h: "How to do the plank properly" },
        { olist: [
          "Forearms on the floor, elbows under shoulders.",
          "Squeeze glutes, tuck hips slightly, brace abs like preparing for a poke in the stomach.",
          "One straight line from head to heels. Breathe normally behind the brace.",
          "Hold with perfect tension. When form breaks, the set is over."
        ]},
        { note: "<b>Quality over minutes:</b> a maximally-tense 30-second plank beats a saggy 3-minute one. Past ~60 seconds, make it harder (feet elevated, weight on back, one arm reaching) instead of longer." },
        { h: "The dead bug — the moving version" },
        { olist: [
          "Lie on your back, arms up, hips and knees at 90°. Press your lower back gently into the floor.",
          "Slowly lower your right arm overhead and left leg toward the floor — without the lower back arching off the floor.",
          "Return and switch sides. 2–3 sets of 6–10 slow reps per side."
        ]},
        { h: "Why these two" },
        { p: "The plank teaches static bracing; the dead bug teaches keeping that brace <em>while limbs move</em> — exactly what a squat, press, or carry demands of your trunk. Add the Pallof press and suitcase carry (from the core lesson) and rotation/side-bend are covered too." }
      ],
      key: [
        "Planks train anti-extension — the core's main job under load.",
        "Max tension for 30–45 s beats a long, saggy hold.",
        "Dead bugs train bracing while limbs move, like real lifts do."
      ]
    },
    {
      id: "e-carry",
      title: "The Farmer Carry",
      tag: "Pattern · carry",
      lead: "Pick up something heavy and walk. The simplest exercise in the gym — and one of the most complete.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="30" y1="216" x2="350" y2="216"/>
        <circle class="ln" cx="190" cy="52" r="13"/>
        <path class="ln" d="M190 66 L190 146"/>
        <path class="ln" d="M190 146 L166 182 L156 214"/>
        <path class="ln" d="M190 146 L214 180 L226 214"/>
        <path class="ln" d="M190 78 L152 148"/>
        <path class="ln" d="M190 78 L228 148"/>
        <rect class="fl" x="132" y="148" width="40" height="14" rx="6" style="fill:var(--accent)"/>
        <rect class="fl" x="208" y="148" width="40" height="14" rx="6" style="fill:var(--accent)"/>
        <line class="tl dash" x1="190" y1="36" x2="190" y2="150"/>
        <text class="txt" x="248" y="80">tall spine, shoulders</text>
        <text class="txt" x="248" y="94">back — no leaning</text>
        <path class="ac2" d="M292 196 h44 m-12 -8 l12 8 l-12 8"/>
        <text class="txta" x="284" y="182">walk steady</text>
      </svg>`,
      caption: "Farmer carry: two heavy dumbbells, tall posture, smooth controlled steps.",
      body: [
        { h: "Muscles trained" },
        { p: "<strong>Grip and forearms, traps, core, glutes</strong> — essentially everything that holds you together, all at once. Coaches call carries \"a moving plank with a grip test attached.\"" },
        { h: "How to do it" },
        { olist: [
          "Deadlift two heavy dumbbells off the floor (hinge, flat back — you already know how).",
          "Stand tall: shoulders back and down, ribs over pelvis, eyes forward.",
          "Walk 20–40 meters with smooth, controlled steps — no waddling or leaning.",
          "Set the weights down with the same hinge you picked them up with. Rest, repeat 3–4 times."
        ]},
        { h: "How heavy?" },
        { p: "Start with a pair you could carry ~40 m with effort — for many beginners that's 12–20 kg per hand. Progress to bodyweight total (half per hand) as a strong long-term standard." },
        { h: "The suitcase carry variation" },
        { p: "Carry <strong>one</strong> heavy dumbbell on one side only. Now your obliques must fight sideways collapse the whole walk — the best anti-side-bend core exercise there is, and a direct rehearsal of carrying actual luggage." },
        { h: "Common mistakes" },
        { list: [
          "Shrugging the weights up — let the arms hang, traps work isometrically.",
          "Leaning or rushing — posture is the entire point; slow down.",
          "Death-gripping tiny weights — carries only work when the load is honestly heavy."
        ]}
      ],
      key: [
        "Carries train grip, traps, core, and posture in one movement.",
        "Walk tall and controlled, 20–40 m per set.",
        "Suitcase (one-sided) carries are elite oblique training."
      ]
    }
  ],
  quiz: [
    {
      q: "In a squat, the knees drifting forward over the toes is…",
      options: [
        "Dangerous and must always be avoided",
        "Normal and necessary for a deep squat",
        "A sign the weight is too heavy",
        "Only acceptable on machines"
      ],
      answer: 1,
      explain: "Forward knee travel is how deep squatting works. The real fault to watch for is knees caving inward — cue \"knees out over the toes.\""
    },
    {
      q: "What separates a hinge (deadlift) from a squat?",
      options: [
        "A hinge moves hips back with minimal knee bend; a squat drops hips down with big knee bend",
        "A hinge uses the arms more",
        "A squat is always heavier",
        "Nothing — they're the same pattern"
      ],
      answer: 0,
      explain: "Hinge = hips travel back, torso tilts, hamstrings/glutes dominate. Squat = hips travel down, knees bend a lot, quads dominate. Both patterns belong in your week."
    },
    {
      q: "The best way to make push-ups easier while learning is…",
      options: [
        "Drop to your knees",
        "Put your hands on a raised surface like a bench",
        "Do them faster",
        "Only lower halfway"
      ],
      answer: 1,
      explain: "Elevating the hands keeps the full plank skill intact while reducing load — and you progress by simply lowering the surface over time. Knee push-ups remove the plank element."
    },
    {
      q: "During an overhead press, a big backward lean with an arched lower back means…",
      options: [
        "Perfect technique",
        "The weight is too heavy for your current pressing strength",
        "You need a tighter belt",
        "Your arms are too long"
      ],
      answer: 1,
      explain: "The lean recruits the chest and unloads the shoulders because the delts can't handle the load yet. Reduce the weight, squeeze glutes, keep ribs down."
    },
    {
      q: "The classic path to a first pull-up is:",
      options: [
        "Max attempts every day until one works",
        "Dead hangs → scapular pulls → slow negatives → assisted reps → full rep",
        "Biceps curls three times a week",
        "There is no way to train for it"
      ],
      answer: 1,
      explain: "Each step builds the specific strength for the next: grip and hang time, scapular control, eccentric strength, then reduced-assistance full reps."
    },
    {
      q: "Why is the hip thrust uniquely good for glutes?",
      options: [
        "It stretches the glutes more than any exercise",
        "It's hardest exactly where the glutes reach full contraction",
        "It uses the most total weight of any lift",
        "It also trains the chest"
      ],
      answer: 1,
      explain: "Squats and deadlifts are hardest at the bottom (glutes stretched); the hip thrust peaks at lockout, where the glutes squeeze maximally — a resistance profile no other big lift offers."
    },
    {
      q: "A \"suitcase carry\" means…",
      options: [
        "Carrying a dumbbell in each hand",
        "Carrying one heavy weight on one side, resisting sideways lean",
        "Carrying a weight overhead",
        "Walking with a weighted backpack"
      ],
      answer: 1,
      explain: "One-sided load forces the obliques to fight side-bending the entire walk — top-tier anti-side-bend core training."
    }
  ]
});
