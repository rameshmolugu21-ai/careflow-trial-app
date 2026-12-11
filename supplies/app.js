(function () {
  var S = window.SITE || {};
  document.querySelectorAll('.brand').forEach(function (e) { e.textContent = S.brand; });
  document.querySelectorAll('.tagline').forEach(function (e) { e.textContent = S.tagline; });
  document.querySelectorAll('.checked-on').forEach(function (e) { e.textContent = S.checkedOn; });
  if (S.brand) document.title = document.title.replace('[Sister brand] Care Supplies', S.brand);
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // Category filter on the shop page
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('.card[data-cat]');
  var sections = document.querySelectorAll('section[data-cat]');
  function show(cat) {
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.filter === cat ? 'true' : 'false'); });
    sections.forEach(function (s) { s.hidden = !(cat === 'all' || s.dataset.cat === cat); });
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { show(c.dataset.filter); }); });

  var f = document.querySelector("form.search"); if (f) f.addEventListener("submit", function (e) { e.preventDefault(); });
  // Search box
  var q = document.getElementById('q');
  if (q) q.addEventListener('input', function () {
    var t = q.value.trim().toLowerCase();
    show('all');
    cards.forEach(function (c) { c.hidden = t && c.textContent.toLowerCase().indexOf(t) === -1; });
    sections.forEach(function (s) {
      var any = s.querySelector('.card:not([hidden])');
      s.hidden = !!t && !any;
    });
  });

  // Mobile menu
  var mb = document.getElementById('menu-btn'), nav = document.getElementById('nav');
  if (mb) mb.addEventListener('click', function () {
    var open = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', open);
  });
})();
