/* Module 4 — Gym Machine Guide */
window.MODULES = window.MODULES || [];

window.MODULES.push({
  id: "machines",
  icon: "⚙️",
  title: "Gym Machine Guide",
  desc: "Every major machine on the gym floor: what it trains, how to set it up, and when to choose it.",
  lessons: [
    {
      id: "g-read",
      title: "How to read any machine",
      tag: "Machine basics",
      lead: "Every machine in every gym works the same three-part system: a weight stack, adjustable positions, and a movement path. Learn it once, use it everywhere.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <text class="txta" x="30" y="28">Weight stack</text>
        <rect class="fl2" x="40" y="42" width="80" height="18" rx="3"/>
        <rect class="fl2" x="40" y="63" width="80" height="18" rx="3"/>
        <rect class="fl2" x="40" y="84" width="80" height="18" rx="3"/>
        <rect class="fl" x="40" y="105" width="80" height="18" rx="3" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:1.5"/>
        <rect class="fl2" x="40" y="126" width="80" height="18" rx="3"/>
        <rect class="fl2" x="40" y="147" width="80" height="18" rx="3"/>
        <line class="gr" x1="80" y1="36" x2="80" y2="42"/>
        <path class="ac2" d="M160 114 h-32 m8 -6 l-8 6 l8 6"/>
        <circle cx="128" cy="114" r="5" fill="var(--accent)"/>
        <text class="txt" x="168" y="110">pull pin, slide into the</text>
        <text class="txt" x="168" y="124">plate you want, release</text>
        <text class="txta" x="30" y="200">Seat adjustment</text>
        <rect class="fl2" x="44" y="210" width="56" height="14" rx="5"/>
        <rect class="fl2" x="60" y="224" width="14" height="20" rx="3"/>
        <circle cx="67" cy="218" r="4" fill="var(--accent2)"/>
        <path class="ac2" d="M110 217 v-8 m0 8 v8 m-5 -13 l5 -5 l5 5 m-10 18 l5 5 l5 -5"/>
        <text class="txt" x="126" y="214">pull knob/lever,</text>
        <text class="txt" x="126" y="228">slide seat, lock in</text>
        <text class="txta" x="240" y="200">Pivot alignment</text>
        <circle class="gr" cx="268" cy="226" r="12" fill="none"/>
        <circle cx="268" cy="226" r="3" fill="var(--teal)"/>
        <path class="tl" d="M280 226 h44"/>
        <text class="txt" x="240" y="248">joint lines up with pivot</text>
      </svg>`,
      caption: "The three universal parts: pin-loaded stack, adjustable seat, and a pivot that should align with your working joint.",
      body: [
        { h: "The weight stack" },
        { p: "Machines are loaded by moving a <strong>pin</strong> into a stack of numbered plates — higher pin position = lighter. Numbers differ between brands, so <strong>never compare machine numbers across gyms</strong>; compare only against yourself on the same machine. Some machines add small \"micro\" add-on weights on top of the stack for finer jumps." },
        { h: "The adjustments" },
        { list: [
          "<strong>Seat height:</strong> the most common adjustment. Rule: the machine's <strong>pivot point (often marked with a colored dot) should line up with the joint that's moving</strong> — knee for leg curls, shoulder for chest press.",
          "<strong>Back pad / seat depth:</strong> sets your start position. You should reach the handles with a comfortable stretch, not shrugged or cramped.",
          "<strong>Note your settings.</strong> Seat 4, pin 7 — record it. Setup consistency is what makes progress measurable."
        ]},
        { h: "Machine etiquette in 20 seconds" },
        { list: [
          "Wipe the pads after use (towel or the gym's spray).",
          "Re-rack the pin to a light setting? Not required — but never leave add-on plates loaded on plate-loaded machines.",
          "Someone waiting? Offer to let them \"work in\" between your sets — universal gym currency."
        ]},
        { note: "<b>Why machines are great for beginners:</b> the path is fixed, so you can safely train hard and learn what muscular effort feels like — without technique holding you back on day one." }
      ],
      key: [
        "Pin position selects weight; numbers only compare on the same machine.",
        "Align the moving joint with the machine's pivot dot.",
        "Write down your seat and pin settings — consistency measures progress."
      ]
    },
    {
      id: "g-legpress",
      title: "Leg Press",
      tag: "Machine · quads & glutes",
      lead: "A squat's workload without the balance demand — the biggest strength builder on the machine floor.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="20" y1="226" x2="360" y2="226"/>
        <path class="gr" d="M90 226 L250 96"/>
        <path class="gr" d="M120 226 L280 96"/>
        <rect class="fl" x="240" y="66" width="18" height="86" rx="5" transform="rotate(39 249 109)" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <rect class="fl2" x="52" y="150" width="86" height="20" rx="6" transform="rotate(-32 95 160)"/>
        <circle class="ln2" cx="76" cy="128" r="11"/>
        <path class="ln2" d="M84 136 L120 172"/>
        <path class="ln2" d="M120 172 L172 148 L218 118"/>
        <path class="ac2" d="M282 140 l38 -32 m-4 15 l4 -15 l-15 -3"/>
        <text class="txta" x="252" y="176">press plate away</text>
        <text class="txt" x="24" y="60">back &amp; hips stay</text>
        <text class="txt" x="24" y="74">glued to the pad</text>
        <text class="txt" x="286" y="90">foot plate</text>
      </svg>`,
      caption: "45° leg press: back flat on the pad, feet mid-plate, knees tracking toward the chest.",
      body: [
        { h: "What it trains" },
        { p: "<strong>Quads and glutes</strong>, with hamstrings assisting — the squat's muscles, minus the balance and spinal-load components. That makes it perfect for training legs hard while you're still learning to squat, or for extra leg volume after squats." },
        { h: "Setup & execution" },
        { olist: [
          "Sit with your back and hips pressed fully into the pads.",
          "Feet on the plate about shoulder-width, mid-plate height.",
          "Release the safety handles (learn where they are BEFORE loading weight).",
          "Lower under control until knees approach your chest — stopping before your hips or lower back curl off the pad.",
          "Press through the whole foot without slamming into lockout — keep a soft bend at the top."
        ]},
        { h: "Foot position mini-guide" },
        { table: {
          head: ["Feet on plate", "Emphasis"],
          rows: [
            ["Lower + narrower", "More quads"],
            ["Higher + wider", "More glutes and hamstrings"],
            ["Standard (middle)", "Balanced — start here"]
          ]
        }},
        { h: "Common mistakes" },
        { list: [
          "Letting the lower back round off the pad at the bottom — that's the depth limit; stop just before.",
          "Locking knees hard with heavy weight at the top.",
          "Half-rep loading contests — deep, controlled reps with moderate weight beat shallow reps with the whole stack."
        ]}
      ],
      key: [
        "Trains squat muscles without balance or spinal load — ideal beginner strength builder.",
        "Depth limit = the point just before the lower back curls off the pad.",
        "Foot placement shifts emphasis: low = quads, high = glutes/hams."
      ]
    },
    {
      id: "g-legmachines",
      title: "Leg Extension & Leg Curl",
      tag: "Machine · isolation",
      lead: "The isolation pair for the thigh: extensions for the quads, curls for the hamstrings. Simple, safe, effective.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <text class="txta" x="46" y="26">Leg extension</text>
        <rect class="fl2" x="40" y="70" width="70" height="18" rx="6"/>
        <rect class="fl2" x="40" y="88" width="18" height="60" rx="6"/>
        <circle class="ln2" cx="70" cy="48" r="10"/>
        <path class="ln2" d="M76 56 L96 76 L104 116"/>
        <path class="ln2" d="M104 116 L142 96"/>
        <rect class="fl" x="136" y="86" width="16" height="18" rx="5" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <path class="ac2" d="M150 128 q18 -18 6 -40 m-2 14 l2 -14 l12 8"/>
        <circle cx="104" cy="112" r="4" fill="var(--teal)"/>
        <text class="txt" x="30" y="170">kick up until knees straight;</text>
        <text class="txt" x="30" y="184">knee aligned with pivot dot</text>
        <text class="txta" x="240" y="26">Seated leg curl</text>
        <rect class="fl2" x="230" y="70" width="70" height="18" rx="6"/>
        <rect class="fl2" x="230" y="88" width="18" height="60" rx="6"/>
        <circle class="ln2" cx="260" cy="48" r="10"/>
        <path class="ln2" d="M266 56 L286 76 L330 84"/>
        <path class="ln2" d="M330 84 L338 122"/>
        <rect class="fl" x="330" y="116" width="16" height="16" rx="5" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <path class="ac2" d="M356 76 q10 22 -6 44 m2 -14 l-2 14 l-13 -6"/>
        <text class="txt" x="228" y="170">curl heels down &amp; under;</text>
        <text class="txt" x="228" y="184">pad just above the heel</text>
      </svg>`,
      caption: "Extensions straighten the knee against a shin pad; curls bend it against an ankle pad.",
      body: [
        { h: "What they train" },
        { p: "<strong>Leg extension:</strong> pure quadriceps — the only common exercise that fully isolates them, including the rectus femoris head that squats undertrain. <strong>Leg curl:</strong> pure hamstrings in their knee-bending role — the perfect partner to Romanian deadlifts (which train their hip role)." },
        { h: "Setup & execution — extension" },
        { olist: [
          "Adjust the back pad so your knee lines up with the machine's pivot dot.",
          "Shin pad sits just above the ankles.",
          "Kick up until knees are fully straight — squeeze the quads for a second at the top.",
          "Lower slowly (2–3 seconds). The lowering half is half the exercise."
        ]},
        { h: "Setup & execution — seated curl" },
        { olist: [
          "Knee at the pivot; ankle pad just above the heels; thigh pad snug.",
          "Curl the heels down and under as far as they go.",
          "Pause briefly; return slowly, resisting the whole way up."
        ]},
        { h: "When to use them" },
        { list: [
          "As a second leg exercise after presses/squats for extra volume with zero technique demand.",
          "Around knee sensitivity: extensions build quad strength through carefully controlled ranges (widely used in rehab settings).",
          "On tired days — you can safely take these close to failure."
        ]},
        { note: "<b>Myth check:</b> leg extensions are not \"bad for knees.\" Controlled, progressive loading is how knee tissues get stronger; sudden maximal loads without preparation are the actual risk." }
      ],
      key: [
        "Extension = quads only; curl = hamstrings only.",
        "Knee joint aligns with the machine's pivot dot on both.",
        "Slow lowering phase; safe to push near failure."
      ]
    },
    {
      id: "g-pulldown",
      title: "Lat Pulldown",
      tag: "Machine · back",
      lead: "The adjustable pull-up: same muscles, any weight you choose. The most important upper-body machine for beginners.",
      illo: `<svg viewBox="0 0 380 260" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="40" y1="240" x2="340" y2="240"/>
        <path class="gr" d="M300 240 V30 H180"/>
        <circle class="gr" cx="180" cy="34" r="8" fill="none"/>
        <line class="ln2" x1="180" y1="42" x2="180" y2="66" style="stroke:var(--ink-faint)"/>
        <line class="ac" x1="112" y1="70" x2="248" y2="70"/>
        <circle class="ln2" cx="180" cy="112" r="12"/>
        <path class="ln2" d="M180 124 L180 178"/>
        <path class="ln2" d="M176 128 L136 96 L120 72"/>
        <path class="ln2" d="M184 128 L224 96 L240 72"/>
        <path class="ln2" d="M180 178 L156 196 L158 226"/>
        <path class="ln2" d="M180 178 L206 196 L204 226"/>
        <rect class="fl2" x="140" y="196" width="86" height="12" rx="5"/>
        <path class="ac2" d="M262 108 v56 m-9 -14 l9 14 l9 -14"/>
        <text class="txta" x="278" y="140">pull bar to</text>
        <text class="txta" x="278" y="154">upper chest</text>
        <text class="txt" x="42" y="204">thigh pad locks</text>
        <text class="txt" x="42" y="218">you in the seat</text>
      </svg>`,
      caption: "Lat pulldown: slight lean back, bar pulled to the upper chest, elbows driving down.",
      body: [
        { h: "What it trains" },
        { p: "<strong>Lats, biceps, rear delts, grip</strong> — the same muscles as a pull-up, with a pin-selectable load. This is where you build vertical pulling strength while working toward (or alongside) real pull-ups." },
        { h: "Setup & execution" },
        { olist: [
          "Set the thigh pad snug over your knees — it anchors you against the pull.",
          "Grip the bar slightly wider than shoulders, palms away.",
          "Lean back ~10–15° and lift your chest.",
          "Pull the bar to your <strong>upper chest</strong>, driving the elbows down and back.",
          "Control the bar all the way back up to a full stretch — arms long, shoulders reaching."
        ]},
        { h: "Form cues" },
        { list: [
          "<strong>\"Elbows to hips\":</strong> the same lat cue as rows and pull-ups.",
          "<strong>\"Chest to the bar\":</strong> meet the bar with a proud chest instead of crunching down toward it.",
          "<strong>\"Long arms at the top\":</strong> the stretch is where much of the growth happens."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Leaning way back and heaving — turns it into a swinging row with momentum.",
          "Pulling behind the neck — no benefit, awkward for most shoulders. Front only.",
          "Grabbing the widest possible grip — slightly-wider-than-shoulders gives the best range of motion."
        ]},
        { note: "<b>Attachment tip:</b> the close-grip (V) handle and single-arm cable variations are equally valid — different feels, same lats. Rotate them if the machine has options." }
      ],
      key: [
        "Same muscles as the pull-up with adjustable weight.",
        "Bar to the upper chest, elbows down, full stretch at the top.",
        "In front of the head, always — never behind the neck."
      ]
    },
    {
      id: "g-cablerow",
      title: "Seated Cable Row",
      tag: "Machine · back",
      lead: "The machine version of the barbell row: mid-back thickness and posture muscles with a supported, repeatable setup.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="30" y1="216" x2="350" y2="216"/>
        <rect class="fl2" x="286" y="150" width="24" height="66" rx="5"/>
        <circle class="gr" cx="298" cy="140" r="8" fill="none"/>
        <line class="ln2" x1="290" y1="140" x2="196" y2="128" style="stroke:var(--ink-faint)"/>
        <circle class="ln2" cx="130" cy="76" r="12"/>
        <path class="ln2" d="M130 88 L134 160"/>
        <path class="ln2" d="M132 100 L172 120 L196 128"/>
        <path class="ln2" d="M134 160 L216 168 L248 186"/>
        <rect class="fl2" x="96" y="160" width="90" height="12" rx="5"/>
        <rect class="fl2" x="238" y="182" width="30" height="22" rx="5"/>
        <path class="ac2" d="M212 108 h-52 m14 -9 l-14 9 l14 9"/>
        <text class="txta" x="196" y="92">pull handle to belly,</text>
        <text class="txt" x="196" y="106"></text>
        <text class="txt" x="40" y="46">tall spine — torso rocks</text>
        <text class="txt" x="40" y="60">only a little</text>
        <text class="txt" x="252" y="230">feet braced</text>
      </svg>`,
      caption: "Seated row: tall spine, feet braced on the platform, handle pulled to the belly.",
      body: [
        { h: "What it trains" },
        { p: "<strong>Mid-traps, rhomboids, lats, rear delts, biceps</strong> — the horizontal pull that balances all your pressing and directly fights desk posture." },
        { h: "Setup & execution" },
        { olist: [
          "Sit with feet on the platform, knees slightly bent.",
          "Grab the handle (V-grip is standard) and slide back until your torso is upright with arms extended.",
          "Sit tall — imagine a string pulling the crown of your head up.",
          "Pull the handle to your belly button, elbows sliding past your ribs.",
          "Squeeze the shoulder blades together for a beat, then let the weight pull you back into a full stretch — arms long, upper back rounding slightly forward is fine."
        ]},
        { h: "Form cues" },
        { list: [
          "<strong>\"Proud chest to finish\":</strong> the rep ends with blades pinched, not shoulders shrugged.",
          "<strong>\"Torso quiet\":</strong> a small rock is natural; a rowing-machine heave means it's too heavy.",
          "<strong>\"Stretch between reps\":</strong> let the blades slide apart at the front — full range grows more back."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Yanking with the lower back instead of pulling with the arms and blades.",
          "Shrugging toward the ears during the pull.",
          "Stopping short of the belly — half pulls build half a back."
        ]}
      ],
      key: [
        "The machine horizontal pull: mid-back, lats, biceps, posture.",
        "Pull to the belly, pinch the blades, full stretch forward.",
        "Torso stays mostly still — no heaving."
      ]
    },
    {
      id: "g-chestpress",
      title: "Chest Press Machine",
      tag: "Machine · chest",
      lead: "Bench-press muscles with no bar to balance and no spotter needed — the safest way to push pressing hard.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="40" y1="216" x2="340" y2="216"/>
        <rect class="fl2" x="96" y="66" width="22" height="120" rx="8"/>
        <rect class="fl2" x="92" y="180" width="70" height="14" rx="5"/>
        <circle class="ln2" cx="134" cy="58" r="12"/>
        <path class="ln2" d="M130 70 L124 140"/>
        <path class="ln2" d="M124 140 L168 156 L176 200"/>
        <path class="ln2" d="M128 92 L186 96"/>
        <rect class="fl" x="182" y="84" width="14" height="26" rx="5" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <path class="ac2" d="M212 96 h56 m-14 -9 l14 9 l-14 9"/>
        <text class="txta" x="220" y="76">press handles away</text>
        <text class="txt" x="220" y="130">handles start at</text>
        <text class="txt" x="220" y="144">mid-chest height</text>
        <text class="txt" x="40" y="36">back stays on pad,</text>
        <text class="txt" x="40" y="50">blades pulled back</text>
      </svg>`,
      caption: "Chest press: seat set so handles sit at mid-chest, shoulder blades pinned to the pad.",
      body: [
        { h: "What it trains" },
        { p: "<strong>Chest, front delts, triceps</strong> — the horizontal push. Because the machine carries the balance, you can safely go close to failure without a spotter, which is exactly the effort level that grows muscle." },
        { h: "Setup & execution" },
        { olist: [
          "Adjust the seat so the handles line up with your <strong>mid-chest</strong> (nipple height).",
          "Pull your shoulder blades back and down against the pad — keep them there the whole set.",
          "Press the handles away until arms are nearly straight (don't slam into lockout).",
          "Return slowly until you feel a comfortable chest stretch — hands roughly beside your chest."
        ]},
        { h: "Form cues" },
        { list: [
          "<strong>\"Blades glued to the pad\":</strong> if shoulders roll forward at the end of the press, you lose chest tension and stress the shoulder.",
          "<strong>\"Push the machine, not the grips\":</strong> drive through the palms; don't strangle the handles.",
          "<strong>\"2 seconds back\":</strong> the slow return is half the muscle-building."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Seat too low (handles at shoulder height) — shifts strain to the shoulders. Mid-chest, always.",
          "Bouncing the stack at the stretch position.",
          "Flaring elbows dead-level with the shoulders — a slight tuck is friendlier."
        ]}
      ],
      key: [
        "Bench-press muscles with built-in safety — go hard without a spotter.",
        "Handles at mid-chest, shoulder blades pinned back throughout.",
        "Slow return to a full stretch; no slamming lockouts."
      ]
    },
    {
      id: "g-shoulderpress",
      title: "Shoulder Press Machine",
      tag: "Machine · shoulders",
      lead: "Overhead pressing with the balance handled for you — ideal for learning what hard shoulder work feels like.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="40" y1="216" x2="340" y2="216"/>
        <rect class="fl2" x="150" y="82" width="22" height="106" rx="8"/>
        <rect class="fl2" x="146" y="182" width="76" height="14" rx="5"/>
        <circle class="ln2" cx="188" cy="74" r="12"/>
        <path class="ln2" d="M184 86 L180 150"/>
        <path class="ln2" d="M180 150 L222 162 L228 200"/>
        <path class="ln2" d="M186 96 L162 62 L162 40"/>
        <path class="ln2" d="M190 96 L216 62 L216 40"/>
        <rect class="fl" x="152" y="26" width="18" height="16" rx="5" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <rect class="fl" x="208" y="26" width="18" height="16" rx="5" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <path class="ac2" d="M262 96 v-56 m-10 14 l10 -14 l10 14"/>
        <text class="txta" x="276" y="72">press up, don't</text>
        <text class="txta" x="276" y="86">shrug up</text>
        <text class="txt" x="40" y="130">handles start at</text>
        <text class="txt" x="40" y="144">ear height</text>
      </svg>`,
      caption: "Shoulder press machine: handles starting around ear level, back against the pad, ribs down.",
      body: [
        { h: "What it trains" },
        { p: "<strong>Front and side delts, triceps, upper traps</strong> — the vertical push, with the machine eliminating the balance and core demands of the standing press. Great as a beginner's overhead introduction or as safe extra volume after free-weight pressing." },
        { h: "Setup & execution" },
        { olist: [
          "Set the seat so the handles start at about <strong>ear height</strong> — starting lower strains the shoulder capsule.",
          "Back against the pad, feet planted, ribs down (don't arch off the pad).",
          "Press up until arms are nearly straight overhead.",
          "Lower with control back to ear height — no lower."
        ]},
        { h: "Form cues" },
        { list: [
          "<strong>\"Push your head through\":</strong> finish tall, shoulders away from the ears.",
          "<strong>\"Ribs down\":</strong> arching off the pad means the weight is too heavy.",
          "<strong>Neutral-grip handles</strong> (palms facing each other), if available, are the most shoulder-friendly option."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Seat too high → pressing from below shoulder level through an aggravating range.",
          "Shrugging the shoulders up with each rep instead of pressing the arms up.",
          "Half reps at the top — near-lockout finishes the delts' work."
        ]}
      ],
      key: [
        "The vertical push with balance handled — safe hard sets for delts.",
        "Handles start at ear height; ribs stay down on the pad.",
        "Prefer neutral-grip handles when the machine offers them."
      ]
    },
    {
      id: "g-cable",
      title: "The Cable Station",
      tag: "Machine · everything",
      lead: "One adjustable pulley replaces a dozen machines. The most versatile square meter of the gym.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="40" y1="226" x2="340" y2="226"/>
        <rect class="fl2" x="80" y="26" width="18" height="200" rx="4"/>
        <circle cx="89" cy="46" r="6" fill="var(--accent)"/>
        <circle cx="89" cy="86" r="6" fill="var(--card2)" stroke="var(--line)"/>
        <circle cx="89" cy="126" r="6" fill="var(--card2)" stroke="var(--line)"/>
        <circle cx="89" cy="166" r="6" fill="var(--card2)" stroke="var(--line)"/>
        <circle cx="89" cy="206" r="6" fill="var(--card2)" stroke="var(--line)"/>
        <text class="txt" x="110" y="50">high → pushdowns, face pulls</text>
        <text class="txt" x="110" y="130">middle → rows, Pallof press</text>
        <text class="txt" x="110" y="210">low → curls, lateral raises, thrusts</text>
        <path class="ac2" d="M62 60 v130 m-8 -16 l8 16 l8 -16 M62 60 m-8 16 l8 -16 l8 16"/>
        <text class="txta" x="112" y="246">pulley slides to any height on the rail</text>
      </svg>`,
      caption: "One column, every height: the pulley position turns it into a different machine.",
      body: [
        { h: "Why cables earn their spot" },
        { p: "Free weights only resist straight down; a cable resists <strong>along the cable's line</strong>, at any angle you set. That means smooth, constant tension through the whole range of motion — often a better muscle stimulus for isolation work, and gentler on joints at the stretched position." },
        { h: "One station, ten exercises" },
        { table: {
          head: ["Pulley height", "Exercises"],
          rows: [
            ["High", "Triceps pushdown, face pull, lat pulldown (kneeling), cable crunch"],
            ["Middle", "Pallof press (anti-rotation core), single-arm row, chest fly"],
            ["Low", "Biceps curl, lateral raise, cable pull-through (hinge), upright row"]
          ]
        }},
        { h: "Using it well" },
        { list: [
          "Attachments matter less than you think — rope, straight bar, single handle all work; the rope allows the most natural wrist path.",
          "Step away from the column until the stack lifts slightly at your start position — that guarantees tension from rep one.",
          "The pin stack moves in small jumps — perfect for progressive overload on small muscles."
        ]},
        { note: "<b>Crowded gym hack:</b> if every machine is taken, one free cable column plus a bench can cover pull, push, hinge, and core in a single session." }
      ],
      key: [
        "Cables give constant tension at any angle — great for isolation work.",
        "High pulley = pushdowns/face pulls; mid = rows/core; low = curls/raises.",
        "One column can run a complete workout when the gym is packed."
      ]
    },
    {
      id: "g-smith",
      title: "Smith Machine",
      tag: "Machine · guided barbell",
      lead: "A barbell locked into vertical rails, with hooks you can catch at any height. Understand its trade-offs and it's a useful tool.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="40" y1="226" x2="340" y2="226"/>
        <path class="gr" d="M110 226 V30 M270 226 V30 M100 30 H280"/>
        <line class="ac" x1="88" y1="120" x2="292" y2="120"/>
        <circle class="fl" cx="110" cy="120" r="13" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <circle class="fl" cx="270" cy="120" r="13" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <path class="tl" d="M124 112 l10 -12"/>
        <text class="txt" x="140" y="94">rotate wrists to hook</text>
        <text class="txt" x="140" y="108">the bar at any notch</text>
        <path class="gr" d="M118 60 h6 M118 90 h6 M118 150 h6 M118 180 h6 M256 60 h6 M256 90 h6 M256 150 h6 M256 180 h6"/>
        <path class="ac2" d="M190 150 v46 m-9 -14 l9 14 l9 -14 M190 96 v-46 m-9 14 l9 -14 l9 14"/>
        <text class="txta" x="204" y="176">bar moves only</text>
        <text class="txta" x="204" y="190">straight up-down</text>
      </svg>`,
      caption: "Smith machine: the bar rides fixed rails and hooks onto safety notches with a wrist turn.",
      body: [
        { h: "What it is" },
        { p: "A barbell fixed inside rails so it can only travel vertically (some are slightly angled). Twist your wrists and the bar hooks safely onto a notch at any height — a built-in spotter. Note that the bar itself is counterbalanced on many models, so it may weigh anywhere from ~7 to 20 kg; ask staff or check the label." },
        { h: "The trade-off, honestly" },
        { list: [
          "<strong>Pro:</strong> catch the bar anytime → safe solo pressing and squatting near failure.",
          "<strong>Pro:</strong> the fixed path removes balance demands, letting you focus purely on the target muscle.",
          "<strong>Con:</strong> real-world movement isn't perfectly vertical — free-weight squats and presses build stabilizers and coordination the Smith machine can't.",
          "<strong>Verdict:</strong> fine tool, poor sole tool. Use it for what it's good at."
        ]},
        { h: "Best uses" },
        { table: {
          head: ["Exercise", "Why Smith works well"],
          rows: [
            ["Incline/flat press near failure", "No spotter needed — hook the bar anytime"],
            ["Split squats", "Balance handled; legs get all the effort"],
            ["Shrugs and calf raises", "Straight-line movements anyway"],
            ["Inverted rows", "Set the bar at any height instantly"]
          ]
        }},
        { h: "Setup notes" },
        { list: [
          "Position your body so the bar's fixed path matches YOUR natural path — e.g., feet slightly forward for Smith squats.",
          "Always set the safety stops at the bottom of your range as a backup to the hooks.",
          "Don't chase free-weight numbers here; the machine changes the mechanics."
        ]}
      ],
      key: [
        "A barbell on rails with catch-hooks — a built-in spotter.",
        "Great for safe near-failure pressing and balance-free split squats.",
        "Don't let it fully replace free weights — stabilizers need work too."
      ]
    },
    {
      id: "g-pecdeck",
      title: "Pec Deck & Reverse Fly",
      tag: "Machine · chest & rear delts",
      lead: "One machine, two directions: hug forward for chest, sweep backward for rear shoulders. Flip the seat (or the arms) and it's a different exercise.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <text class="txta" x="52" y="26">Pec deck (chest)</text>
        <circle class="ln2" cx="100" cy="70" r="11"/>
        <path class="ln2" d="M100 81 L100 150"/>
        <path class="ln2" d="M100 96 L64 108"/>
        <path class="ln2" d="M100 96 L136 108"/>
        <rect class="fl" x="46" y="100" width="14" height="24" rx="5" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <rect class="fl" x="140" y="100" width="14" height="24" rx="5" style="fill:var(--accent-dim);stroke:var(--accent);stroke-width:2"/>
        <path class="ac2" d="M48 146 q52 34 104 0"/>
        <path class="ac2" d="M144 140 l8 6 l-10 4"/>
        <text class="txt" x="40" y="186">arms sweep together</text>
        <text class="txt" x="40" y="200">like a hug</text>
        <text class="txta" x="240" y="26">Reverse fly (rear delts)</text>
        <circle class="ln2" cx="290" cy="70" r="11"/>
        <path class="ln2" d="M290 81 L290 150"/>
        <path class="ln2" d="M290 96 L262 92"/>
        <path class="ln2" d="M290 96 L318 92"/>
        <rect class="fl" x="246" y="82" width="14" height="22" rx="5" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:2"/>
        <rect class="fl" x="320" y="82" width="14" height="22" rx="5" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:2"/>
        <path class="tl" d="M254 130 q-18 -22 4 -40 m-6 12 l6 -12 l10 8"/>
        <path class="tl" d="M326 130 q18 -22 -4 -40 m6 12 l-6 -12 l-10 8"/>
        <text class="txt" x="230" y="186">arms sweep apart,</text>
        <text class="txt" x="230" y="200">facing the pad</text>
      </svg>`,
      caption: "Same machine, opposite motions: squeeze together for chest, sweep apart for rear delts.",
      body: [
        { h: "What it trains" },
        { p: "<strong>Pec deck mode:</strong> chest in isolation — no triceps to fail first, so the pecs get pushed all the way. <strong>Reverse mode</strong> (sit facing the pad, arms sweeping backward): rear delts and mid-traps — small posture muscles that rows sometimes undertrain." },
        { h: "Setup & execution — pec deck" },
        { olist: [
          "Seat height: handles at chest level, elbows slightly below shoulders.",
          "Start with a comfortable chest stretch — not a shoulder-wrenching one; use the range-limiting pin if available.",
          "Sweep the arms together like hugging a barrel; squeeze for a second where they meet.",
          "Return slowly to the stretch."
        ]},
        { h: "Setup & execution — reverse fly" },
        { olist: [
          "Flip the machine's arms to the rear position (or sit facing the pad).",
          "Grab the handles in front of you at shoulder height.",
          "Sweep the arms out and back like opening a door with both hands, leading with the pinkies.",
          "Pause with arms wide; return with control. Go lighter than feels impressive — these muscles are small."
        ]},
        { h: "Common mistakes" },
        { list: [
          "Overstretching at the back of the pec-deck motion — set the start range conservatively.",
          "Using arms/triceps to push the handles instead of sweeping from the shoulder.",
          "Too heavy on reverse flys → traps and momentum take over. Light and strict wins."
        ]}
      ],
      key: [
        "Chest isolation forward; rear-delt/posture work backward — one machine.",
        "Squeeze a beat at the middle, slow return to a comfortable stretch.",
        "Reverse flys: go light, lead with the pinkies."
      ]
    },
    {
      id: "g-assisted",
      title: "Assisted Pull-Up & Dip Machine",
      tag: "Machine · bodyweight helper",
      lead: "A platform that pushes up while you pull up — subtracting weight until bodyweight exercises become trainable.",
      illo: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg">
        <line class="gr" x1="40" y1="230" x2="340" y2="230"/>
        <path class="gr" d="M100 230 V40 M280 230 V40"/>
        <path class="ac" d="M100 46 H150 M230 46 H280"/>
        <circle class="ln2" cx="190" cy="88" r="12"/>
        <path class="ln2" d="M190 100 L190 158"/>
        <path class="ln2" d="M186 102 L152 70 L146 48"/>
        <path class="ln2" d="M194 102 L228 70 L234 48"/>
        <path class="ln2" d="M190 158 L178 186 M190 158 L202 186"/>
        <rect class="fl" x="150" y="186" width="80" height="16" rx="7" style="fill:var(--teal-dim);stroke:var(--teal);stroke-width:2"/>
        <path class="tl" d="M252 210 v-28 m-8 10 l8 -10 l8 10"/>
        <text class="txt" x="262" y="200">platform pushes</text>
        <text class="txt" x="262" y="214">up under knees</text>
        <text class="txta" x="46" y="140">more pin weight =</text>
        <text class="txta" x="46" y="154">MORE help (easier)</text>
      </svg>`,
      caption: "Assisted pull-up: kneel on the platform; the stack's weight pushes you upward.",
      body: [
        { h: "What it does" },
        { p: "The machine's weight stack pushes the kneeling platform <strong>up</strong>, counteracting part of your body weight. Unlike every other machine in the gym, <strong>more pin weight = easier</strong>, because you're selecting how much help you get." },
        { h: "Using it" },
        { olist: [
          "Set assistance to roughly a third to half of your body weight to start.",
          "Kneel (or stand, on some models) on the platform; grab the pull-up handles.",
          "Do strict pull-ups: full hang at the bottom, chin over hands at the top, no swinging.",
          "Each week or two, reduce the assistance by one pin. Your unassisted rep gets closer every session."
        ]},
        { h: "Dip mode" },
        { p: "The same machine usually has dip handles at waist height: elbows bend to ~90°, chest slightly forward (chest emphasis) or torso upright (triceps emphasis), then press back up. Same rule — reduce assistance over time." },
        { h: "Milestones to chase" },
        { table: {
          head: ["Milestone", "Meaning"],
          rows: [
            ["Assistance < ⅓ bodyweight", "First real pull-up is close — start trying negatives on the free bar"],
            ["Assistance = 1 pin", "Test a free pull-up this week"],
            ["3×5 free pull-ups", "You've outgrown the machine — add weight with a belt instead"]
          ]
        }}
      ],
      key: [
        "The stack pushes you up: more pin weight = more help = easier.",
        "Reduce assistance one pin at a time toward a free pull-up/dip.",
        "Keep reps strict — the machine makes cheating unnecessary."
      ]
    },
    {
      id: "g-freevsmachine",
      title: "Free Weights vs Machines — the truth",
      tag: "Synthesis",
      lead: "The internet loves this fight. Your muscles don't care — they respond to tension and effort, wherever it comes from.",
      illo: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
        <rect class="fl2" x="20" y="20" width="165" height="200" rx="14"/>
        <text class="txta" x="40" y="48">FREE WEIGHTS</text>
        <path class="ln2" d="M50 76 h60 M56 68 v16 M104 68 v16" style="stroke:var(--accent)"/>
        <text class="txt" x="36" y="112">+ builds balance &amp;</text>
        <text class="txt" x="36" y="126">   stabilizers</text>
        <text class="txt" x="36" y="144">+ natural movement</text>
        <text class="txt" x="36" y="162">− technique to learn</text>
        <text class="txt" x="36" y="180">− needs spotter when</text>
        <text class="txt" x="36" y="194">   heavy</text>
        <rect class="fl2" x="195" y="20" width="165" height="200" rx="14"/>
        <text class="txta" x="218" y="48">MACHINES</text>
        <rect x="228" y="62" width="36" height="10" rx="2" class="fl" style="fill:var(--teal-dim);stroke:var(--teal)"/>
        <rect x="228" y="74" width="36" height="10" rx="2" class="fl" style="fill:var(--teal-dim);stroke:var(--teal)"/>
        <text class="txt" x="212" y="112">+ safe to push to</text>
        <text class="txt" x="212" y="126">   failure alone</text>
        <text class="txt" x="212" y="144">+ zero learning curve</text>
        <text class="txt" x="212" y="162">− fixed path skips</text>
        <text class="txt" x="212" y="176">   stabilizers</text>
        <text class="txt" x="212" y="194">− seat-dependent fit</text>
      </svg>`,
      caption: "Different tools, same muscles. The best programs use both.",
      body: [
        { h: "What research actually shows" },
        { p: "Studies comparing free-weight and machine training find <strong>similar muscle growth and similar strength gains</strong> when effort and volume are matched — with each style producing somewhat better strength on its own equipment (specificity, again). Nobody's muscles know whether tension came from iron plates or a pin stack." },
        { h: "A sensible division of labor" },
        { table: {
          head: ["Goal", "Better tool"],
          rows: [
            ["Learning movement patterns, week 1", "Machines — train hard immediately, zero technique barrier"],
            ["Building whole-body coordination &amp; balance", "Free weights — squat, hinge, press, carry"],
            ["Training to failure safely without a spotter", "Machines and cables"],
            ["Isolating a lagging muscle", "Machines/cables — the path does the isolating"],
            ["Long-term functional strength", "Free-weight base + machine accessories"]
          ]
        }},
        { h: "The practical blueprint" },
        { p: "A classic, durable session structure: <strong>start with 1–2 free-weight compounds</strong> (when you're fresh and coordination matters), then <strong>finish with 2–4 machine/cable exercises</strong> pushed close to failure (when you're tired and a fixed path keeps things safe). You get the best of both — every session." },
        { note: "<b>Bottom line:</b> the person doing machine workouts consistently beats the person planning free-weight workouts they never do. Use whatever you'll show up for." }
      ],
      key: [
        "Matched for effort, machines and free weights grow muscle equally well.",
        "Free weights add coordination; machines add safe intensity.",
        "Classic structure: free-weight compounds first, machine finishers after."
      ]
    }
  ],
  quiz: [
    {
      q: "On almost every machine, where should the moving joint be positioned?",
      options: [
        "As far from the machine as possible",
        "In line with the machine's pivot point (often a marked dot)",
        "Above the weight stack",
        "It doesn't matter"
      ],
      answer: 1,
      explain: "Aligning your joint with the machine's pivot keeps the resistance tracking your limb correctly through the whole range — it's the master setup rule."
    },
    {
      q: "On the leg press, what sets the limit for how deep you should go?",
      options: [
        "Knees reaching exactly 90°",
        "The point just before your lower back curls off the pad",
        "When the plates touch the safety stops",
        "As deep as possible regardless of your back"
      ],
      answer: 1,
      explain: "Depth is great — until the hips and lower back peel off the pad, which rounds the spine under load. Stop just before that point."
    },
    {
      q: "Where should the lat pulldown bar go?",
      options: ["Behind the neck", "To the upper chest, in front", "To the belly button", "Only to chin height"],
      answer: 1,
      explain: "Pull to the upper chest with a slight lean back and elbows driving down. Behind-the-neck pulldowns offer no advantage and are awkward for most shoulders."
    },
    {
      q: "On the chest press machine, the handles should line up with your…",
      options: ["Shoulders", "Mid-chest", "Belly button", "Chin"],
      answer: 1,
      explain: "Mid-chest (nipple height) keeps the pressing path through the pecs. A too-low seat puts the handles at shoulder height and strains the shoulder joint."
    },
    {
      q: "What's unusual about the assisted pull-up machine?",
      options: [
        "It has no weight stack",
        "More pin weight makes the exercise EASIER",
        "It only works for dips",
        "It requires a spotter"
      ],
      answer: 1,
      explain: "The stack pushes the platform up, offsetting your body weight — so selecting more weight means more help. You progress by reducing the assistance."
    },
    {
      q: "What does research say about machines vs free weights for muscle growth?",
      options: [
        "Free weights grow twice as much muscle",
        "Machines grow more muscle",
        "Growth is similar when effort and volume are matched",
        "Machines only work for legs"
      ],
      answer: 2,
      explain: "Matched for effort and volume, hypertrophy is comparable. Free weights add coordination/stabilizer benefits; machines add safe near-failure training. Best programs use both."
    }
  ]
});
