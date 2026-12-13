/* Phizixness category pages — client-side sub-category filter + sorting.
   Works on GitHub Pages: no server, no third party. */
(function () {
  var section = document.querySelector('[data-category]');
  if (!section) return;
  var cat = section.getAttribute('data-category');
  var grid = section.querySelector('[data-grid]');
  var empty = section.querySelector('[data-empty]');
  var pills = Array.prototype.slice.call(document.querySelectorAll('.cat-pills .pill'));
  var sortSel = section.querySelector('[data-sort]');
  var heading = section.querySelector('[data-list-heading]');
  var countEl = document.querySelector('[data-count]');
  var countLabel = document.querySelector('[data-count-label]');
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var catName = cat.charAt(0).toUpperCase() + cat.slice(1);
  var current = 'all';

  function matches(card, sub) {
    if (sub === 'all') return true;
    return (card.getAttribute('data-cats') || '').split(/\s+/).indexOf(cat + ':' + sub) !== -1;
  }
  function apply() {
    var visible = cards.filter(function (c) { return matches(c, current); });
    var mode = sortSel ? sortSel.value : 'latest';
    visible.sort(function (a, b) {
      if (mode === 'title') return a.getAttribute('data-title').localeCompare(b.getAttribute('data-title'));
      var da = a.getAttribute('data-date'), db = b.getAttribute('data-date');
      return mode === 'oldest' ? (da < db ? -1 : 1) : (da > db ? -1 : 1);
    });
    cards.forEach(function (c) { c.hidden = true; });
    visible.forEach(function (c) { c.hidden = false; grid.appendChild(c); });
    grid.hidden = visible.length === 0;
    if (empty) empty.hidden = visible.length !== 0;
    if (countEl) countEl.textContent = visible.length;
    if (countLabel) countLabel.textContent = visible.length === 1 ? 'article' : 'articles';
    var active = pills.filter(function (p) { return p.getAttribute('data-filter') === current; })[0];
    if (heading) heading.textContent = current === 'all'
      ? 'Latest in ' + catName
      : (active ? active.textContent : catName);
  }
  function select(sub, push) {
    if (!pills.some(function (p) { return p.getAttribute('data-filter') === sub; })) sub = 'all';
    current = sub;
    pills.forEach(function (p) {
      var on = p.getAttribute('data-filter') === sub;
      p.classList.toggle('active', on);
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    apply();
    if (push && history.replaceState) {
      try { history.replaceState(null, '', sub === 'all' ? location.pathname : location.pathname + '?sub=' + sub); } catch (e) {}
    }
  }
  pills.forEach(function (p) {
    p.addEventListener('click', function () { select(p.getAttribute('data-filter'), true); });
  });
  if (sortSel) sortSel.addEventListener('change', apply);
  select(new URLSearchParams(location.search).get('sub') || 'all', false);
})();
