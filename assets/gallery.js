/* Screenshot carousel. Markup: [data-gallery] holding #shot-gal (the big shot), .gal-cap, .gal-n, .gal-nav.prev/.next and .gal-th buttons
   (data-src, data-w, data-h, data-alt, data-cap). Thumbnails and ‹ › swap the big shot; when it's enlarged (lightbox.js, load that first),
   ‹ › and the arrow keys step through too. One gallery per page. */
(function () {
  var g = document.querySelector('[data-gallery]'); if (!g) return;
  var th = [].slice.call(g.querySelectorAll('.gal-th')), img = g.querySelector('#shot-gal img'), cap = g.querySelector('.gal-cap'), n = g.querySelector('.gal-n'), i = 0;
  function show(k) {
    i = (k + th.length) % th.length; var t = th[i];
    img.src = t.dataset.src; img.width = +t.dataset.w; img.height = +t.dataset.h; img.alt = t.dataset.alt;
    cap.innerHTML = t.dataset.cap; n.textContent = (i + 1) + ' / ' + th.length;
    th.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
  }
  th.forEach(function (b, j) { b.addEventListener('click', function () { show(j); }); });
  g.querySelector('.gal-nav.prev').addEventListener('click', function () { show(i - 1); });
  g.querySelector('.gal-nav.next').addEventListener('click', function () { show(i + 1); });
  th.forEach(function (b) { new Image().src = b.dataset.src; });   // warm the cache so a swap is instant
  // full screen: add ‹ › to the shared lightbox while it shows this gallery
  var lb = document.querySelector('.lb'); if (!lb) return;
  var inner = lb.querySelector('.lb-in');
  function mk(cls, label, ch, d) { var b = document.createElement('button'); b.type = 'button'; b.className = 'lb-step ' + cls; b.setAttribute('aria-label', label); b.innerHTML = '<span aria-hidden="true">' + ch + '</span>'; b.hidden = true; b.addEventListener('click', function (e) { e.stopPropagation(); step(d); }); lb.appendChild(b); return b; }
  var bp = mk('prev', 'Previous screenshot', '‹', -1), bn = mk('next', 'Next screenshot', '›', 1);
  function ours() { var f = inner.firstElementChild; return !lb.hidden && !!f && f.getAttribute('data-lightbox') === 'shot-gal'; }
  function step(d) { show(i + d); var c = document.getElementById('shot-gal').cloneNode(true); c.removeAttribute('id'); inner.innerHTML = ''; inner.appendChild(c); }
  function sync() { var off = !ours(); if (bp.hidden !== off) { bp.hidden = bn.hidden = off; } }
  // watch only the dialog's own hidden/class and what's inside .lb-in, never the step buttons, so setting them can't re-trigger this
  var mo = new MutationObserver(sync); mo.observe(lb, { attributes: true, attributeFilter: ['hidden', 'class'] }); mo.observe(inner, { childList: true });
  document.addEventListener('keydown', function (e) { if (!ours()) return; if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); });
})();
