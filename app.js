(function () {
  "use strict";
  var DEMO_EMAIL = "hello@briefedmd.example";
  var MAILTO = "mailto:" + DEMO_EMAIL + "?subject=" + encodeURIComponent("BriefedMD demo request");

  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  if (RM) root.classList.add("rm");
  var isPhone = function () { return window.innerWidth <= 900; };

  document.querySelectorAll(".js-demo").forEach(function (a) { a.setAttribute("href", MAILTO); });
  document.querySelectorAll(".js-mail-text").forEach(function (a) { a.textContent = DEMO_EMAIL; });

  /* ---------------- data ---------------- */
  var SRC = {
    path1: { title: "Surgical pathology report", page: 1, from: "Coastal Pathology Associates",
      body: '<h4>Surgical Pathology Report</h4><p class="org">Coastal Pathology Associates. Accession S26-04417</p>' +
        '<p class="row">Patient: DELGADO, MARIA. DOB 04/11/1968</p>' +
        '<p class="row">Specimen: left breast, lumpectomy with sentinel nodes</p>' +
        '<p class="row"><span class="mark" data-m="dx">Diagnosis: <b>invasive ductal carcinoma, Nottingham grade 2</b> (3+2+2)</span></p>' +
        '<p class="row">Tumor size: 2.6 cm</p>' +
        '<p class="row"><span class="mark" data-m="rec">Receptors: <b>ER 95%, PR 60%, HER2 1+ (IHC)</b></span></p>' +
        '<div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i></div>' },
    path2: { title: "Surgical pathology report, continued", page: 2, from: "Coastal Pathology Associates",
      body: '<h4>Surgical Pathology Report (cont.)</h4><p class="org">Coastal Pathology Associates. Accession S26-04417</p>' +
        '<p class="row">Lymph nodes: 2 of 3 sentinel nodes positive</p>' +
        '<p class="row">Margins: negative, closest 4 mm</p>' +
        '<p class="row"><span class="mark" data-m="stage">Pathologic stage: <b>pT2 pN1a, AJCC stage IIB</b></span></p>' +
        '<div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' },
    pet: { title: "PET/CT report", page: 4, from: "Bayview Imaging Center",
      body: '<h4>PET/CT, Skull Base to Mid-Thigh</h4><p class="org">Bayview Imaging Center</p>' +
        '<p class="row">Indication: rising tumor markers</p>' +
        '<p class="row"><span class="mark" data-m="pet">Impression: <b>new lytic lesions at L2, right iliac bone and T9</b>, FDG-avid</span></p>' +
        '<p class="row">No visceral lesions identified.</p>' +
        '<div class="bars"><i></i><i></i><i></i><i></i><i></i></div>' },
    labs: { title: "Laboratory results", page: 6, from: "Harbor Medical Oncology",
      body: '<h4>Laboratory Results</h4><p class="org">Harbor Medical Oncology, outside lab</p>' +
        '<div class="mark" data-m="ca"><table><tr><td>02/11/2026</td><td>CA 27-29</td><td><b>31</b> U/mL</td></tr>' +
        '<tr><td>06/03/2026</td><td>CA 27-29</td><td><b>62</b> U/mL</td></tr>' +
        '<tr><td>09/22/2026</td><td>CA 27-29</td><td><b>74</b> U/mL</td></tr></table></div>' +
        '<div class="bars"><i></i><i></i><i></i><i></i></div>' },
    therapy: { title: "Outside oncology progress note", page: 38, from: "Harbor Medical Oncology",
      body: '<h4>Medical Oncology Progress Note</h4><p class="org">Harbor Medical Oncology</p>' +
        '<p class="row">Seen for follow-up. Tolerating therapy.</p>' +
        '<p class="row"><span class="mark" data-m="tx">Current: <b>anastrozole 1 mg PO daily, started 06/2024</b></span></p>' +
        '<p class="row">ECOG 1.</p><div class="bars"><i></i><i></i><i></i><i></i><i></i></div>' },
    hand: { title: "Handwritten nursing note", page: 212, from: "Harbor Medical Oncology", amber: true,
      body: '<h4>Nursing Note</h4><p class="org">Harbor Medical Oncology. Phone call 09/17</p>' +
        '<div class="mark amber" data-m="hand"><img class="hand" src="assets/hand_ai.png" alt="Handwritten: hold AI if CA 27-29 rises" width="560" height="104"></div>' +
        '<img class="hand" src="assets/hand_sig.png" alt="" width="380" height="88" style="width:46%">' +
        '<div class="bars"><i></i><i></i><i></i></div>' },
    missing: { title: "Germline testing", page: null, missing: true }
  };

  var LINES = [
    { k: "Diagnosis", v: "Invasive ductal carcinoma, left breast, Nottingham grade 2", src: "path1", m: "dx" },
    { k: "Receptors", v: "ER 95% / PR 60% / HER2 1+", src: "path1", m: "rec" },
    { k: "Stage at diagnosis", v: "pT2 pN1a, stage IIB", src: "path2", m: "stage" },
    { k: "Imaging", v: "PET/CT: lytic lesions at L2, right iliac, T9", src: "pet", m: "pet" },
    { k: "CA 27-29", v: "Rising: 31, then 62, then 74", src: "labs", m: "ca" },
    { k: "Current therapy", v: "Anastrozole 1 mg daily since 06/2024", src: "therapy", m: "tx" },
    { k: "Nursing note", v: "“hold AI if CA 27-29 rises”", src: "hand", m: "hand", amber: true, tag: "p. 212, nurse" },
    { k: "Germline testing", v: "Not found in the records", src: "missing", req: true, tag: "Request" }
  ];

  function tagFor(l, i) {
    var cls = "tag" + (l.amber ? " amber" : "") + (l.req ? " req" : "");
    var txt = l.tag || ("p. " + SRC[l.src].page);
    return '<button type="button" class="' + cls + '" data-i="' + i + '">' + txt + "</button>";
  }
  function briefTop(sub) {
    return '<div class="b-top"><div><div class="b-name">Maria Delgado, 58</div><div class="b-sub">' + sub +
      '</div></div><img src="assets/briefedmd_symbol.svg" alt="" width="30" height="40"></div>';
  }
  function linesHTML(interactive) {
    return LINES.map(function (l, i) {
      return '<div class="b-line" data-i="' + i + '"' + (interactive ? ' role="button" tabindex="0"' : "") + '><span class="b-k">' + l.k +
        '</span><span class="b-v">' + l.v + "</span>" + tagFor(l, i) + "</div>";
    }).join("");
  }
  function proseHTML() {
    var t = function (i) { return tagFor(LINES[i], i); };
    return '<div class="prose"><p>Maria Delgado is a 58-year-old woman with invasive ductal carcinoma of the left breast, Nottingham grade 2 ' + t(0) +
      ", ER 95% / PR 60% / HER2 1+ " + t(1) + ", staged pT2 pN1a, stage IIB at diagnosis " + t(2) + ".</p>" +
      "<p>Recent PET/CT shows lytic lesions at L2, the right iliac bone and T9 " + t(3) + ". CA 27-29 has risen from 31 to 62 to 74 " + t(4) +
      ". She has been on anastrozole 1 mg daily since 06/2024 " + t(5) + ". A handwritten nursing note reads “hold AI if CA 27-29 rises” " + t(6) + ".</p>" +
      "<p>Germline testing: not found in the records " + t(7) + ".</p></div>";
  }
  function footHTML() {
    return '<div class="b-foot"><span>Written from 212 pages. 418 findings, 3 checked by nurse.</span></div>' +
      '<div class="b-foot"><span>Reviewed and signed</span><span class="b-sign"></span></div>';
  }

  /* ---------------- hero stage ---------------- */
  var stageInner = document.getElementById("stageInner");
  var heapOrder = ["cover", "g1", "path1", "g2", "pet", "g3", "labs", "path2", "g4", "therapy", "g5", "hand"];
  var GEN = {
    cover: '<h4>FAX</h4><p class="row"><b>To:</b> New patient coordinator</p><p class="row"><b>From:</b> Harbor Medical Oncology</p><p class="row"><b>Re:</b> DELGADO, MARIA. DOB 04/11/1968</p><p class="row"><b>Pages:</b> 212 including cover</p><span class="stamp">RECEIVED 09/24</span><div class="bars"><i></i><i></i><i></i></div>',
    g1: '<h4>Radiology Report</h4><p class="org">Bayview Imaging Center</p><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
    g2: '<h4>Medication List</h4><p class="org">Harbor Medical Oncology</p><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
    g3: '<h4>Progress Note</h4><p class="org">Harbor Medical Oncology</p><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
    g4: '<h4>Insurance Authorization</h4><p class="org">Faxed copy</p><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i></div>',
    g5: '<h4>Consult Letter</h4><p class="org">Coastal Surgical Group</p><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'
  };
  var pageNo = { cover: 0, g1: 9, g2: 22, g3: 57, g4: 140, g5: 171 };
  function sheetHTML(key) {
    var s = SRC[key];
    var p = s ? s.page : pageNo[key];
    var body = s ? s.body : GEN[key];
    return '<div class="fx"><span>09/24/2026 07:52</span><span>' + (p ? "p. " + p + "/212" : "Cover") + "</span></div>" + body;
  }
  var sheets = heapOrder.slice().reverse().map(function (key) {
    var w = document.createElement("div");
    w.className = "sheet";
    w.innerHTML = sheetHTML(key);
    stageInner.appendChild(w);
    return w;
  }).reverse(); // sheets[0] = top of heap (cover)

  var CHIPS = [
    ["IDC, grade 2", "p. 1"], ["ER 95% PR 60% HER2 1+", "p. 1"], ["pT2 pN1a, IIB", "p. 2"],
    ["Lytic L2, R iliac, T9", "p. 4"], ["CA 27-29: 31, 62, 74", "p. 6"], ["Anastrozole since 06/2024", "p. 38"],
    ["“hold AI if CA 27-29 rises”", "p. 212"]
  ];
  var chips = CHIPS.map(function (c, i) {
    var el = document.createElement("div");
    el.className = "chip" + (i === 6 ? " amber" : "");
    el.innerHTML = "<span>" + c[0] + '</span><span class="pg">' + c[1] + "</span>";
    stageInner.appendChild(el);
    return el;
  });
  var mini = document.createElement("div");
  mini.className = "brief brief-mini";
  mini.innerHTML = briefTop("New patient history. Draft for review") + linesHTML(false) + footHTML();
  stageInner.appendChild(mini);
  var miniLines = mini.querySelectorAll(".b-line");
  var threadSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  threadSvg.setAttribute("class", "hero-threads"); threadSvg.setAttribute("aria-hidden", "true");
  stageInner.appendChild(threadSvg);

  var SCATTER = [[-.04, -.03, -4], [.2, .13, 9], [-.22, .17, -12], [.27, -.19, 14], [-.28, -.2, -16], [.06, .24, 5],
    [.31, .05, -7], [-.12, -.25, 11], [.13, -.09, -2], [-.31, .05, 7], [.22, .27, -13], [.01, .03, 3]];
  var steps = document.querySelectorAll(".step");
  var STEP_T = [0, 1.2, 2.2, 3.0];
  var heroTL = null, heroST = null, stepIdx = 0;

  var heroLabels = null, heroDesk = false, heroPlay = null;
  function deskActiveStep() {
    var line = window.innerHeight * .6, k = 0;
    steps.forEach(function (s, j) { if (s.getBoundingClientRect().top < line) k = j; });
    return k;
  }
  function deskUpdate() {
    if (!heroDesk || !heroTL) return;
    var k = deskActiveStep();
    if (k === stepIdx) return;
    setStep(k);
    var target = heroLabels[k], d = Math.abs(heroTL.time() - target);
    if (heroPlay) heroPlay.kill();
    heroPlay = heroTL.tweenTo(target, { duration: Math.min(1.2, Math.max(.6, d * .4)), ease: "power2.out" });
  }
  function setStep(i) {
    if (i === stepIdx) return;
    stepIdx = i;
    steps.forEach(function (s, j) { s.classList.toggle("is-on", j === i); });
  }

  var stepsEl = document.querySelector(".steps"), noteEl = document.querySelector(".stage-note");
  var stepsHome = stepsEl.parentNode, noteHome = noteEl.parentNode;
  function placeCaptions() {
    var st = document.getElementById("stage");
    if (isPhone() && !RM) { if (stepsEl.parentNode !== st) { st.appendChild(stepsEl); st.appendChild(noteEl); } }
    else {
      if (stepsEl.parentNode !== stepsHome) stepsHome.appendChild(stepsEl);
      if (!isPhone() && !RM) { if (noteEl.parentNode !== st) st.appendChild(noteEl); }
      else if (noteEl.parentNode !== noteHome) noteHome.appendChild(noteEl);
    }
  }
  function buildHero() {
    placeCaptions();
    if (heroST) { heroST.kill(); heroST = null; }
    if (heroPlay) { heroPlay.kill(); heroPlay = null; }
    if (heroTL) { heroTL.kill(); heroTL = null; }
    var W = stageInner.offsetWidth, H = stageInner.offsetHeight;
    var phone = isPhone();
    var s = Math.min(1, (H * (phone ? .8 : .6)) / 440, (W * (phone ? .56 : .5)) / 340);
    var bh = mini.offsetHeight || 560;
    var bs = phone ? Math.min(1, (H * .97) / bh, (W * .94) / 404) : Math.min((H * .94) / bh, (W * .66) / 460);
    var stackX = -W * (phone ? .25 : .24);
    var chipX = phone ? -W * .2 : W * .0;
    var gap = Math.min(H * .095, 62);

    sheets.forEach(function (el, i) {
      var p = SCATTER[i];
      gsap.set(el, { x: p[0] * W, y: p[1] * H, rotation: p[2], scale: s, zIndex: 20 - i, opacity: 1 });
    });
    chips.forEach(function (c, i) { gsap.set(c, { x: stackX, y: 0, yPercent: -50, scale: .6, opacity: 0, zIndex: 40 }); });
    gsap.set(mini, { x: phone ? 0 : W / 2 - 230 * bs - 2, y: 40, yPercent: -50, scale: bs * .94, opacity: 0, zIndex: 60 });
    gsap.set(miniLines, { opacity: 0 });

    var tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });
    tl.to({}, { duration: .3 }, 0);
    sheets.forEach(function (el, i) {
      tl.to(el, { x: stackX + (i % 3 - 1) * 2, y: -i * 1.4, rotation: (i % 2 ? 1.2 : -1.4) * (i % 3 ? 1 : .4), scale: s * .86, duration: .9 }, .3 + i * .012);
    });
    chips.forEach(function (c, i) {
      tl.to(c, { x: chipX, y: (i - 3) * gap, scale: 1, opacity: 1, duration: .55, ease: "power3.out" }, 1.25 + i * .08);
    });
    tl.to(chips.slice(0, 6), { opacity: .38, duration: .4 }, 2.3);
    tl.to(chips[6], { x: chipX + W * .04, scale: 1.1, duration: .5, ease: "power3.out" }, 2.3);
    tl.to(sheets, { x: phone ? stackX - W * .12 : -W * .4, scale: s * (phone ? .62 : .55), opacity: phone ? .18 : .6, duration: .8 }, 3.0);
    chips.forEach(function (c, i) {
      tl.to(c, { x: phone ? -60 : W * .02, y: (i - 3) * gap * .7, scale: .7, opacity: 0, duration: .5, ease: "power2.in" }, 3.0 + i * .03);
    });
    tl.to(mini, { y: 0, scale: bs, opacity: 1, duration: .75, ease: "power3.out" }, 3.15);
    tl.to(miniLines, { opacity: 1, duration: .25, stagger: .06 }, 3.35);
    threadSvg.innerHTML = "";
    if (!phone) {
      tl.progress(1);
      var R = stageInner.getBoundingClientRect(), P = sheets[0].getBoundingClientRect();
      var n = 0, NS = "http://www.w3.org/2000/svg";
      miniLines.forEach(function (ln, i) {
        if (LINES[i].req) return;
        var r = ln.getBoundingClientRect();
        var x1 = r.left - R.left - 4, y1 = r.top + r.height / 2 - R.top;
        var x2 = P.right - R.left - 14, y2 = P.top - R.top + P.height * (.2 + n * .1);
        var dx = (x1 - x2) * .55;
        var path = document.createElementNS(NS, "path");
        path.setAttribute("d", "M" + x1 + "," + y1 + " C" + (x1 - dx) + "," + y1 + " " + (x2 + dx) + "," + y2 + " " + x2 + "," + y2);
        if (LINES[i].amber) path.setAttribute("class", "amber");
        var dot = document.createElementNS(NS, "circle");
        dot.setAttribute("cx", x2); dot.setAttribute("cy", y2); dot.setAttribute("r", 3.2);
        if (LINES[i].amber) dot.setAttribute("class", "amber");
        threadSvg.appendChild(path); threadSvg.appendChild(dot);
        n++;
      });
      tl.progress(0);
      var paths = threadSvg.querySelectorAll("path"), dots = threadSvg.querySelectorAll("circle");
      paths.forEach(function (p) { var L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); p._L = L; });
      gsap.set(dots, { opacity: 0 });
      paths.forEach(function (p, i) { tl.to(p, { strokeDashoffset: 0, duration: .45, ease: "power2.out" }, 3.85 + i * .05); });
      tl.to(dots, { opacity: 1, duration: .2, stagger: .05 }, 4.15);
    }
    tl.to({}, { duration: .35 }, ">");
    heroTL = tl;
    var total = tl.duration();

    if (RM) { tl.progress(1); setStep(3); return; }
    if (!phone) {
      heroLabels = [0, 2.3, 2.85, total];
      heroDesk = true; heroPlay = null;
      var a0 = deskActiveStep();
      stepIdx = -1; setStep(a0); tl.time(heroLabels[a0]);
      return;
    }
    heroDesk = false;
    heroST = ScrollTrigger.create({
      trigger: phone ? "#stage" : ".hero", pin: phone ? "#stage" : ".hero-pin", start: "top top", end: phone ? "+=160%" : "+=260%",
      scrub: .6, animation: tl,
      onUpdate: function (self) {
        var t = self.progress * total, i = 0;
        for (var k = 0; k < STEP_T.length; k++) if (t >= STEP_T[k] - .02) i = k;
        setStep(i);
      }
    });
  }

  /* ---------------- sources ---------------- */
  var briefLg = document.getElementById("briefLg");
  var trace = document.getElementById("trace");
  var panel = document.getElementById("sourcePanel");
  var panelHome = panel.nextSibling;
  var sheetEl = document.getElementById("sourceSheet");
  var titleEl = document.getElementById("sourceTitle");
  var pageEl = document.getElementById("sourcePage");
  var thread = document.getElementById("thread");
  var tPath = document.getElementById("threadPath"), tA = document.getElementById("threadA"), tB = document.getElementById("threadB");
  var styleMode = "lines", active = 0, moved = false;

  function renderBrief() {
    briefLg.innerHTML = briefTop("New patient history. Draft for Dr. review") + (styleMode === "lines" ? linesHTML(true) : proseHTML()) + footHTML();
  }
  function showSource(i, fromUser) {
    active = i;
    var l = LINES[i], s = SRC[l.src];
    titleEl.textContent = s.title;
    if (s.missing) {
      pageEl.textContent = "Searched all 212 pages";
      sheetEl.innerHTML = '<h4>Not found in the records</h4><p class="org">No germline or genetic testing result appears anywhere in the packet.</p>' +
        '<p class="row">Your coordinator sees this as a request to send: <b>germline testing results, Harbor Medical Oncology.</b></p><div class="bars"><i></i><i></i><i></i></div>';
    } else {
      pageEl.textContent = "p. " + s.page + " of 212, " + s.from;
      sheetEl.innerHTML = '<div class="fx"><span>Faxed 09/24/2026 07:52</span><span>p. ' + s.page + "/212</span></div>" + s.body;
    }
    briefLg.querySelectorAll(".b-line, .prose .tag").forEach(function (el) {
      el.classList.toggle("is-active", +el.getAttribute("data-i") === i);
    });
    thread.classList.toggle("amber", !!(l.amber || l.req));
    if (isPhone()) {
      if (fromUser) {
        var anchor = styleMode === "lines" ? briefLg.querySelector('.b-line[data-i="' + i + '"]') : briefLg.querySelector('.prose .tag[data-i="' + i + '"]').closest("p");
        anchor.after(panel); moved = true;
      }
    } else {
      if (moved) { trace.insertBefore(panel, panelHome); moved = false; }
      drawThread(true);
    }
    if (!RM && fromUser) gsap.fromTo(sheetEl, { opacity: .35, y: 8 }, { opacity: 1, y: 0, duration: .32, ease: "power2.out" });
    var imgs = sheetEl.querySelectorAll("img");
    imgs.forEach(function (im) { if (!im.complete) im.addEventListener("load", function () { drawThread(false); }, { once: true }); });
  }
  function drawThread(animate) {
    if (isPhone()) return;
    var l = LINES[active];
    var from = styleMode === "lines" ? briefLg.querySelector('.b-line[data-i="' + active + '"] .tag') : briefLg.querySelector('.prose .tag[data-i="' + active + '"]');
    var to = sheetEl.querySelector(".mark") || sheetEl.querySelector("h4");
    if (!from || !to) return;
    var r = thread.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    var x1 = a.right - r.left + 6, y1 = a.top + a.height / 2 - r.top;
    if (styleMode !== "lines") x1 = briefLg.getBoundingClientRect().right - r.left + 6;
    var x2 = b.left - r.left - 8, y2 = b.top + Math.min(b.height / 2, 22) - r.top;
    var dx = Math.max(40, (x2 - x1) * .5);
    tPath.setAttribute("d", "M" + x1 + "," + y1 + " C" + (x1 + dx) + "," + y1 + " " + (x2 - dx) + "," + y2 + " " + x2 + "," + y2);
    tA.setAttribute("cx", x1); tA.setAttribute("cy", y1); tB.setAttribute("cx", x2); tB.setAttribute("cy", y2);
    if (animate && !RM) {
      var len = tPath.getTotalLength();
      tPath.style.transition = "none"; tPath.style.strokeDasharray = len; tPath.style.strokeDashoffset = len;
      tPath.getBoundingClientRect();
      tPath.style.transition = "stroke-dashoffset .45s cubic-bezier(.23,1,.32,1)"; tPath.style.strokeDashoffset = 0;
    } else { tPath.style.transition = "none"; tPath.style.strokeDasharray = "none"; tPath.style.strokeDashoffset = 0; }
  }
  briefLg.addEventListener("click", function (e) {
    var el = e.target.closest("[data-i]");
    if (el) showSource(+el.getAttribute("data-i"), true);
  });
  briefLg.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("b-line")) { e.preventDefault(); showSource(+e.target.getAttribute("data-i"), true); }
  });
  document.querySelectorAll(".seg").forEach(function (b) {
    b.addEventListener("click", function () {
      styleMode = b.getAttribute("data-style");
      document.querySelectorAll(".seg").forEach(function (o) { var on = o === b; o.classList.toggle("is-on", on); o.setAttribute("aria-pressed", on); });
      if (moved) { trace.insertBefore(panel, panelHome); moved = false; }
      renderBrief(); showSource(active, false);
      if (!RM) gsap.fromTo(briefLg.children, { opacity: .3 }, { opacity: 1, duration: .3, stagger: .03 });
    });
  });
  var rafT = 0;
  window.addEventListener("scroll", function () {
    if (rafT) return;
    rafT = requestAnimationFrame(function () { rafT = 0; drawThread(false); });
  }, { passive: true });
  document.querySelectorAll(".js-goto").forEach(function (b) {
    b.addEventListener("click", function () {
      var key = b.getAttribute("data-src");
      var idx = LINES.findIndex(function (l) { return l.src === key; });
      if (lenis) scrollToTarget(document.getElementById("sources")); else document.getElementById("sources").scrollIntoView({ behavior: RM ? "auto" : "smooth" });
      showSource(idx, true);
    });
  });

  /* ---------------- review queue ---------------- */
  var left = 3, countEl = document.getElementById("queueCount");
  function finish(snip, msg) {
    snip.classList.add("is-done");
    snip.querySelector(".snip-meta").textContent = msg;
    var fx = snip.querySelector(".snip-fix"); if (fx) fx.remove();
    left -= 1;
    countEl.innerHTML = left ? "<strong>" + left + "</strong> waiting for review" : "<strong>0</strong> waiting for review";
    if (!left) document.getElementById("queueDone").hidden = false;
    if (!RM) gsap.fromTo(snip, { scale: .985 }, { scale: 1, duration: .3, ease: "power2.out" });
  }
  document.querySelectorAll(".snip").forEach(function (snip) {
    snip.querySelector(".js-confirm").addEventListener("click", function () { finish(snip, "Confirmed by your nurse. Added to the brief."); });
    snip.querySelector(".js-fix").addEventListener("click", function () {
      var read = snip.querySelector(".snip-read q").textContent;
      var acts = snip.querySelector(".snip-acts");
      var fx = document.createElement("div"); fx.className = "snip-fix";
      fx.innerHTML = '<input type="text" aria-label="Corrected reading"><button type="button" class="btn btn-ok">Save correction</button>';
      fx.querySelector("input").value = read;
      acts.style.display = "none"; acts.after(fx);
      fx.querySelector("input").focus();
      fx.querySelector("button").addEventListener("click", function () {
        var v = fx.querySelector("input").value.trim() || read;
        snip.querySelector(".snip-read q").textContent = v;
        finish(snip, "Corrected by your nurse. Added to the brief.");
      });
    });
  });
  document.querySelectorAll(".js-request").forEach(function (b) {
    b.addEventListener("click", function () {
      var on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on);
      b.textContent = on ? "Added to records request" : "Add to records request";
    });
  });

  /* ---------------- room ---------------- */
  var holderPage = document.getElementById("holderPage");
  holderPage.innerHTML = '<div class="hp-name">Maria Delgado, 58</div>' + LINES.slice(0, 7).map(function (l) {
    return '<div class="hp-line"><span>' + l.k + "</span><i>" + (l.tag ? "p. 212" : "p. " + SRC[l.src].page) + "</i></div>";
  }).join("");
  var roomST = null, roomDesk = null, roomOn = false;
  var roomCopy = document.querySelector(".room-copy");
  function roomActive() { return roomCopy.getBoundingClientRect().top < window.innerHeight * .6; }
  function roomUpdate() {
    if (!roomDesk) return;
    var on = roomActive();
    if (on === roomOn) return;
    roomOn = on;
    if (on) roomDesk.timeScale(1).play(); else roomDesk.timeScale(1.6).reverse();
  }
  function buildRoom() {
    if (roomST) { roomST.kill(); roomST = null; }
    if (roomDesk) { roomDesk.kill(); roomDesk = null; }
    gsap.set(holderPage, { clearProps: "transform,opacity" });
    if (RM) return;
    var tl = gsap.timeline({ paused: true });
    var ph = isPhone();
    if (!ph) {
      roomDesk = gsap.timeline({ paused: true });
      roomDesk.fromTo(holderPage, { y: -window.innerHeight * .7, rotation: -3, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 1, ease: "power3.out" });
      roomOn = roomActive(); roomDesk.progress(roomOn ? 1 : 0);
      return;
    }
    roomDesk = null;
    tl.fromTo(holderPage, ph ? { y: -120, rotation: -2, opacity: 1 } : { y: -window.innerHeight * .7, rotation: -3, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 1, ease: "power2.out" }, .15)
      .fromTo(".room-photo", { y: -30 }, { y: 30, duration: 1.4, ease: "none" }, 0);
    roomST = ScrollTrigger.create({ trigger: ".room", pin: ".room-pin", start: "top top", end: ph ? "+=45%" : "+=110%", scrub: .5, animation: tl });
  }

  /* ---------------- nav + boot ---------------- */
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () { nav.classList.toggle("is-scrolled", window.scrollY > 8); }, { passive: true });

  renderBrief();
  showSource(0, false);

  var lenis = null;
  function startLenis() {
    var coarse = window.matchMedia("(pointer: coarse)").matches;
    if (RM || coarse || isPhone() || typeof Lenis === "undefined" || lenis) return;
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { if (lenis) lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  function scrollToTarget(el) {
    if (lenis) lenis.scrollTo(el, { offset: -76, duration: 1.1 });
    else el.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || !lenis) return;
    var id = a.getAttribute("href").slice(1), el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    scrollToTarget(id === "top" ? document.body : el);
  });
  document.addEventListener("keydown", function (e) {
    if (!lenis || e.defaultPrevented || e.target.closest("input,textarea,select,[contenteditable]")) return;
    if (e.key === "Home") { e.preventDefault(); lenis.scrollTo(0, { duration: 1.1 }); }
    else if (e.key === "End") { e.preventDefault(); lenis.scrollTo(document.documentElement.scrollHeight - window.innerHeight, { duration: 1.1 }); }
  });
  var deskRaf = 0;
  window.addEventListener("scroll", function () {
    if (deskRaf) return;
    deskRaf = requestAnimationFrame(function () { deskRaf = 0; deskUpdate(); roomUpdate(); });
  }, { passive: true });
  window.BMD = { hero: function () { return heroTL ? +heroTL.time().toFixed(3) : null; }, labels: function () { return heroLabels; },
    step: function () { return stepIdx; }, room: function () { return roomDesk ? +roomDesk.progress().toFixed(3) : null; } };
  function boot() {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    buildHero();
    buildRoom();
    ScrollTrigger.refresh();
    startLenis();
    if (!RM && window.scrollY < 10) {
      // one orchestrated load moment: the packet lands on the desk
      var items = sheets.slice().reverse();
      gsap.from(stageInner, { opacity: 0, duration: .3 });
      items.forEach(function (el, i) {
        gsap.fromTo(el, { marginTop: -380, opacity: 0 }, { marginTop: -220, opacity: 1, duration: .7, ease: "power3.out", delay: .1 + i * .045 });
      });
    }
    drawThread(false);
  }
  var rT, lastW = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastW) return; // iOS toolbar show/hide changes height only: keep pinned scenes still
    lastW = window.innerWidth;
    clearTimeout(rT);
    rT = setTimeout(function () { if (lenis && isPhone()) { lenis.destroy(); lenis = null; } buildHero(); buildRoom(); ScrollTrigger.refresh(); showSource(active, false); }, 180);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot); else window.addEventListener("load", boot);
})();
