/* Module 2 — Know Your Muscles */
window.MODULES = window.MODULES || [];

window.MODULES.push({
  id: "muscles",
  icon: "💪",
  title: "Know Your Muscles",
  desc: "Every major muscle group: where it is, what it does, why it matters, and how to train it.",
  lessons: [
    {
      id: "m-quads",
      title: "Quadriceps — the engine of the lower body",
      tag: "Muscle group · front thigh",
      lead: "Four muscles on the front of your thigh that straighten the knee. The biggest muscle group you own.",
      illo: { view: "front", highlight: ["quads"] },
      caption: "Quadriceps femoris: four heads covering the front and sides of the thigh.",
      stats: [
        { l: "Muscle size", v: 5 },
        { l: "Health & longevity impact", v: 5 },
        { l: "Beginner priority", v: 5 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "\"Quadriceps\" means four heads: <strong>rectus femoris</strong> (center, also crosses the hip), and the <strong>vastus lateralis, medialis, and intermedius</strong> around it. Together they straighten (extend) the knee — every step, squat, jump, and stair climb runs through them." },
        { h: "Why they matter" },
        { list: [
          "Largest muscle group in the body → training them has the biggest effect on metabolism and glucose control.",
          "Quad strength is a leading predictor of knee health, fall risk, and mobility in older adults.",
          "Weak quads shift load to the knee joint itself — strong quads are knee protection, not knee danger."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "Back squat, goblet squat, front squat, lunge, split squat"],
            ["Machine", "Leg press, hack squat, leg extension"],
            ["Bodyweight", "Bodyweight squat, step-up, wall sit"]
          ]
        }},
        { note: "<b>Feel it working:</b> quads dominate when the knee travels forward and bends deeply — think deep squats and the bottom half of a leg press." }
      ],
      key: [
        "Quads extend the knee — they power every squat, step, and stair.",
        "Strong quads protect the knee joint and predict mobility with age.",
        "Squat patterns and the leg press are the staple builders."
      ]
    },
    {
      id: "m-glutes",
      title: "Glutes — the body's most powerful muscle",
      tag: "Muscle group · hips",
      lead: "The gluteus maximus is the single strongest muscle you have. Modern sitting keeps it asleep; training wakes it up.",
      illo: { view: "back", highlight: ["glutes"] },
      caption: "Gluteus maximus (plus medius and minimus on the side of the hip).",
      stats: [
        { l: "Muscle size", v: 5 },
        { l: "Health & longevity impact", v: 5 },
        { l: "Beginner priority", v: 5 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "Three muscles: <strong>gluteus maximus</strong> (the big one — extends the hip, i.e., drives your thigh backward), plus <strong>gluteus medius and minimus</strong> on the side of the pelvis, which stabilize you every time you stand on one leg." },
        { h: "Why they matter" },
        { list: [
          "Hip extension is the most powerful movement humans produce — sprinting, jumping, standing up, climbing.",
          "Strong glutes take load off the lower back and hamstrings; weak glutes are implicated in a huge share of low-back and knee complaints.",
          "The medius/minimus keep your pelvis level when walking — key for hip health and balance in aging."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "Hip thrust, Romanian deadlift, deadlift, walking lunge"],
            ["Machine", "Leg press (feet high), glute kickback machine, abduction machine"],
            ["Bodyweight", "Glute bridge, step-up, single-leg bridge"]
          ]
        }},
        { note: "<b>Feel it working:</b> glutes fire hardest when the hip extends against load — squeeze at the top of a hip thrust or bridge and you'll find them immediately." }
      ],
      key: [
        "Glute max = the strongest muscle in the body; it drives hip extension.",
        "Strong glutes protect the lower back and knees.",
        "Hip thrusts, deadlift variations, and lunges are the core builders."
      ]
    },
    {
      id: "m-hams",
      title: "Hamstrings — the brakes and the hinge",
      tag: "Muscle group · rear thigh",
      lead: "Three muscles on the back of the thigh that bend the knee and extend the hip. Sprinters' favorite — and the most commonly strained muscle in sport.",
      illo: { view: "back", highlight: ["hamstrings"] },
      caption: "Biceps femoris, semitendinosus, semimembranosus — from sit bones to below the knee.",
      stats: [
        { l: "Muscle size", v: 4 },
        { l: "Health & longevity impact", v: 4 },
        { l: "Beginner priority", v: 4 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The hamstrings run from your <strong>sit bones down past the knee</strong>, so they act on two joints: they <strong>bend the knee</strong> and <strong>extend the hip</strong> (with the glutes). They also act as brakes, absorbing force when you decelerate or lower into a hinge." },
        { h: "Why they matter" },
        { list: [
          "Balance to the quads: a healthy hamstring-to-quad strength ratio protects the knee (including the ACL).",
          "They share spinal-protection duty with the glutes during bending and lifting objects off the floor — the most injury-prone everyday movement.",
          "Training them at long muscle lengths (Romanian deadlifts) is the best-known strain prevention."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "Romanian deadlift (RDL), stiff-leg deadlift, good morning"],
            ["Machine", "Seated leg curl, lying leg curl"],
            ["Bodyweight", "Nordic curl (assisted), sliding leg curl, single-leg bridge"]
          ]
        }},
        { note: "<b>Complete coverage:</b> hamstrings need both jobs trained — a hip hinge (RDL) <em>and</em> a knee flexion move (leg curl). One of each per week is the classic pairing." }
      ],
      key: [
        "Hamstrings bend the knee AND extend the hip — train both functions.",
        "They protect the knee and lower back during bending and deceleration.",
        "RDL + leg curl is the classic complete hamstring pairing."
      ]
    },
    {
      id: "m-calves",
      title: "Calves — spring and circulation",
      tag: "Muscle group · lower leg",
      lead: "The gastrocnemius and soleus push you off the ground thousands of times a day and pump blood back up your legs.",
      illo: { view: "back", highlight: ["calves"] },
      caption: "Gastrocnemius (the visible diamond) over the deeper soleus.",
      stats: [
        { l: "Muscle size", v: 3 },
        { l: "Health & longevity impact", v: 3 },
        { l: "Beginner priority", v: 2 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "Two main muscles share the Achilles tendon: the <strong>gastrocnemius</strong> (crosses the knee — works best with a straight leg) and the deeper <strong>soleus</strong> (works even with a bent knee, and is one of the most fatigue-resistant muscles in the body). Together they point the foot — every step's push-off." },
        { h: "Why they matter" },
        { list: [
          "The soleus is called the \"second heart\": its contractions pump venous blood back up from the legs.",
          "Ankle strength and stiffness = walking speed, balance, and spring in any sport.",
          "Calf strength protects the Achilles tendon, a common overuse injury site in runners over 35."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "Standing calf raise with dumbbells"],
            ["Machine", "Standing calf raise machine (straight leg → gastroc), seated calf raise (bent knee → soleus)"],
            ["Bodyweight", "Single-leg calf raise off a step, full stretch at the bottom"]
          ]
        }},
        { note: "<b>Technique note:</b> calves respond to a full stretch at the bottom and a 1–2 second pause — bouncing turns the exercise into a tendon rebound instead of muscle work." }
      ],
      key: [
        "Straight-leg raises hit the gastrocnemius; bent-knee raises hit the soleus.",
        "The soleus doubles as a circulation pump — the \"second heart\".",
        "Full stretch, pause at the bottom, no bouncing."
      ]
    },
    {
      id: "m-lats",
      title: "Lats — the wings of the back",
      tag: "Muscle group · mid back",
      lead: "The latissimus dorsi is the widest muscle in the body, sweeping from your lower spine to your upper arm. It powers every pull.",
      illo: { view: "back", highlight: ["lats"] },
      caption: "Latissimus dorsi: from the lower back and pelvis up into the upper arm.",
      stats: [
        { l: "Muscle size", v: 5 },
        { l: "Health & longevity impact", v: 4 },
        { l: "Beginner priority", v: 5 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The lats attach along the lower half of your spine and the top of your pelvis, then wrap up and forward to insert on your upper arm bone. Contracting them pulls the arm <strong>down and back</strong> — the motion of a pull-up, a row, or dragging something toward you." },
        { h: "Why they matter" },
        { list: [
          "They're the prime movers of pulling — the half of upper-body strength that desk life never trains.",
          "Strong lats stabilize the spine during deadlifts and carries by creating tension along the whole back.",
          "Balancing pressing with pulling keeps shoulders healthy; most shoulder-friendly programs pull at least as much as they push."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "One-arm dumbbell row, barbell row, pull-up/chin-up"],
            ["Machine", "Lat pulldown, seated cable row, assisted pull-up machine"],
            ["Bodyweight", "Pull-up, inverted row"]
          ]
        }},
        { note: "<b>Feel it working:</b> think \"pull the elbows to the hips\", not \"pull with the hands\". If only your arms tire, lighten the weight and lead with the elbows." }
      ],
      key: [
        "Lats pull the arm down and back — pull-ups, pulldowns, rows.",
        "Pulling volume should match or exceed pushing volume for healthy shoulders.",
        "Cue \"elbows to hips\" to feel lats instead of arms."
      ]
    },
    {
      id: "m-upperback",
      title: "Traps & upper back — posture headquarters",
      tag: "Muscle group · upper back",
      lead: "The trapezius and rhomboids position your shoulder blades — the platform every arm movement is built on.",
      illo: { view: "back", highlight: ["traps"] },
      caption: "Trapezius: a kite-shaped sheet from skull to mid-spine to shoulders. Rhomboids lie beneath.",
      stats: [
        { l: "Muscle size", v: 4 },
        { l: "Health & longevity impact", v: 4 },
        { l: "Beginner priority", v: 4 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The <strong>trapezius</strong> has three regions: upper (shrugs the shoulders), middle (pulls the shoulder blades together), and lower (pulls them down). Beneath it, the <strong>rhomboids</strong> squeeze the blades toward the spine. Together they control the scapula — the moving foundation of the shoulder." },
        { h: "Why they matter" },
        { list: [
          "Hours of screens and driving leave the mid and lower traps long and weak — the classic rounded-shoulder pattern. Rows and face pulls are the direct antidote.",
          "A stable scapula is a prerequisite for pain-free pressing; many \"shoulder problems\" are really upper-back weakness.",
          "The upper traps carry loads — farmer carries, deadlifts, shrugs — and build resilient necks and shoulders."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "Barbell/dumbbell row, shrug, farmer carry"],
            ["Machine", "Seated cable row, reverse pec deck (rear delts + mid traps), face pull on cable"],
            ["Bodyweight", "Inverted row, prone Y-T-W raises"]
          ]
        }},
        { note: "<b>Desk-worker priority:</b> if you sit all day, mid-back rows and face pulls arguably deserve more weekly sets than chest pressing." }
      ],
      key: [
        "Traps + rhomboids control the shoulder blades — the shoulder's foundation.",
        "Rows and face pulls directly reverse the desk-posture pattern.",
        "Shoulder health usually starts with a stronger upper back."
      ]
    },
    {
      id: "m-lowback",
      title: "Lower back — the erectors that hold you upright",
      tag: "Muscle group · spine",
      lead: "The erector spinae run like cables up both sides of your spine. Training them is the opposite of dangerous — it's the best-known insurance against back pain.",
      illo: { view: "back", highlight: ["erectors"] },
      caption: "Erector spinae: parallel columns of muscle along the spine.",
      stats: [
        { l: "Muscle size", v: 4 },
        { l: "Health & longevity impact", v: 5 },
        { l: "Beginner priority", v: 4 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The <strong>erector spinae</strong> are long columns of muscle running from the pelvis to the skull. They straighten the spine and — just as importantly — hold it rigid (isometrically) while your hips and legs move heavy things. In a deadlift, they don't lift the bar; they keep your back from folding while your hips do." },
        { h: "Why they matter" },
        { list: [
          "Low-back pain is the world's leading cause of disability; progressive strengthening is among the best-supported treatments and preventions.",
          "Strong erectors let you carry, shovel, garden, and lift children/luggage with a margin of safety.",
          "They work in every standing lift you do — squats and deadlifts train them automatically."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "Deadlift, Romanian deadlift, good morning"],
            ["Machine", "Back extension (45° bench), reverse hyperextension"],
            ["Bodyweight", "Bird dog, back extension on floor, plank variations"]
          ]
        }},
        { note: "<b>Reframe:</b> a back that's never loaded is fragile, not safe. Start light, hinge with a neutral spine, and progress slowly — capacity is protection." }
      ],
      key: [
        "Erectors keep the spine rigid while hips and legs move the load.",
        "Gradually strengthening the lower back is protection, not risk.",
        "Deadlift variations and back extensions are the primary tools."
      ]
    },
    {
      id: "m-chest",
      title: "Chest — the pressing powerhouse",
      tag: "Muscle group · front torso",
      lead: "The pectoralis major pushes things away from you and hugs things toward you. The most-trained muscle in every gym — here's how to do it well.",
      illo: { view: "front", highlight: ["chest"] },
      caption: "Pectoralis major: fan-shaped, from collarbone and sternum to the upper arm.",
      stats: [
        { l: "Muscle size", v: 4 },
        { l: "Health & longevity impact", v: 3 },
        { l: "Beginner priority", v: 4 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The <strong>pectoralis major</strong> is a fan: an upper (clavicular) portion from the collarbone and a larger lower (sternal) portion from the breastbone, both converging on the upper arm. It pulls the arm across and in front of the body — pressing, pushing, throwing, hugging. The small <strong>pec minor</strong> underneath helps position the shoulder blade." },
        { h: "Why it matters" },
        { list: [
          "Pushing strength is half of upper-body function: pushing up from the floor, pushing doors, breaking a fall.",
          "The push-up — a chest exercise — doubles as a whole-body test used in cardiovascular-risk research.",
          "Because the fibers fan out, incline pressing biases the upper portion and flat/dip work biases the lower."
        ]},
        { h: "Best ways to train it" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "Bench press, dumbbell press (flat/incline), dumbbell fly"],
            ["Machine", "Chest press machine, pec deck, cable crossover"],
            ["Bodyweight", "Push-up (endlessly scalable), dip"]
          ]
        }},
        { note: "<b>Shoulder-friendly pressing:</b> keep elbows around 45° from your torso (not flared to 90°) and let the shoulder blades stay pulled back on a bench." }
      ],
      key: [
        "Pecs press the arm forward and across the body.",
        "Push-ups scale from wall to weighted — a lifetime chest exercise.",
        "Tuck elbows ~45° when pressing to keep shoulders happy."
      ]
    },
    {
      id: "m-shoulders",
      title: "Shoulders — deltoids & the rotator cuff",
      tag: "Muscle group · shoulders",
      lead: "Three deltoid heads move the arm in every direction; four small rotator-cuff muscles keep the joint centered. Both need attention.",
      illo: { view: "front", highlight: ["shoulders"] },
      caption: "Deltoid: front, side, and rear heads capping the shoulder. The rotator cuff lies beneath.",
      stats: [
        { l: "Muscle size", v: 3 },
        { l: "Health & longevity impact", v: 4 },
        { l: "Beginner priority", v: 4 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The <strong>deltoid</strong> has three heads: <strong>anterior</strong> (front — raises the arm forward, helps all pressing), <strong>lateral</strong> (side — lifts the arm out sideways, creates shoulder width), and <strong>posterior</strong> (rear — pulls the arm back). Underneath, the <strong>rotator cuff</strong> (supraspinatus, infraspinatus, teres minor, subscapularis) holds the ball of the joint centered in its shallow socket." },
        { h: "Why they matter" },
        { list: [
          "The shoulder is the most mobile joint in the body — mobility traded for stability, which muscles must supply.",
          "Reaching overhead is a function people lose with age; overhead pressing and hanging preserve it.",
          "Front delts get plenty of work from pressing; the side and rear heads usually need direct sets (raises, face pulls) for balance."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Free weight", "Overhead press, dumbbell lateral raise, rear-delt fly"],
            ["Machine", "Shoulder press machine, reverse pec deck, cable lateral raise"],
            ["Bodyweight", "Pike push-up, wall handstand hold"]
          ]
        }},
        { note: "<b>Balance rule:</b> for every pressing exercise, keep at least one rear-delt/upper-back pull in your week — it's the cheapest shoulder insurance available." }
      ],
      key: [
        "Three delt heads: front (press), side (width), rear (posture) — pressing alone only trains the front.",
        "The rotator cuff stabilizes the joint; rows and face pulls support it.",
        "Keeping overhead strength is keeping overhead mobility."
      ]
    },
    {
      id: "m-arms",
      title: "Arms — biceps & triceps",
      tag: "Muscle group · upper arm",
      lead: "The biceps bend the elbow, the triceps straighten it — and the triceps is actually two-thirds of your upper arm.",
      illo: { view: "front", highlight: ["biceps"] },
      caption: "Biceps on the front; the larger triceps sits on the back of the arm (see back view in the Body Map).",
      stats: [
        { l: "Muscle size", v: 3 },
        { l: "Health & longevity impact", v: 2 },
        { l: "Beginner priority", v: 2 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The <strong>biceps brachii</strong> (two heads) bends the elbow and rotates the palm upward; the <strong>brachialis</strong> beneath it is a pure elbow flexor. On the back, the <strong>triceps brachii</strong> (three heads — hence \"tri\") straightens the elbow and makes up about two-thirds of upper-arm size." },
        { h: "Why they matter" },
        { list: [
          "Arms assist every push and pull: rows and pull-ups train biceps hard; presses and dips train triceps hard.",
          "That's why beginners barely need direct arm work — compounds cover most of it.",
          "Direct curls and extensions become worthwhile later for extra size, elbow-tendon resilience, and enjoyment (there's nothing wrong with training for looks)."
        ]},
        { h: "Best ways to train them" },
        { table: {
          head: ["Muscle", "Exercises"],
          rows: [
            ["Biceps", "Dumbbell curl, hammer curl, cable curl, chin-up (underhand grip)"],
            ["Triceps", "Cable pushdown, overhead extension, close-grip bench press, dip"]
          ]
        }},
        { note: "<b>Perspective:</b> want bigger arms? Triceps growth moves the tape measure more than biceps — and heavy rows/presses move both more than curls alone." }
      ],
      key: [
        "Biceps bend the elbow; the (larger) triceps straightens it.",
        "Compound pulls and presses train arms heavily by default.",
        "Direct arm work is optional early on — add it for size and elbow health later."
      ]
    },
    {
      id: "m-core",
      title: "Core — abs, obliques & the deep stabilizers",
      tag: "Muscle group · trunk",
      lead: "Your core's real job isn't crunching — it's bracing: holding the trunk rigid so force can travel between legs and arms.",
      illo: { view: "front", highlight: ["abs", "obliques"] },
      caption: "Rectus abdominis (center) and obliques (sides); the transverse abdominis wraps beneath like a corset.",
      stats: [
        { l: "Muscle size", v: 4 },
        { l: "Health & longevity impact", v: 4 },
        { l: "Beginner priority", v: 4 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The <strong>rectus abdominis</strong> (the \"six-pack\") flexes the trunk forward. The <strong>internal and external obliques</strong> rotate and side-bend it. The deep <strong>transverse abdominis</strong> wraps around like a corset and pressurizes the trunk when you brace. Together with the erectors and diaphragm they form a cylinder that stiffens under load." },
        { h: "Why it matters" },
        { list: [
          "A braced core transmits leg power to the bar (or the suitcase) without the spine buckling — that's its main job in strength training.",
          "Anti-movement strength (resisting extension, rotation, side-bend) is what protects the back in daily life.",
          "Visible abs are made in the kitchen (body-fat level); strong abs are made with progressive loading like any other muscle."
        ]},
        { h: "Best ways to train it" },
        { table: {
          head: ["Function", "Exercises"],
          rows: [
            ["Anti-extension", "Plank, ab-wheel rollout, dead bug"],
            ["Anti-rotation", "Pallof press (cable), bird dog"],
            ["Anti-side-bend", "Suitcase carry (one heavy dumbbell)"],
            ["Flexion", "Cable crunch, hanging knee raise"]
          ]
        }},
        { note: "<b>Free training:</b> heavy squats, deadlifts, and one-arm carries load the core intensely — a barbell program is already a core program." }
      ],
      key: [
        "The core's main job is bracing — resisting motion, not creating it.",
        "Train anti-extension, anti-rotation, and anti-side-bend, not just crunches.",
        "Heavy compounds and carries train the core automatically."
      ]
    },
    {
      id: "m-grip",
      title: "Forearms & grip — the longevity marker",
      tag: "Muscle group · forearm",
      lead: "Eighteen small muscles that close your hand — and one of medicine's favorite quick measures of healthy aging.",
      illo: { view: "front", highlight: ["forearms"] },
      caption: "Forearm flexors (palm side) close the hand; extensors (back side) open and stabilize it.",
      stats: [
        { l: "Muscle size", v: 2 },
        { l: "Health & longevity impact", v: 4 },
        { l: "Beginner priority", v: 2 }
      ],
      body: [
        { h: "Anatomy in one minute" },
        { p: "The <strong>flexors</strong> on the palm side of the forearm curl the fingers and wrist; the <strong>extensors</strong> on the back open them and keep the wrist stable when you grip hard. Grip strength is the combined output of all of them — plus how hard your nervous system is willing to squeeze." },
        { h: "Why it matters" },
        { list: [
          "In large cohort studies, each 5 kg drop in grip strength is associated with meaningfully higher all-cause and cardiovascular mortality — grip is a window into whole-body muscle health.",
          "Practically, grip is the limiting factor in deadlifts, rows, pull-ups, and carries — a stronger grip unlocks heavier training everywhere.",
          "Strong forearms protect the elbow tendons (the \"tennis elbow\" region) from overuse."
        ]},
        { h: "Best ways to train it" },
        { table: {
          head: ["Type", "Exercises"],
          rows: [
            ["Built-in", "Deadlifts, rows, pull-ups — hold the bar without straps as long as possible"],
            ["Carries", "Farmer carry: pick up two heavy dumbbells, walk 20–40 m"],
            ["Direct", "Dead hang from a pull-up bar (build to 60 s), wrist curls, thick-grip holds"]
          ]
        }},
        { note: "<b>The simplest test:</b> a dead hang. Under 30 seconds suggests grip is a limiter worth training; 60+ seconds is a solid standard for most adults." }
      ],
      key: [
        "Grip strength is a famous proxy for whole-body muscle health and longevity.",
        "Deadlifts, rows, and carries train grip automatically — skip straps early on.",
        "Dead hangs are the simplest grip test and builder."
      ]
    },
    {
      id: "m-map",
      title: "Putting it together — the movement map",
      tag: "Synthesis",
      lead: "You don't have to memorize 600 muscles. Six movement patterns cover all the major groups you just learned.",
      illo: `<svg viewBox="0 0 380 300" xmlns="http://www.w3.org/2000/svg">
        <rect class="fl2" x="15"  y="15" width="170" height="78" rx="12"/>
        <text class="txta" x="30" y="40">SQUAT</text>
        <text class="txt" x="30" y="58">quads · glutes · core</text>
        <text class="txt" x="30" y="76">sit down &amp; stand up</text>
        <rect class="fl2" x="195" y="15" width="170" height="78" rx="12"/>
        <text class="txta" x="210" y="40">HINGE</text>
        <text class="txt" x="210" y="58">glutes · hams · low back</text>
        <text class="txt" x="210" y="76">pick things off the floor</text>
        <rect class="fl2" x="15"  y="105" width="170" height="78" rx="12"/>
        <text class="txta" x="30" y="130">PUSH</text>
        <text class="txt" x="30" y="148">chest · shoulders · triceps</text>
        <text class="txt" x="30" y="166">press away / overhead</text>
        <rect class="fl2" x="195" y="105" width="170" height="78" rx="12"/>
        <text class="txta" x="210" y="130">PULL</text>
        <text class="txt" x="210" y="148">lats · traps · biceps</text>
        <text class="txt" x="210" y="166">row &amp; pull yourself up</text>
        <rect class="fl2" x="15"  y="195" width="170" height="78" rx="12"/>
        <text class="txta" x="30" y="220">LUNGE</text>
        <text class="txt" x="30" y="238">quads · glutes · balance</text>
        <text class="txt" x="30" y="256">single-leg strength</text>
        <rect class="fl2" x="195" y="195" width="170" height="78" rx="12"/>
        <text class="txta" x="210" y="220">CARRY</text>
        <text class="txt" x="210" y="238">grip · core · traps</text>
        <text class="txt" x="210" y="256">hold heavy &amp; walk</text>
      </svg>`,
      caption: "Six patterns, every major muscle. A week that touches all six is a complete week.",
      body: [
        { h: "From muscles to movements" },
        { p: "Programs aren't built muscle-by-muscle; they're built from <strong>movement patterns</strong>, each of which trains a cluster of muscles together the way they work in real life:" },
        { list: [
          "<strong>Squat</strong> → quads, glutes, core (goblet squat, leg press)",
          "<strong>Hinge</strong> → glutes, hamstrings, erectors, grip (deadlift, RDL)",
          "<strong>Push</strong> → chest, shoulders, triceps (push-up, bench, overhead press)",
          "<strong>Pull</strong> → lats, traps, rear delts, biceps, grip (row, pulldown, pull-up)",
          "<strong>Lunge / single-leg</strong> → quads, glutes, balance (split squat, step-up)",
          "<strong>Carry</strong> → grip, core, traps (farmer carry, suitcase carry)"
        ]},
        { h: "The completeness check" },
        { p: "Whenever you look at a weekly plan — yours or anyone's — run this check: <em>does the week contain at least one exercise from each pattern?</em> If yes, every muscle group in this module is getting trained. If a pattern is missing for weeks at a time, so is a muscle group." },
        { note: "<b>Coming up:</b> the Exercises module teaches one flagship exercise per pattern in detail, with form illustrations." }
      ],
      key: [
        "Six patterns — squat, hinge, push, pull, lunge, carry — cover every major muscle.",
        "Check any weekly plan against the six patterns to find gaps.",
        "Muscles are trained in functional clusters, not one at a time."
      ]
    }
  ],
  quiz: [
    {
      q: "Which muscle is generally considered the single most powerful in the human body?",
      options: ["Quadriceps", "Gluteus maximus", "Latissimus dorsi", "Gastrocnemius"],
      answer: 1,
      explain: "The gluteus maximus produces hip extension — the most forceful movement humans make. The quads are the biggest group, but the glute max is the strongest single muscle."
    },
    {
      q: "The hamstrings act on two joints. Which two jobs do they do?",
      options: [
        "Extend the knee and flex the hip",
        "Bend the knee and extend the hip",
        "Rotate the spine and lift the heel",
        "Bend the elbow and shrug the shoulder"
      ],
      answer: 1,
      explain: "Hamstrings run from the sit bones past the knee: they flex (bend) the knee and extend the hip. Complete training needs both a hinge (RDL) and a curl."
    },
    {
      q: "Why is the soleus (deep calf) nicknamed the \"second heart\"?",
      options: [
        "It has its own electrical pacemaker",
        "Its contractions pump venous blood back up from the legs",
        "It beats about 60 times per minute",
        "It's shaped like a heart"
      ],
      answer: 1,
      explain: "Every contraction of the soleus squeezes leg veins and pushes blood back toward the heart — a big reason walking and calf work help circulation."
    },
    {
      q: "A desk worker with rounded shoulders wants to fix their posture. Which muscles should get priority?",
      options: [
        "Chest and front delts",
        "Mid/lower traps and rhomboids (rows, face pulls)",
        "Biceps",
        "Calves"
      ],
      answer: 1,
      explain: "Screen posture leaves the mid-back long and weak. Rows, face pulls, and reverse flys strengthen the muscles that pull the shoulder blades back and down."
    },
    {
      q: "What is the core's primary job during a heavy lift?",
      options: [
        "Flexing the spine repeatedly",
        "Bracing — holding the trunk rigid so force transfers safely",
        "Generating most of the lifting force",
        "Nothing; the core only matters for crunches"
      ],
      answer: 1,
      explain: "The core works mostly isometrically: it stiffens the trunk cylinder so leg and hip force reaches the load without the spine buckling."
    },
    {
      q: "Which pairing correctly matches a movement pattern to its main muscles?",
      options: [
        "Hinge → chest and triceps",
        "Pull → lats, traps, and biceps",
        "Squat → hamstrings only",
        "Carry → calves and neck"
      ],
      answer: 1,
      explain: "Pulling movements (rows, pulldowns, pull-ups) are driven by the lats and traps with the biceps assisting. Hinge = glutes/hams/erectors; squat = quads/glutes; carry = grip/core/traps."
    },
    {
      q: "Roughly what share of upper-arm size comes from the triceps?",
      options: ["About one-tenth", "About one-third", "About two-thirds", "Almost none"],
      answer: 2,
      explain: "The three-headed triceps makes up roughly two-thirds of the upper arm — one reason pressing and pushdown work grows arms faster than curls alone."
    }
  ]
});
