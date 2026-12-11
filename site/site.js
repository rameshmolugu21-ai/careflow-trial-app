(function(){
  var B = window.BRAND || {name:"CareFlow"};
  document.querySelectorAll("[data-brand]").forEach(function(el){ el.textContent = B.name; });
  document.querySelectorAll("[data-tagline]").forEach(function(el){ el.textContent = B.tagline; });
  document.querySelectorAll("[data-logo]").forEach(function(el){ el.innerHTML = B.logo; });
  document.querySelectorAll("[data-app]").forEach(function(el){ el.href = B.appUrl; });
  if (document.title) document.title = document.title.replace(/CareFlow/g, B.name);
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  // mark current page in nav
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function(a){ if (a.getAttribute("href") === here) a.setAttribute("aria-current","page"); });

  // Illustrative live counter (made-up numbers, clearly labelled on the page)
  var c = document.querySelectorAll("[data-count]");
  if (c.length) {
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    c.forEach(function(el){
      var n = +el.dataset.count, step = +el.dataset.step || 1;
      el.textContent = n.toLocaleString("en-GB");
      if (!reduce) setInterval(function(){ n += Math.ceil(Math.random()*step); el.textContent = n.toLocaleString("en-GB"); }, 2500 + Math.random()*2000);
    });
  }

  // Pricing calculator
  var people = document.getElementById("people");
  if (people) {
    var founding = document.getElementById("founding");
    var plans = {essentials:5, complete:8, plus:11};
    var fmt = function(v){ return "£" + v.toLocaleString("en-GB",{minimumFractionDigits: v%1?2:0, maximumFractionDigits:2}); };
    var calc = function(){
      var p = Math.max(0, Math.round(+people.value || 0));
      var half = founding.checked;
      document.getElementById("peopleOut").textContent = p;
      Object.keys(plans).forEach(function(k){
        var full = p * plans[k], v = half ? full/2 : full;
        document.getElementById("cost-" + k).textContent = p <= 5 ? "Free" : fmt(v) + " a month";
      });
      document.getElementById("freeNote").hidden = p > 5;
    };
    people.addEventListener("input", calc); founding.addEventListener("change", calc); calc();
  }

  // Demo form: trial only, sends nothing
  var f = document.getElementById("demoForm");
  if (f) f.addEventListener("submit", function(e){
    e.preventDefault();
    if (!f.reportValidity()) return;
    var name = (f.elements.name.value || "").split(" ")[0];
    f.hidden = true;
    var done = document.getElementById("formDone");
    done.querySelector("[data-first]").textContent = name || "there";
    done.hidden = false; done.focus();
  });
})();
