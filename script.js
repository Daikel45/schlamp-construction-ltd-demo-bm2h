// Phone menu and phone call bar for the Schlamp Construction demo
document.documentElement.classList.remove('no-js');
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (!btn || !nav) return;
  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () {
    setOpen(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      btn.focus();
    }
  });
})();

// Call bar: shows only after the top section (with its own call button) has scrolled away,
// and hides again over the orange call panel and the footer, which have their own call links.
(function () {
  var bar = document.querySelector('.m-call');
  var top = document.querySelector('.hero, .page-head');
  if (!bar) return;
  if (!top || !('IntersectionObserver' in window)) { bar.classList.add('show'); return; }
  var topSeen = true;
  var endsSeen = new Set();
  function update() {
    var show = !topSeen && endsSeen.size === 0;
    bar.classList.toggle('show', show);
    if (show) { bar.removeAttribute('aria-hidden'); bar.removeAttribute('tabindex'); }
    else { bar.setAttribute('aria-hidden', 'true'); bar.setAttribute('tabindex', '-1'); }
  }
  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { topSeen = e.isIntersecting; });
    update();
  }).observe(top);
  var endObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) endsSeen.add(e.target); else endsSeen.delete(e.target);
    });
    update();
  });
  document.querySelectorAll('.callout, .site-foot').forEach(function (el) { endObs.observe(el); });
  update();
})();
