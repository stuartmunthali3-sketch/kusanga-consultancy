(function () {
  var K = window.Kusanga, el = K.el;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var SERVICES = [{"id": "registration", "short": "Registration & Compliance"}, {"id": "accounting", "short": "Accounting & Auditing"}, {"id": "hr", "short": "Human Resources"}, {"id": "marketing", "short": "Marketing & Growth"}, {"id": "research", "short": "Research & Consultancy"}];
  var L = {
    co: "Companies Act, 2017 (Act No. 10 of 2017)",
    ta: "Tax Administration Act, 2014 (Act No. 1 of 2014)",
    vat: "Value Added Tax Act, 2014 (Act No. 4 of 2014)",
    it: "Income Tax Act (Cap. 323) and the annual Finance Acts",
    np: "National Pension Scheme Act, 2015 (Act No. 40 of 2015)",
    nh: "National Health Insurance Act, 2018 (Act No. 2 of 2018)",
    pp: "Public Procurement Act, 2020 (Act No. 8 of 2020)",
    nc: "National Council for Construction Act, 2020 (Act No. 10 of 2020)",
    ec: "Employment Code Act, 2019 (Act No. 3 of 2019)",
    dp: "Data Protection Act, 2021 (Act No. 3 of 2021)",
    cc: "Competition and Consumer Protection Act, 2010 (Act No. 24 of 2010)"
  };
  var KB = [
    { t: "registration", q: "How do I register a company in Zambia?", kw: "register registration incorporate incorporation company business pacra start name", law: L.co,
      a: "<p>Companies are incorporated with PACRA. In general you choose and reserve a name, prepare the incorporation details (directors, shareholders, registered office), file with PACRA, and receive your certificate of incorporation.</p><p>After incorporation you will usually register for tax with ZRA and, if you will employ people, with NAPSA and NHIMA.</p>" },
    { t: "registration", q: "What are annual returns and must I file them?", kw: "annual return returns pacra file filing deregister penalty struck", law: L.co,
      a: "<p>Companies must file annual returns with PACRA every year. Filing late can bring penalties, and a company that keeps failing to file risks being removed from the register.</p><p>We track your due date and prepare the filing so it goes in on time.</p>" },
    { t: "registration", q: "What is a TPIN and how do I get one?", kw: "tpin taxpayer identification number zra tax register", law: L.ta,
      a: "<p>A TPIN is the Taxpayer Identification Number issued by ZRA. You need it to deal with ZRA, file returns, and pay tax. Businesses and individuals each have their own.</p><p>We handle the registration and make sure your details are set up correctly.</p>" },
    { t: "registration", q: "Do I need to register for VAT?", kw: "vat value added tax threshold turnover register zra", law: L.vat,
      a: "<p>VAT registration becomes compulsory once your taxable turnover passes the threshold set in law. The threshold has been changed through national budgets, so we confirm the current figure for you instead of quoting an old one.</p><p>Once registered, you charge VAT on taxable supplies and file VAT returns regularly.</p>" },
    { t: "registration", q: "What is turnover tax?", kw: "turnover tax small business income presumptive", law: L.it,
      a: "<p>Turnover tax is a simplified tax for small businesses, charged on turnover instead of on profit. Whether you qualify depends on your turnover and the type of business, and the rules are updated in the national budget.</p><p>We check which regime suits you.</p>" },
    { t: "registration", q: "What do I need to do for NAPSA and NHIMA?", kw: "napsa nhima pension health insurance employer contribution employees social security", law: L.np + "; " + L.nh,
      a: "<p>Employers register with NAPSA (pension) and NHIMA (health insurance) and pay monthly contributions for their employees. Rates and earnings limits are set by the authorities and reviewed from time to time.</p><p>We register you, work out the amounts, and prepare the monthly filings.</p>" },
    { t: "registration", q: "How do I bid for government tenders?", kw: "tender tenders bid government procurement zppa supplier public", law: L.pp,
      a: "<p>Public procurement is regulated by ZPPA. Procuring entities typically ask bidders for proof that the business is properly registered and compliant, such as PACRA registration and a valid tax clearance certificate, and for contractors, NCC registration where it applies.</p><p>We prepare your compliance documents and support your tender participation.</p>" },
    { t: "registration", q: "What is a tax clearance certificate?", kw: "tax clearance certificate compliance zra", law: L.ta,
      a: "<p>A tax clearance certificate is issued by ZRA to show that your tax affairs are up to date. It is commonly asked for with tenders, licence applications, and some contracts. Your returns must be filed and what is due settled before it can be issued.</p>" },
    { t: "registration", q: "Do I need to register with NCC?", kw: "ncc construction contractor council building register", law: L.nc,
      a: "<p>Contractors who carry out construction work generally must be registered with the National Council for Construction. The category you register in depends on the type and size of the work.</p><p>We guide you through the NCC process.</p>" },
    { t: "accounting", q: "Do I have to keep accounting records?", kw: "records bookkeeping books accounts keep", law: L.co,
      a: "<p>Yes. Companies must keep proper accounting records that show their transactions and financial position. Good books also make tax returns, loan applications, and audits much easier.</p><p>Our team handles bookkeeping for you.</p>" },
    { t: "accounting", q: "What does payroll involve?", kw: "payroll paye salary salaries deductions employees pay", law: L.it + "; " + L.np + "; " + L.nh,
      a: "<p>Running payroll means working out each employee's pay, deducting PAYE and the employee share of statutory contributions, paying staff, and remitting PAYE and contributions to ZRA, NAPSA, and NHIMA by their deadlines.</p><p>We manage the whole cycle.</p>" },
    { t: "accounting", q: "Does my business need an audit?", kw: "audit auditing audited financial statements external internal", law: L.co + " and sector regulations",
      a: "<p>It depends on the type and size of the entity and on any lender, regulator, or donor requirements. Some entities must have their financial statements audited, others do it by choice.</p><p>We tell you what applies to you and support internal and external audits, compliance audits, and financial risk assessments.</p>" },
    { t: "accounting", q: "Can you file my tax returns?", kw: "tax returns file filing monthly annual deadline zra advisory", law: L.ta,
      a: "<p>Yes. Returns are filed on a monthly or annual cycle depending on the tax, and each has a due date. Late filing and late payment can attract penalties and interest.</p><p>We prepare and file your returns on time and advise on your tax position.</p>" },
    { t: "hr", q: "Do I need a written employment contract?", kw: "contract employment written employee hire hiring agreement", law: L.ec,
      a: "<p>The Employment Code sets out the types of contract and requires employment terms to be clear. A written contract protects both employer and employee.</p><p>We draft contracts that fit the role and the law.</p>" },
    { t: "hr", q: "Can I put a new employee on probation?", kw: "probation probationary period new employee", law: L.ec,
      a: "<p>The Employment Code allows probation but sets rules on how it is used and how long it can last. Because those details matter if there is a dispute, we confirm the current provisions against your contract before you rely on them.</p>" },
    { t: "hr", q: "How do I dismiss an employee properly?", kw: "dismiss dismissal terminate termination fire redundancy notice disciplinary", law: L.ec,
      a: "<p>Take advice before acting. The Employment Code requires a fair process and valid reasons, and notice or payment in lieu where it applies. Skipping steps is a common reason employers lose cases.</p><p>We guide you through the process step by step.</p>" },
    { t: "hr", q: "Do we need HR policies?", kw: "policy policies handbook hr staff manual", law: L.ec,
      a: "<p>Yes. Written policies on conduct, leave, discipline, and grievances make expectations clear and help you show that you followed a fair process. They must also meet the minimum standards in the Employment Code.</p>" },
    { t: "marketing", q: "Can you build a marketing plan for my business?", kw: "marketing plan strategy brand branding growth sales customers", law: L.cc + " applies to advertising claims",
      a: "<p>Yes. We start with who your customers are and what you want to achieve, then build a plan covering branding, channels, campaigns, and sales targets, with a way to measure results.</p>" },
    { t: "marketing", q: "Are there rules for advertising?", kw: "advertising advertise claims rules consumer law misleading", law: L.cc,
      a: "<p>Yes. Advertising claims must be truthful and must not mislead customers. Sector regulators may add rules for areas such as financial services, health, or alcohol.</p>" },
    { t: "marketing", q: "Can I use customer phone numbers and emails for marketing?", kw: "data customer personal phone email list sms privacy marketing consent", law: L.dp,
      a: "<p>Personal data must be handled lawfully. In general you should collect only what you need, tell people how you will use it, keep it secure, and respect requests to stop. We build this into your campaigns.</p>" },
    { t: "research", q: "Do you help with theses and proposals?", kw: "thesis proposal dissertation academic student research writing university", law: "Your institution's research and academic integrity rules apply",
      a: "<p>Yes. We help with proposal writing, research design, data collection, analysis, and thesis guidance. The work stays yours, and we guide you so you understand every step.</p>" },
    { t: "research", q: "What is a feasibility study?", kw: "feasibility study viability investment decision business plan", law: "",
      a: "<p>A feasibility study tests whether a project or business idea is likely to work before you commit money to it. It covers the market, costs, operations, and risks, and ends with a clear recommendation.</p>" },
    { t: "research", q: "What should I consider when collecting data from people?", kw: "survey data collection respondents ethics consent personal", law: L.dp,
      a: "<p>Participants should know what the study is for and agree to take part, and personal information must be protected. Many institutions also require ethical clearance.</p>" },
    { t: "general", q: "How much do your services cost?", kw: "cost price pricing fee fees charge quote how much", law: "",
      a: "<p>It depends on the service and the size of the job, so we quote after hearing what you need. Send us a short description and we will respond.</p>" },
    { t: "general", q: "What documents should I prepare?", kw: "documents prepare bring need requirements", law: "",
      a: "<p>It depends on the service. For registration, expect to need identification for directors and shareholders and your proposed business name. For accounting, your bank statements and sales and expense records. Tell us what you need and we will send the exact list.</p>" },
    { t: "general", q: "Where are you based?", kw: "where location based office lusaka", law: "",
      a: "<p>We are based in Lusaka, Zambia.</p>" }
  ];
  
  var WHO = ["Startup", "SME", "Corporate", "Individual"];
  var TOPICS = SERVICES.map(function (s) { return [s.id, s.short]; }).concat([["general", "Something else"]]);
  var st = { who: "", last: "" };
  var aLog = document.getElementById("a-log"), aQuick = document.getElementById("a-quick"), aIn = document.getElementById("a-input");
  var zName = document.getElementById("z-name"), zMsg = document.getElementById("z-msg"), zChan = document.getElementById("z-chan");

  function enquiryText(name, who, msg) {
    return K.base + "\n\nMy name is " + (name || "[your name]") + (who ? " and I am a " + who.toLowerCase() : "") + ".\n\n" + (msg || "[Tell us what you need]") + "\n\nPlease get back to me.";
  }
  function zone() { K.chan(zChan, enquiryText(zName.value.trim(), st.who, zMsg.value.trim()), "Enquiry from website"); }
  zName.addEventListener("input", zone); zMsg.addEventListener("input", zone);

  function say(cls, html) { var d = el("div", "msg " + cls, html); aLog.appendChild(d); aLog.scrollTop = aLog.scrollHeight; return d; }
  function quick(items) {
    aQuick.innerHTML = "";
    items.forEach(function (it) { var b = el("button", "q", esc(it[0])); b.type = "button"; b.addEventListener("click", it[1]); aQuick.appendChild(b); });
  }
  function svcOf(id) { var r = null; SERVICES.forEach(function (s) { if (s.id === id) r = s; }); return r; }
  function toTeam() {
    var q = st.last || "[your question]";
    var text = enquiryText(zName.value.trim(), st.who, "My question: " + q);
    var m = say("bot", "<p>Send your question to our team and a person will respond.</p>");
    var slot = el("div"); m.appendChild(slot); K.chan(slot, text, "Question for Kusanga");
    if (!zMsg.value.trim()) zMsg.value = "My question: " + q;
    zone();
    quick([["Ask another question", topics], ["Start over", start]]);
  }
  function answer(e) {
    st.last = e.q; say("me", esc(e.q));
    var s = svcOf(e.t);
    var html = e.a + (e.law ? '<div class="law"><b>Legal basis:</b> ' + esc(e.law) + "</div>" : "");
    if (s) html += '<div class="nxt">Our service: <a href="services.html#' + s.id + '">' + esc(s.short) + " &rarr;</a></div>";
    say("bot", html);
    var rel = KB.filter(function (k) { return k.t === e.t && k !== e; }).slice(0, 3).map(function (k) { return [k.q, function () { answer(k); }]; });
    quick(rel.concat([["Choose another topic", topics], ["Send my question to the team", toTeam]]));
  }
  function listTopic(id) {
    var name = TOPICS.filter(function (t) { return t[0] === id; })[0][1];
    say("me", esc(name));
    say("bot", "<p>Here are common questions about this. Pick one or type your own below.</p>");
    quick(KB.filter(function (k) { return k.t === id; }).map(function (k) { return [k.q, function () { answer(k); }]; }).concat([["Back to topics", topics]]));
  }
  function topics() {
    say("bot", "<p>What do you need help with?</p>");
    quick(TOPICS.map(function (t) { return [t[1], function () { listTopic(t[0]); }]; }));
  }
  function start() {
    aLog.innerHTML = ""; st.who = ""; st.last = "";
    say("bot", "<p>Hello, welcome to Kusanga Consultancy and General Services.</p><p>I answer questions about our services and the Zambian laws behind them. Who are you asking as?</p>");
    quick(WHO.map(function (w) { return [w, function () { st.who = w; say("me", esc(w)); zone(); topics(); }]; }));
  }
  var STOP = "the a an and or of to for in on is are do does i my me we you your can how what it be with at by from this that about need get".split(" ");
  function words(s) { return s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(function (w) { return w && STOP.indexOf(w) < 0; }); }
  function match(text) {
    var qw = words(text), best = [], top = 0;
    KB.forEach(function (k) {
      var kw = (k.kw + " " + k.q).toLowerCase(), sc = 0;
      qw.forEach(function (w) { if (kw.split(/[^a-z0-9]+/).indexOf(w) > -1) sc += 2; else if (w.length > 3 && kw.indexOf(w) > -1) sc += 1; });
      if (sc > top) { top = sc; best = [k]; } else if (sc === top && sc > 0) { best.push(k); }
    });
    return top >= 2 ? best : [];
  }
  document.getElementById("a-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var t = aIn.value.trim(); if (!t) return;
    aIn.value = "";
    var r = match(t);
    if (r.length) { answer(r[0]); return; }
    st.last = t; say("me", esc(t));
    say("bot", "<p>I could not match that to a ready answer, and I would rather not guess on a legal question. Our team can answer it directly.</p>");
    quick([["Send my question to the team", toTeam], ["Choose a topic", topics]]);
  });
  document.getElementById("a-reset").addEventListener("click", start);
  start(); zone();
})();
