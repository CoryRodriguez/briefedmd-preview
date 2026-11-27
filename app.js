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
    path1: { title: "Surgical pathology report", page: 1, from: "Coastal Pathology Associates", date: "04/16/2019",
      body: '<h4>Surgical Pathology Report</h4><p class="org">Coastal Pathology Associates. Accession S19-01882. Collected 04/12/2019</p>' +
        '<p class="row">Patient: DELGADO, MARIA. DOB 04/11/1968</p>' +
        '<p class="row"><span class="mark" data-m="cbx">Clinical history: left breast mass; core biopsy 03/21/2019 showed invasive ductal carcinoma</span></p>' +
        '<p class="row"><span class="mark" data-m="spec">Specimen: left breast, lumpectomy with sentinel nodes</span></p>' +
        '<p class="row"><span class="mark" data-m="dx">Diagnosis: <b>invasive ductal carcinoma, Nottingham grade 2</b> (3+2+2)</span></p>' +
        '<p class="row"><span class="mark" data-m="size">Tumor size: 2.6 cm</span></p>' +
        '<p class="row"><span class="mark" data-m="rec">Receptors: <b>ER 95%, PR 60%, HER2 1+ (IHC)</b></span></p>' +
        '<div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i></div>' },
    path2: { title: "Surgical pathology report, continued", page: 2, from: "Coastal Pathology Associates", date: "04/16/2019",
      body: '<h4>Surgical Pathology Report (cont.)</h4><p class="org">Coastal Pathology Associates. Accession S19-01882. Collected 04/12/2019</p>' +
        '<p class="row"><span class="mark" data-m="nodes">Lymph nodes: 2 of 3 sentinel nodes positive</span></p>' +
        '<p class="row"><span class="mark" data-m="margins">Margins: negative, closest 4 mm</span></p>' +
        '<p class="row"><span class="mark" data-m="stage">Pathologic stage: <b>pT2 pN1a, AJCC stage IIB</b></span></p>' +
        '<div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' },
    pet: { title: "PET/CT report", page: 4, from: "Bayview Imaging Center", date: "09/15/2026",
      body: '<h4>PET/CT, Skull Base to Mid-Thigh</h4><p class="org">Bayview Imaging Center</p>' +
        '<p class="row"><span class="mark" data-m="ind">Indication: rising tumor markers</span></p>' +
        '<p class="row"><span class="mark" data-m="pet">Impression: <b>new lytic lesions at L2, right iliac bone and T9</b>, FDG-avid</span></p>' +
        '<p class="row"><span class="mark" data-m="novisc">No visceral lesions identified.</span></p>' +
        '<div class="bars"><i></i><i></i><i></i><i></i><i></i></div>' },
    labs: { title: "Laboratory results", page: 6, from: "Harbor Medical Oncology", date: "09/22/2026",
      body: '<h4>Laboratory Results</h4><p class="org">Harbor Medical Oncology, outside lab</p>' +
        '<div class="mark" data-m="ca"><table><tr><td>02/11/2026</td><td>CA 27-29</td><td><b>31</b> U/mL</td></tr>' +
        '<tr><td>06/03/2026</td><td>CA 27-29</td><td><b>62</b> U/mL</td></tr>' +
        '<tr><td>09/22/2026</td><td>CA 27-29</td><td><b>74</b> U/mL</td></tr></table></div>' +
        '<div class="bars"><i></i><i></i><i></i><i></i></div>' },
    therapy: { title: "Outside oncology progress note", page: 38, from: "Harbor Medical Oncology", date: "03/10/2026",
      body: '<h4>Medical Oncology Progress Note</h4><p class="org">Harbor Medical Oncology</p>' +
        '<p class="row">Seen for follow-up. Tolerating therapy.</p>' +
        '<p class="row"><span class="mark" data-m="tx">Current: <b>anastrozole 1 mg PO daily, started 06/2024</b></span></p>' +
        '<p class="row">ECOG 1.</p><div class="bars"><i></i><i></i><i></i><i></i><i></i></div>' },
    hand: { title: "Handwritten nursing note", page: 212, from: "Harbor Medical Oncology", amber: true, date: "09/17/2026",
      body: '<h4>Nursing Note</h4><p class="org">Harbor Medical Oncology. Phone call 09/17/2026</p>' +
        '<div class="mark amber" data-m="hand"><img class="hand" src="assets/hand_ai.png" alt="Handwritten: hold AI if CA 27-29 rises" width="560" height="104"></div>' +
        '<img class="hand" src="assets/hand_sig.png" alt="" width="380" height="88" style="width:46%">' +
        '<div class="bars"><i></i><i></i><i></i></div>' },
    addendum: { title: "Pathology addendum", page: 3, from: "Coastal Pathology Associates", amber: true, date: "04/18/2019",
      body: '<h4>Surgical Pathology Addendum</h4><p class="org">Coastal Pathology Associates. Accession S19-01882</p>' +
        '<p class="row"><span class="mark amber" data-m="ki67"><span class="faint">Ki-67 proliferation index: 18%</span></span></p>' +
        '<div class="bars"><i></i><i></i><i></i><i></i></div>' },
    hip: { title: "Handwritten triage note", page: 198, from: "Harbor Medical Oncology", amber: true, date: "09/08/2026",
      body: '<h4>Triage Note</h4><p class="org">Harbor Medical Oncology. Phone triage 09/08/2026</p>' +
        '<div class="mark amber" data-m="hip"><img class="hand" src="assets/hand_hip.png" alt="Handwritten: pt reports L hip pain since Aug" width="640" height="104"></div>' +
        '<div class="bars"><i></i><i></i><i></i></div>' },
    missing: { title: "Not found in the records", page: null, missing: true }
  };

  var LINES = [
    { k: "Diagnosis", v: "Invasive ductal carcinoma, left breast, Nottingham grade 2", src: "path1", m: "dx" },
    { k: "Receptors", v: "ER 95% / PR 60% / HER2 1+", src: "path1", m: "rec" },
    { k: "Stage at diagnosis", v: "pT2 pN1a, stage IIB", src: "path2", m: "stage" },
    { k: "Imaging", v: "PET/CT: lytic lesions at L2, right iliac, T9", src: "pet", m: "pet" },
    { k: "CA 27-29", v: "Rising: 31, then 62, then 74", src: "labs", m: "ca" },
    { k: "Current therapy", v: "Anastrozole 1 mg daily since 06/2024", src: "therapy", m: "tx" },
    { k: "Nursing note", v: "“hold AI if CA 27-29 rises”", src: "hand", m: "hand", amber: true, tag: "p. 212, nurse" },
    { k: "Germline testing", v: "Not found in the records", src: "missing", req: true, tag: "Request", what: "germline testing results" }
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
  /* Oncology note view: same sourced facts in a new-patient consult structure. REFS = LINES + note references. */
  var REFS = LINES.slice();
  function noteHTML() {
    REFS = LINES.slice();
    var NF = "Not found in the records";
    function row(k, v, src, m, o) {
      o = o || {};
      var ref = { k: k, v: v, src: src, m: m, amber: !!o.amber, req: src === "missing", tag: o.tag || (src === "missing" ? "Request" : null), what: o.what };
      var i = REFS.length; REFS.push(ref);
      return '<div class="b-line n-row' + (src === "missing" ? " n-miss" : "") + '" data-i="' + i + '" role="button" tabindex="0"><span class="b-k">' + k +
        '</span><span class="b-v">' + v + "</span>" + tagFor(ref, i) + "</div>";
    }
    function sec(h, rows) { return '<section class="n-sec"><h3 class="n-h">' + h + "</h3>" + rows + "</section>"; }
    function doc(h) { return '<section class="n-sec"><h3 class="n-h">' + h + '</h3><p class="n-doc">Written by the oncologist at the visit</p></section>'; }
    return '<div class="note">' +
      sec("Reason for referral",
        row("Tumor markers", "CA 27-29 rising: 31, then 62, then 74", "labs", "ca") +
        row("Imaging", "PET/CT ordered for rising tumor markers", "pet", "ind")) +
      sec("Oncologic history",
        row("03/21/2019", "Core biopsy: left breast invasive ductal carcinoma", "path1", "cbx") +
        row("04/12/2019", "Lumpectomy with sentinel node biopsy; 2 of 3 sentinel nodes positive", "path2", "nodes") +
        row("06/2024", "Anastrozole 1 mg daily started", "therapy", "tx") +
        row("02/11/2026", "CA 27-29 31 U/mL", "labs", "ca") +
        row("06/03/2026", "CA 27-29 62 U/mL", "labs", "ca") +
        row("09/15/2026", "PET/CT: new lytic lesions at L2, right iliac bone and T9", "pet", "pet") +
        row("09/17/2026", "Nursing phone note: \u201chold AI if CA 27-29 rises\u201d", "hand", "hand", { amber: true, tag: "p. 212, nurse" }) +
        row("09/22/2026", "CA 27-29 74 U/mL", "labs", "ca")) +
      sec("Pathology and biomarkers",
        row("Histology", "Invasive ductal carcinoma, Nottingham grade 2 (3+2+2)", "path1", "dx") +
        row("Tumor size", "2.6 cm", "path1", "size") +
        row("Receptors at diagnosis", "ER 95% / PR 60% / HER2 1+ (IHC)", "path1", "rec") +
        row("Ki-67", "18%, faint fax, nurse checking", "addendum", "ki67", { amber: true, tag: "p. 3, nurse" }) +
        row("Margins", "Negative, closest 4 mm", "path2", "margins") +
        row("Biopsy of new lesions", NF, "missing", null, { what: "a biopsy of the new bone lesions" })) +
      sec("Staging",
        row("At diagnosis", "pT2 pN1a, AJCC stage IIB", "path2", "stage") +
        row("Current imaging, 09/15/2026", "New lytic lesions at L2, right iliac bone and T9; no visceral lesions identified", "pet", "pet")) +
      sec("Treatment history",
        row("Surgery, 04/12/2019", "Left breast lumpectomy with sentinel nodes", "path1", "spec") +
        row("Chemotherapy", NF, "missing", null, { what: "chemotherapy records" }) +
        row("Radiation", NF, "missing", null, { what: "radiation records" }) +
        row("Endocrine", "Anastrozole 1 mg PO daily, started 06/2024", "therapy", "tx")) +
      sec("Imaging",
        row("PET/CT, 09/15/2026", "New FDG-avid lytic lesions at L2, right iliac bone and T9", "pet", "pet") +
        row("Viscera", "No visceral lesions identified", "pet", "novisc")) +
      sec("Labs and tumor markers",
        row("CA 27-29", "31 (02/11/2026), 62 (06/03/2026), 74 (09/22/2026) U/mL, rising", "labs", "ca")) +
      sec("Medications and allergies",
        row("Current medication", "Anastrozole 1 mg PO daily", "therapy", "tx") +
        row("Allergies", NF, "missing", null, { what: "an allergy list" })) +
      sec("Family and genetic history",
        row("Germline testing", NF, "missing", null, { what: "germline testing results" }) +
        row("Family history", NF, "missing", null, { what: "a family history" })) +
      sec("Nursing notes needing review",
        row("Phone note, 09/17/2026", "\u201chold AI if CA 27-29 rises\u201d, read with 62% confidence", "hand", "hand", { amber: true, tag: "p. 212, nurse" }) +
        row("Triage note, 09/08/2026", "\u201cpt reports L hip pain since Aug\u201d, read with 58% confidence", "hip", "hip", { amber: true, tag: "p. 198, nurse" })) +
      doc("Physical exam") + doc("Performance status (ECOG)") + doc("Assessment and plan") +
      "</div>";
  }
  function sampleHTML() {
    REFS = LINES.slice();
    function row(k, v, src, m, sec) {
      var ref = { k: k, v: v, src: src, m: m, sec: sec };
      var i = REFS.length; REFS.push(ref);
      return '<div class="b-line n-row" data-i="' + i + '" data-sec="' + sec + '" role="button" tabindex="0"><span class="b-k">' + k +
        '</span><span class="b-v">' + v + "</span>" + tagFor(ref, i) + "</div>";
    }
    function sec(n, h, rows) { return '<section class="n-sec" data-sec="' + n + '"><h3 class="n-h">' + h + "</h3>" + rows + "</section>"; }
    return '<div class="note">' +
      sec(0, "Reason for referral",
        row("Tumor markers", "CA 27-29 rising: 31, then 62, then 74", "labs", "ca", 0) +
        row("Imaging", "PET/CT ordered for rising tumor markers", "pet", "ind", 0)) +
      sec(1, "Oncologic history",
        row("03/21/2019", "Core biopsy: left breast invasive ductal carcinoma", "path1", "cbx", 1) +
        row("04/12/2019", "Lumpectomy with sentinel node biopsy; 2 of 3 sentinel nodes positive", "path2", "nodes", 1) +
        row("09/22/2026", "CA 27-29 74 U/mL", "labs", "ca", 1)) +
      sec(2, "Pathology and biomarkers",
        row("Histology", "Invasive ductal carcinoma, Nottingham grade 2 (3+2+2)", "path1", "dx", 2) +
        row("Tumor size", "2.6 cm", "path1", "size", 2) +
        row("Receptors at diagnosis", "ER 95% / PR 60% / HER2 1+ (IHC)", "path1", "rec", 2)) +
      sec(3, "Staging",
        row("At diagnosis", "pT2 pN1a, AJCC stage IIB", "path2", "stage", 3) +
        row("Current imaging", "New lytic lesions at L2, right iliac bone and T9", "pet", "pet", 3)) +
      '<section class="n-sec"><h3 class="n-h">Assessment and plan</h3><p class="n-doc">Written by the oncologist at the visit</p></section>' +
      "</div>";
  }
  function footHTML() {
    return '<div class="b-foot"><span>Written from 212 pages. 418 findings, 3 checked by nurse.</span></div>' +
      '<div class="b-foot"><span>Reviewed and signed</span><span class="b-sign"></span></div>';
  }

  /* ---------------- hero stage ---------------- */
  var HAS_HERO = !!document.getElementById("stageInner");
  var stageInner = document.getElementById("stageInner") || document.createElement("div");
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
  var genDate = { g1: "03/14/2019", g2: "08/27/2026", g3: "11/19/2024", g4: "09/02/2026", g5: "03/28/2019" };
  function sheetHTML(key) {
    var s = SRC[key];
    var p = s ? s.page : pageNo[key];
    var body = s ? s.body : GEN[key];
    var dt = key === "cover" ? "Sent 09/24/2026 07:52" : "Dated " + (s ? s.date : genDate[key]);   // only the cover carries the fax transmission time
    return '<div class="fx"><span>' + dt + '</span><span>' + (p ? "p. " + p + "/212" : "Cover") + "</span></div>" + body;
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
  var GEO = { steps: [], roomTop: 1e9, rows: [], secTop: 0, secBottom: 0 };
  function layoutCache() {
    var y = window.scrollY;
    GEO.steps = Array.prototype.map.call(steps, function (s) { return s.getBoundingClientRect().top + y; });
    var rc = document.querySelector(".room-copy");
    GEO.roomTop = rc ? rc.getBoundingClientRect().top + y : 1e9;
    var sec = document.getElementById("sources");
    if (sec) { var r = sec.getBoundingClientRect(); GEO.secTop = r.top + y; GEO.secBottom = r.bottom + y; }
    var bl = document.getElementById("briefLg");
    GEO.rows = bl ? Array.prototype.map.call(bl.querySelectorAll(".b-line[data-i]"), function (el) {
      return { i: +el.getAttribute("data-i"), top: el.getBoundingClientRect().top + y }; }) : [];
  }
  function deskActiveStep() {
    var line = window.scrollY + window.innerHeight * .6, k = 0;
    GEO.steps.forEach(function (t, j) { if (t < line) k = j; });
    return k;
  }
  function deskUpdate() {
    if (!heroDesk || !heroTL) return;
    var k = deskActiveStep();
    if (k === stepIdx) return;
    setStep(k);
    var target = heroLabels[k], d = Math.abs(heroTL.time() - target);
    if (heroPlay) heroPlay.kill();
    var big = d >= 1, now = heroTL.time();
    if (k === 3 && now < 3.8) {
      heroPlay = gsap.timeline();
      heroPlay.add(heroTL.tweenTo(3.8, { duration: Math.min(.9, Math.max(.6, (3.8 - now) * .55)), ease: "power2.inOut" }));
      heroPlay.add(heroTL.tweenTo(Math.min(4.66, target), { duration: 1.2, ease: "none" }));   // threads on their own clock: ~0.5 s each, ~70 ms apart
      heroPlay.add(heroTL.tweenTo(target, { duration: .05, ease: "none" }));                  // the remaining hold has nothing visible
    } else {
      heroPlay = heroTL.tweenTo(target, { duration: big ? Math.min(1.4, Math.max(.6, d * .55)) : Math.min(1.2, Math.max(.6, d * .4)), ease: big ? "power2.inOut" : "power2.out" });
    }
  }
  function setStep(i) {
    if (i === stepIdx) return;
    stepIdx = i;
    steps.forEach(function (s, j) { s.classList.toggle("is-on", j === i); });
  }

  var stepsEl = document.querySelector(".steps"), noteEl = document.querySelector(".stage-note");
  var stepsHome = stepsEl ? stepsEl.parentNode : null, noteHome = noteEl ? noteEl.parentNode : null;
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
    if (!HAS_HERO) return;
    placeCaptions();
    if (heroST) { heroST.kill(); heroST = null; }
    if (heroPlay) { heroPlay.kill(); heroPlay = null; }
    if (heroTL) { heroTL.kill(); heroTL = null; }
    var W = stageInner.offsetWidth, H = stageInner.offsetHeight;
    var phone = isPhone();
    var s = phone ? Math.min(.62, (H * .62) / 440, (W * .5) / 340) : Math.min(1, (H * .6) / 440, (W * .5) / 340);
    var GUT = 18;                                         // phone gutter (16px) + 2px for the paper shadow edge
    var ROT = phone ? .6 : 1;                             // gentler tilt on phone so rotated sheets keep inside
    var rad = 10 * Math.PI / 180, halfBox = (340 * s * Math.cos(rad) + 440 * s * Math.sin(rad)) / 2;
    var maxOff = Math.max(0, W / 2 - GUT - halfBox);      // furthest a sheet centre may sit from the middle
    var bh = mini.offsetHeight || 560;
    var bs = phone ? Math.min(1, (H * .97) / bh, (W - 36) / mini.offsetWidth) : Math.min((H * .94) / bh, (W * .66) / 460);
    var stackX = phone ? 0 : -W * .24;                    // phone: the stack sits above the chips, centred
    var stackY = phone ? -H * .26 : 0;
    var chipX = phone ? 0 : W * .0;
    var gap = phone ? Math.min(H * .062, 46) : Math.min(H * .095, 62);
    var chipY0 = phone ? -H * .02 : 0;

    sheets.forEach(function (el, i) {
      var p = SCATTER[i];
      gsap.set(el, { x: phone ? (p[0] / .31) * maxOff : p[0] * W, y: p[1] * H, rotation: p[2] * ROT, scale: s, zIndex: 20 - i, opacity: 1 });
    });
    chips.forEach(function (c, i) { gsap.set(c, { x: stackX, y: stackY, xPercent: phone ? -50 : 0, yPercent: -50, scale: .6, opacity: 0, zIndex: 40 }); });
    gsap.set(mini, { x: phone ? 0 : W / 2 - 230 * bs - 2, y: 40, yPercent: -50, scale: bs * .94, opacity: 0, zIndex: 60 });
    gsap.set(miniLines, { opacity: 0 });

    var tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });
    tl.to({}, { duration: .3 }, 0);
    sheets.forEach(function (el, i) {
      tl.to(el, { x: stackX + (i % 3 - 1) * 2, y: stackY - i * 1.4, rotation: (i % 2 ? 1.2 : -1.4) * (i % 3 ? 1 : .4), scale: s * (phone ? .8 : .86), duration: .9 }, .3 + i * .012);
    });
    chips.forEach(function (c, i) {
      tl.to(c, { x: chipX, y: phone ? chipY0 + i * gap : (i - 3) * gap, scale: 1, opacity: 1, duration: .55, ease: "power3.out" }, 1.25 + i * .08);
    });
    tl.to(chips.slice(0, 6), { opacity: .38, duration: .4 }, 2.3);
    tl.to(chips[6], { x: phone ? chipX : chipX + W * .04, scale: phone ? 1.06 : 1.1, duration: .5, ease: "power3.out" }, 2.3);
    tl.to(sheets, Object.assign({ x: phone ? 0 : -W * .4, scale: s * (phone ? .62 : .55), opacity: phone ? .18 : .6, duration: .8 }, phone ? { y: -H * .05 } : {}), 3.0);
    chips.forEach(function (c, i) {
      tl.to(c, { x: phone ? 0 : W * .02, y: phone ? chipY0 + i * gap * .5 : (i - 3) * gap * .7, scale: .7, opacity: 0, duration: .5, ease: "power2.in" }, 3.0 + i * .03);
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
  var SAMPLE = !!document.getElementById("webPages");
  var styleMode = SAMPLE ? "sample" : "note", active = 0, moved = false, manualY = null;
  function firstRef() { var el = briefLg.querySelector("[data-i]"); return el ? +el.getAttribute("data-i") : 0; }

  function renderBrief() {
    REFS = LINES.slice();
    var body = styleMode === "lines" ? linesHTML(true) : styleMode === "note" ? noteHTML() : styleMode === "sample" ? sampleHTML() : proseHTML();
    var sub = styleMode === "note" ? "Medical oncology consultation, new patient. Draft for Dr. review" :
      styleMode === "sample" ? "Medical oncology consultation, new patient. Short sample" : "New patient history. Draft for Dr. review";
    briefLg.classList.toggle("is-note", styleMode === "note" || styleMode === "sample");
    briefLg.innerHTML = briefTop(sub) + body + footHTML();
  }
  function showSource(i, fromUser) {
    active = i;
    var l = REFS[i], s = SRC[l.src];
    titleEl.textContent = s.title;
    if (s.missing) {
      pageEl.textContent = "Searched all 212 pages";
      var what = l.what || "this item";
      titleEl.textContent = l.k;
      sheetEl.innerHTML = '<h4>Not found in the records</h4><p class="org">No record of ' + what + ' appears anywhere in the packet.</p>' +
        '<p class="row">Your coordinator sees this as a request to send: <b>' + what + ', Harbor Medical Oncology.</b></p><div class="bars"><i></i><i></i><i></i></div>';
    } else {
      pageEl.textContent = "p. " + s.page + " of 212, " + s.from;
      sheetEl.innerHTML = '<div class="fx"><span>Dated ' + s.date + '</span><span>p. ' + s.page + "/212</span></div>" + s.body;
      var hit = l.m && sheetEl.querySelector('.mark[data-m="' + l.m + '"]');
      if (hit) sheetEl.querySelectorAll(".mark").forEach(function (mk) { mk.classList.toggle("dim", mk !== hit); mk.classList.toggle("hit", mk === hit); });
      if (isPhone()) {
        titleEl.textContent = "From p. " + s.page + ", " + s.title;
        pageEl.textContent = s.from + ", dated " + s.date;
        sheetEl.classList.add("excerpt");
        var block = hit ? (hit.closest(".row") || hit) : null;
        if (block) {
          block.classList.add("ctx", "hit-row");
          var pv = block.previousElementSibling, nx = block.nextElementSibling;
          if (pv && pv.classList.contains("row")) pv.classList.add("ctx");
          if (nx && nx.classList.contains("row")) nx.classList.add("ctx");
        }
        var more = document.createElement("button");
        more.type = "button"; more.className = "full-btn"; more.textContent = "View full page";
        more.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var open = sheetEl.classList.toggle("excerpt");
          more.textContent = open ? "View full page" : "Show the excerpt";
        });
        sheetEl.appendChild(more);
      }
    }
    briefLg.querySelectorAll(".b-line, .prose .tag").forEach(function (el) {
      el.classList.toggle("is-active", +el.getAttribute("data-i") === i);
    });
    if (thread) thread.classList.toggle("amber", !!(l.amber || l.req));
    panel.classList.toggle("amber", !!(l.amber || l.req));
    if (isPhone()) {
      if (fromUser === true) {
        panel.classList.remove("is-open");
        var anchor = styleMode !== "prose" ? briefLg.querySelector('.b-line[data-i="' + i + '"]') : briefLg.querySelector('.prose .tag[data-i="' + i + '"]').closest("p");
        var before = anchor.getBoundingClientRect().top;
        panel.style.transition = "none";
        anchor.after(panel); moved = true;
        var after = anchor.getBoundingClientRect().top;       // keep the tapped line where the finger is
        if (Math.abs(after - before) > 1) window.scrollBy(0, after - before);
        void panel.offsetHeight;                 // tap only: commit the closed state, then open
        panel.style.transition = "";
        panel.classList.add("is-open");
      }
    } else {
      if (moved) { trace.insertBefore(panel, panelHome); moved = false; }
      drawThread(fromUser === "walk" ? "morph" : true);
    }
    if (!RM && fromUser) gsap.fromTo(sheetEl, { opacity: fromUser === "walk" ? .7 : .5 }, { opacity: 1, duration: fromUser === "walk" ? .2 : .25, ease: "power1.out", overwrite: true });
    var imgs = sheetEl.querySelectorAll("img");
    imgs.forEach(function (im) { if (!im.complete) im.addEventListener("load", function () { drawThread(false); }, { once: true }); });
  }
  var TG = null, TGlast = "", morphRaf = 0;
  function easeIO(t) { return 1 - Math.pow(1 - t, 3); }   // ease-out: start and end both leave on the first frame
  function threadScroll(force) {
    if (!TG || isPhone() || !thread) return;
    var y = window.scrollY, vh = window.innerHeight;
    if (GEO.secBottom < y || GEO.secTop > y + vh) { if (thread.style.visibility !== "hidden") { thread.style.visibility = "hidden"; TGlast = ""; } return; }
    if (thread.style.visibility) thread.style.visibility = "";
    var pt = panel.getBoundingClientRect().top;            // one read, before any write in this frame
    var x1 = TG.x1, yd = TG.rowDocY, x2 = TG.x2, mo = TG.markOff;
    if (TG.prev) {
      var k = Math.min(1, (performance.now() - TG.mt0) / 250), e = easeIO(k);
      x1 = TG.prev.x1 + (x1 - TG.prev.x1) * e; yd = TG.prev.rowDocY + (yd - TG.prev.rowDocY) * e;
      x2 = TG.prev.x2 + (x2 - TG.prev.x2) * e; mo = TG.prev.markOff + (mo - TG.prev.markOff) * e;
      if (k >= 1) TG.prev = null;
    }
    TG.cur = { x1: x1, rowDocY: yd, x2: x2, markOff: mo };
    var y1 = yd - y, y2 = pt + mo, dx = Math.max(40, (x2 - x1) * .5);
    var d = "M" + x1.toFixed(1) + "," + y1.toFixed(1) + " C" + (x1 + dx).toFixed(1) + "," + y1.toFixed(1) + " " + (x2 - dx).toFixed(1) + "," + y2.toFixed(1) + " " + x2.toFixed(1) + "," + y2.toFixed(1);
    if (d === TGlast && !force) return;
    TGlast = d;
    tPath.setAttribute("d", d);
    tA.setAttribute("cx", x1); tA.setAttribute("cy", y1); tB.setAttribute("cx", x2); tB.setAttribute("cy", y2);
    if (!TG.dashDone && performance.now() - TG.t > 520) { TG.dashDone = true; tPath.style.transition = "none"; tPath.style.strokeDasharray = "none"; }
  }
  function morphLoop() {
    morphRaf = 0;
    threadScroll(true);
    if (TG && TG.prev) morphRaf = requestAnimationFrame(morphLoop);
  }
  function drawThread(animate) {
    if (isPhone() || !thread) return;
    var l = REFS[active];
    var from = styleMode !== "prose" ? briefLg.querySelector('.b-line[data-i="' + active + '"] .tag') : briefLg.querySelector('.prose .tag[data-i="' + active + '"]');
    var to = (l && l.m && sheetEl.querySelector('.mark[data-m="' + l.m + '"]')) || sheetEl.querySelector(".mark") || sheetEl.querySelector("h4");
    if (!from || !to || !l) { thread.style.visibility = "hidden"; TG = null; TGlast = ""; return; }
    var a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), pr = panel.getBoundingClientRect(), y = window.scrollY;
    var x1 = a.right + 3;
    if (styleMode === "prose") x1 = briefLg.getBoundingClientRect().right + 3;
    var prev = (animate === "morph" && TG && !RM) ? (TG.cur || { x1: TG.x1, rowDocY: TG.rowDocY, x2: TG.x2, markOff: TG.markOff }) : null;
    TG = { x1: x1, rowDocY: a.top + a.height / 2 + y, x2: b.left - 3, markOff: b.top + Math.min(b.height / 2, 22) - pr.top,
      dashDone: !(animate === true && !RM), t: performance.now(), prev: prev, mt0: performance.now() };
    threadScroll(true);
    if (animate === true && !RM) {
      var len = tPath.getTotalLength();
      tPath.style.transition = "none"; tPath.style.strokeDasharray = len; tPath.style.strokeDashoffset = len;
      tPath.getBoundingClientRect();
      tPath.style.transition = "stroke-dashoffset .45s cubic-bezier(.23,1,.32,1)"; tPath.style.strokeDashoffset = 0;
    } else if (animate !== "morph") { tPath.style.transition = "none"; tPath.style.strokeDasharray = "none"; tPath.style.strokeDashoffset = 0; }
    if (prev && !morphRaf) morphRaf = requestAnimationFrame(morphLoop);
  }
  briefLg.addEventListener("pointerdown", function () { manualY = window.scrollY; });
  briefLg.addEventListener("click", function (e) {
    if (isPhone()) {
      var row = e.target.closest("[data-i]");
      if (row && +row.getAttribute("data-i") === active && panel.classList.contains("is-open") && moved) {
        var line = briefLg.querySelector('.b-line[data-i="' + active + '"]');
        if (line && line.nextElementSibling === panel) { panel.classList.remove("is-open"); line.classList.remove("is-active"); return; }
      }
    }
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
      renderBrief();
      active = firstRef(); manualY = null;
      showSource(active, false);
      layoutCache(); walkUpdate(true);
      if (!RM) gsap.fromTo(briefLg.children, { opacity: .3 }, { opacity: 1, duration: .3, stagger: .03 });
    });
  });
  /* ---- spider web (homepage, desktop): measured on layout change only; each scroll frame is arithmetic + class toggles on change ---- */
  var webPages = document.getElementById("webPages"), webSvg = document.getElementById("webThreads");
  var WEB_KEYS = ["labs", "pet", "path1", "path2"], webBuilt = false;
  var WG = { secs: [], threads: [], pages: {} }, webSecOn = [false, false, false, false], webFocus = -1, webFocusVis = null;
  var STAGGER = [0, 70, 120, 160];
  function buildWeb() {
    if (!SAMPLE || webBuilt) return;
    webBuilt = true;
    webPages.innerHTML = WEB_KEYS.map(function (key, n) {
      var s = SRC[key];
      return '<div class="wsheet" data-src="' + key + '" style="--tilt:' + [-.5, .45, -.35, .5][n] + 'deg">' +
        '<div class="fx"><span>Dated ' + s.date + '</span><span>p. ' + s.page + "/212</span></div>" + s.body + '<div class="veil"></div></div>';
    }).join("");
    var html = "", perSec = {};
    REFS.forEach(function (r, i) {
      if (i < LINES.length || r.sec === undefined) return;
      var k = perSec[r.sec] = (perSec[r.sec] === undefined ? 0 : perSec[r.sec] + 1);
      html += '<g class="web-g" data-i="' + i + '" data-sec="' + r.sec + '" style="--d:' + STAGGER[Math.min(k, 3)] + 'ms"><path class="web-t" d=""/><circle class="web-a" r="3.5"/><circle class="web-b" r="3.5"/></g>';
    });
    webSvg.innerHTML = html;
    var used = {};
    REFS.forEach(function (r, i) { if (i >= LINES.length && r.sec !== undefined) used[r.src + "|" + r.m] = true; });
    webPages.querySelectorAll(".wsheet").forEach(function (w) {
      w.querySelectorAll(".mark").forEach(function (mk) { if (!used[w.getAttribute("data-src") + "|" + mk.getAttribute("data-m")]) mk.classList.add("unused"); });
    });
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) {
      briefLg.addEventListener("mouseover", function (ev) {
        if (root.classList.contains("is-scrolling")) return;
        var row = ev.target.closest(".b-line[data-i]"); webHot(row ? row.getAttribute("data-i") : null);
      });
      briefLg.addEventListener("mouseleave", function () { webHot(null); });
    }
  }
  function webHot(i) {
    webSvg.querySelectorAll(".web-g.hot").forEach(function (g) { if (g.getAttribute("data-i") !== i) g.classList.remove("hot"); });
    if (i !== null) { var g = webSvg.querySelector('.web-g[data-i="' + i + '"]'); if (g) g.classList.add("hot"); }
  }
  function webLayout() {
    if (!SAMPLE || !webBuilt || isPhone()) return;
    var R0 = webSvg.getBoundingClientRect(), y = window.scrollY;
    WG.secs = Array.prototype.map.call(briefLg.querySelectorAll(".n-sec[data-sec]"), function (el) {
      var r = el.getBoundingClientRect(); return { top: r.top + y, mid: (r.top + r.bottom) / 2 + y };
    });
    WG.pages = {};
    webPages.querySelectorAll(".wsheet").forEach(function (w) { var r = w.getBoundingClientRect(); WG.pages[w.getAttribute("data-src")] = { top: r.top + y, bottom: r.bottom + y }; });
    var old = WG.threads; WG.threads = [];
    webSvg.querySelectorAll(".web-g").forEach(function (g, n) {
      var i = +g.getAttribute("data-i"), r = REFS[i];
      var tag = briefLg.querySelector('.b-line[data-i="' + i + '"] .tag');
      var mk = webPages.querySelector('.wsheet[data-src="' + r.src + '"] .mark[data-m="' + r.m + '"]');
      if (!tag || !mk) return;
      var a = tag.getBoundingClientRect(), b = mk.getBoundingClientRect();
      var x1 = a.right - R0.left + 3, y1 = a.top + a.height / 2 - R0.top;
      var x2 = b.left - R0.left - 3, y2 = b.top + Math.min(b.height / 2, 12) - R0.top;
      var dx = Math.max(30, (x2 - x1) * .5);
      var path = g.firstChild;
      path.setAttribute("d", "M" + x1 + "," + y1 + " C" + (x1 + dx) + "," + y1 + " " + (x2 - dx) + "," + y2 + " " + x2 + "," + y2);
      var L = Math.ceil(path.getTotalLength()) + 2;
      var dur = Math.min(.95, Math.max(.5, .4 + L * .0006));
      path.style.strokeDasharray = L; g.style.setProperty("--L", L); g.style.setProperty("--dur", dur.toFixed(2) + "s");
      g.children[1].setAttribute("cx", x1); g.children[1].setAttribute("cy", y1);
      g.children[2].setAttribute("cx", x2); g.children[2].setAttribute("cy", y2);
      WG.threads.push({ g: g, i: i, sec: r.sec, src: r.src, tagTop: a.top + y, markTop: b.top + y, markBottom: b.bottom + y, L: L, dur: dur, drawn: g.classList.contains("on") });
    });
    webTick(true);
  }
  function webTick(force) {
    if (!SAMPLE || !webBuilt || isPhone() || !WG.secs.length) return;
    var y = window.scrollY, vh = window.innerHeight, changed = !!force;
    if (RM) {
      WG.threads.forEach(function (t) { if (!t.drawn) { t.drawn = true; t.g.classList.add("on"); } });
      return;
    }
    WG.secs.forEach(function (s, n) {
      var top = s.top - y;
      if (!webSecOn[n] && top < vh * .6) { webSecOn[n] = true; changed = true; }
      else if (webSecOn[n] && top > vh * .92) { webSecOn[n] = false; changed = true; }
    });
    WG.threads.forEach(function (t) {
      var inView = t.markBottom - y <= vh - 80;   // passage has arrived at least 80px inside the bottom edge (never draw down off-screen)
      var want = webSecOn[t.sec] && (t.drawn || inView);
      if (want !== t.drawn) {
        t.drawn = want;
        if (want && t.tagTop - y < 140) {             // its line is already under the nav: show it quietly, no draw
          var g0 = t.g; g0.classList.add("instant"); g0.classList.add("on");
          requestAnimationFrame(function () { requestAnimationFrame(function () { g0.classList.remove("instant"); }); });
        } else {
          if (want) {                                    // a fresh draw takes its focus/dim opacity at once (no 0.3 -> 0.85 fade under the draw)
            var g1 = t.g; g1.classList.add("fresh");
            requestAnimationFrame(function () { requestAnimationFrame(function () { g1.classList.remove("fresh"); }); });
          }
          t.g.classList.toggle("on", want);
        }
        changed = true;
      }
    });
    var best = -1, bd = 1e9;
    // focus = the drawn section that holds the 60% reading line (the one that just drew); nearest-middle only as a fallback
    WG.secs.forEach(function (s, n) { if (webSecOn[n] && s.top - y < vh * .6) best = n; });
    if (best < 0) WG.secs.forEach(function (s, n) { if (!webSecOn[n]) return; var dd = Math.abs(s.mid - y - vh * .5); if (dd < bd) { bd = dd; best = n; } });
    var fwd = {}, vis = false;
    REFS.forEach(function (r) { if (r.sec === best) fwd[r.src] = true; });
    Object.keys(fwd).forEach(function (src) { var pg = WG.pages[src]; if (pg && pg.bottom - y > 60 && pg.top - y < vh - 60) vis = true; });
    if (best !== webFocus || vis !== webFocusVis || changed) {
      webFocus = best; webFocusVis = vis;
      webPages.querySelectorAll(".wsheet").forEach(function (w) { w.classList.toggle("back", best >= 0 && vis && !fwd[w.getAttribute("data-src")]); });
      WG.threads.forEach(function (t) { t.g.classList.toggle("dim", best >= 0 && t.sec !== best); });
    }
  }
  function startWeb() {
    if (!SAMPLE) return;
    buildWeb(); webLayout();
  }
  /* is-scrolling flag: hover effects are ignored while the page moves */
  var scrollFlagT = 0;
  window.addEventListener("scroll", function () {
    if (!root.classList.contains("is-scrolling")) root.classList.add("is-scrolling");
    clearTimeout(scrollFlagT);
    scrollFlagT = setTimeout(function () { root.classList.remove("is-scrolling"); }, 150);
  }, { passive: true });
  var walkLast = null;
  function walkUpdate(force) {
    if (SAMPLE || RM || isPhone() || styleMode === "prose") return;
    if (manualY !== null) { if (Math.abs(window.scrollY - manualY) < 60) return; manualY = null; }
    var y = window.scrollY, vh = window.innerHeight;
    if (GEO.secBottom < y || GEO.secTop > y + vh) return;
    var rows = GEO.rows;
    if (!rows.length) return;
    var line = y + vh * .5, i = rows[0].i;
    for (var k = 0; k < rows.length; k++) { if (rows[k].top < line) i = rows[k].i; else break; }
    if (i === active) { walkPending = null; clearTimeout(walkTimer); return; }
    if (force) { showSource(i, "walk"); return; }
    // throttle: at most one switch every 280 ms while scrolling (the 200 ms crossfade always finishes), trailing switch lands the final line
    walkPending = i; clearTimeout(walkTimer);
    var wait = Math.max(0, 280 - (performance.now() - walkLastSwitch));
    walkTimer = setTimeout(function () {
      if (walkPending !== null && walkPending !== active) { walkLastSwitch = performance.now(); showSource(walkPending, "walk"); }
      walkPending = null;
    }, wait);
  }
  var walkPending = null, walkTimer = 0, walkLastSwitch = 0;
  if (window.ResizeObserver) {
    var roT = 0;
    var ro = new ResizeObserver(function () {
      if (roT) return;
      roT = requestAnimationFrame(function () { roT = 0; layoutCache(); webLayout(); drawThread(false); });
    });
    ro.observe(document.body); ro.observe(briefLg); ro.observe(sheetEl);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layoutCache(); webLayout(); drawThread(false); });
  window.addEventListener("load", function () { layoutCache(); webLayout(); drawThread(false); });
  var rafT = 0;
  window.addEventListener("scroll", function () {
    if (rafT) return;
    rafT = requestAnimationFrame(function () { rafT = 0; threadScroll(false); walkUpdate(false); webTick(false); });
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
  var holderPage = document.getElementById("holderPage") || document.createElement("div");
  holderPage.innerHTML = '<div class="hp-name">Maria Delgado, 58</div>' + LINES.slice(0, 7).map(function (l) {
    return '<div class="hp-line"><span>' + l.k + "</span><i>" + (l.tag ? "p. 212" : "p. " + SRC[l.src].page) + "</i></div>";
  }).join("");
  var roomST = null, roomDesk = null, roomOn = false;
  var roomCopy = document.querySelector(".room-copy");
  function roomActive() { return GEO.roomTop < window.scrollY + window.innerHeight * .6; }
  function roomUpdate() {
    if (!roomDesk) return;
    var on = roomActive();
    if (on === roomOn) return;
    roomOn = on;
    if (on) roomDesk.timeScale(1).play(); else roomDesk.timeScale(1.6).reverse();
  }
  function buildRoom() {
    if (!roomCopy) return;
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
  active = firstRef();
  showSource(active, false);

  document.querySelectorAll(".js-see").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var top;
      if (isPhone() && heroST) top = heroST.start + 2;                         // phone: the pinned story starts here
      else if (isPhone()) top = document.getElementById("stage").getBoundingClientRect().top + window.scrollY - 64;
      else top = GEO.steps.length ? GEO.steps[0] - window.innerHeight * .34 : 0;   // desktop: step 212 lands in the reading band, button out of view
      window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: RM ? "auto" : "smooth" });
    });
  });
  var lenis = null;
  function startLenis() {
    var coarse = window.matchMedia("(pointer: coarse)").matches;
    return; // v23: native scrolling everywhere (Lenis added 0.36-0.66 s of lag per wheel notch)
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
    if (!a || RM) return;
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
    if (deskRaf) { deskUpdate(); return; }
    deskRaf = requestAnimationFrame(function () { deskRaf = 0; roomUpdate(); });
    deskUpdate();                                      // caption and desk start in the same frame
  }, { passive: true });
  window.BMD = { web: function () { return webSecOn.slice(); }, threads: function () { return WG.threads.map(function (t) { return { i: t.i, sec: t.sec, on: t.drawn, markTop: t.markTop, markBottom: t.markBottom, L: t.L, dur: t.dur }; }); }, focus: function () { return webFocus; }, active: function () { return active; }, refs: function () { return REFS.map(function (r) { return [r.k, r.src, r.m || null]; }); }, hero: function () { return heroTL ? +heroTL.time().toFixed(3) : null; }, labels: function () { return heroLabels; },
    step: function () { return stepIdx; }, room: function () { return roomDesk ? +roomDesk.progress().toFixed(3) : null; } };
  function boot() {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    layoutCache();
    buildHero();
    buildRoom();
    ScrollTrigger.refresh();
    startWeb();
    startLenis();
    if (HAS_HERO && !RM && window.scrollY < 10) {
      // one orchestrated load moment: the packet lands on the desk
      var items = sheets.slice().reverse();
      gsap.from(stageInner, { opacity: 0, duration: .3 });
      items.forEach(function (el, i) {
        gsap.fromTo(el, { "--drop": "-160px", opacity: 0 }, { "--drop": "0px", opacity: 1, duration: .7, ease: "power3.out", delay: .1 + i * .045 });
      });
    }
    drawThread(false);
    walkUpdate(true);
  }
  var rT, lastW = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastW) return; // iOS toolbar show/hide changes height only: keep pinned scenes still
    lastW = window.innerWidth;
    clearTimeout(rT);
    rT = setTimeout(function () { if (lenis && isPhone()) { lenis.destroy(); lenis = null; } layoutCache(); buildHero(); buildRoom(); ScrollTrigger.refresh(); showSource(active, false); webLayout(); drawThread(false); }, 180);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot); else window.addEventListener("load", boot);
})();
