// Extracted verbatim from Updated Website.zip interactive page controllers
export function runPageController(pageId) {
  switch (pageId) {
    case "standards-hub": {

/* =========================================================================
   standards-hub.js -- The Standards Hub (standards-hub.html)
   Two jobs:
     1. The unpacking lab: Eight priority benchmarks unpacked to the level a
        lesson plan needs (demand, limits, depth, vertical chain, evidence,
        task shape, sample items with what to listen for, linked errors).
     2. The strand index: every benchmark, grouped, linked into the Explorer.
   Data comes from data-standards.js, data-misconceptions.js, data-unpackings.js
   ========================================================================= */
(function () {
  "use strict";
  var stds = window.STANDARDS || [];
  var mis = window.MISCONCEPTIONS || [];
  var unp = window.UNPACKINGS || [];

  var misIndex = {};
  mis.forEach(function (m) { misIndex[m.id] = m; });

  /* ---------- 1. Counts ------------------------------------------------- */
  function setText(id, text) { var el = document.getElementById(id); if (el) el.textContent = text; }
  var catCount = 0, seen = {};
  stds.forEach(function (s) { if (!seen[s.rc]) { seen[s.rc] = 1; catCount++; } });
  setText("cnt-benchmarks", stds.length);
  setText("cnt-strands", 5);
  setText("cnt-patterns", mis.length);
  setText("cnt-unpacked", unp.length + " priority benchmarks unpacked below");
  setText("cnt-cross", stds.filter(function (s) { return s.mis && s.mis.length; }).length + " benchmarks carry at least one linked misconception");

  /* ---------- 2. Unpacking lab ----------------------------------------- */
  var grid = document.getElementById("unpack-grid");
  var detail = document.getElementById("unpack-detail");
  if (grid && detail && unp.length) {

    grid.innerHTML = unp.map(function (u) {
      return '<button type="button" class="unpack-btn" aria-pressed="false" data-code="' + u.code + '">' +
        '<span class="ub-code">' + u.code + "</span>" + u.title + "</button>";
    }).join("");

    function render(code) {
      var u = unp.filter(function (x) { return x.code === code; })[0];
      if (!u) return;

      var vertical = u.vertical.map(function (v) {
        return "<tr><td><strong>" + v.band + "</strong></td><td>" + v.note + "</td></tr>";
      }).join("");

      var evidence = u.evidence.map(function (e) { return "<li>" + e + "</li>"; }).join("");
      var task = u.task.map(function (t) { return "<li>" + t + "</li>"; }).join("");
      var items = u.items.map(function (i) {
        return '<div class="item-block"><p class="item-q">' + i.q + "</p>" +
          '<p class="item-listen"><strong>What to listen for:</strong> ' + i.listen + "</p></div>";
      }).join("");

      var errors = (u.errors || []).map(function (id) {
        var m = misIndex[id];
        if (!m) return "";
        return '<li><a href="misconceptions.html?m=' + m.id + '">' + m.name + "</a> " +
          '<span class="muted">— ' + m.domain + "</span></li>";
      }).join("");

      detail.innerHTML =
        '<p class="hub-tag hub-tag--std">Priority benchmark</p>' +
        "<h3 style='margin-top:0'>" + u.code + "</h3>" +
        '<p class="muted" style="margin-top:-8px">' + u.title + "</p>" +
        '<h4>What the benchmark demands</h4><p>' + u.demand + "</p>" +
        '<div class="callout callout--warn"><span class="callout-title">What is not required at Grade 8</span><p style="margin:0">' + u.limits + "</p></div>" +
        '<h4>What &ldquo;depth&rdquo; means here</h4><p>' + u.depth + "</p>" +
        "<h4>Vertical alignment</h4>" +
        '<div class="table-scroll"><table><caption>Our reading of the progression &mdash; confirm exact codes in the FLDOE B1G-M</caption><tbody>' + vertical + "</tbody></table></div>" +
        "<h4>Evidence that the benchmark is met</h4>" +
        '<ol class="evidence-list">' + evidence + "</ol>" +
        "<h4>A lesson shape that reaches the depth</h4>" +
        '<ol class="steps">' + task + "</ol>" +
        "<h4>Sample items, and what each wrong answer tells you</h4>" + items +
        '<h4>Common errors that block this benchmark</h4><ul class="small">' + errors + "</ul>" +
        '<div class="callout callout--do"><span class="callout-title">If you are coaching or observing</span><p style="margin:0">' + u.coach + "</p></div>" +
        '<dl class="kv"><dt>FAST reporting</dt><dd>' + u.fast.cat + (u.fast.also ? ' <span class="badge badge--hi">also assesses</span>' : "") + "</dd>" +
        "<dt>Calculator</dt><dd>Grade 8 provides a scientific online calculator; the blueprint reports calculator use by reporting category, not by benchmark.</dd></dl>" +
        '<div class="btn-row">' +
        '<a class="btn btn--sm" href="standards.html?std=' + u.code + '">Full benchmark record</a>' +
        '<a class="btn btn--sm btn--ghost" href="scaffolds.html?std=' + u.code + '#workbench">Create an instructional scaffold</a>' +
        '<a class="btn btn--sm btn--ghost" href="ai-studio.html?std=' + u.code + '#studio">Open in Prompt Studio</a>' +
        "</div>";

      Array.prototype.forEach.call(grid.querySelectorAll(".unpack-btn"), function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-code") === code ? "true" : "false");
      });
    }

    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".unpack-btn");
      if (b) render(b.getAttribute("data-code"));
    });

    var pre = window.qs ? window.qs("std") : "";
    var start = unp.filter(function (u) { return u.code === pre; })[0] ? pre : unp[0].code;
    render(start);
  }

  /* ---------- 3. Strand index ------------------------------------------ */
  var index = document.getElementById("strand-index");
  if (index && stds.length) {
    var order = ["NSO", "AR", "F", "GR", "DP"];
    index.innerHTML = order.map(function (key) {
      var rows = stds.filter(function (s) { return s.strand === key; });
      if (!rows.length) return "";
      var label = rows[0].strandLabel;
      var codes = rows.map(function (s) {
        return '<a class="code-chip" href="standards.html?std=' + s.code + '" title="' + s.text.slice(0, 90) + '…">' + s.code + "</a>";
      }).join(" ");
      var patterns = {};
      rows.forEach(function (s) { (s.mis || []).forEach(function (id) { patterns[id] = 1; }); });
      return '<tr><td><strong>' + label + '</strong></td>' +
        "<td>" + rows.length + "</td>" +
        "<td>" + Object.keys(patterns).length + "</td>" +
        "<td>" + codes + "</td></tr>";
    }).join("");
  }
})();


      break;
    }
    case "standards": {

/* =========================================================================
   standards.js -- the Standards Explorer (standards.html)
   Renders window.STANDARDS as a filterable list with a detail panel.
   Progressive enhancement: with JS off, the page still lists every code
   in a plain table at the bottom of the HTML file.
   ========================================================================= */
(function () {
  "use strict";
  var data = window.STANDARDS || [];
  var listEl = document.getElementById("std-list");
  if (!listEl || !data.length) return;

  var panel = document.getElementById("std-panel");
  var searchEl = document.getElementById("std-search");
  var strandEl = document.getElementById("std-strand");
  var rcEl = document.getElementById("std-rc");
  var countEl = document.getElementById("std-count");
  var resetEl = document.getElementById("std-reset");
  var misIndex = {};
  (window.MISCONCEPTIONS || []).forEach(function (m) { misIndex[m.id] = m; });
  var active = null;

  function matches(s) {
    var q = (searchEl.value || "").trim().toLowerCase();
    var strand = strandEl.value;
    var rc = rcEl.value;
    if (strand && s.strand !== strand) return false;
    if (rc && s.rc !== rc) return false;
    if (!q) return true;
    var hay = (s.code + " " + s.text + " " + s.group + " " + s.pre).toLowerCase();
    var misText = s.mis.map(function (id) {
      return misIndex[id] ? misIndex[id].name + " " + misIndex[id].domain : "";
    }).join(" ").toLowerCase();
    return hay.indexOf(q) > -1 || misText.indexOf(q) > -1;
  }

  function render() {
    var rows = data.filter(matches);
    listEl.innerHTML = rows.map(function (s) {
      return '<button type="button" class="std-row" aria-pressed="false" data-code="' + s.code + '">' +
        '<span class="code-chip">' + s.code + "</span>" +
        '<span><span class="std-strand">' + s.strandLabel + "</span>" +
        '<span class="std-title">' + s.text.slice(0, 132) + (s.text.length > 132 ? "…" : "") + "</span></span>" +
        "</button>";
    }).join("") || '<p class="empty-state">No benchmark matches those filters. Clear the search box or choose a different strand.</p>';
    countEl.textContent = rows.length + " of " + data.length + " benchmarks shown";
    if (active) {
      var btn = listEl.querySelector('[data-code="' + active + '"]');
      if (btn) btn.setAttribute("aria-pressed", "true");
    }
  }

  function open(code, scroll) {
    var s = data.filter(function (x) { return x.code === code; })[0];
    if (!s) return;
    active = code;
    var mis = s.mis.map(function (id) {
      var m = misIndex[id];
      if (!m) return "";
      return '<li><a href="misconceptions.html?m=' + m.id + '"><strong>' + m.name + "</strong></a> " +
        '<span class="muted">— ' + m.domain + "</span></li>";
    }).join("");
    panel.innerHTML =
      '<p class="mono-label">Benchmark of focus</p>' +
      '<h2 style="margin-bottom:6px">' + s.code + "</h2>" +
      '<p class="muted small" style="margin-bottom:12px">' + s.strandLabel + "</p>" +
      "<p><strong>" + s.text + "</strong></p>" +
      '<p class="small muted">Standard: ' + s.group + "</p>" +
      '<dl class="kv">' +
      "<dt>FAST reporting</dt><dd>" + s.rc + (s.also ? ' <span class="badge badge--hi">also assesses</span>' : "") + "</dd>" +
      "<dt>Calculator</dt><dd>Grade 8 FAST Mathematics provides a scientific online calculator. The blueprint reports calculator use by reporting category, not by benchmark \u2014 confirm your district&rsquo;s administration rules.</dd>" +
      "</dl>" +
      '<div class="callout callout--tip"><span class="callout-title">Prerequisite skills to check first</span>' +
      "<p class='small'>" + s.pre + "</p>" +
      '<p class="small muted" style="margin:0">Our annotation — confirm against your curriculum map and the FLDOE vertical alignment in the Grade 8 B1G-M.</p></div>' +
      '<div class="callout callout--do"><span class="callout-title">60-second probe</span><p style="margin:0">' + s.probe + "</p></div>" +
      (mis ? '<h3 style="font-size:1.05rem">Misconceptions that block this benchmark</h3><ul class="small">' + mis + "</ul>" : "") +
      '<div class="btn-row" style="margin-top:18px">' +
      '<a class="btn btn--sm" href="scaffolds.html?std=' + s.code + '#workbench">Create an instructional scaffold</a>' +
      '<a class="btn btn--sm btn--ghost" href="ai-studio.html?std=' + s.code + '#studio">Open in Prompt Studio</a>' +
      "</div>";
    var btns = listEl.querySelectorAll(".std-row");
    Array.prototype.forEach.call(btns, function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-code") === code ? "true" : "false");
    });
    if (scroll) {
      try { history.replaceState(null, "", "?std=" + encodeURIComponent(code)); } catch (e) {}
    }
  }

  listEl.addEventListener("click", function (e) {
    var b = e.target.closest(".std-row");
    if (b) open(b.getAttribute("data-code"), true);
  });
  [searchEl, strandEl, rcEl].forEach(function (el) {
    if (el) el.addEventListener("input", render);
  });
  if (resetEl) {
    resetEl.addEventListener("click", function () {
      searchEl.value = ""; strandEl.value = ""; rcEl.value = "";
      render();
    });
  }
  render();

  var initial = window.qs ? window.qs("std") : "";
  if (initial) open(initial, false);
  else if (data.length) open(data[0].code, false);
})();


      break;
    }
    case "misconceptions": {

/* =========================================================================
   misconceptions.js -- the Misconception Library page.
   Filterable cards, deep-linkable with ?m=m01
   ========================================================================= */
(function () {
  "use strict";
  var data = window.MISCONCEPTIONS || [];
  var host = document.getElementById("mis-list");
  if (!host || !data.length) return;

  var searchEl = document.getElementById("mis-search");
  var strandEl = document.getElementById("mis-strand");
  var tierEl = document.getElementById("mis-tier");
  var countEl = document.getElementById("mis-count");

  function card(m) {
    var stds = m.stds.map(function (c) {
      return '<a class="code-chip" href="standards.html?std=' + c + '">' + c + "</a>";
    }).join(" ");
    return '<details class="acc" id="' + m.id + '">' +
      '<summary>' + m.name +
      '<span class="summary-meta">' + m.domain + " &middot; Tier " + m.tier + "</span></summary>" +
      '<div class="acc-body">' +
      '<p class="mono-label">What you will see</p><p>' + m.sign + "</p>" +
      '<p class="mono-label">Why it happens</p><p>' + m.why + "</p>" +
      '<div class="callout callout--do"><span class="callout-title">60-second probe</span><p style="margin:0">' + m.probe + "</p></div>" +
      '<p class="mono-label">Remediation move</p><p>' + m.move + "</p>" +
      '<p class="mono-label">Benchmarks affected</p><p>' + stds + "</p>" +
      '<p class="small muted" style="margin-bottom:0">Evidence: ' + m.cite + "</p>" +
      "</div></details>";
  }

  function render() {
    var q = (searchEl.value || "").trim().toLowerCase();
    var st = strandEl.value, tier = tierEl.value;
    var rows = data.filter(function (m) {
      if (st && m.strand !== st) return false;
      if (tier && String(m.tier) !== tier) return false;
      if (!q) return true;
      var hay = (m.name + " " + m.domain + " " + m.sign + " " + m.why + " " + m.move + " " + m.stds.join(" ")).toLowerCase();
      return hay.indexOf(q) > -1;
    });
    host.innerHTML = rows.map(card).join("") ||
      '<p class="empty-state">Nothing matches that filter. Try a broader term, or clear the strand filter.</p>';
    countEl.textContent = rows.length + " of " + data.length + " patterns shown";
  }

  [searchEl, strandEl, tierEl].forEach(function (el) { if (el) el.addEventListener("input", render); });
  render();

  var id = window.qs ? window.qs("m") : "";
  if (id) {
    var el = document.getElementById(id);
    if (el) { el.open = true; el.scrollIntoView({ block: "center" }); }
  }

  var printBtn = document.getElementById("mis-print");
  if (printBtn) printBtn.addEventListener("click", function () {
    Array.prototype.forEach.call(host.querySelectorAll("details"), function (d) { d.open = true; });
    window.print();
  });
})();


      break;
    }
    case "scaffolds": {

/* =========================================================================
   scaffolds.js -- the Scaffold Workbench (scaffolds.html)
   Turns a benchmark + a misconception + a support level into a concrete
   just-in-time scaffold plan the teacher can run tomorrow, plus a
   copy-ready AI prompt to generate more of the same.
   Deep link:  scaffolds.html?std=MA.8.AR.2.1#workbench
   ========================================================================= */
(function () {
  "use strict";
  var stds = window.STANDARDS || [];
  var mis = window.MISCONCEPTIONS || [];
  if (!stds.length) return;

  var stdSel = document.getElementById("sc-std");
  var misSel = document.getElementById("sc-mis");
  var tierSel = document.getElementById("sc-tier");
  var winSel = document.getElementById("sc-window");
  var out = document.getElementById("sc-output");
  var promptOut = document.getElementById("sc-prompt");
  if (!stdSel || !out) return;

  stdSel.innerHTML = '<option value="">Choose a benchmark…</option>' + stds.map(function (s) {
    return '<option value="' + s.code + '">' + s.code + " — " + s.text.slice(0, 74) + "…</option>";
  }).join("");

  var active = null;
  function current() { return stds.filter(function (s) { return s.code === stdSel.value; })[0] || null; }

  function fillMis() {
    var s = current();
    var opts = mis.filter(function (m) { return s ? m.stds.indexOf(s.code) > -1 : true; });
    var use = s && opts.length ? opts : mis.slice(0, 30);
    misSel.innerHTML = '<option value="">Not sure yet — use the benchmark probe</option>' + use.map(function (m) {
      return '<option value="' + m.id + '">' + m.name + " (" + m.domain + ")</option>";
    }).join("");
    misSel.disabled = false;
  }

  function render() {
    var s = current();
    if (!s) {
      out.innerHTML = '<p class="empty-state">Choose a benchmark above and the workbench writes a plan you can run in the next lesson.</p>';
      promptOut.textContent = "Choose a benchmark to generate a prompt.";
      return;
    }
    var m = mis.filter(function (x) { return x.id === misSel.value; })[0] || null;
    var tier = tierSel.value;
    var win = winSel.value;
    var tierName = tier === "3" ? "Tier 3 — intensive, individual or very small group" : "Tier 2 — targeted, small group or station";
    var windowName = win === "5" ? "a 5-minute just-in-time window during independent work"
      : win === "15" ? "a 15-minute station rotation block"
      : "a 30-minute structured intervention block";

    var rungs = [
      { h: "Diagnose in 60 seconds", b: "Run the probe: <em>" + (m ? m.probe : s.probe) + "</em> Record the student's reasoning, not just the answer. This decides whether the support below is even needed." },
      { h: "Name the pattern for yourself", b: m
          ? "You are listening for: <em>" + m.name + "</em>. Typical evidence — " + m.sign
          : "<em>" + s.probe + "</em> is the quickest way to surface the gap. Record whether the student can explain the first step and why it comes first." },
      { h: "Rebuild the idea, concretely", b: (m ? m.move : "Model it with a representation before symbols: number line, area model, or table. Think aloud, then have the student repeat the reasoning in their own words.")
          + " Keep the representation visible for the whole window — removing it too early is the most common reason a scaffold fails." },
      { h: "Fade the support on 3 targeted items", b: "Start with one fully worked example on " + s.code + ", then a paired item with the first step given, then one independent item. Feedback at the point of error, within the same window." },
      { h: "Re-enter the grade-level task", b: "The student joins the original " + s.code + " task with this support in hand: " + (m ? "the representation from step 3, kept on the desk and used openly." : "the worked example kept on the desk and used openly.") + " The task itself is not replaced or simplified." }
    ];

    out.innerHTML =
      '<p class="mono-label">Scaffold plan</p>' +
      "<h3 style='margin-top:0'>" + s.code + " &middot; " + tierName + "</h3>" +
      "<p class='small muted'>Delivered in " + windowName + ". Benchmark of focus: " + s.text + "</p>" +
      '<div class="ladder">' + rungs.map(function (r) {
        return '<div class="rung"><div><h4>' + r.h + "</h4><p>" + r.b + "</p></div></div>";
      }).join("") + "</div>" +
      '<h4>While the rest of the class keeps moving</h4>' +
      "<ul><li>Keep the grade-level task as the whole-class task. The scaffold changes how a student starts it, not what the task is.</li>" +
      "<li>Give the rest of the class the paired or independent phase first, and start the scaffold group at the same task with the representation at hand.</li>" +
      "<li>Close both paths with the same two-question exit ticket so you can compare what students learned.</li></ul>" +
      '<h4>Exit ticket that tells you if it worked</h4>' +
      "<ol><li>One item at " + s.code + ", unscaffolded.</li>" +
      "<li>One sentence: <em>\"The step students most often get wrong here is ___ because ___.\"</em> (student's words)</li></ol>" +
      '<p class="small muted">Plan generated from the benchmark, the pattern you selected, and the support level. Adjust the wording to fit your students.</p>';

    promptOut.textContent =
      "You are helping me plan instruction for a Florida Grade 8 mathematics class.\n\n" +
      "Benchmark: " + s.code + " — " + s.text + "\n" +
      (m ? "Misconception to address: " + m.name + ". What students do: " + m.sign : "Misconception: generate likely student errors for this benchmark and describe what they reveal.") + "\n" +
      "Support level: " + (tier === "3" ? "Tier 3, one-to-one or very small group" : "Tier 2, small group or station") + ", delivered in a " + win + "-minute window.\n\n" +
      "Produce:\n" +
      "1. A 60-second diagnostic probe that surfaces the misconception through student reasoning, not just an answer.\n" +
      "2. Three items of increasing independence (worked example, then part-completed, then independent), all at grade level.\n" +
      "3. One concrete representation to keep visible during the work (number line, area model, table or graph).\n" +
      "4. An exit ticket of two items that shows whether the support worked.\n" +
      "5. A one-line note for me on how to keep this from slowing the rest of the class.\n\n" +
      "Constraints: keep the mathematics at Grade 8 level; do not simplify the benchmark itself; use plain language a middle-school student can read; show all steps; put answers in a separate section at the end.\n" +
      "Do not ask me for student names or any student-identifiable data — none should be shared.";
  }

  stdSel.addEventListener("change", function () { fillMis(); render(); });
  misSel.addEventListener("change", render);
  if (tierSel) tierSel.addEventListener("change", render);
  if (winSel) winSel.addEventListener("change", render);

  var pre = window.qs ? window.qs("std") : "";
  if (pre && stds.filter(function (s) { return s.code === pre; }).length) stdSel.value = pre;
  fillMis();
  render();
  if (pre) {
    var wb = document.getElementById("workbench");
    if (wb) wb.scrollIntoView({ block: "start" });
  }
})();


      break;
    }
    case "ai-hub": {

/* =========================================================================
   ai-hub.js -- The AI Hub (ai-hub.html)
   Four working parts:
     1. Prompt library        -- filter by job, copy any prompt
     2. AI-use decision tool  -- pick what you are doing, get the guardrails
     3. AI literacy modules   -- a sequenced mini-course with local progress
     4. Classroom AI policy   -- compose a student-facing statement, copy it
   Everything personal stays in this browser (localStorage). Nothing is sent.
   ========================================================================= */
(function () {
  "use strict";

  /* ---------- 1. Prompt library ---------------------------------------- */
  var prompts = window.PROMPTS || [];
  var lib = document.getElementById("prompt-library");
  var jobEl = document.getElementById("prompt-job");
  if (lib && prompts.length) {
    var jobs = [];
    prompts.forEach(function (p) { if (jobs.indexOf(p.job) < 0) jobs.push(p.job); });
    if (jobEl) {
      jobEl.innerHTML = '<option value="">All jobs</option>' + jobs.map(function (j) {
        return '<option value="' + j + '">' + j + "</option>";
      }).join("");
    }
    function renderLib() {
      var j = jobEl ? jobEl.value : "";
      var rows = prompts.filter(function (p) { return !j || p.job === j; });
      lib.innerHTML = rows.map(function (p) {
        return '<div class="prompt-card">' +
          '<span class="badge badge--plum">' + p.job + "</span>" +
          "<h4 style='margin-top:10px'>" + p.title + "</h4>" +
          '<p class="prompt-when"><strong>Use it when:</strong> ' + p.when + "</p>" +
          '<pre class="prompt-body" id="pbody-' + p.id + '">' + p.prompt.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</pre>" +
          '<div class="btn-row" style="margin-top:12px">' +
          '<button class="btn btn--sm" type="button" data-copy="#pbody-' + p.id + '" data-flag="#flag-' + p.id + '">Copy prompt</button>' +
          '<span class="copy-flag" id="flag-' + p.id + '">Copied</span>' +
          "</div>" +
          '<dl class="prompt-meta"><dt>Why it works</dt><dd>' + p.why + "</dd>" +
          "<dt>What you must still verify</dt><dd>" + p.verify + "</dd></dl>" +
          "</div>";
      }).join("");
    }
    if (jobEl) jobEl.addEventListener("change", renderLib);
    renderLib();
  }

  /* ---------- 2. AI-use decision tool ---------------------------------- */
  var USES = {
    plan: {
      title: "Planning a lesson or a sequence",
      ok: ["Drafting lesson structures, task variants, and reading-level rewrites you will edit.",
           "Generating multiple representations of the same idea for you to choose between.",
           "Producing a first pass at directions, rubrics and family notes."],
      never: ["Asking it to decide what your students need &mdash; that requires knowing them.",
              "Pasting a roster, a data file, or a score report, even &lsquo;just to get a summary&rsquo;.",
              "Accepting its version of the standard instead of the state&rsquo;s wording."],
      check: ["Work every item yourself before it reaches a student.",
              "Confirm the benchmark depth and limits against CPALMS.",
              "Remove any &lsquo;shortcut&rsquo; that replaces reasoning with a trick."]
    },
    scaffold: {
      title: "Building scaffolds or practice for individual students",
      ok: ["Producing variants of one task at different entry points, all at the same benchmark.",
           "Generating extra items on one skill after you have identified the gap yourself."],
      never: ["Describing a student in enough detail that they are identifiable, even without a name.",
              "Letting it decide who needs intervention.",
              "Substituting AI-generated work for the co-design conversation with your coach."],
      check: ["That the entry-point version has not simplified the benchmark away.",
              "That answers and worked steps are correct.",
              "That you can teach every item you hand over."]
    },
    assess: {
      title: "Writing assessment items or interpreting results",
      ok: ["Drafting items and distractors for you to review and revise.",
           "Generating an error-analysis activity from a worked solution.",
           "Turning your own class-level observations into a student-facing rubric."],
      never: ["Uploading student work, assessment files or reports, identified or not.",
              "Asking a tool to grade student writing in a way that replaces your judgment.",
              "Treating a generated answer key as authoritative without working the items."],
      check: ["Every distractor is plausibly wrong for a real reason.",
              "Nothing exceeds the benchmark&rsquo;s stated limits.",
              "Alternative correct answers you would accept are not marked wrong by the key."]
    },
    students: {
      title: "Putting AI in front of students",
      ok: ["A lesson in which students critique AI-generated mathematics, with you in the room.",
           "Using a tool as one representation among several, with the mathematics still done by hand.",
           "Discussing openly how a tool works, what it cannot know, and why checking is the norm."],
      never: ["Student accounts or tools that collect data without a district agreement.",
              "Any activity where students enter personal information.",
              "A tool as the only source of feedback on student reasoning."],
      check: ["Your district&rsquo;s published guidance for student AI use.",
              "Age and consent requirements for the specific tool.",
              "That the lesson&rsquo;s learning objective is still the mathematics, not the tool."]
    },
    comms: {
      title: "Communicating with families or colleagues",
      ok: ["Drafting plain-language explanations of a benchmark or a unit.",
           "Translating jargon into family-friendly language you then read and adjust."],
      never: ["Including any detail about an individual student in the request.",
              "Sending generated text to families without reading it as your own words."],
      check: ["That the mathematics in the message is right &mdash; families act on it.",
              "That the reading level suits the families you are writing to.",
              "That you would be comfortable signing it."]
    }
  };
  var useSel = document.getElementById("use-case");
  var guard = document.getElementById("guardrail-out");
  if (useSel && guard) {
    var keys = Object.keys(USES);
    useSel.innerHTML = keys.map(function (k) {
      return '<option value="' + k + '">' + USES[k].title + "</option>";
    }).join("");
    function renderGuard() {
      var u = USES[useSel.value] || USES[keys[0]];
      function block(cls, heading, items) {
        return '<div class="guardrail guardrail--' + cls + '"><h4>' + heading + "</h4><ul style='margin-bottom:0'>" +
          items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul></div>";
      }
      guard.innerHTML = "<h3 style='margin-top:0'>" + u.title + "</h3>" +
        '<div class="grid grid-3">' +
        block("ok", "Sound uses", u.ok) +
        block("no", "Never, in this situation", u.never) +
        block("check", "Verify before it reaches anyone", u.check) +
        "</div>";
    }
    useSel.addEventListener("change", renderGuard);
    renderGuard();
  }

  /* ---------- 3. AI literacy modules (progress kept locally) ---------- */
  var KEY = "shewey-ai-hub-v1";
  var state = window.store.get(KEY, {});
  if (!state || typeof state !== "object") state = {};
  var MODULES = [
    { id: "lit1", n: "Module A", title: "What an AI tool actually does",
      aim: "Explain, in your own words, what a language model does and why it can be confidently wrong.",
      acts: ["Find one instance where a tool gives a wrong mathematics answer and write down how it went wrong.",
             "Write the one sentence you would use with a colleague who thinks the tool &lsquo;knows&rsquo; the standard.",
             "Identify one task in your week that the tool is genuinely good for."] },
    { id: "lit2", n: "Module B", title: "Say exactly what you need",
      aim: "Write a prompt that carries the benchmark, the audience, the format and the constraints.",
      acts: ["Build one prompt in the <a href='ai-studio.html#studio'>Prompt Studio</a> and run it.",
             "Revise it once based on what came back, then note what changed.",
             "Copy one prompt from the library above and adapt it to a benchmark you teach."] },
    { id: "lit3", n: "Module C", title: "Check it against the standard",
      aim: "Use the benchmark wording as your test for anything AI produces.",
      acts: ["Take one AI output and check every item against the benchmark&rsquo;s stated limits.",
             "Work the mathematics yourself and log any error you find.",
             "Decide the single most common AI failure in your subject area."] },
    { id: "lit4", n: "Module D", title: "Adapting tasks without profiling students",
      aim: "Produce individualized variants while keeping student identity out of the tool.",
      acts: ["Write a description of a learner profile with no identifying detail (reading level, prior skill, language needs).",
             "Generate three entry points for one task using that description.",
             "Check that the scaffold keeps the benchmark intact, then note what you would change."] },
    { id: "lit5", n: "Module E", title: "Teaching students about AI",
      aim: "Plan one mathematics lesson in which students critique AI output.",
      acts: ["Use prompt 11 in the library to draft the lesson.",
             "Plant exactly one error and verify every other line yourself.",
             "Write the closing reflection question students will answer."] }
  ];
  var litHost = document.getElementById("literacy-modules");
  if (litHost) {
    litHost.innerHTML = MODULES.map(function (m) {
      var st = state[m.id] || { acts: [] };
      state[m.id] = st;
      return '<details class="acc" id="' + m.id + '"><summary>' + m.n + " &middot; " + m.title +
        '<span class="summary-meta">' + st.acts.length + " of " + m.acts.length + " done</span></summary>" +
        '<div class="acc-body"><p class="mono-label">What this module is for</p><p>' + m.aim + "</p>" +
        "<fieldset><legend>Activities</legend>" + m.acts.map(function (a, i) {
          var on = st.acts.indexOf(i) > -1 ? " checked" : "";
          return '<div class="check"><input type="checkbox" id="' + m.id + "-a" + i + '" data-mod="' + m.id + '" data-idx="' + i + '"' + on + ">" +
            '<label for="' + m.id + "-a" + i + '">' + a + "</label></div>";
        }).join("") + "</fieldset></div></details>";
    }).join("");

    var fill = document.getElementById("literacy-fill");
    var label = document.getElementById("literacy-label");
    function refreshLit() {
      var total = 0, done = 0;
      MODULES.forEach(function (m) {
        total += m.acts.length;
        done += (state[m.id] && state[m.id].acts ? state[m.id].acts.length : 0);
        var sum = litHost.querySelector("#" + m.id + " > summary .summary-meta");
        if (sum) sum.textContent = (state[m.id] && state[m.id].acts ? state[m.id].acts.length : 0) + " of " + m.acts.length + " done";
      });
      var pct = Math.round((done / total) * 100);
      if (fill) fill.style.width = pct + "%";
      if (label) label.textContent = pct + "% of the AI literacy modules complete — " + done + " of " + total + " activities";
    }
    litHost.addEventListener("change", function (e) {
      var t = e.target;
      var mod = t.getAttribute("data-mod");
      if (!mod || t.type !== "checkbox") return;
      var st = state[mod] || (state[mod] = { acts: [] });
      var idx = parseInt(t.getAttribute("data-idx"), 10);
      var at = st.acts.indexOf(idx);
      if (t.checked && at === -1) st.acts.push(idx);
      if (!t.checked && at > -1) st.acts.splice(at, 1);
      window.store.set(KEY, state);
      refreshLit();
    });
    refreshLit();
  }
  var clr = document.getElementById("literacy-clear");
  if (clr) clr.addEventListener("click", function () {
    if (confirm("Clear the AI literacy progress saved in this browser?")) {
      state = {}; window.store.set(KEY, state); window.dispatchEvent(new CustomEvent('shewey:rerender'));
    }
  });

  /* ---------- 4. Classroom AI policy composer -------------------------- */
  var CLAUSES = [
    { id: "c1", on: true, head: "What these tools are useful for here",
      body: "In mathematics class, an AI tool can help you see another explanation, generate extra practice on a skill you already know you need, or give you a different example. It is a study aid, not a substitute for thinking." },
    { id: "c2", on: true, head: "What you must not use them for",
      body: "Do not use a tool to produce work you then hand in as your own reasoning, and do not use it to get an answer to a task that is meant to show what you can do. If you skip the thinking, you skip the learning &mdash; and the assessment will show it." },
    { id: "c3", on: true, head: "Never enter personal information",
      body: "Do not type your name, a classmate's name, a photograph, an email address, or any school document into a tool. If a tool asks for information about you, stop and ask me." },
    { id: "c4", on: true, head: "Expect wrong answers",
      body: "These tools produce confident, well-formatted wrong answers, including in mathematics. That is normal, not a scandal. Your job is to check: work the steps yourself, test with a value, and be ready to say where the reasoning breaks." },
    { id: "c5", on: true, head: "Say when you used one",
      body: "If a tool helped you prepare, write one sentence at the top of your work: \"I used [tool] to help me with ___, and I checked it by ___.\" That sentence is what honest use looks like." },
    { id: "c6", on: true, head: "Three questions to ask before trusting any output",
      body: "(1) Can I follow each step and say why it works? (2) Does the answer make sense for the problem, including its size and sign? (3) Could a person know this without being told? If any answer is no, do not trust it yet." }
  ];
  var polHost = document.getElementById("policy-clauses");
  var polText = document.getElementById("policy-text");
  var polOut = document.getElementById("policy-out");
  if (polHost && polText && polOut) {
    polHost.innerHTML = CLAUSES.map(function (c) {
      return '<div class="check"><input type="checkbox" id="pol-' + c.id + '" data-clause="' + c.id + '"' + (c.on ? " checked" : "") + ">" +
        '<label for="pol-' + c.id + '">' + c.head + "</label></div>";
    }).join("");
    function renderPolicy() {
      var on = CLAUSES.filter(function (c) {
        var el = document.getElementById("pol-" + c.id);
        return el ? el.checked : c.on;
      });
      polOut.innerHTML = "<h4>Using AI tools in our mathematics class</h4>" +
        on.map(function (c) { return "<p><strong>" + c.head + ".</strong> " + c.body + "</p>"; }).join("") +
        '<p class="small muted">[CHECK YOUR DISTRICT POLICY] &mdash; replace this marker with the rule from your district&rsquo;s published guidance, including which tools are approved and any age or consent requirements.</p>';
      polText.textContent = "Using AI tools in our mathematics class\n\n" +
        on.map(function (c) { return c.head.toUpperCase() + "\n" + c.body; }).join("\n\n") +
        "\n\n[CHECK YOUR DISTRICT POLICY] - replace with your district's published rule, including approved tools and age or consent requirements.";
    }
    polHost.addEventListener("change", renderPolicy);
    renderPolicy();
  }
})();


      break;
    }
    case "ai-studio": {

/* =========================================================================
   ai-studio.js -- AI Prompt Studio (ai-studio.html)
   Builds a complete, constraint-bearing prompt from teacher choices and
   assembles the verification checklist that goes with it.
   Deep link: ai-studio.html?std=MA.8.AR.1.2#studio
   ========================================================================= */
(function () {
  "use strict";
  var stds = window.STANDARDS || [];
  var out = document.getElementById("prompt-output");
  if (!out) return;

  var taskEl = document.getElementById("ai-task");
  var stdEl = document.getElementById("ai-std");
  var profileEl = document.getElementById("ai-profile");
  var formatEl = document.getElementById("ai-format");
  var extraEl = document.getElementById("ai-extra");

  stdEl.innerHTML = '<option value="">No specific benchmark</option>' + stds.map(function (s) {
    return '<option value="' + s.code + '">' + s.code + " — " + s.text.slice(0, 68) + "…</option>";
  }).join("");

  var TASKS = {
    scaffold: "a tiered scaffold plan for students who are not yet ready for the grade-level task",
    probe: "a set of 60-second diagnostic probes that reveal student reasoning behind wrong answers",
    practice: "a practice set with a worked example first, then items with fading support",
    rewrite: "a plain-language rewrite of the benchmark and the task directions at a Grade 6-7 reading level",
    family: "a short, jargon-free explanation for families of what this benchmark expects and how to help at home",
    erroranalysis: "an error-analysis activity in which students find and explain the mistake in a worked solution",
    rubric: "a 4-point rubric for the benchmark written in student-facing language"
  };
  var PROFILE = {
    general: "a mixed-readiness class",
    below: "students who are working below grade level in foundational skills",
    ell: "students with developing English proficiency (include sentence frames and vocabulary support)",
    iep: "students with IEP or 504 accommodations in mathematics (offer multiple representations and reduced language load)",
    advanced: "students ready for enrichment that extends, rather than accelerates past, the benchmark"
  };
  var FORMAT = {
    plan: "a short plan I can read in under two minutes, with headings",
    table: "a table with columns for purpose, task, and what I should listen for",
    student: "student-facing handout text with numbered steps",
    cards: "one numbered card per item, each with a prompt and a separate answer area"
  };

  function build() {
    var s = stds.filter(function (x) { return x.code === stdEl.value; })[0];
    var lines = [];
    lines.push("You are an instructional coach helping me plan mathematics instruction for a Florida Grade 8 classroom.");
    lines.push("");
    lines.push("What I need: " + TASKS[taskEl.value] + ".");
    if (s) {
      lines.push("Benchmark: " + s.code + " — " + s.text);
      lines.push("Standard context: " + s.group);
    } else {
      lines.push("Benchmark: Florida B.E.S.T. Grade 8 mathematics (I will name the benchmark if you need one).");
    }
    lines.push("Audience: " + PROFILE[profileEl.value] + ".");
    lines.push("Format: " + FORMAT[formatEl.value] + ".");
    var extra = (extraEl.value || "").trim();
    if (extra) lines.push("Extra context from my classroom: " + extra);
    lines.push("");
    lines.push("Requirements:");
    lines.push("- Keep the mathematics at Grade 8 level. Do not simplify or replace the benchmark itself.");
    lines.push("- Show every step of any mathematical work, and place answers in a separate section at the end.");
    lines.push("- Use plain language a middle-school student can read.");
    lines.push("- Give me the reasoning being targeted, not just the correct answer.");
    lines.push("- Flag anywhere you are unsure of the standard's wording, and tell me to check CPALMS.");
    lines.push("");
    lines.push("Do not ask for student names, IEP documents, or any student-identifiable data. I will not share them.");
    lines.push("Before you finish, list any assumption you made about my class so I can check it.");
    out.textContent = lines.join("\n");
  }

  [taskEl, stdEl, profileEl, formatEl].forEach(function (el) {
    if (el) el.addEventListener("change", build);
  });
  if (extraEl) extraEl.addEventListener("input", build);

  var pre = window.qs ? window.qs("std") : "";
  if (pre && stds.filter(function (s) { return s.code === pre; }).length) stdEl.value = pre;
  build();

  /* --- Verification checklist with live count --------------------------- */
  var checks = document.querySelectorAll("#ai-checks input[type=checkbox]");
  var countEl = document.getElementById("ai-checks-count");
  function updateCount() {
    var done = 0;
    Array.prototype.forEach.call(checks, function (c) { if (c.checked) done++; });
    if (countEl) countEl.textContent = done + " of " + checks.length + " checks confirmed";
  }
  Array.prototype.forEach.call(checks, function (c) { c.addEventListener("change", updateCount); });
  updateCount();
})();


      break;
    }
    case "pathway": {

/* =========================================================================
   pathway.js -- the PD Pathway page (pathway.html)
   The four co-design modules from the project plan, each framed with the
   three self-regulated learning phases: goal setting (forethought),
   activity (performance), and reflection (self-reflection).
   Progress and reflections are stored in the teacher's own browser only
   (localStorage). Nothing is transmitted anywhere. Export writes a JSON
   file the teacher can keep or hand to a coach.
   ========================================================================= */
(function () {
  "use strict";
  var KEY = "shewey-pd-pathway-v1";
  var MODULES = [
    { id: "mod1", n: "Module 1", title: "Unpacking and interpreting the depth of the B.E.S.T. standards",
      goal: "State the depth of two priority benchmarks in your own words, including what students must be able to do with them.",
      acts: ["Choose 2–3 priority benchmarks for your course", "Annotate a current lesson plan for where each benchmark is and is not addressed", "Name the prerequisite skills each benchmark assumes", "Write two essential questions for the benchmark"] },
    { id: "mod2", n: "Module 2", title: "Mapping standards progressions and student readiness",
      goal: "Build one student-readiness picture that connects a benchmark to what a specific group of students already can do.",
      acts: ["Use priority student data to diagnose readiness against the benchmark", "Identify strengths and gaps in your current lesson plan", "Create readiness markers you can observe in the next lesson", "Draft an individual learning trajectory for one focus student"] },
    { id: "mod3", n: "Module 3", title: "Aligning instruction to standards and student needs",
      goal: "Adapt one existing lesson so remediation and grade-level work happen in the same lesson.",
      acts: ["Modify a lesson plan to include a just-in-time remediation component", "Use a progression map to choose the intervention point", "Design a task that meets the benchmark and the foundational gap", "Note how the modification affected engagement or understanding"] },
    { id: "mod4", n: "Module 4", title: "Monitoring and scaffolding students",
      goal: "Choose and justify one monitoring routine and one scaffold, then check whether they worked.",
      acts: ["Identify where in a lesson scaffolding will be needed", "Interpret student data to adjust the next lesson", "Detail the scaffold for one student's next task", "Plan the two-question exit ticket that shows whether it worked"] }
  ];

  var host = document.getElementById("pathway");
  if (!host) return;
  var state = window.store.get(KEY, {});
  if (!state || typeof state !== "object") state = {};

  function save() { window.store.set(KEY, state); }

  host.innerHTML = MODULES.map(function (m) {
    var st = state[m.id] || { acts: [], goal: "", reflect: "" };
    state[m.id] = st;
    return '<section class="card card--accent" id="' + m.id + '">' +
      '<span class="card-num">' + m.n + "</span>" +
      "<h3>" + m.title + "</h3>" +
      '<p class="mono-label" style="margin-top:14px"><span class="phase-tag phase-forethought">Forethought</span> Your goal for this module</p>' +
      '<p class="small muted">Suggested goal: ' + m.goal + "</p>" +
      '<label class="field"><span class="field-label">Write it as your own goal — specific, and checkable by the end of the module</span>' +
      '<input type="text" data-mod="' + m.id + '" data-kind="goal" value="' + (st.goal || "").replace(/"/g, "&quot;") + '" placeholder="By the end of this module I will…"></label>' +
      '<p class="mono-label"><span class="phase-tag phase-performance">Performance</span> What I did</p>' +
      '<fieldset><legend>Check as you go</legend>' + m.acts.map(function (a, i) {
        var on = st.acts.indexOf(i) > -1 ? " checked" : "";
        return '<div class="check"><input type="checkbox" id="' + m.id + "-a" + i + '" data-mod="' + m.id + '" data-kind="act" data-idx="' + i + '"' + on + ">" +
          '<label for="' + m.id + "-a" + i + '">' + a + "</label></div>";
      }).join("") + "</fieldset>" +
      '<p class="mono-label"><span class="phase-tag phase-reflection">Self-reflection</span> What changed in my practice</p>' +
      '<label class="field"><span class="field-label">Reflection (kept on this device only)</span>' +
      '<textarea data-mod="' + m.id + '" data-kind="reflect" placeholder="What I tried, what students did, what I will change next time…">' + (st.reflect || "") + "</textarea></label>" +
      '<div class="progress-track"><div class="progress-fill" data-fill="' + m.id + '"></div></div>' +
      '<p class="small muted" data-status="' + m.id + '"></p>' +
      "</section>";
  }).join("");

  function refresh() {
    var total = 0, done = 0;
    MODULES.forEach(function (m) {
      var st = state[m.id] || { acts: [] };
      var hits = st.acts.length;
      total += m.acts.length; done += hits;
      var fill = host.querySelector('[data-fill="' + m.id + '"]');
      if (fill) fill.style.width = Math.round((hits / m.acts.length) * 100) + "%";
      var status = host.querySelector('[data-status="' + m.id + '"]');
      if (status) status.textContent = hits + " of " + m.acts.length + " activities checked" +
        (st.goal ? " · goal set" : " · no goal yet") + (st.reflect ? " · reflection saved" : "");
    });
    var overall = document.getElementById("pathway-fill");
    var label = document.getElementById("pathway-label");
    var pct = Math.round((done / total) * 100);
    if (overall) overall.style.width = pct + "%";
    if (label) label.textContent = pct + "% of pathway activities checked — " + done + " of " + total;
  }

  host.addEventListener("input", function (e) {
    var t = e.target;
    var mod = t.getAttribute("data-mod");
    if (!mod) return;
    var st = state[mod] || (state[mod] = { acts: [], goal: "", reflect: "" });
    var kind = t.getAttribute("data-kind");
    if (kind === "act") {
      var idx = parseInt(t.getAttribute("data-idx"), 10);
      var at = st.acts.indexOf(idx);
      if (t.checked && at === -1) st.acts.push(idx);
      if (!t.checked && at > -1) st.acts.splice(at, 1);
    } else if (kind === "goal") { st.goal = t.value; }
    else if (kind === "reflect") { st.reflect = t.value; }
    save(); refresh();
  });

  var exp = document.getElementById("pathway-export");
  if (exp) exp.addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "pd-pathway-progress.json";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  });

  var imp = document.getElementById("pathway-import");
  if (imp) imp.addEventListener("change", function () {
    var f = imp.files && imp.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var parsed = JSON.parse(String(r.result));
        if (parsed && typeof parsed === "object") { state = parsed; save(); window.dispatchEvent(new CustomEvent('shewey:rerender')); }
      } catch (err) { alert("That file could not be read as a saved pathway."); }
    };
    r.readAsText(f);
  });

  var clr = document.getElementById("pathway-clear");
  if (clr) clr.addEventListener("click", function () {
    if (confirm("Clear the goals, checkmarks and reflections saved in this browser?")) {
      state = {}; save(); window.dispatchEvent(new CustomEvent('shewey:rerender'));
    }
  });

  var pr = document.getElementById("pathway-print");
  if (pr) pr.addEventListener("click", function () { window.print(); });

  refresh();
})();


      break;
    }
    default: break;
  }
}