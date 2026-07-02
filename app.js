/* Strength Academy — app engine */
(function () {
  "use strict";

  var MODULES = window.MODULES || [];
  var view = document.getElementById("view");
  var topbarTitle = document.getElementById("topbarTitle");
  var topbarProgress = document.getElementById("topbarProgress");
  var backBtn = document.getElementById("backBtn");

  /* ---------------- storage ---------------- */
  var STORE_KEY = "strengthAcademyV1";
  function loadStore() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveStore(s) { localStorage.setItem(STORE_KEY, JSON.stringify(s)); }
  var store = loadStore();
  store.lessons = store.lessons || {};   // lessonId -> true
  store.quizzes = store.quizzes || {};   // moduleId -> best score %

  function isDone(id) { return !!store.lessons[id]; }
  function toggleDone(id) {
    if (store.lessons[id]) delete store.lessons[id];
    else store.lessons[id] = true;
    saveStore(store);
  }

  /* ---------------- helpers ---------------- */
  function allLessons() {
    var out = [];
    MODULES.forEach(function (m) { m.lessons.forEach(function (l) { out.push(l); }); });
    return out;
  }
  function findLesson(id) {
    for (var i = 0; i < MODULES.length; i++) {
      var ls = MODULES[i].lessons;
      for (var j = 0; j < ls.length; j++) {
        if (ls[j].id === id) return { mod: MODULES[i], lesson: ls[j], idx: j };
      }
    }
    return null;
  }
  function findModule(id) {
    for (var i = 0; i < MODULES.length; i++) if (MODULES[i].id === id) return MODULES[i];
    return null;
  }
  function modProgress(m) {
    var done = m.lessons.filter(function (l) { return isDone(l.id); }).length;
    return { done: done, total: m.lessons.length, pct: m.lessons.length ? Math.round(done / m.lessons.length * 100) : 0 };
  }
  function overallProgress() {
    var total = 0, done = 0;
    MODULES.forEach(function (m) {
      total += m.lessons.length;
      done += m.lessons.filter(function (l) { return isDone(l.id); }).length;
    });
    return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  /* ---------------- body map SVG ---------------- */
  /* muscle key -> lesson id mapping */
  var MUSCLE_LESSON = {
    chest: "m-chest", shoulders: "m-shoulders", biceps: "m-arms", forearms: "m-grip",
    abs: "m-core", obliques: "m-core", quads: "m-quads",
    traps: "m-upperback", lats: "m-lats", erectors: "m-lowback", triceps: "m-arms",
    glutes: "m-glutes", hamstrings: "m-hams", calves: "m-calves"
  };
  var MUSCLE_LABEL = {
    chest: "Chest", shoulders: "Shoulders", biceps: "Biceps", forearms: "Forearms",
    abs: "Abs", obliques: "Obliques", quads: "Quads", traps: "Traps", lats: "Lats",
    erectors: "Lower back", triceps: "Triceps", glutes: "Glutes", hamstrings: "Hamstrings", calves: "Calves"
  };

  var FRONT_SHAPES = {
    shoulders: '<ellipse cx="71" cy="76" rx="13" ry="11"/><ellipse cx="149" cy="76" rx="13" ry="11"/>',
    chest: '<path d="M83 84 Q108 78 109 90 L109 112 Q95 118 84 108 Q78 96 83 84 Z"/><path d="M137 84 Q112 78 111 90 L111 112 Q125 118 136 108 Q142 96 137 84 Z"/>',
    biceps: '<ellipse cx="61" cy="118" rx="8" ry="17" transform="rotate(9 61 118)"/><ellipse cx="159" cy="118" rx="8" ry="17" transform="rotate(-9 159 118)"/>',
    forearms: '<ellipse cx="53" cy="162" rx="6.5" ry="19" transform="rotate(6 53 162)"/><ellipse cx="167" cy="162" rx="6.5" ry="19" transform="rotate(-6 167 162)"/>',
    abs: '<rect x="97" y="118" width="26" height="52" rx="9"/>',
    obliques: '<ellipse cx="89" cy="142" rx="6" ry="23"/><ellipse cx="131" cy="142" rx="6" ry="23"/>',
    quads: '<ellipse cx="93" cy="248" rx="14" ry="40"/><ellipse cx="127" cy="248" rx="14" ry="40"/>'
  };
  var BACK_SHAPES = {
    traps: '<path d="M110 60 L82 74 Q96 84 106 104 L110 108 L114 104 Q124 84 138 74 Z"/>',
    shoulders: '<ellipse cx="71" cy="76" rx="13" ry="11"/><ellipse cx="149" cy="76" rx="13" ry="11"/>',
    lats: '<path d="M84 96 Q78 130 100 158 L106 112 Q94 102 84 96 Z"/><path d="M136 96 Q142 130 120 158 L114 112 Q126 102 136 96 Z"/>',
    erectors: '<rect x="101" y="118" width="7" height="62" rx="3.5"/><rect x="112" y="118" width="7" height="62" rx="3.5"/>',
    triceps: '<ellipse cx="61" cy="118" rx="8" ry="17" transform="rotate(9 61 118)"/><ellipse cx="159" cy="118" rx="8" ry="17" transform="rotate(-9 159 118)"/>',
    glutes: '<ellipse cx="97" cy="207" rx="15" ry="17"/><ellipse cx="123" cy="207" rx="15" ry="17"/>',
    hamstrings: '<ellipse cx="93" cy="262" rx="12" ry="34"/><ellipse cx="127" cy="262" rx="12" ry="34"/>',
    calves: '<ellipse cx="89" cy="335" rx="9" ry="24"/><ellipse cx="131" cy="335" rx="9" ry="24"/>'
  };

  function bodySVG(viewSide, highlights, interactive) {
    highlights = highlights || [];
    var shapes = viewSide === "back" ? BACK_SHAPES : FRONT_SHAPES;
    var parts = [];
    // silhouette (mannequin)
    parts.push('<circle class="sil-fill" cx="110" cy="34" r="19"/>');
    parts.push('<path class="sil-fill" d="M102 52 h16 v12 h-16 Z"/>');
    // torso
    parts.push('<path class="sil-fill" d="M78 66 Q110 58 142 66 L146 84 Q140 120 132 150 Q128 176 130 196 L90 196 Q92 176 88 150 Q80 120 74 84 Z"/>');
    // hips
    parts.push('<path class="sil-fill" d="M90 196 h40 q6 14 4 26 h-48 q-2 -12 4 -26 Z"/>');
    // arms
    parts.push('<path class="silhouette" style="stroke-width:17" d="M72 76 Q60 100 57 130 Q54 158 50 186"/>');
    parts.push('<path class="silhouette" style="stroke-width:17" d="M148 76 Q160 100 163 130 Q166 158 170 186"/>');
    // hands
    parts.push('<circle class="sil-fill" cx="49" cy="196" r="7"/><circle class="sil-fill" cx="171" cy="196" r="7"/>');
    // legs
    parts.push('<path class="silhouette" style="stroke-width:26" d="M95 226 Q92 268 90 300 Q89 335 88 366"/>');
    parts.push('<path class="silhouette" style="stroke-width:26" d="M125 226 Q128 268 130 300 Q131 335 132 366"/>');
    // feet
    parts.push('<path class="sil-fill" d="M78 372 h20 v8 h-24 q-2 -6 4 -8 Z"/><path class="sil-fill" d="M122 372 h20 q6 2 4 8 h-24 Z"/>');

    Object.keys(shapes).forEach(function (key) {
      var cls = "muscle-shape";
      if (highlights.indexOf(key) >= 0) cls += " hl";
      else if (interactive && isDone(MUSCLE_LESSON[key])) cls += " learned";
      var g = '<g class="muscle-g"' + (interactive ? ' data-muscle="' + key + '"' : "") + ">" +
        shapes[key].replace(/<(path|rect|ellipse|circle) /g, '<$1 class="' + cls + '" ') + "</g>";
      parts.push(g);
    });
    return '<svg viewBox="0 0 220 390" xmlns="http://www.w3.org/2000/svg" role="img">' + parts.join("") + "</svg>";
  }
  window.bodySVG = bodySVG;

  /* ---------------- rendering blocks ---------------- */
  function renderBlocks(blocks) {
    return blocks.map(function (b) {
      if (b.h) return "<h2>" + b.h + "</h2>";
      if (b.p) return "<p>" + b.p + "</p>";
      if (b.list) return "<ul>" + b.list.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
      if (b.olist) return "<ol>" + b.olist.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>";
      if (b.note) return '<div class="note">' + b.note + "</div>";
      if (b.table) {
        var t = '<table class="tbl"><thead><tr>' + b.table.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>";
        t += b.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("");
        return t + "</tbody></table>";
      }
      if (b.svg) return '<div class="illo-wrap">' + b.svg + "</div>" + (b.caption ? '<div class="illo-caption">' + b.caption + "</div>" : "");
      return "";
    }).join("");
  }

  function renderStats(stats) {
    return '<div class="stats">' + stats.map(function (s) {
      var dots = "";
      for (var i = 1; i <= 5; i++) dots += '<i class="' + (i <= s.v ? "on" : "") + '"></i>';
      return '<div class="stat-row"><span class="sl">' + s.l + '</span><span class="dots">' + dots + "</span></div>";
    }).join("") + "</div>";
  }

  /* ---------------- screens ---------------- */
  var quizState = null;

  function setTopbar(title, showBack, progressText) {
    topbarTitle.textContent = title;
    backBtn.classList.toggle("hidden", !showBack);
    topbarProgress.textContent = progressText || "";
  }

  function screenLearn() {
    var op = overallProgress();
    setTopbar("Strength Academy", false, op.done + "/" + op.total + " lessons");
    var html = '<h1 class="screen-title">Learn strength training</h1>' +
      '<p class="screen-sub">Work through the modules in order, or jump to what interests you. Everything is self-contained — read, look at the illustrations, then take the module quiz.</p>';
    MODULES.forEach(function (m, i) {
      var p = modProgress(m);
      html += '<div class="card tappable module-card" data-nav="#/module/' + m.id + '">' +
        '<div class="module-icon">' + m.icon + "</div>" +
        '<div class="mod-body"><span class="module-num">Module ' + (i + 1) + "</span>" +
        "<h3>" + m.title + "</h3>" +
        '<p class="mod-desc">' + m.desc + "</p>" +
        '<div class="pbar"><i style="width:' + p.pct + '%"></i></div>' +
        '<div class="plabel"><span>' + p.done + " of " + p.total + " lessons</span><span>" + p.pct + "%</span></div>" +
        "</div><span class=\"chev\">›</span></div>";
    });
    view.innerHTML = html;
  }

  function screenModule(modId) {
    var m = findModule(modId);
    if (!m) return go("#/");
    var p = modProgress(m);
    setTopbar(m.title, true, p.done + "/" + p.total);
    var html = '<h1 class="screen-title">' + m.icon + " " + m.title + "</h1>" +
      '<p class="screen-sub">' + m.desc + "</p>";
    m.lessons.forEach(function (l, i) {
      html += '<div class="card tappable lesson-row ' + (isDone(l.id) ? "done" : "") + '" data-nav="#/lesson/' + l.id + '">' +
        '<span class="check">✓</span>' +
        '<span class="lr-title">' + (i + 1) + ". " + l.title +
        '<span class="lr-tag">' + l.tag + "</span></span>" +
        '<span class="chev">›</span></div>';
    });
    if (m.quiz && m.quiz.length) {
      var best = store.quizzes[m.id];
      html += '<div class="card tappable lesson-row" data-nav="#/quiz/' + m.id + '">' +
        '<span class="check" style="border-style:dashed">?</span>' +
        '<span class="lr-title">Module quiz <span class="lr-tag">' + m.quiz.length + " questions" +
        (best != null ? " · best score " + best + "%" : "") + "</span></span>" +
        '<span class="chev">›</span></div>';
    }
    view.innerHTML = html;
  }

  function screenLesson(lessonId) {
    var f = findLesson(lessonId);
    if (!f) return go("#/");
    var m = f.mod, l = f.lesson;
    setTopbar(m.title, true, (f.idx + 1) + "/" + m.lessons.length);
    var html = '<div class="lesson-view">' +
      '<span class="lesson-tag">' + l.tag + "</span>" +
      "<h1>" + l.title + "</h1>" +
      '<p class="lead">' + l.lead + "</p>";
    var illo = l.illo;
    if (illo) {
      var svg = typeof illo === "string" ? illo : bodySVG(illo.view, illo.highlight, false);
      html += '<div class="illo-wrap">' + svg + "</div>";
      if (l.caption) html += '<div class="illo-caption">' + l.caption + "</div>";
    }
    if (l.stats) html += renderStats(l.stats);
    html += renderBlocks(l.body || []);
    if (l.key) {
      html += '<div class="key-box"><h3>Key takeaways</h3><ul>' +
        l.key.map(function (k) { return "<li>" + k + "</li>"; }).join("") + "</ul></div>";
    }
    var done = isDone(l.id);
    html += '<button class="btn ' + (done ? "done-state" : "") + '" id="markBtn">' +
      (done ? "✓ Learned — tap to unmark" : "Mark as learned") + "</button>";
    // prev / next
    var prev = m.lessons[f.idx - 1], next = m.lessons[f.idx + 1];
    html += '<div class="lesson-nav">';
    html += prev ? '<button class="btn secondary" data-nav="#/lesson/' + prev.id + '">← Previous</button>'
                 : '<button class="btn secondary" data-nav="#/module/' + m.id + '">↑ Module</button>';
    if (next) html += '<button class="btn secondary" data-nav="#/lesson/' + next.id + '">Next →</button>';
    else if (m.quiz && m.quiz.length) html += '<button class="btn secondary" data-nav="#/quiz/' + m.id + '">Take quiz →</button>';
    html += "</div></div>";
    view.innerHTML = html;
    document.getElementById("markBtn").addEventListener("click", function () {
      toggleDone(l.id);
      var d = isDone(l.id);
      this.className = "btn " + (d ? "done-state" : "");
      this.textContent = d ? "✓ Learned — tap to unmark" : "Mark as learned";
      var op = overallProgress();
      if (!backBtn.classList.contains("hidden")) topbarProgress.textContent = (f.idx + 1) + "/" + m.lessons.length;
    });
    view.scrollIntoView();
    window.scrollTo(0, 0);
  }

  function screenBody() {
    setTopbar("Body Map", false, "");
    var side = screenBody.side || "front";
    var html = '<h1 class="screen-title">Interactive body map</h1>' +
      '<p class="screen-sub">Tap any muscle to open its lesson. Green = already learned.</p>' +
      '<div class="bodymap-toggle">' +
      '<button data-side="front" class="' + (side === "front" ? "active" : "") + '">Front</button>' +
      '<button data-side="back" class="' + (side === "back" ? "active" : "") + '">Back</button></div>' +
      '<div class="bodymap-stage">' + bodySVG(side, [], true) + "</div>" +
      '<div class="map-legend"><span><i style="background:#d7dde8"></i>Not yet learned</span>' +
      '<span><i style="background:var(--green)"></i>Learned</span></div>' +
      '<p class="map-hint">' + (side === "front"
        ? "Front: shoulders · chest · biceps · forearms · abs · obliques · quads"
        : "Back: traps · lats · triceps · lower back · glutes · hamstrings · calves") + "</p>";
    view.innerHTML = html;
    view.querySelectorAll(".bodymap-toggle button").forEach(function (b) {
      b.addEventListener("click", function () { screenBody.side = b.dataset.side; screenBody(); });
    });
    view.querySelectorAll("g.muscle-g[data-muscle]").forEach(function (g) {
      g.addEventListener("click", function () {
        var lid = MUSCLE_LESSON[g.dataset.muscle];
        if (lid) go("#/lesson/" + lid);
      });
    });
  }

  function screenQuizList() {
    setTopbar("Quizzes", false, "");
    var html = '<h1 class="screen-title">Test yourself</h1>' +
      '<p class="screen-sub">Score 80% or better to pass a module. Your best score is saved.</p>';
    MODULES.forEach(function (m) {
      if (!m.quiz || !m.quiz.length) return;
      var best = store.quizzes[m.id];
      var badge = best == null ? '<span class="badge todo">Not taken</span>'
        : best >= 80 ? '<span class="badge pass">Passed · ' + best + "%</span>"
        : '<span class="badge todo">Best ' + best + "%</span>";
      html += '<div class="card tappable module-card" data-nav="#/quiz/' + m.id + '">' +
        '<div class="module-icon">' + m.icon + "</div>" +
        '<div class="mod-body"><h3>' + m.title + "</h3>" +
        '<p class="mod-desc">' + m.quiz.length + " questions</p>" + badge +
        "</div><span class=\"chev\">›</span></div>";
    });
    view.innerHTML = html;
  }

  function screenQuiz(modId) {
    var m = findModule(modId);
    if (!m || !m.quiz) return go("#/quiz");
    if (!quizState || quizState.modId !== modId) {
      quizState = { modId: modId, i: 0, correct: 0, answered: false };
    }
    var qs = quizState;
    setTopbar(m.title + " — Quiz", true, "");

    if (qs.i >= m.quiz.length) {
      var pct = Math.round(qs.correct / m.quiz.length * 100);
      var prevBest = store.quizzes[modId];
      if (prevBest == null || pct > prevBest) { store.quizzes[modId] = pct; saveStore(store); }
      var msg = pct === 100 ? "Perfect score! 💪" : pct >= 80 ? "Passed — nice work!" : "Keep studying and try again.";
      view.innerHTML = '<div class="score-big"><div class="num">' + pct + "%</div>" +
        '<div class="lbl">' + qs.correct + " of " + m.quiz.length + " correct · " + msg + "</div></div>" +
        '<div class="btn-row"><button class="btn secondary" data-nav="#/module/' + modId + '">Back to module</button>' +
        '<button class="btn" id="retryBtn">Retry quiz</button></div>';
      document.getElementById("retryBtn").addEventListener("click", function () {
        quizState = { modId: modId, i: 0, correct: 0, answered: false };
        screenQuiz(modId);
      });
      return;
    }

    var q = m.quiz[qs.i];
    var html = '<div class="quiz-progress">Question ' + (qs.i + 1) + " of " + m.quiz.length +
      " · " + qs.correct + " correct</div>" +
      '<p class="quiz-q">' + q.q + "</p>";
    q.options.forEach(function (opt, oi) {
      html += '<button class="quiz-opt" data-oi="' + oi + '">' + opt + "</button>";
    });
    html += '<div id="quizAfter"></div>';
    view.innerHTML = html;
    window.scrollTo(0, 0);

    view.querySelectorAll(".quiz-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        if (qs.answered) return;
        qs.answered = true;
        var oi = parseInt(b.dataset.oi, 10);
        var right = oi === q.answer;
        if (right) qs.correct++;
        view.querySelectorAll(".quiz-opt").forEach(function (x, xi) {
          x.disabled = true;
          if (xi === q.answer) x.classList.add("correct");
          else if (xi === oi && !right) x.classList.add("wrong");
        });
        var after = document.getElementById("quizAfter");
        after.innerHTML = '<div class="quiz-explain"><b>' + (right ? "Correct. " : "Not quite. ") + "</b>" +
          q.explain + "</div>" +
          '<button class="btn" id="nextQ">' + (qs.i + 1 >= m.quiz.length ? "See results" : "Next question") + "</button>";
        document.getElementById("nextQ").addEventListener("click", function () {
          qs.i++; qs.answered = false; screenQuiz(modId);
        });
      });
    });
  }

  function screenProgress() {
    setTopbar("Your Progress", false, "");
    var op = overallProgress();
    var R = 74, C = 2 * Math.PI * R;
    var off = C * (1 - op.pct / 100);
    var quizzesTaken = Object.keys(store.quizzes).length;
    var quizzesPassed = Object.keys(store.quizzes).filter(function (k) { return store.quizzes[k] >= 80; }).length;
    var totalQuizzes = MODULES.filter(function (m) { return m.quiz && m.quiz.length; }).length;

    var html = '<h1 class="screen-title">Learning progress</h1>' +
      '<p class="screen-sub">This tracks what you\'ve studied in the app — not your gym workouts.</p>' +
      '<div class="card"><div class="ring-wrap"><svg viewBox="0 0 180 180">' +
      '<defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#c2431a"/><stop offset="1" stop-color="#955f08"/></linearGradient></defs>' +
      '<circle class="ring-bg" cx="90" cy="90" r="' + R + '"/>' +
      '<circle class="ring-fg" cx="90" cy="90" r="' + R + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + off + '"/>' +
      '<text class="ring-num" x="90" y="88" text-anchor="middle">' + op.pct + "%</text>" +
      '<text class="ring-lbl" x="90" y="108" text-anchor="middle">of curriculum learned</text>' +
      "</svg></div>" +
      '<div class="stat-grid">' +
      '<div class="stat-cell"><div class="v">' + op.done + "</div><div class=\"l\">Lessons learned</div></div>" +
      '<div class="stat-cell"><div class="v">' + (op.total - op.done) + "</div><div class=\"l\">Lessons remaining</div></div>" +
      '<div class="stat-cell"><div class="v">' + quizzesPassed + "/" + totalQuizzes + "</div><div class=\"l\">Quizzes passed</div></div>" +
      '<div class="stat-cell"><div class="v">' + quizzesTaken + "</div><div class=\"l\">Quizzes attempted</div></div>" +
      "</div></div>";

    html += '<h2 style="font-size:1rem;margin:18px 0 10px;color:var(--accent2)">By module</h2>';
    MODULES.forEach(function (m) {
      var p = modProgress(m);
      var best = store.quizzes[m.id];
      html += '<div class="card tappable" data-nav="#/module/' + m.id + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
        '<strong style="font-size:.9rem">' + m.icon + " " + m.title + "</strong>" +
        (best != null && best >= 80 ? '<span class="badge pass">Quiz ' + best + "%</span>"
          : best != null ? '<span class="badge todo">Quiz ' + best + "%</span>"
          : '<span class="badge todo">Quiz —</span>') +
        "</div>" +
        '<div class="pbar"><i style="width:' + p.pct + '%"></i></div>' +
        '<div class="plabel"><span>' + p.done + "/" + p.total + " lessons</span><span>" + p.pct + "%</span></div></div>";
    });

    html += '<button class="btn danger" id="resetBtn" style="margin-top:16px">Reset all progress</button>';
    view.innerHTML = html;
    document.getElementById("resetBtn").addEventListener("click", function () {
      if (confirm("Erase all learning progress? This cannot be undone.")) {
        store = { lessons: {}, quizzes: {} };
        saveStore(store);
        screenProgress();
      }
    });
  }

  /* ---------------- router ---------------- */
  function go(hash) { location.hash = hash; }

  function route() {
    var h = location.hash || "#/";
    quizStateGuard(h);
    var parts = h.replace(/^#\//, "").split("/");
    var screen = parts[0] || "";
    setActiveTab(screen);
    if (screen === "" || screen === "learn") screenLearn();
    else if (screen === "module") screenModule(parts[1]);
    else if (screen === "lesson") screenLesson(parts[1]);
    else if (screen === "body") screenBody();
    else if (screen === "quiz" && parts[1]) screenQuiz(parts[1]);
    else if (screen === "quiz") screenQuizList();
    else if (screen === "progress") screenProgress();
    else screenLearn();
    window.scrollTo(0, 0);
  }
  function quizStateGuard(h) {
    if (!/^#\/quiz\//.test(h)) quizState = null;
  }
  function setActiveTab(screen) {
    var tab = "learn";
    if (screen === "body") tab = "body";
    else if (screen === "quiz") tab = "quiz";
    else if (screen === "progress") tab = "progress";
    document.querySelectorAll("#tabbar .tab").forEach(function (t) {
      t.classList.toggle("active", t.dataset.tab === tab);
    });
  }

  /* delegated nav clicks */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-nav]");
    if (el) { go(el.dataset.nav); }
  });
  document.querySelectorAll("#tabbar .tab").forEach(function (t) {
    t.addEventListener("click", function () {
      go(t.dataset.tab === "learn" ? "#/" : "#/" + t.dataset.tab);
    });
  });
  backBtn.addEventListener("click", function () {
    var h = location.hash;
    if (/^#\/lesson\//.test(h)) {
      var f = findLesson(h.split("/")[2]);
      go(f ? "#/module/" + f.mod.id : "#/");
    } else if (/^#\/quiz\/.+/.test(h)) {
      go("#/module/" + h.split("/")[2]);
    } else if (/^#\/module\//.test(h)) {
      go("#/");
    } else history.back();
  });

  window.addEventListener("hashchange", route);
  route();
})();
