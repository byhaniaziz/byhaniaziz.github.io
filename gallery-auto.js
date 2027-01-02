/* Upload-only gallery: appends photos that exist in the repo folder but are not
   written into the page. Runs on the work-* pages only. Fails silently. */
(function () {
  var gal = document.querySelector('.gal');
  if (!gal) return;
  var first = gal.querySelector('img');
  if (!first) return;

  var firstSrc = (first.getAttribute('src') || '').split('/').pop();
  var m = firstSrc.match(/^(.*)-(\d+)\.(jpe?g|png|webp)$/i);
  if (!m) return;

  var prefix = m[1] + '-';
  var extRe = /\.(jpe?g|png|webp)$/i;
  var alt = first.getAttribute('alt') || '';

  var have = {};
  var current = gal.querySelectorAll('img');
  for (var i = 0; i < current.length; i++) {
    var n = (current[i].getAttribute('src') || '').split('/').pop().split('?')[0];
    if (n) have[n.toLowerCase()] = true;
  }

  var api = 'https://api.github.com/repos/byhaniaziz/byhaniaziz.github.io/contents/web2/img'
          + '?ref=main&t=' + Date.now();

  fetch(api, { headers: { 'Accept': 'application/vnd.github+json' }, cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('list'); return r.json(); })
    .then(function (list) {
      if (!Array.isArray(list)) return;
      var names = [];
      for (var k = 0; k < list.length; k++) {
        var e = list[k];
        if (!e || e.type !== 'file' || typeof e.name !== 'string') continue;
        if (e.name.indexOf(prefix) !== 0) continue;
        if (e.name.length <= prefix.length) continue;
        if (!extRe.test(e.name)) continue;
        names.push(e.name);
      }
      names.sort(function (a, b) {
        var na = parseInt(a.slice(prefix.length), 10);
        var nb = parseInt(b.slice(prefix.length), 10);
        if (isNaN(na)) na = 0;
        if (isNaN(nb)) nb = 0;
        return na - nb || a.localeCompare(b);
      });
      var frag = document.createDocumentFragment();
      var added = 0;
      for (var j = 0; j < names.length; j++) {
        if (have[names[j].toLowerCase()]) continue;
        var im = document.createElement('img');
        im.setAttribute('src', 'web2/img/' + names[j]);
        im.setAttribute('alt', alt);
        im.setAttribute('loading', 'lazy');
        frag.appendChild(im);
        have[names[j].toLowerCase()] = true;
        added++;
      }
      if (added) gal.appendChild(frag);
    })
    .catch(function () { /* leave the page exactly as it is */ });
})();
