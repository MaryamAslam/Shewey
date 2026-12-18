// Extracted verbatim from Updated Website.zip (data-standards.js, data-misconceptions.js, data-unpackings.js, data-prompts.js, site.js)
let initialized = false;

export function initOriginalData() {
  if (initialized) return;
  initialized = true;
  
/* =========================================================================
   site.js -- small shared behaviors. No dependencies, no tracking.
   Everything here is progressive enhancement: the site works without JS.
   ========================================================================= */
(function () {
  "use strict";

  /* ---- 1. Copy-to-clipboard for any element ---------------------------
     Usage: <button class="btn btn--sm" data-copy="#target-id">Copy</button>
     The optional data-flag="#flag-id" points at a confirmation element. */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    var sel = btn.getAttribute("data-copy");
    var src = sel ? document.querySelector(sel) : null;
    if (!src) return;
    var text = src.innerText || src.textContent || "";
    var done = function () {
      var flag = btn.getAttribute("data-flag")
        ? document.querySelector(btn.getAttribute("data-flag"))
        : null;
      if (flag) {
        flag.classList.add("is-on");
        window.setTimeout(function () { flag.classList.remove("is-on"); }, 2200);
      }
      var old = btn.getAttribute("data-label") || btn.textContent;
      btn.setAttribute("data-label", old);
      btn.textContent = "Copied";
      window.setTimeout(function () { btn.textContent = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
    } else {
      fallback(text, done);
    }
  });

  function fallback(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (err) { /* clipboard unavailable */ }
    document.body.removeChild(ta);
  }

  /* ---- 2. Print buttons ----------------------------------------------- */
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-print]")) window.print();
  });

  /* ---- 3. Hero plot: hovering or focusing a plotted point -------------
     The hero graph plots the four teacher priorities. Points are focusable
     buttons so keyboard users get the same information as mouse users. */
  var nodes = document.querySelectorAll(".plot .node");
  var readout = document.getElementById("plot-readout");
  if (nodes.length && readout) {
    var show = function (n) {
      nodes.forEach(function (x) { x.classList.remove("is-on"); });
      n.classList.add("is-on");
      readout.innerHTML =
        '<strong>' + (n.getAttribute("data-title") || "") + "</strong> &mdash; " +
        (n.getAttribute("data-body") || "");
    };
    nodes.forEach(function (n) {
      n.addEventListener("mouseenter", function () { show(n); });
      n.addEventListener("focus", function () { show(n); });
      n.addEventListener("click", function () { show(n); });
      n.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); show(n); }
      });
    });
  }

  /* ---- 4. Read a URL parameter (used for cross-page deep links) ------- */
  window.qs = function (name) {
    try {
      return new URLSearchParams(window.location.search).get(name) || "";
    } catch (err) { return ""; }
  };

  /* ---- 5. Safe local storage (preview iframes can block storage) ------ */
  window.store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (err) { return fallback; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (err) { return false; }
    }
  };
})();


  
/* =========================================================================
   data-standards.js -- all 40 Grade 8 Mathematics B.E.S.T. benchmarks.
   ------------------------------------------------------------------------
   WHERE THIS COMES FROM
   Benchmark wording is the official state wording for Florida's B.E.S.T.
   Standards for Mathematics, Grade 8 (Florida Department of Education).
   Always confirm against the current source before printing for teachers:
     - Standards document:  https://www.fldoe.org/core/fileparse.php/18736/urlt/StandardsMathematics.pdf
     - Course description:  https://www.cpalms.org (M/J Grade 8 Pre-Algebra, 1205070)
     - Blueprint:           https://www.fldoe.org/file/20102/TDS-FAST-Math.pdf
   WHAT IS OURS (not official)
   "pre" (prerequisite checks), "probe" (a 60-second oral check) and the
   unpack prompts are annotations written for this toolkit, labeled as such
   wherever they appear on the site. Reporting-category membership and the
   "also assesses" flags follow the FLDOE test design summary and blueprint.

   NOTE ON CALCULATOR USE: an earlier draft of this file carried a per-benchmark
   calculator flag. It has been REMOVED as unverifiable: the FLDOE Grade 8 blueprint
   states calculator availability by reporting category and gives a calculator
   percentage per category, and page 9 states that grades 7 and 8 use a scientific
   online calculator. Confirm administration specifics with your district before
   changing how students practice.
   HOW TO EDIT
   Add, remove or reword an object below. Keep the field names. Codes must
   stay unique. Save, then run:  python3 build.py
   ========================================================================= */
window.STANDARDS = [
  /* ---------------- Number Sense and Operations (NSO) ----------------- */
  {
    code: "MA.8.NSO.1.1", strand: "NSO", strandLabel: "Number Sense and Operations",
    group: "Solve problems involving rational numbers, including numbers in scientific notation, and extend the understanding of rational numbers to irrational numbers.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Extend previous understanding of rational numbers to define irrational numbers within the real number system. Locate an approximate value of a numerical expression involving irrational numbers on a number line.",
    pre: "Grade 7: square roots of perfect squares; rational number forms (fractions, terminating and repeating decimals)",
    probe: "Place √8 on a number line between two whole numbers and say why.",
    mis: ["m07", "m16"]
  },
  {
    code: "MA.8.NSO.1.2", strand: "NSO", strandLabel: "Number Sense and Operations",
    group: "Solve problems involving rational numbers, including numbers in scientific notation, and extend the understanding of rational numbers to irrational numbers.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Plot, order and compare rational and irrational numbers, represented in various forms.",
    pre: "Grade 7: converting between fractions, decimals and percents; comparing rational numbers",
    probe: "Order −3/4, −0.6, √2, 4/5 from least to greatest and justify the order.",
    mis: ["m15", "m07"]
  },
  {
    code: "MA.8.NSO.1.3", strand: "NSO", strandLabel: "Number Sense and Operations",
    group: "Solve problems involving rational numbers, including numbers in scientific notation, and extend the understanding of rational numbers to irrational numbers.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Extend previous understanding of the Laws of Exponents to include integer exponents. Apply the Laws of Exponents to evaluate numerical expressions and generate equivalent numerical expressions, limited to integer exponents and rational number bases, with procedural fluency.",
    pre: "Grade 7: whole-number exponents; order of operations; integer multiplication and division",
    probe: "Simplify 2⁻³ and explain what the negative exponent means.",
    mis: ["m02", "m03", "m05"]
  },
  {
    code: "MA.8.NSO.1.4", strand: "NSO", strandLabel: "Number Sense and Operations",
    group: "Solve problems involving rational numbers, including numbers in scientific notation, and extend the understanding of rational numbers to irrational numbers.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Express numbers in scientific notation to represent and approximate very large or very small quantities. Determine how many times larger or smaller one number is compared to a second number.",
    pre: "Grade 6–7: place value and powers of ten; decimal multiplication and division",
    probe: "Write 45,000 in scientific notation, then say how many times larger it is than 45.",
    mis: ["m08", "m05"]
  },
  {
    code: "MA.8.NSO.1.5", strand: "NSO", strandLabel: "Number Sense and Operations",
    group: "Solve problems involving rational numbers, including numbers in scientific notation, and extend the understanding of rational numbers to irrational numbers.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Add, subtract, multiply and divide numbers expressed in scientific notation with procedural fluency.",
    pre: "Laws of exponents (MA.8.NSO.1.3); decimal operations",
    probe: "Compute (3 × 10⁴) + (5 × 10³) and explain why you cannot just add 3 and 5.",
    mis: ["m08", "m02"]
  },
  {
    code: "MA.8.NSO.1.6", strand: "NSO", strandLabel: "Number Sense and Operations",
    group: "Solve problems involving rational numbers, including numbers in scientific notation, and extend the understanding of rational numbers to irrational numbers.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Solve real-world problems involving operations with numbers expressed in scientific notation.",
    pre: "Operations in scientific notation (MA.8.NSO.1.5); estimating magnitude",
    probe: "A phone stores 2.5 × 10⁹ bytes and a photo takes 3 × 10⁶ bytes. About how many photos fit?",
    mis: ["m08", "m03"]
  },
  {
    code: "MA.8.NSO.1.7", strand: "NSO", strandLabel: "Number Sense and Operations",
    group: "Solve problems involving rational numbers, including numbers in scientific notation, and extend the understanding of rational numbers to irrational numbers.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Solve multi-step mathematical and real-world problems involving the order of operations with rational numbers including exponents and radicals.",
    pre: "Grade 6–7: order of operations with rational numbers; Grade 8: exponents and radicals",
    probe: "Evaluate −3² + √25 and talk through each operation in the order you chose.",
    mis: ["m05", "m03", "m01"]
  },

  /* ------------------------ Algebraic Reasoning (AR) ------------------- */
  {
    code: "MA.8.AR.1.1", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Generate equivalent algebraic expressions.",
    rc: "Algebraic Reasoning", also: false,
    text: "Apply the Laws of Exponents to generate equivalent algebraic expressions, limited to integer exponents and monomial bases.",
    pre: "MA.8.NSO.1.3 (numeric exponent rules); Grade 6–7: variable expressions",
    probe: "Simplify x⁵ · x⁻² and say which law of exponents you used and why.",
    mis: ["m02", "m03", "m05"]
  },
  {
    code: "MA.8.AR.1.2", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Generate equivalent algebraic expressions.",
    rc: "Algebraic Reasoning", also: false,
    text: "Apply properties of operations to multiply two linear expressions with rational coefficients.",
    pre: "Grade 7: distributive property with integers; combining like terms",
    probe: "Expand (x + 3)(x − 5) and explain where each term comes from in an area model.",
    mis: ["m09", "m10", "m01"]
  },
  {
    code: "MA.8.AR.1.3", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Generate equivalent algebraic expressions.",
    rc: "Algebraic Reasoning", also: false,
    text: "Rewrite the sum of two algebraic expressions having a common monomial factor as a common factor multiplied by the sum of two algebraic expressions.",
    pre: "Greatest common factor; distributive property (Grade 6–7)",
    probe: "Rewrite 12x² + 8x as a product and explain how you know the factor is complete.",
    mis: ["m09", "m04"]
  },
  {
    code: "MA.8.AR.2.1", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Solve multi-step one-variable equations and inequalities.",
    rc: "Algebraic Reasoning", also: false,
    text: "Solve multi-step linear equations in one variable, with rational number coefficients. Include equations with variables on both sides.",
    pre: "Grade 7: two-step equations; grade 6: order of operations; integer operations",
    probe: "Solve 3(x − 2) = 5x + 4 and check your solution by substitution.",
    mis: ["m04", "m10", "m14", "m17"]
  },
  {
    code: "MA.8.AR.2.2", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Solve multi-step one-variable equations and inequalities.",
    rc: "Algebraic Reasoning", also: false,
    text: "Solve two-step linear inequalities in one variable and represent solutions algebraically and graphically.",
    pre: "Grade 7: two-step equations; number line conventions; integer operations",
    probe: "Solve −2x + 5 > 11 and graph the solution set — explain any moment the inequality symbol changed direction.",
    mis: ["m06", "m14", "m04"]
  },
  {
    code: "MA.8.AR.2.3", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Solve multi-step one-variable equations and inequalities.",
    rc: "Algebraic Reasoning", also: false,
    text: "Given an equation in the form of x² = p and x³ = q, where p is a whole number and q is an integer, determine the real solutions.",
    pre: "Grade 7: perfect squares and cubes; integer operations",
    probe: "Solve x² = 49 and x³ = −27. Are there any solutions you did not write down?",
    mis: ["m11", "m01"]
  },
  {
    code: "MA.8.AR.3.1", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Extend understanding of proportional relationships to two-variable linear equations.",
    rc: "Algebraic Reasoning", also: true,
    text: "Determine if a linear relationship is also a proportional relationship.",
    pre: "Grade 7: proportional relationships, unit rate, constant of proportionality",
    probe: "The graph of y = 3x + 0.5 looks like a straight line through the origin at a glance. Is it proportional? How do you know?",
    mis: ["m12", "m19"]
  },
  {
    code: "MA.8.AR.3.2", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Extend understanding of proportional relationships to two-variable linear equations.",
    rc: "Linear Relationships, Data Analysis, and Functions", also: false,
    text: "Given a table, graph or written description of a linear relationship, determine the slope.",
    pre: "Grade 7: unit rate as constant of proportionality; coordinate plane",
    probe: "Use a slope triangle on a graph to find the slope of a line falling from left to right.",
    mis: ["m12", "m13", "m15"]
  },
  {
    code: "MA.8.AR.3.3", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Extend understanding of proportional relationships to two-variable linear equations.",
    rc: "Linear Relationships, Data Analysis, and Functions", also: false,
    text: "Given a table, graph or written description of a linear relationship, write an equation in slope-intercept form.",
    pre: "MA.8.AR.3.2 (slope); Grade 7: two-variable equations from proportional relationships",
    probe: "Write the equation of the line through (0, 4) and (3, 10), then name what each number in your equation means.",
    mis: ["m13", "m14", "m12"]
  },
  {
    code: "MA.8.AR.3.4", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Extend understanding of proportional relationships to two-variable linear equations.",
    rc: "Linear Relationships, Data Analysis, and Functions", also: false,
    text: "Given a mathematical or real-world context, graph a two-variable linear equation from a written description, a table or an equation in slope-intercept form.",
    pre: "Coordinate plane; slope and y-intercept (MA.8.AR.3.2–3.3)",
    probe: "Graph y = −(2/3)x + 1 without a table of values and explain your first move.",
    mis: ["m13", "m14", "m15"]
  },
  {
    code: "MA.8.AR.3.5", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Extend understanding of proportional relationships to two-variable linear equations.",
    rc: "Linear Relationships, Data Analysis, and Functions", also: false,
    text: "Given a real-world context, determine and interpret the slope and y-intercept of a two-variable linear equation from a written description, a table, a graph or an equation in slope-intercept form.",
    pre: "MA.8.AR.3.2–3.3; Grade 7: interpreting unit rate in context",
    probe: "A pool starts with 40 litres and drains 3 litres per minute. What does each number in your equation mean in the story?",
    mis: ["m13", "m19", "m12"]
  },
  {
    code: "MA.8.AR.4.1", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Develop an understanding of two-variable systems of equations.",
    rc: "Algebraic Reasoning", also: false,
    text: "Given a system of two linear equations and a specified set of possible solutions, determine which ordered pairs satisfy the system of linear equations.",
    pre: "Substituting values into an equation; plotting ordered pairs",
    probe: "Does (2, 5) satisfy both y = 2x + 1 and y = −x + 7? Show how you checked.",
    mis: ["m18", "m14"]
  },
  {
    code: "MA.8.AR.4.2", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Develop an understanding of two-variable systems of equations.",
    rc: "Algebraic Reasoning", also: false,
    text: "Given a system of two linear equations represented graphically on the same coordinate plane, determine whether there is one solution, no solution or infinitely many solutions.",
    pre: "Slope (MA.8.AR.3.2); parallel lines; graphing lines",
    probe: "Two lines have the same slope but different y-intercepts. How many solutions does the system have, and how do you know without graphing?",
    mis: ["m18", "m13"]
  },
  {
    code: "MA.8.AR.4.3", strand: "AR", strandLabel: "Algebraic Reasoning",
    group: "Develop an understanding of two-variable systems of equations.",
    rc: "Algebraic Reasoning", also: false,
    text: "Given a mathematical or real-world context, solve systems of two linear equations by graphing.",
    pre: "MA.8.AR.4.1–4.2; graphing linear equations",
    probe: "Estimate the intersection point of two graphed lines and explain what the intersection means in the problem's context.",
    mis: ["m18", "m14", "m13"]
  },

  /* --------------------------- Functions (F) -------------------------- */
  {
    code: "MA.8.F.1.1", strand: "F", strandLabel: "Functions",
    group: "Define, evaluate and compare functions.",
    rc: "Algebraic Reasoning", also: false,
    text: "Given a set of ordered pairs, a table, a graph or mapping diagram, determine whether the relationship is a function. Identify the domain and range of the relation.",
    pre: "Grade 6–7: ordered pairs, graphs, input–output tables",
    probe: "Is a set containing (1, 2), (1, 5), (3, 4) a function? Why or why not?",
    mis: ["m20", "m15"]
  },
  {
    code: "MA.8.F.1.2", strand: "F", strandLabel: "Functions",
    group: "Define, evaluate and compare functions.",
    rc: "Algebraic Reasoning", also: false,
    text: "Given a function defined by a graph or an equation, determine whether the function is a linear function. Given an input-output table, determine whether it could represent a linear function.",
    pre: "Graphing lines; constant rate of change; exponents (for non-linear examples)",
    probe: "A table's outputs increase by 3, 5, 7 as inputs increase by 1. Linear or not? Justify with rates of change.",
    mis: ["m20", "m19"]
  },
  {
    code: "MA.8.F.1.3", strand: "F", strandLabel: "Functions",
    group: "Define, evaluate and compare functions.",
    rc: "Linear Relationships, Data Analysis, and Functions", also: false,
    text: "Analyze a real-world written description or graphical representation of a functional relationship between two quantities and identify where the function is increasing, decreasing or constant.",
    pre: "Reading graphs; slope as a rate of change",
    probe: "Sketch a graph of a phone battery draining then charging and mark the interval where it is constant.",
    mis: ["m17", "m19"]
  },

  /* ---------------------- Geometric Reasoning (GR) -------------------- */
  {
    code: "MA.8.GR.1.1", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Develop an understanding of the Pythagorean Theorem and angle relationships involving triangles.",
    rc: "Geometric Reasoning", also: false,
    text: "Apply the Pythagorean Theorem to solve mathematical and real-world problems involving unknown side lengths in right triangles.",
    pre: "Grade 7: squares, square roots, triangle properties",
    probe: "A right triangle has legs 6 and 8. Find the third side and explain how you decided which side was the hypotenuse.",
    mis: ["m21", "m11"]
  },
  {
    code: "MA.8.GR.1.2", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Develop an understanding of the Pythagorean Theorem and angle relationships involving triangles.",
    rc: "Geometric Reasoning", also: false,
    text: "Apply the Pythagorean Theorem to solve mathematical and real-world problems involving the distance between two points in a coordinate plane.",
    pre: "MA.8.GR.1.1; plotting points; reading coordinates",
    probe: "Find the distance between (1, 2) and (4, 6) and show the right triangle you used.",
    mis: ["m21", "m15"]
  },
  {
    code: "MA.8.GR.1.3", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Develop an understanding of the Pythagorean Theorem and angle relationships involving triangles.",
    rc: "Geometric Reasoning", also: false,
    text: "Use the Triangle Inequality Theorem to determine if a triangle can be formed from a given set of sides. Use the converse of the Pythagorean Theorem to determine if a right triangle can be formed from a given set of sides.",
    pre: "MA.8.GR.1.1; triangle properties",
    probe: "Can sides 3, 4 and 9 form a triangle? Justify without drawing.",
    mis: ["m21"]
  },
  {
    code: "MA.8.GR.1.4", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Develop an understanding of the Pythagorean Theorem and angle relationships involving triangles.",
    rc: "Geometric Reasoning", also: false,
    text: "Solve mathematical problems involving the relationships between supplementary, complementary, vertical or adjacent angles.",
    pre: "Grade 7: angle relationships and equations",
    probe: "Two angles are supplementary and one is 35°. Write an equation for the other angle and name the relationship.",
    mis: ["m22", "m04"]
  },
  {
    code: "MA.8.GR.1.5", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Develop an understanding of the Pythagorean Theorem and angle relationships involving triangles.",
    rc: "Geometric Reasoning", also: false,
    text: "Solve problems involving the relationships of interior and exterior angles of a triangle.",
    pre: "Grade 7: angle measures; solving equations",
    probe: "In a triangle, an exterior angle is 110° and one remote interior angle is 40°. Find the other without measuring.",
    mis: ["m22"]
  },
  {
    code: "MA.8.GR.1.6", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Develop an understanding of the Pythagorean Theorem and angle relationships involving triangles.",
    rc: "Geometric Reasoning", also: false,
    text: "Develop and use formulas for the sums of the interior angles of regular polygons by decomposing them into triangles.",
    pre: "Triangle angle sum; similarity; polygons vocabulary",
    probe: "Explain why a pentagon's interior angles sum to 540° using triangles, not a memorized formula.",
    mis: ["m22"]
  },
  {
    code: "MA.8.GR.2.1", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Understand similarity and congruence using models and transformations.",
    rc: "Geometric Reasoning", also: false,
    text: "Given a preimage and image generated by a single transformation, identify the transformation that describes the relationship.",
    pre: "Coordinate plane; congruence vocabulary (Grade 7)",
    probe: "Describe a single transformation that turns (x, y) into (−x, y) and say whether the figure is congruent.",
    mis: ["m15"]
  },
  {
    code: "MA.8.GR.2.2", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Understand similarity and congruence using models and transformations.",
    rc: "Geometric Reasoning", also: false,
    text: "Given a preimage and image generated by a single dilation, identify the scale factor that describes the relationship.",
    pre: "Grade 7: proportional reasoning; similar figures",
    probe: "A figure 4 cm wide becomes 10 cm wide under a dilation. State the scale factor and whether the figure grew or shrank.",
    mis: ["m22", "m12"]
  },
  {
    code: "MA.8.GR.2.3", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Understand similarity and congruence using models and transformations.",
    rc: "Geometric Reasoning", also: false,
    text: "Describe and apply the effect of a single transformation on two-dimensional figures using coordinates and the coordinate plane.",
    pre: "MA.8.GR.2.1; coordinate rules for transformations",
    probe: "Apply a translation of 3 units left and 2 units up to the point (4, −1) and state the image coordinates.",
    mis: ["m15", "m01"]
  },
  {
    code: "MA.8.GR.2.4", strand: "GR", strandLabel: "Geometric Reasoning",
    group: "Understand similarity and congruence using models and transformations.",
    rc: "Geometric Reasoning", also: false,
    text: "Solve mathematical and real-world problems involving proportional relationships between similar triangles.",
    pre: "Grade 7: proportional relationships; ratios",
    probe: "Two similar triangles have corresponding sides 4 and 10. Find a missing side of 6 in the first triangle.",
    mis: ["m22", "m12"]
  },

  /* ------------------ Data Analysis and Probability (DP) -------------- */
  {
    code: "MA.8.DP.1.1", strand: "DP", strandLabel: "Data Analysis and Probability",
    group: "Represent and investigate numerical bivariate data.",
    rc: "Linear Relationships, Data Analysis, and Functions", also: false,
    text: "Given a set of real-world bivariate numerical data, construct a scatter plot or a line graph as appropriate for the context.",
    pre: "Grade 5–7: coordinate plane, line plots, numerical data sets",
    probe: "You have 20 pairs of measurements. Which axis should hold which variable, and how do you decide?",
    mis: ["m19"]
  },
  {
    code: "MA.8.DP.1.2", strand: "DP", strandLabel: "Data Analysis and Probability",
    group: "Represent and investigate numerical bivariate data.",
    rc: "Linear Relationships, Data Analysis, and Functions", also: false,
    text: "Given a scatter plot within a real-world context, describe patterns of association.",
    pre: "MA.8.DP.1.1; slope as a rate of change",
    probe: "Describe the association in a scatter plot with a strong negative cluster and one far outlier.",
    mis: ["m19", "m13"]
  },
  {
    code: "MA.8.DP.1.3", strand: "DP", strandLabel: "Data Analysis and Probability",
    group: "Represent and investigate numerical bivariate data.",
    rc: "Linear Relationships, Data Analysis, and Functions", also: false,
    text: "Given a scatter plot with a linear association, informally fit a straight line.",
    pre: "MA.8.DP.1.2; slope-intercept form",
    probe: "Fit a line to a scatter plot and defend why your line is reasonable, including what you did with outliers.",
    mis: ["m19", "m13"]
  },
  {
    code: "MA.8.DP.2.1", strand: "DP", strandLabel: "Data Analysis and Probability",
    group: "Represent and find probabilities of repeated experiments.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Determine the sample space for a repeated experiment.",
    pre: "Grade 7: probability of simple events; tree diagrams",
    probe: "List the sample space for flipping a coin twice and count the outcomes.",
    mis: ["m23"]
  },
  {
    code: "MA.8.DP.2.2", strand: "DP", strandLabel: "Data Analysis and Probability",
    group: "Represent and find probabilities of repeated experiments.",
    rc: "Number Sense and Operations and Probability", also: true,
    text: "Find the theoretical probability of an event related to a repeated experiment.",
    pre: "MA.8.DP.2.1; Grade 7: theoretical vs experimental probability",
    probe: "What is the probability of exactly one head in two coin flips? Show your reasoning.",
    mis: ["m23"]
  },
  {
    code: "MA.8.DP.2.3", strand: "DP", strandLabel: "Data Analysis and Probability",
    group: "Represent and find probabilities of repeated experiments.",
    rc: "Number Sense and Operations and Probability", also: false,
    text: "Solve real-world problems involving probabilities related to single or repeated experiments, including making predictions based on theoretical probability.",
    pre: "MA.8.DP.2.1–2.2; proportional reasoning",
    probe: "A spinner lands on red 40% of the time in theory. Predict the count in 250 spins and say what would make you doubt the spinner is fair.",
    mis: ["m23", "m12"]
  }
];


  
/* =========================================================================
   data-misconceptions.js -- the misconception library.
   ------------------------------------------------------------------------
   Each entry is a teacher-facing pattern: what the student does, the
   reasoning underneath it, a 60-second probe that surfaces it, and a
   remediation move. Patterns marked cite:"..." are documented in the
   research literature (citations listed in the entry and on the
   Resources page). Patterns marked cite:"field" are ones that teachers and
   instructional coaches report most often in Grade 8 classrooms -- treat
   them as hypotheses to confirm with your own diagnostic evidence, not as
   published findings.

   ADD AN ENTRY: copy a block, give it a new id (m24, m25 ...), keep the
   field names, then run  python3 build.py
   ========================================================================= */
window.MISCONCEPTIONS = [
  {
    id: "m01", name: "Minus sign treated as a label, not an operation", domain: "Integers and signs", strand: "NSO",
    sign: "Reads −5 as \"negative five, a kind of number\" and loses the meaning of subtraction; 4 − (−2) becomes 2 because \"two minuses make a minus\".",
    why: "The sign is being read as an adjective attached to a number rather than as an operator acting on it. Rules like \"two negatives make a positive\" get memorized without the direction-on-a-number-line meaning behind them.",
    probe: "Put −3 + 5 on a number line, then explain 7 − (−4) using the same picture.",
    move: "Anchor every sign in the number line before any rule. Have students model ±5 as moves (right/left) and narrate the direction. Then elicit the rule from three examples instead of stating it first.",
    tier: 2, stds: ["MA.8.NSO.1.7", "MA.8.AR.1.2", "MA.8.AR.2.3", "MA.8.GR.2.3"],
    cite: "Cangelosi, Madrid, Cooper, Olson & Hartter (2013), The Journal of Mathematical Behavior, 32(1), 69–82."
  },
  {
    id: "m02", name: "Exponents treated as multiplication", domain: "Exponents", strand: "NSO",
    sign: "3² = 6; x² · x³ = x⁶ (multiplying the exponents when the bases are the same); 2⁵ ÷ 2² = 2³ is right by luck but 4⁵ ÷ 4³ = 4^15 by the same wrong rule.",
    why: "Exponent notation is decoded as a shorthand for \"base times exponent\" instead of repeated multiplication, so every law of exponents collapses into guesswork or into applying whichever rule appears in the current unit.",
    probe: "Expand 3² and 3³ in full, then expand their product. What do you notice about how many 3s you have?",
    move: "Require expansion before any shortcut: write x⁵ · x⁻² as a chain of factors, cancel, then name the rule. Keep an anchor chart that is generated from expansions, not written for them.",
    tier: 2, stds: ["MA.8.NSO.1.3", "MA.8.NSO.1.5", "MA.8.AR.1.1"],
    cite: "Cangelosi et al. (2013); Bye, Chan, Closser, Lee, Shaw & Ottmar (2024), Journal of Numerical Cognition, 10, 1–23."
  },
  {
    id: "m03", name: "Negative exponents read as negative values", domain: "Exponents", strand: "NSO",
    sign: "2⁻³ is answered as −8, or as −6, or as \"impossible\". The student stops rather than answering.",
    why: "The sign on the exponent is attached to the value of the expression. Because negative exponents were introduced as a rule (\"flip it\") without a pattern students could see, there is no way to sanity-check the result.",
    probe: "Complete the pattern 2⁴ = 16, 2³ = 8, 2² = 4, 2¹ = 2, 2⁰ = ?, 2⁻¹ = ?",
    move: "Build the descending-powers pattern to make 2⁰ = 1 and 2⁻¹ = 1/2 inevitable, then connect to division of powers. Reinforce with the reciprocal idea in a form students can read aloud.",
    tier: 2, stds: ["MA.8.NSO.1.3", "MA.8.AR.1.1"],
    cite: "Career-long pattern; documented in instructional material for exponent laws (FLDOE Grade 8 B1G-M, exponents)."
  },
  {
    id: "m04", name: "Equal sign means \"write the answer\"", domain: "Equations", strand: "AR",
    sign: "Writes 3 + 4 = 7 = 12 − 5 = 7 as a chain; accepts 4 = 3 + 1 as false; when solving, performs an operation on one side only.",
    why: "The equal sign is understood operationally (\"the answer comes next\") rather than relationally (\"these two expressions have the same value\"). This single belief makes multi-step equations and variables on both sides very hard, because the balance metaphor has nothing to attach to.",
    probe: "Is 8 = 5 + 3 true or false? Is 5 + 3 = 8 true or false? Then: what does the equals sign mean?",
    move: "Use true/false number sentences and open equations (8 + ? = 15) all year. With equations, require a written balance statement at each step (\"I subtracted 4 from both sides because...\").",
    tier: 2, stds: ["MA.8.AR.2.1", "MA.8.AR.2.2", "MA.8.AR.4.1", "MA.8.GR.1.4"],
    cite: "Fyfe, Matthews & Amsel (2020), Educational Studies in Mathematics, 104(1), 65–85."
  },
  {
    id: "m05", name: "Order of operations applied left-to-right", domain: "Expressions", strand: "NSO",
    sign: "2 + 3 × 4 = 20; −3² is read as (−3)² because the minus sign is \"done first\" since it is written first.",
    why: "Reading direction overrides structure. The student is reading arithmetic as a sentence rather than parsing it as a structure of nested operations.",
    probe: "Evaluate 2 + 3 × 4 and 8 ÷ 2 × 4. Explain which operation you did first in each and why they are not the same rule.",
    move: "Make structure visible: box the term before evaluating, use a worked example with the annotation \"multiplication binds tighter than addition\", and give contrast pairs (2 + 3 × 4 vs (2 + 3) × 4) where the answer changes.",
    tier: 2, stds: ["MA.8.NSO.1.7", "MA.8.NSO.1.3", "MA.8.AR.1.1"],
    cite: "Bye, Chan, Closser, Lee, Shaw & Ottmar (2024), Journal of Numerical Cognition, 10, 1–23."
  },
  {
    id: "m06", name: "Inequality direction never changes", domain: "Equations and inequalities", strand: "AR",
    sign: "Solves −2x > 8 as x > −4. Graphs with a closed circle for a strict inequality, or shades the wrong side.",
    why: "The student is applying equation-solving moves to an inequality: an inverse operation is treated as a neutral \"undo\" rather than as a transformation that can reverse an order relation.",
    probe: "Test x = 0 and x = −10 in −2x > 8. Which one works? Now solve it — what does that tell you about the sign?",
    move: "Always pair algebra with the number-line test: check one value either side of the boundary. Teach the symbol flip as a consequence students verify, then revisit it in the same lesson with a multiplication case.",
    tier: 2, stds: ["MA.8.AR.2.2"],
    cite: "Booth & Koedinger (2008), Proceedings of the Annual Meeting of the Cognitive Science Society, 30, 571–576."
  },
  {
    id: "m07", name: "Every number is rational", domain: "Irrational numbers", strand: "NSO",
    sign: "Classifies √9 and √2 as the same kind of number; believes π = 22/7 exactly; expects a repeating decimal for every fraction.",
    why: "Ir-rationality is treated as an unfamiliar label rather than as a property about decimal expansion. Students have no mental image of a number that cannot be written as a ratio of integers.",
    probe: "Is √2 a rational number? Find its decimal on a calculator and say what you see.",
    move: "Contrast a perfect-square root and a non-perfect one, estimate both on the same number line, and let the infinite non-repeating decimal be observed, named, then defined. Avoid leading with the definition.",
    tier: 2, stds: ["MA.8.NSO.1.1", "MA.8.NSO.1.2"],
    cite: "field"
  },
  {
    id: "m08", name: "Scientific notation mishandled", domain: "Scientific notation", strand: "NSO",
    sign: "Writes 45,000 as 45 × 10³; moves the decimal the wrong way and gets 10⁻³ instead of 10³; adds exponents when adding two numbers in scientific notation.",
    why: "The exponent is treated as a decoration rather than as a count of places moved. The rules for multiplication (add exponents) get over-generalized to addition.",
    probe: "Write 0.0045 in scientific notation and say which direction you moved the decimal and why.",
    move: "Use estimation first (\"is this about 4.5 thousand or 4.5 million?\") before any rule, and contrast (3 × 10⁴) × (2 × 10³) with (3 × 10⁴) + (2 × 10³) side by side.",
    tier: 2, stds: ["MA.8.NSO.1.4", "MA.8.NSO.1.5", "MA.8.NSO.1.6"],
    cite: "field"
  },
  {
    id: "m09", name: "Distributing over everything at once", domain: "Expressions", strand: "AR",
    sign: "3(x + 4) = 3x + 4; (x + 2)² = x² + 4; (x + 3)(x − 5) = x² − 15.",
    why: "The student distributes to the first thing they see and stops. Multiplication is modeled as an action on the outside term rather than as an area that reaches every part.",
    probe: "Draw a rectangle with sides (x + 3) and (x + 2). What is its area? Does that match your expansion?",
    move: "Use an area model until the four partial products appear naturally, then fade the model and require students to state the number of products expected before expanding.",
    tier: 2, stds: ["MA.8.AR.1.2", "MA.8.AR.1.3"],
    cite: "Booth & Koedinger (2008)."
  },
  {
    id: "m10", name: "Two-step operations applied in written order", domain: "Equations", strand: "AR",
    sign: "For 2x + 5 = 17, subtracts 2 first: 2x = 12 → x = 6, or divides by 2 before undoing the +5.",
    why: "Equation solving is being done left-to-right visually rather than by reversing the order of operations. The student has memorized \"do the opposite\" without the nested structure that dictates which opposite comes first.",
    probe: "Solve 2x + 5 = 17, then substitute your answer back. Where does it break?",
    move: "Have students annotate the structure first (\"x was multiplied by 2, then 5 was added\"), then reverse the story. Use substitution checks as a routine, not a punishment.",
    tier: 2, stds: ["MA.8.AR.2.1", "MA.8.AR.1.2", "MA.8.GR.1.4"],
    cite: "Booth & Koedinger (2008)."
  },
  {
    id: "m11", name: "Square roots undo everything, including negatives", domain: "Roots and radicals", strand: "AR",
    sign: "√49 = ±7 is written as a single answer where one is expected; x² = 49 becomes x = 7 only; √(a + b) is split into √a + √b; x³ = −27 gives no solution.",
    why: "The root is treated as a mechanical symbol removal. The student has not connected the graph or the meaning (what number, when multiplied by itself, gives this?) to the notation.",
    probe: "How many solutions does x² = 49 have? Justify with a sketch of the two situations.",
    move: "Separate the two questions: \"what does the radical symbol give me?\" (the principal, non-negative root) and \"how many solutions does the equation have?\" (both). Reinforce odd roots with an integer-product check.",
    tier: 2, stds: ["MA.8.AR.2.3", "MA.8.NSO.1.1", "MA.8.GR.1.1"],
    cite: "field"
  },
  {
    id: "m12", name: "Slope read as a ratio of coordinates", domain: "Linear relationships", strand: "AR",
    sign: "Uses y/x with the coordinates of a single point; swaps slope and y-intercept when writing an equation; reads a falling line as positive slope.",
    why: "Slope is being treated as a property of one point rather than a relationship between two points. Without a slope triangle, there is nothing for the student to count.",
    probe: "Find the slope between (1, 3) and (4, 9), then between the same two points in the reverse direction — compare answers.",
    move: "Require a slope triangle drawn on the graph with the count written on the legs (rise over run), and use tables with a fixed step so the change appears in the columns. Then generalize.",
    tier: 2, stds: ["MA.8.AR.3.1", "MA.8.AR.3.2", "MA.8.AR.3.3", "MA.8.AR.3.5", "MA.8.DP.1.3"],
    cite: "field"
  },
  {
    id: "m13", name: "Slope and y-intercept swapped in context", domain: "Linear relationships", strand: "AR",
    sign: "In y = 12x + 30, calls 30 the rate and 12 the starting value; reads the y-intercept as the point where the line ends.",
    why: "Both numbers are extracted from the equation by position rather than by the unit attached to them. Context is not being used to test the claim.",
    probe: "A plumber charges $30 to visit plus $12 per hour. Point to the number that changes with time and the number that does not.",
    move: "Attach units to the coefficients before any symbolic work (30 dollars per visit, 12 dollars per hour) and require students to write the meaning of each number in context. Reuse the same context when the equation is given first.",
    tier: 2,
    stds: ["MA.8.AR.3.3", "MA.8.AR.3.4", "MA.8.AR.3.5", "MA.8.AR.4.2", "MA.8.AR.4.3", "MA.8.DP.1.2"],
    cite: "field"
  },
  {
    id: "m14", name: "A solution means any number that looks right", domain: "Equations", strand: "AR",
    sign: "After solving 3x − 4 = 11, does not check; accepts x = 5 as correct if it \"feels like the same shape\"; for systems, checks only one of the two equations.",
    why: "Verification is understood as a teacher-imposed ritual rather than as the definition of a solutio . The student has no habit of asking \"does this value make the statement true?\"",
    probe: "Here is a solved equation with an error in it. Find where the solution stops satisfying the equation.",
    move: "Normalize error analysis: give worked solutions containing an error to find and correct. Make substitution a 20-second habit with a written two-line check.",
    tier: 2, stds: ["MA.8.AR.2.1", "MA.8.AR.2.2", "MA.8.AR.3.3", "MA.8.AR.4.1", "MA.8.AR.4.3"],
    cite: "Booth & Koedinger (2008); field"
  },
  {
    id: "m15", name: "Coordinates handled one at a time", domain: "Coordinate plane", strand: "GR",
    sign: "Plots (3, 5) by moving 3 up and 5 right; applies a transformation to only the x-coordinate; writes the distance between two points as the difference of x-values only.",
    why: "The ordered pair is being read as two separate numbers rather than one location. Axis order has become a memory item.",
    probe: "Plot (2, 6). Now translate that point 2 left and 3 down — say both coordinates of the image before you write them.",
    move: "Use coordinate-rule notation consistently (x, y) → (x − 2, y + 3) with arrows tracking each coordinate, and label axes on every grid until the habit is automatic.",
    tier: 2, stds: ["MA.8.GR.2.1", "MA.8.GR.2.3", "MA.8.NSO.1.2", "MA.8.AR.3.4", "MA.8.GR.1.2"],
    cite: "field"
  },
  {
    id: "m16", name: "Rational numbers compared by wrong feature", domain: "Rational numbers", strand: "NSO",
    sign: "Believes 0.9 < 0.111... because \"111 is bigger than 9\"; orders fractions by denominators; assumes −0.5 > −0.2 because 5 > 2.",
    why: "Comparison is done on the digits or the denominators rather than on magnitude. Decimal place value is not being read as value, and direction on the number line is not being used as the reference point.",
    probe: "Order −0.2, −0.5, 0.111..., 0.9. Where on the number line does each sit?",
    move: "Force placement on a number line before comparing, and convert to a common form (all decimals or all fractions) as a check. Use near-miss pairs where the digit rule fails.",
    tier: 2, stds: ["MA.8.NSO.1.1", "MA.8.NSO.1.2"],
    cite: "Bentley & Bossé (2018), IEJME, 13(3), 233–247; Lee & Boyadzhiev (2020), IEJME, 15(3)."
  },
  {
    id: "m17", name: "Graph read as a picture instead of a relationship", domain: "Functions and graphs", strand: "F",
    sign: "Interprets a rising line as \"the object is going up\" regardless of the axis labels; thinks a flat line means nothing is happening; assumes every graph starts at the origin.",
    why: "The graph is being read as an illustration of an event rather than as a relationship between two named quantities. Students have had little practice with graphs where the shape contradicts the visual story.",
    probe: "Sketch distance from home over a walk where you stop to rest, then point to the part of the graph where you stopped.",
    move: "Use storytelling graphs (fill a bath, walk, phone battery) and require the two axis quantities to be named aloud before interpretation. Include graphs whose shape and story disagree.",
    tier: 2, stds: ["MA.8.F.1.3", "MA.8.AR.3.4", "MA.8.AR.2.1"],
    cite: "field"
  },
  {
    id: "m18", name: "A system has one solution by definition", domain: "Systems of equations", strand: "AR",
    sign: "Assumes two lines always intersect exactly once; reports a point where the lines come close as the solution; accepts a solution that satisfies only one equation.",
    why: "The student has no image of the three possible cases. \"Solving\" is identified with \"finding the crossing point\" rather than \"finding values that satisfy both statements at the same time\".",
    probe: "Does (2, 5) satisfy both y = 2x + 1 and y = −x + 7? Check both equations and say what you conclude.",
    move: "Before graphing, ask students to substitute a candidate into both equations. Chart the three cases (one, none, infinitely many) with parallel and overlapping lines drawn by students.",
    tier: 2, stds: ["MA.8.AR.4.1", "MA.8.AR.4.2", "MA.8.AR.4.3"],
    cite: "field"
  },
  {
    id: "m19", name: "Association taken as proof of causation", domain: "Bivariate data", strand: "DP",
    sign: "Concludes that one variable causes the other from a scatter plot alone; treats a line of best fit as a required pass through every point; ignores outliers when describing association.",
    why: "Statistical reasoning is being applied as description plus conclusion, skipping the part where alternative explanations are considered. The vocabulary of association and causation is not yet separated.",
    probe: "Ice-cream sales and drowning deaths rise together. Does ice cream cause drowning? List two other explanations.",
    move: "Give real bivariate data sets with a strong association and a plausible third factor. Require students to state what the data shows and what it does not show, in two separate sentences.",
    tier: 2, stds: ["MA.8.DP.1.1", "MA.8.DP.1.2", "MA.8.DP.1.3", "MA.8.F.1.2"],
    cite: "field"
  },
  {
    id: "m20", name: "One domain and range, applied to every relation", domain: "Functions", strand: "F",
    sign: "Identifies any straight-looking set of points as a function; confuses domain and range; assumes all functions are linear.",
    why: "The defining condition (each input has exactly one output) has been reduced to a visual cue. The student is matching shapes rather than testing the input–output condition.",
    probe: "Here is a relation with a repeated input and two different outputs. Is it a function? Prove it with the definition, not the graph.",
    move: "Route every judgment through the input–output test, then use the vertical line test as a shortcut students derive themselves. Include non-linear functions in every practice set.",
    tier: 2, stds: ["MA.8.F.1.1", "MA.8.F.1.2"],
    cite: "field"
  },
  {
    id: "m21", name: "Pythagorean Theorem applied to the wrong side", domain: "Geometry", strand: "GR",
    sign: "Uses a² + b² = c² with the unknown leg labeled c; adds the legs to find the hypotenuse; uses the theorem in a triangle that is not right-angled.",
    why: "The theorem is remembered as \"add the squares and take the root\" with no role for which side is opposite the right angle.",
    probe: "Legs are 6 and 8. Which side is c in the formula, and how do you know before you compute?",
    move: "Have students mark the right angle and label the hypotenuse in every figure before writing the equation, and give problems where the hypotenuse is unknown and where a leg is unknown in the same set.",
    tier: 2, stds: ["MA.8.GR.1.1", "MA.8.GR.1.2", "MA.8.GR.1.3"],
    cite: "field"
  },
  {
    id: "m22", name: "Angle labels memorized instead of relationships", domain: "Geometry", strand: "GR",
    sign: "Says two angles are supplementary when they are vertical; adds angles that are not adjacent; for similarity, pairs corresponding sides by appearance rather than by matching angles.",
    why: "The vocabulary is stored as definitions to recite rather than as relationships visible in a figure. The student has not had to justify which relationship applies.",
    probe: "In this figure, name the relationship between angle 1 and angle 2 and say how the figure proves it.",
    move: "Use a figure-only routine: mark the known relationships on the diagram (arcs, right-angle boxes, parallel arrows) before any computation, and require a one-sentence justification with each answer.",
    tier: 2, stds: ["MA.8.GR.1.4", "MA.8.GR.1.5", "MA.8.GR.1.6", "MA.8.GR.2.2", "MA.8.GR.2.4"],
    cite: "field"
  },
  {
    id: "m23", name: "Sample space and probability estimated from short runs", domain: "Probability", strand: "DP",
    sign: "Lists only one outcome for a two-stage experiment; writes a probability greater than 1; predicts exactly 25 heads in 50 flips as what must happen.",
    why: "Long-run behavior is being judged from small samples. The student has not separated experimental from theoretical probability, or counted outcomes without an organized list.",
    probe: "List the sample space for rolling a number cube twice, then compute the probability of doubles.",
    move: "Count outcomes with a systematic table or tree before computing, and run a simulation alongside the theoretical value so the gap between 25 predicted and 23 observed becomes expected rather than wrong.",
    tier: 2, stds: ["MA.8.DP.2.1", "MA.8.DP.2.2", "MA.8.DP.2.3"],
    cite: "field"
  }
];


  
/* =========================================================================
   data-unpackings.js -- deeply unpacked PRIORITY benchmarks.
   ------------------------------------------------------------------------
   The Standards Explorer answers "what does this benchmark say?". This file
   answers "what does teaching it actually require?" for eight benchmarks the
   project treats as priority, because they carry the most prerequisite load
   and the most reported misconceptions.

   PROVENANCE, because it matters:
   - "demand"  : our reading of the benchmark's verb and stated limits.
   - "vertical": prerequisite skills and where the benchmark leads. Written as
                 skills, not as lower-grade codes -- confirm the exact codes in
                 the FLDOE Grade 8 B1G-M vertical-alignment sections and CPALMS
                 before citing a code in a document.
   - "evidence", "task", "items", "coach": our annotations for this toolkit,
                 reviewed with teachers and instructional coaches.
   - "fast"    : reporting category and "also assesses" status, from the FLDOE
                 Test Design Summary and Blueprint (FAST Mathematics).

   EDIT: copy a block, keep the field names, run  python3 build.py
   ========================================================================= */
window.UNPACKINGS = [
  {
    code: "MA.8.NSO.1.1",
    title: "Irrational numbers inside the real number system",
    demand: "&ldquo;Extend&hellip; to define&rdquo; and &ldquo;Locate an approximate value&hellip; on a number line&rdquo; &mdash; a conceptual benchmark, not a fluency one. No procedural-fluency tag is attached here.",
    limits: "Not required: proving a number is irrational, simplifying or rationalizing radicals, or operating symbolically with radicals. Those belong to Algebra 1 and beyond. Grade 8 stops at classifying and approximating.",
    depth: "Two moves must both be secure. First, classify: can this number be written as a ratio of two integers, and how do I know? Second, approximate and place: use perfect squares as anchors so a calculator answer like 2.828… can be shown to sit between 2 and 3, nearer 3.",
    vertical: [
      { band: "Before", note: "Square roots of perfect squares; rational number forms including terminating and repeating decimals; plotting on a number line." },
      { band: "This benchmark", note: "Classify rational and irrational numbers; locate an approximate value of an expression involving an irrational number on a number line." },
      { band: "After", note: "Rational exponents and radicals, the real number system, and working with radicals in equations in Algebra 1." }
    ],
    evidence: [
      "Classifies a mixed set of numbers as rational or irrational and gives a reason for each, not a memorized label.",
      "Places &radic;8 between two consecutive whole numbers and states which it is closer to, using 4 and 9 as anchors.",
      "Explains, without a formal proof, why a non-repeating non-terminating decimal cannot be written as a ratio of integers."
    ],
    task: [
      "Launch with an estimate: which whole numbers is &radic;8 between? Both are defensible before any rule is stated.",
      "Give a set of numbers to sort on a blank number line: 2.5, &radic;9, &radic;8, &pi;, &minus;3/4, 0.3&#773;. Sorting is where the thinking becomes visible.",
      "Discuss the two numbers that will not fit neatly: &radic;8 and &pi;. Ask what they have in common and whether any fraction sits exactly on them.",
      "Close with a definition built from the class's own observations, then a single item that asks for a location rather than a label."
    ],
    items: [
      { q: "Which of these are irrational: &radic;25, &pi;, 0.333&hellip;, &radic;2?", listen: "Listen for whether &radic;25 is called irrational because it has a radical sign. A student who says &ldquo;radical means irrational&rdquo; will misclassify every perfect square root." },
      { q: "Approximate &radic;8 to one decimal place and explain how you know it is not closer to 2.9.", listen: "The reasoning is the evidence. Estimation with perfect-square anchors is the target; a calculator answer alone tells you nothing about understanding." },
      { q: "Where does &minus;&radic;2 sit on the number line?", listen: "Watch for the sign being dropped, and for the student who places it at 2 because &ldquo;the root comes first.&rdquo;" }
    ],
    errors: ["m07", "m11", "m16"],
    fast: { cat: "Number Sense and Operations and Probability", also: false },
    coach: "In a lesson observation, look for the moment the definition is written. If it is given before students estimate and sort, the benchmark collapses into vocabulary. Look for two representations at once &mdash; the number line and the perfect-square anchors."
  },
  {
    code: "MA.8.NSO.1.3",
    title: "Integer exponents and the laws of exponents",
    demand: "&ldquo;Apply the Laws of Exponents&hellip; to generate <em>equivalent</em> numerical expressions&hellip; with procedural fluency&rdquo; &mdash; the only place in the benchmark where fluency is demanded, so speed and accuracy both count.",
    limits: "Explicitly limited to integer exponents and rational number bases. Variable and monomial bases are a different benchmark (MA.8.AR.1.1) &mdash; do not let practice sets drift into algebra exercises here.",
    depth: "Two halves that are often taught as one. Evaluate: 2&#8315;&sup3; has a value. Generate equivalent expressions: 4&#8309; &middot; 4&#8315;&#8311; can be written as 4&#8315;&sup2;. Fluency in the first without the second produces students who compute correctly and cannot recognize equivalence.",
    vertical: [
      { band: "Before", note: "Whole-number exponents as repeated multiplication; order of operations; multiplication and division of integers and rational numbers." },
      { band: "This benchmark", note: "Integer exponents including zero and negative exponents; the exponent laws applied to numerical expressions with rational bases." },
      { band: "After", note: "The same laws with monomial bases (MA.8.AR.1.1), then rational exponents and radicals in Algebra 1." }
    ],
    evidence: [
      "Evaluates an expression involving a negative exponent without treating the result as negative.",
      "Writes a product or quotient of powers as a single power, and explains the rule from the expanded form.",
      "Moves fluently between expanded and exponential form when a shortcut is questionable, and knows when to check."
    ],
    task: [
      "Build the pattern, don't state the rule: 2&#8308; = 16, 2&sup3; = 8, 2&sup2; = 4, 2&sup1; = 2, 2&#8304; = ?, 2&#8315;&sup1; = ? Students complete what the pattern forces.",
      "Expand then cancel: write (x&#8309; &middot; x&#8315;&sup2;) as a chain of factors, cancel in pairs, and only then name the law.",
      "Contrast one pair that fails: 4&#8309; &divide; 4&sup3; beside 4&#8309; &minus; 4&sup3;. Errors from over-generalizing the multiplication rule surface here.",
      "Close with mixed items that alternate between evaluate and rewrite, so students cannot pattern-match on the topic."
    ],
    items: [
      { q: "Evaluate 3&#8315;&sup2; + 3&#8304;.", listen: "Expect 1/9 + 1 = 10/9. An answer of &minus;9 + 1 = &minus;8 confirms the negative-exponent-as-negative-value misconception." },
      { q: "Write (2/5)&#8315;&sup1; as a fraction.", listen: "Listen for whether the student can explain the reciprocal. &ldquo;Flip it&rdquo; with no reasoning is the fragile version of this skill." },
      { q: "(5&sup2;)&sup3; &mdash; is this 5&#8309; or 25&#8309;? Both are equivalent. Explain.", listen: "This is a genuinely rich item. Students who can hold both answers and justify them are showing equivalence, which is the second half of the benchmark." }
    ],
    errors: ["m02", "m03", "m05"],
    fast: { cat: "Number Sense and Operations and Probability", also: false },
    coach: "Look for whether an anchor chart exists and where it came from. Charts generated from student expansions are working tools; charts handed out before the pattern is built are decoration. In observation, count how many items require explaining a rule versus applying it."
  },
  {
    code: "MA.8.AR.2.1",
    title: "Multi-step linear equations with rational coefficients",
    demand: "&ldquo;Solve&hellip; with rational number coefficients. Include equations with variables on both sides&rdquo; &mdash; solving, not merely computing. The benchmark assumes the balance meaning of the equal sign.",
    limits: "No literal equations, no formula rearrangement for a named variable (that is Algebra 1), and no systems here. Fractional and decimal coefficients are in scope because the benchmark says rational.",
    depth: "The hard part is not the arithmetic. Three structures have to hold at once: distribution, collecting like terms, and reversing an order of operations on both sides simultaneously. Distinguishing cases where the variable disappears is commonly assessed alongside this benchmark &mdash; check your district's guidance on how far to push it.",
    vertical: [
      { band: "Before", note: "Two-step equations; distributive property with integers; integer and rational number operations; the relational meaning of the equal sign." },
      { band: "This benchmark", note: "Multi-step equations with rational coefficients, variables on both sides, distribution, like terms and fractional coefficients." },
      { band: "After", note: "Literal equations and rearranging formulas, systems solved algebraically, and equations arising from functions in Algebra 1." }
    ],
    evidence: [
      "Solves a multi-step equation with a fractional coefficient and verifies by substitution without being told to.",
      "States what was done to both sides at each step rather than narrating a sequence of operations.",
      "Recognizes when the variable disappears and says what that means for the number of solutions."
    ],
    task: [
      "Start from a solved example with an error planted inside it, and ask what the solution does not satisfy. Error analysis makes substitution a habit rather than a rule.",
      "Require a written balance statement at each step: &ldquo;I subtracted 4 from both sides because&hellip;&rdquo; One lesson of this pays for a term of clearer work.",
      "Give a fractional-coefficient equation and let students choose to clear the denominator or work with fractions &mdash; then compare the two routes.",
      "Close with a pair containing one equation with no solution and one identity, and ask for the difference in the students' own words."
    ],
    items: [
      { q: "Solve 3(x &minus; 2) = 5x + 4.", listen: "x = &minus;5. The diagnostic moment is the first move: a student who distributes only to the x has a distribution misconception, not an equation-solving one." },
      { q: "Solve &frac12;x + 3 = &frac34;x &minus; 1.", listen: "x = 16. Students who multiply through by 4 are choosing an efficient route; students who subtract &frac12;x first are fine too. What is missing in both cases is often the check." },
      { q: "Solve 4(x + 1) = 4x + 4. What do you notice?", listen: "Listen for whether the student reports &ldquo;no solution&rdquo; because the variables vanished, or recognizes an identity. This is the misconception about solutions being a single number." }
    ],
    errors: ["m04", "m10", "m14", "m17"],
    fast: { cat: "Algebraic Reasoning", also: false },
    coach: "Ask two students to explain the same worked example aloud. If both narrate operations and neither mentions both sides, the balance idea is not yet taught, however many correct answers appear on the page. Look for substitution checks as a routine, not a correction."
  },
  {
    code: "MA.8.AR.3.3",
    title: "Writing a linear equation from a table, graph or description",
    demand: "&ldquo;Given a table, graph or written description&hellip; write an equation in slope-intercept form&rdquo; &mdash; a translation task across three representations, with MA.8.AR.3.2 (determining slope) as its load-bearing prerequisite.",
    limits: "Slope-intercept form is the target. Point-slope, standard form manipulation and equations of parallel or perpendicular lines are not required at Grade 8. Proportional special cases (MA.8.AR.3.1) are assessed under a different reporting category.",
    depth: "The benchmark is not &ldquo;find the slope&rdquo;. It is: choose the representation you were given, extract two facts (rate and starting value), and assemble them into one equation. The context benchmark (MA.8.AR.3.5) then asks what the numbers mean, which is where most teaching time belongs.",
    vertical: [
      { band: "Before", note: "Unit rate as the constant of proportionality; reading and plotting coordinates; tables with a constant step." },
      { band: "This benchmark", note: "Slope from a table, graph, two points or a description; y-intercept from a graph, table or context; assembly into y = mx + b." },
      { band: "After", note: "Linear functions and modeling, average rate of change, and equation writing in other forms in Algebra 1." }
    ],
    evidence: [
      "Produces the equation from a graph without a table, and from a table with a step larger than 1.",
      "Names the slope and the y-intercept in the language of the context, with units.",
      "Verifies an equation against a third point rather than only the two used to build it."
    ],
    task: [
      "One relationship, three forms: give a graph, a table and a story describing the same linear relationship, and ask for the equation from each.",
      "Force the step: a table with x = 2, 4, 6 asks students to divide the change in y by the change in x rather than reading off a column.",
      "Attach units to both coefficients before any symbolic work, and keep them attached through the equation.",
      "Close with a proportional-versus-linear comparison: y = 3x beside y = 3x + 0.5."
    ],
    items: [
      { q: "A line passes through (0, 4) and (3, 10). Write its equation.", listen: "y = 2x + 4. A student who writes y = 4x + 2 has swapped rate and starting value &mdash; the misconception to log, not just the answer to correct." },
      { q: "A candle is 20 cm tall and burns 1.5 cm per minute. Write the equation.", listen: "y = &minus;1.5t + 20. The negative slope is the whole item. Watch for students who use positive 1.5 because the candle is &ldquo;getting shorter&rdquo; in words but the numbers look the same." },
      { q: "Here is a table with x = 2, 4, 6 and y = 7, 11, 15. Find the equation.", listen: "y = 2x + 3. Dividing 4 by 2 and then testing against a point is the efficient route; a student who writes y = 4x + 3 has read the change in y as the slope." }
    ],
    errors: ["m12", "m13", "m14"],
    fast: { cat: "Linear Relationships, Data Analysis, and Functions", also: false },
    coach: "In observation, look at whether all three representations are used in one lesson or split across three. The benchmark is the translation, so single-representation lessons cannot reach it. Listen for unit language from students, not just from the teacher."
  },
  {
    code: "MA.8.F.1.1",
    title: "Deciding whether a relation is a function, and its domain and range",
    demand: "&ldquo;Given a set of ordered pairs, a table, a graph or mapping diagram, determine whether the relationship is a function. Identify the domain and range.&rdquo; Two demands, four representations.",
    limits: "Function notation, and evaluating f(x) at a value, are not required at Grade 8. Comparisons across function families belong to Algebra 1.",
    depth: "The definition has to be applied, not recognized. &ldquo;Each input has exactly one output&rdquo; is the test; the vertical line test is a shortcut students should derive from it. Domain and range are the input and output sets, which is a vocabulary distinction students lose when the relation is presented as a graph.",
    vertical: [
      { band: "Before", note: "Ordered pairs, input-output tables, plotting points, and independent versus dependent quantities." },
      { band: "This benchmark", note: "Function definition applied across ordered pairs, tables, graphs and mapping diagrams; domain and range of a relation." },
      { band: "After", note: "Function notation, domain and range of functions, and linear versus non-linear comparison in Algebra 1." }
    ],
    evidence: [
      "Justifies a function/not-a-function decision from the definition, not from the shape of the graph.",
      "Reports domain and range as sets of values, with the right one labeled first.",
      "Recognizes a non-function whose graph would pass a casual glance, such as a set of points sharing an x-value."
    ],
    task: [
      "Four representations, one question: is it a function? Rotate the same relation through all four forms.",
      "When a student reaches for the vertical line test, ask where it came from &mdash; it is the definition in a picture.",
      "Sort a set of relations into two piles and justify each placement with the definition as the sentence, not the graph.",
      "Include at least two non-linear functions so &ldquo;straight means function&rdquo; cannot survive."
    ],
    items: [
      { q: "Is {(1, 2), (1, 5), (3, 4)} a function? What are its domain and range?", listen: "Not a function, domain {1, 3}, range {2, 5, 4}. Students who answer &ldquo;yes&rdquo; are usually reading each pair independently rather than checking repeated inputs." },
      { q: "A graph shows a parabola opening upward. Is it a function?", listen: "This is where &ldquo;functions are straight lines&rdquo; breaks. Watch for a student who says no because it is not linear." },
      { q: "Which is the domain and which is the range, in a table with a column labeled t and one labeled h?", listen: "The labels carry the meaning. A student who needs the words domain and range rather than the context has learned the vocabulary without the relationship." }
    ],
    errors: ["m20", "m15"],
    fast: { cat: "Algebraic Reasoning", also: false },
    coach: "Listen for the definition spoken aloud by students. If the vertical line test is the only justification offered, the benchmark is being met by pattern-matching. Check that at least one non-linear example appears in every practice set."
  },
  {
    code: "MA.8.AR.4.3",
    title: "Solving systems of two linear equations by graphing",
    demand: "&ldquo;Given a mathematical or real-world context, solve systems&hellip; by graphing&rdquo; &mdash; graphing is the required method here, and context is named, so interpretation is part of the benchmark.",
    limits: "Substitution and elimination are Algebra 1 methods, not Grade 8 requirements. Exact algebraic solutions are not expected; an intersection read from a graph is the target.",
    depth: "Three things in one benchmark family: does a candidate pair satisfy both equations (4.1), how many solutions are possible (4.2), and what does the intersection mean in the situation (4.3). Teaching only the graphing mechanic leaves two thirds of the standard behind.",
    vertical: [
      { band: "Before", note: "Substituting values into an equation; graphing lines from slope-intercept form; reading an ordered pair from a coordinate plane." },
      { band: "This benchmark", note: "Checking whether an ordered pair satisfies a system; recognizing one, none or infinitely many solutions from a graph; solving by graphing in context." },
      { band: "After", note: "Solving systems by substitution and elimination, and systems representing constraints in modeling problems." }
    ],
    evidence: [
      "Checks a candidate solution in both equations and states what a one-equation match means.",
      "Predicts the number of solutions from the slopes before graphing.",
      "States the intersection as a sentence about the situation, not only as an ordered pair."
    ],
    task: [
      "Before graphing, substitute a candidate into both equations. This short move is what makes 4.1 and 4.2 reachable.",
      "Chart the three cases across a lesson: students graph parallel lines and overlapping lines themselves rather than being told.",
      "Use one context throughout &mdash; two gym memberships, two phone plans &mdash; and keep returning to what the intersection means.",
      "Close with a system whose lines intersect off the grid: what does an approximate answer mean here?"
    ],
    items: [
      { q: "Does (2, 5) satisfy both y = 2x + 1 and y = &minus;x + 7?", listen: "It satisfies the first (5 = 5) and not the second (5 &ne; 5 is false: &minus;2 + 7 = 5, so it does). Pick a candidate carefully, or substitute deliberately: 2(2) + 1 = 5 and &minus;2 + 7 = 5 do both hold. Better to ask for a candidate that fails one equation, so the student must report a partial match." },
      { q: "Two lines have the same slope and different y-intercepts. How many solutions?", listen: "None. A student who says one is not using the slope relationship. This item is answerable without graphing, which is the point." },
      { q: "Gym A charges $20 plus $10 per month; Gym B charges $50 plus $5 per month. Graph both and say what the intersection means.", listen: "Listen for the sentence: at that number of months the two plans cost the same. An ordered pair with no interpretation is half the benchmark." }
    ],
    errors: ["m18", "m14", "m13"],
    fast: { cat: "Algebraic Reasoning", also: false },
    coach: "Count how many minutes are given to substituting a candidate versus graphing. If substitution never appears, the number-of-solutions reasoning is being taught as a list rather than as a consequence."
  },
  {
    code: "MA.8.GR.1.1",
    title: "The Pythagorean Theorem for unknown side lengths",
    demand: "&ldquo;Apply&hellip; to solve mathematical and real-world problems involving unknown side lengths in right triangles.&rdquo; Note <em>apply</em>, and note that the unknown side may be a leg.",
    limits: "No trigonometric ratios, no distance-formula derivation, no three-dimensional applications. MA.8.GR.1.2 extends the same theorem to distance on a coordinate plane; 1.3 uses its converse to test for a right triangle.",
    depth: "The theorem is a relationship among three sides of a right triangle, not a procedure with two fixed roles. The most consequential teaching decision is making students label the hypotenuse before choosing the equation, and giving them problems where the hypotenuse is the unknown and where a leg is unknown in the same set.",
    vertical: [
      { band: "Before", note: "Squares and square roots; properties of triangles; substituting into a formula; solving for an unknown in a squared expression." },
      { band: "This benchmark", note: "Unknown hypotenuse and unknown leg; real-world applications; distance between two points on the coordinate plane; the converse for testing right triangles." },
      { band: "After", note: "The distance formula as an instance of the theorem, trigonometric ratios, and work with radicals in geometric contexts." }
    ],
    evidence: [
      "Labels the hypotenuse in the figure before writing any equation, and can explain why it is opposite the right angle.",
      "Solves for a leg using subtraction of squares and checks the result against the hypotenuse being longest.",
      "Creates the right triangle when the situation is given in words or as two coordinate points."
    ],
    task: [
      "Draw, mark, label: right angle box and hypotenuse labeled in every figure before any computation. This one routine prevents the most common error.",
      "Set hypotenuse-unknown beside leg-unknown in the same task so the two structures are compared, not sequenced weeks apart.",
      "Move from a diagram to a word problem to two coordinate points as one lesson's arc.",
      "Close with a near-miss triangle: 3, 4, 9. Does the theorem even apply, and how do you know?"
    ],
    items: [
      { q: "A right triangle has legs 6 and 8. Find the hypotenuse.", listen: "10. The answer is easy; listen instead for whether the student states which side is c and why." },
      { q: "A right triangle has hypotenuse 13 and one leg 5. Find the other leg.", listen: "12. An answer of &radic;194 comes from adding 169 and 25 &mdash; the misconception of always adding the squares." },
      { q: "Find the distance between (1, 2) and (4, 6).", listen: "5. Listen for whether the student visualizes the right triangle with legs 3 and 4. Students who subtract coordinates in the wrong order but square correctly are fine; students who subtract only x-values are not yet creating the triangle." }
    ],
    errors: ["m21", "m11", "m15"],
    fast: { cat: "Geometric Reasoning", also: false },
    coach: "In observation, watch the first thirty seconds of independent work. If students are substituting into a formula before marking the figure, the benchmark is being met procedurally. Also check that at least a third of the items have an unknown leg."
  },
  {
    code: "MA.8.DP.1.2",
    title: "Describing patterns of association in a scatter plot",
    demand: "&ldquo;Given a scatter plot within a real-world context, describe patterns of association&rdquo; &mdash; describing, in context, with the vocabulary of form, direction, strength and unusual points.",
    limits: "Informal line fitting belongs to MA.8.DP.1.3, and correlation coefficients are not required at Grade 8 &mdash; nor is the term &ldquo;correlation&rdquo; used as a computed value. Causation is a discussion, not a computation.",
    depth: "Four observations make a complete description: the direction of the association, its form (linear or not), its strength or clustering, and any outliers with their effect on the pattern. Without the context sentence, this benchmark degenerates into &ldquo;the line goes up&rdquo;.",
    vertical: [
      { band: "Before", note: "Plotting points on a coordinate plane; line plots and numerical data sets; slope as a rate of change." },
      { band: "This benchmark", note: "Describing association from a scatter plot in context, including clusters, outliers and strength; distinguishing association from causation." },
      { band: "After", note: "Lines of best fit and predictions, then regression and correlation in statistics courses." }
    ],
    evidence: [
      "Describes a scatter plot using direction, form and strength, in the context's language.",
      "Names an outlier and says what changes if it is removed.",
      "Separates what the plot shows from any claim about cause."
    ],
    task: [
      "Give real data with a strong, plausible but non-causal association (ice cream sales and drowning incidents is the classic). Ask for two descriptions before any conclusion.",
      "Require the two-sentence frame every time: &ldquo;The data shows&hellip;&rdquo; and &ldquo;This does not tell us&hellip;.&rdquo;",
      "Add an outlier deliberately and graph both versions side by side.",
      "Close by asking what additional variable might explain the pattern."
    ],
    items: [
      { q: "Describe this scatter plot: a tight upward cluster with one point far below the rest.", listen: "Weak, positive, linear association with one outlier. Listen for students who describe the outlier as &ldquo;wrong data&rdquo; &mdash; a real observation but not a description of the plot." },
      { q: "Hours of sunlight and ice-cream sales rise together. Does sunlight cause ice-cream sales?", listen: "The reasoning matters more than the answer. Look for a student proposing a third factor rather than repeating the pattern back." },
      { q: "Two scatter plots show the same number of points; one is tight, one scattered. Which association is stronger, and what are you using to decide?", listen: "Students who answer from the slope of an imagined line rather than the spread are conflating strength with steepness." }
    ],
    errors: ["m19", "m13"],
    fast: { cat: "Linear Relationships, Data Analysis, and Functions", also: false },
    coach: "Listen for whether students name the variables first. A description that never mentions what the axes represent is not yet a description of association in context. Check for at least one non-linear or no-association plot in the lesson."
  }
];


  
/* =========================================================================
   data-prompts.js -- the AI Hub prompt library.
   ------------------------------------------------------------------------
   Twelve prompts, each written so the output arrives usable: the benchmark
   or task is named, the constraint is stated, the format is specified, and
   the student-data line is included by default.

   A note on honesty: these prompts are not magic strings. They work because
   they carry a specification. The "why" field says what each one does that a
   casual request does not; the "verify" field says what you must still check
   yourself before a student sees the output.

   EDIT: copy a block, keep the field names, run  python3 build.py
   ========================================================================= */
window.PROMPTS = [
  {
    id: "p01", job: "Standards", title: "Unpack a benchmark into an instruction-ready note",
    when: "Before you plan a unit, when the code is familiar but the depth is not.",
    prompt: `You are an instructional coach helping me unpack a Florida B.E.S.T. mathematics benchmark for planning purposes. Work only from the benchmark wording I give you; do not add content from other grade levels.

Benchmark: MA.8.___.___.___ -- [paste the benchmark wording exactly]

Produce these sections:
1. Demand verb: the exact verb in the benchmark, and what it requires students to do.
2. Stated limits: any phrase in the benchmark that limits the scope at Grade 8.
3. Prerequisite skills: 2-3 things a student must already be able to do, each with what the error looks like if it is missing.
4. Evidence of mastery: 2 statements describing student work that would show the benchmark is met.
5. Likely misconception: the most probable error and a 60-second oral probe that would reveal it.
6. Lesson shape: launch, explore, discuss, exit ticket -- four lines only.

Flag anywhere you are unsure of the official wording and tell me to check CPALMS.
Do not invent a benchmark code or a related standard code.`,
    why: "It forces the model to stay inside the benchmark wording and separates what the state wrote from the model's additions, which is where hallucinated standards come from.",
    verify: "Every code the model produces. Confirm the wording and the limits against CPALMS before this note goes into a unit plan."
  },
  {
    id: "p02", job: "Standards", title: "Turn a benchmark into a five-day sequence",
    when: "When you know the benchmark but a week of lessons needs to hold together.",
    prompt: `Help me sequence five mathematics lessons for a Florida Grade 8 class on one benchmark.

Benchmark: [code and exact wording]
Where my class is starting from: [what they can already do -- no student names or identifying details]

For each of the five days give me:
- the day's focus in one sentence
- the representation students will work with (number line, area model, table, graph or equation)
- one activity needing no more than 15 minutes
- the one thing I should listen for to decide whether to move on

Rules: keep every activity at Grade 8 level; do not add standards from other grades; sequence so that representations fade from concrete to symbolic; show any mathematics in full.
Do not ask me for student data. List your assumptions about my class at the end.`,
    why: "The five-day frame prevents the usual single-lesson output, and the 'listen for' column gives every day a formative decision point rather than an activity to fill time.",
    verify: "The mathematics on each day, and that no day quietly drops to a lower grade level. Read the sequence for the representation fade — that is the part models get wrong most often."
  },
  {
    id: "p03", job: "Planning", title: "Build a just-in-time remediation window",
    when: "When several students are missing a prerequisite but the rest of the class must keep moving.",
    prompt: `I need a just-in-time remediation plan that fits inside a [5 / 15 / 30]-minute window during [independent work / station rotation / intervention block].

Grade 8 benchmark the class is working on: [code + wording]
Prerequisite my students are missing: [describe the skill]
What I have heard students do wrong: [describe the error, not the student]

Give me, in order:
1. A 60-second probe to confirm the gap.
2. A representation to keep visible for the whole window.
3. Three items of increasing independence: worked example, part-completed, independent. All at Grade 8 level.
4. Two questions I can ask while students work that keep the reasoning with them.
5. A two-item exit ticket, and what a good response looks like.

Constraint: the whole class keeps the same grade-level task. The scaffold changes the entry point, not the task.
Keep all mathematics at Grade 8 level. Show every step. Put answers at the end.
Do not ask me for student names or any identifying information.`,
    why: "It encodes the design rule that remediation so often breaks — same task, different entry point — and asks for the representation and the exit ticket that make the window measurable.",
    verify: "That the items are genuinely at Grade 8 level, and that the worked example is correct. A wrong worked example teaches the misconception faster than no example."
  },
  {
    id: "p04", job: "Planning", title: "Differentiate one task three ways",
    when: "Before a lesson you know will land differently for three groups in the room.",
    prompt: `Take this Grade 8 mathematics task and adapt it three ways for the same lesson.

Original task: [paste the task]
Benchmark: [code and wording]

Produce three versions of the SAME task, all keeping the benchmark intact:
- Entry 1: for students missing a prerequisite. Add a representation or a worked first step. Do not reduce the mathematics.
- Entry 2: for the majority. Add one question that requires explanation.
- Entry 3: for students ready to extend. Extend rather than accelerate -- go deeper into the same benchmark, not into the next grade.

For each version state: what changed, what stayed the same, and the single thing I should look for when marking or listening.

Keep all mathematics at Grade 8 level. Show every step. Answers separate, at the end.
Do not ask me for student data.`,
    why: "It names 'extend rather than accelerate', which is the difference between enrichment and skipping a grade level, and it keeps the task constant so the exit ticket stays comparable.",
    verify: "That Entry 1 has not simplified the benchmark away, and that Entry 3 stays inside Grade 8. Models drift upward on enrichment almost every time."
  },
  {
    id: "p05", job: "Assessment", title: "Write a diagnostic probe set that reveals reasoning",
    when: "When you need to know what students think, not only what they answer.",
    prompt: `Write five diagnostic items for Florida Grade 8 mathematics that reveal student reasoning rather than checking recall.

Benchmark: [code + wording]
Misconception I am looking for: [name the error students make]

For each item give me:
- the item
- the correct answer
- the two most likely wrong answers, and what each one tells me about the student's thinking
- one follow-up question to ask a student who gives each wrong answer

Rules: keep the mathematics at Grade 8 level; do not label any answer as a "trick"; include at least one item where the expected error is not obvious from the answer alone.
Show all work. Put answers and diagnostics in a separate section at the end.
Do not ask me for student names or assessment data.`,
    why: "Asking for the wrong answers and what they reveal turns a quiz into a diagnostic instrument, and the follow-up question is what a teacher actually needs in the moment.",
    verify: "That the 'likely wrong answers' are plausible for real students, and the mathematics of each. Then test the items yourself by predicting your own class's answers first."
  },
  {
    id: "p06", job: "Assessment", title: "Turn a worked solution into an error-analysis activity",
    when: "When you want students to reason about a mistake instead of being told about it.",
    prompt: `Create a Grade 8 error-analysis activity from a worked solution that contains one mistake.

Benchmark: [code + wording]
Misconception to embed: [the error students make]

Produce:
1. A worked solution to a Grade 8 problem that contains exactly one error, in a step a student could plausibly take.
2. A student-facing instruction set: find the error, explain what the student was thinking, fix it.
3. A teacher key: where the error is, why it is a common misconception, and the reasoning students should reach.
4. One extension: a second problem where the same misconception leads to a different-looking wrong answer.

The mathematics must be correct except the single planted error -- check every other line. Keep language readable by Grade 8 students.
Do not ask me for student work or student data.`,
    why: "The 'exactly one error' constraint and the demand that all other lines be correct prevent the model's own mistakes from being mistaken for the planted one — the usual failure of this activity type.",
    verify: "Work every line except the planted error. This is the single most important verification in the library: a second accidental error destroys the activity."
  },
  {
    id: "p07", job: "Differentiation", title: "Rewrite directions at the reading level my students actually read",
    when: "When the mathematics is right but the language is doing too much work.",
    prompt: `Rewrite the following Grade 8 mathematics instructions so a student reading two or more years below grade level can act on them independently.

Original text: [paste the directions]
Benchmark the task addresses: [code + wording]

Rules for the rewrite:
- Keep every mathematical term that the benchmark requires. Do not replace "slope" with a simpler word.
- Shorten sentences. One instruction per line. Use present tense and active voice.
- Give the steps in the order a student performs them.
- Where a term is unavoidable, add a one-line reminder of what it means, at Grade 8 level.
- Do not change the task, the numbers, or the depth. Only the language.

After the rewrite, list any term you kept and explain why it could not be simplified.
Do not ask me for student data or reading scores.`,
    why: "It separates vocabulary load from language load. Most 'simplified' rewrites delete the mathematics along with the grammar; this one forbids that and makes the model justify what it kept.",
    verify: "That the task is unchanged and no mathematical term has been softened. Read the rewrite aloud to check it sounds like a person."
  },
  {
    id: "p08", job: "Communication", title: "Explain a benchmark to families without jargon",
    when: "Back-to-school night, a progress conversation, or a family newsletter.",
    prompt: `Write a short explanation for families of what a Florida Grade 8 mathematics benchmark expects, and how they can help at home in ten minutes.

Benchmark: [code + wording]

Include:
1. What the benchmark asks in one plain sentence, no acronyms.
2. Why it matters for Algebra 1 and beyond, in one sentence.
3. One question a family member can ask while their student works ("How did you decide that?").
4. One everyday activity that uses this idea (cooking, shopping, travel, sport).
5. What this benchmark does NOT require yet, so families do not push ahead of it.
6. One sentence they might hear from their student that signals a common misconception, and how to respond without correcting it for them.

Reading level: accessible to an adult who is not confident with mathematics. No more than 250 words total.
Do not use student names, examples involving my students, or any student data.`,
    why: "Point 6 is the one families rarely get and most need — a signal to recognize and a response that keeps the thinking with the student. Point 5 stops the well-intentioned rush ahead.",
    verify: "The mathematical claim in each sentence, especially point 5. Families act on this."
  },
  {
    id: "p09", job: "Assessment", title: "Build a progress-monitoring item set for a reporting category",
    when: "Before a FAST progress-monitoring window, when you want review targeted at a category rather than spread evenly.",
    prompt: `Build a review set for Florida Grade 8 FAST Mathematics, targeted at one reporting category.

Reporting category: [Number Sense and Operations and Probability / Algebraic Reasoning / Linear Relationships, Data Analysis, and Functions / Geometric Reasoning]
Benchmarks I most need to revisit: [list codes]
Number of items: [8-12]

Requirements:
- Cover only the benchmarks in that reporting category. Do not import items from other categories.
- Represent the category's spread, not just my list: include a few items from benchmarks I did not name, drawn from the same category, and mark which benchmark each item addresses.
- Mix item types: multiple choice, multi-select, short response.
- Include the benchmarks' stated limits in the difficulty of items -- do not push into next-grade content.
- Provide an answer key with the benchmark code and a one-line note on the reasoning each item tests.

Do not ask me for student performance data. I will tell you nothing about individual students.`,
    why: "Asking for the category's full spread rather than only the named benchmarks is what makes this real review rather than confirmation of your own assumptions, and the per-item code makes the set auditable.",
    verify: "Every per-item benchmark code, against the blueprint's category membership. Also check nothing exceeds the stated limits of the benchmark."
  },
  {
    id: "p10", job: "Verification", title: "Find the problems in my task before my students do",
    when: "Before a task, quiz or station goes in front of a class.",
    prompt: `Act as a critical reviewer of a mathematics task I am about to use with a Florida Grade 8 class. Your job is to find problems, not to praise the task.

Task: [paste the task, including directions, items and any answer key]
Benchmark it is meant to address: [code + wording]

Review for:
1. Mathematical errors: work every item and report any error, with the corrected version.
2. Benchmark fit: does the task actually reach the depth of the benchmark, or only its surface? Name what is missing.
3. Limits: does any item exceed the benchmark's stated limits?
4. Ambiguity: any item where a correct student would reasonably answer differently than the key expects. Give the alternative answer.
5. Barriers unrelated to mathematics: reading load, unclear direction, missing representation, cultural assumption.
6. One change that would improve the task most.

Be specific and terse. If the task is sound on a point, say "sound" and move on. Do not rewrite the task unless I ask.
Do not ask me for student data or examples of student work.`,
    why: "Explicitly removing praise and demanding the model work every item turns review into a real check. Point 4 is where the model earns its keep — genuine alternative answers are what a teacher cannot easily see alone.",
    verify: "Its list of errors, item by item — the reviewer can be wrong too. Then decide the single change yourself; do not accept all six."
  },
  {
    id: "p11", job: "AI literacy", title: "Plan a lesson in which students critique AI mathematics",
    when: "When you want AI literacy to be part of mathematics, not a separate assembly.",
    prompt: `Design a 30-minute Grade 8 mathematics activity in which students evaluate AI-generated mathematical work.

Benchmark: [code + wording]

Include:
1. A short AI-generated worked solution to a Grade 8 problem that contains one plausible error. Label it clearly as machine-generated, and make no other error.
2. Student-facing steps: read it, decide whether to trust each line, identify the moment the reasoning breaks, repair it.
3. Discussion prompts: what did the tool get right? What was it unable to know? What should a person always check?
4. A closing reflection where each student writes one sentence about when they should and should not rely on such a tool.

Constraints: the mathematics must be correct except the single planted error; language readable by Grade 8 students; no reference to any specific commercial product; nothing that asks students to enter personal information into any tool.
Do not ask me for student data.`,
    why: "It makes AI literacy mathematical by putting the critique inside a benchmark lesson, and the 'no commercial product' rule keeps the activity about reasoning rather than about a brand.",
    verify: "Every line of the planted solution. Then check the discussion prompts would not push a correct student toward the wrong conclusion."
  },
  {
    id: "p12", job: "AI literacy", title: "Write a classroom AI-use statement students can understand",
    when: "When your class is using AI tools and the rules need to be explicit and teachable.",
    prompt: `Draft a one-page classroom statement on using AI tools, written for Grade 8 students in my mathematics class. It must be readable by students, not by administrators.

Include, in this order:
1. What AI tools are useful for in mathematics class, with two concrete examples.
2. What they must never be used for in this class, with the reason attached: this is about what you would stop learning.
3. The rule about personal information: no names, no photographs, no work with your name on it.
4. What to do when a tool gives you a wrong answer -- this should read as the expected event, not the exception.
5. How to say when you used a tool. One sentence they could write at the top of their work.
6. Three questions students should ask themselves before trusting any AI output in mathematics.

Tone: direct, respectful, no scolding. Short sentences. No more than 400 words.
Do not invent my district's policy. Where I must defer to it, write [CHECK YOUR DISTRICT POLICY] so I replace it myself.`,
    why: "Point 4 reframes wrong AI answers as normal rather than scandalous, which is what actually builds the checking habit, and the [CHECK YOUR DISTRICT POLICY] marker stops the model inventing rules that could get a teacher in trouble.",
    verify: "Every rule against your district's actual published guidance — the placeholder markers exist precisely because this is a local-policy question, not a model question."
  }
];


}
