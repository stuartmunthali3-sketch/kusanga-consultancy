(function () {
  var C = window.KUSANGA_CONFIG || {};
  var BASE = "Hello Kusanga Consultancy and General Services, ";
  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  function wa(t) { return "https://wa.me/" + digits(C.whatsapp) + "?text=" + encodeURIComponent(t); }
  function mail(t, s) { return "mailto:" + C.email + "?subject=" + encodeURIComponent(s || "Enquiry from website") + "&body=" + encodeURIComponent(t); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* buttons that start a request for a named service */
  [].forEach.call(document.querySelectorAll("[data-request]"), function (a) {
    var s = a.getAttribute("data-request");
    var t = BASE + "I would like to request: " + s + ". Please get back to me.";
    if (a.getAttribute("data-channel") === "email") { a.href = mail(t, "Service request: " + s); }
    else { a.href = wa(t); a.target = "_blank"; a.rel = "noopener"; }
  });
  /* contact details */
  [].forEach.call(document.querySelectorAll("[data-fill]"), function (n) {
    var k = n.getAttribute("data-fill");
    if (k === "email" && C.email) n.textContent = C.email;
    if (k === "whatsapp" && C.phones) n.textContent = C.phones[0];
    if (k === "phones" && C.phones) n.innerHTML = C.phones.join("<br>");
  });

  /* shared helper: WhatsApp, email and copy buttons for a prepared message */
  window.Kusanga = {
    cfg: C, wa: wa, mail: mail, base: BASE, el: el,
    chan: function (target, text, subject) {
      target.innerHTML = "";
      var box = el("div", "ho");
      var a = el("a", "cta sm wa", "Send on WhatsApp"); a.href = wa(text); a.target = "_blank"; a.rel = "noopener"; box.appendChild(a);
      var m = el("a", "cta sm", "Send by email"); m.href = mail(text, subject); box.appendChild(m);
      var c = el("button", "cta sm ghost", "Copy request"); c.type = "button";
      var done = el("span", "addr", ""); done.setAttribute("role", "status");
      c.addEventListener("click", function () {
        function ok() { done.textContent = "Copied. Paste it into WhatsApp or an email to us."; }
        function no() { done.textContent = "Select the text and copy it manually."; }
        try { navigator.clipboard.writeText(text).then(ok, no); } catch (e) { no(); }
      });
      box.appendChild(c); box.appendChild(done); target.appendChild(box);
    }
  };

  /* mobile menu */
  var burger = document.getElementById("burger"), nav = document.getElementById("nav");
  if (burger && nav) burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });

  /* request form */
  var f = document.getElementById("req-form");
  if (f) {
    var stat = document.getElementById("r-status");
    function v(id) { return document.getElementById(id).value.trim(); }
    function say(t, err) { stat.hidden = false; stat.className = "status" + (err ? " err" : ""); stat.textContent = t; }
    function text() {
      return BASE + "\n\nName: " + v("r-name") + "\nContact: " + (v("r-contact") || "not given") + "\nService: " + v("r-service") + "\n\n" + v("r-msg");
    }
    function valid() {
      if (!v("r-name") || !v("r-msg")) { say("Please enter your name and a short message.", true); return false; }
      return true;
    }
    var pre = (location.search.match(/service=([^&]+)/) || [])[1];
    if (pre) { var sel = document.getElementById("r-service"); pre = decodeURIComponent(pre); [].forEach.call(sel.options, function (o) { if (o.value === pre) sel.value = pre; }); }
    document.getElementById("r-wa").addEventListener("click", function () {
      if (!valid()) return;
      window.open(wa(text()), "_blank", "noopener");
      say("WhatsApp is opening with your message ready. Tap Send in WhatsApp to deliver it to our team.");
    });
    document.getElementById("r-mail").addEventListener("click", function () {
      if (!valid()) return;
      if (document.getElementById("r-hp").value) return;
      var btn = this; btn.disabled = true; say("Sending your request...");
      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(C.email), {
        method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name: v("r-name"), contact: v("r-contact"), service: v("r-service"), message: v("r-msg"), _subject: "New website request: " + v("r-service"), _template: "table" })
      }).then(function (r) { return r.json(); }).then(function (j) {
        btn.disabled = false;
        if (j && (j.success === true || j.success === "true")) { say("Sent. Our team has your request and will reply by phone or email."); f.reset(); }
        else throw new Error("no");
      }).catch(function () {
        btn.disabled = false; say("We could not send it directly, so your email app is opening instead.", true);
        location.href = mail(text(), "New website request: " + v("r-service"));
      });
    });
    f.addEventListener("submit", function (e) { e.preventDefault(); });
  }

  /* slideshow */
  var show = document.getElementById("show");
  if (show) {
    var sl = [].slice.call(show.querySelectorAll(".slide")), dots = document.getElementById("dots");
    var idx = 0, timer = null, paused = false, hover = false, pb = document.getElementById("sh-pause");
    var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) { paused = true; pb.textContent = "Play"; pb.setAttribute("aria-label", "Play slideshow"); }
    sl.forEach(function (s, n) { var b = el("button", "dot", ""); b.type = "button"; b.setAttribute("aria-label", "Show slide " + (n + 1)); b.addEventListener("click", function () { go(n, true); }); dots.appendChild(b); });
    function go(n, user) {
      idx = (n + sl.length) % sl.length;
      sl.forEach(function (s, k) {
        var on = k === idx; s.classList.toggle("on", on); s.setAttribute("aria-hidden", on ? "false" : "true");
        [].forEach.call(s.querySelectorAll("a"), function (a) { a.tabIndex = on ? 0 : -1; });
      });
      [].forEach.call(dots.children, function (d, k) { if (k === idx) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
      if (user) restart();
    }
    function tick() { if (paused || hover || document.hidden) return; go(idx + 1); }
    function restart() { clearInterval(timer); if (!paused) timer = setInterval(tick, 6500); }
    document.getElementById("sh-prev").addEventListener("click", function () { go(idx - 1, true); });
    document.getElementById("sh-next").addEventListener("click", function () { go(idx + 1, true); });
    pb.addEventListener("click", function () {
      paused = !paused; pb.textContent = paused ? "Play" : "Pause"; pb.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow"); restart();
    });
    show.addEventListener("mouseenter", function () { hover = true; });
    show.addEventListener("mouseleave", function () { hover = false; });
    go(0); restart();
  }
})();
