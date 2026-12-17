/* Aynı sekiz sanal gözlemle üç kümeleme yönteminin işlem sırası. */
(function () {
  'use strict';
  var root = document.querySelector('[data-walk]');
  if (!root) return;
  var points = [[1,2], [3,2], [4,3], [4,1], [10,4], [11,3], [11,5], [7,7]];
  var names = 'ABCDEFGH';
  var frames = [];
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function fmt(n) { return n.toLocaleString('tr-TR', { maximumFractionDigits: 2 }); }
  function members(ids) { return ids.map(function (i) { return names[i]; }).join(', '); }
  function frame(title, text, groups, overlay) {
    frames.push({ title: title, text: text, groups: groups.slice(), overlay: overlay || '' });
  }

  // Her iki eksende aynı ölçek kullanılır. Böylece ε çemberi uzaklıkla uyumludur.
  function x(p) { return 25 + 32 * p[0]; }
  function y(p) { return 308 - 32 * p[1]; }
  function line(a, b, active) {
    return '<line x1="' + x(a) + '" y1="' + y(a) + '" x2="' + x(b) + '" y2="' + y(b) +
      '" stroke="' + (active ? 'var(--brand)' : 'var(--node-stroke)') + '" stroke-width="' + (active ? 4 : 2) + '"/>';
  }
  function diamond(p) {
    return '<path transform="translate(' + x(p) + ' ' + y(p) + ')" d="M0 -20L20 0 0 20 -20 0Z" fill="none" stroke="var(--text)" stroke-width="3"/>';
  }
  function kmeans() {
    var centers = [points[0], points[2]], labels = points.map(function () { return -1; });
    function draw() {
      return points.map(function (p, i) {
        return labels[i] < 0 ? '' : line(p, centers[labels[i]]);
      }).join('') + centers.map(diamond).join('');
    }
    function loss() {
      return fmt(points.reduce(function (sum, p, i) {
        return sum + Math.pow(dist(p, centers[labels[i]]), 2);
      }, 0));
    }
    frame('İki merkez seç', 'k = 2. Baklavalar A ve C üzerinde. B noktasının hangi merkeze daha yakın olduğunu tahmin et.', labels, draw());
    for (var round = 1; round <= 10; round++) {
      var before = labels;
      labels = points.map(function (p) { return dist(p, centers[0]) <= dist(p, centers[1]) ? 0 : 1; });
      var changed = points.map(function (_, i) { return i; }).filter(function (i) { return before[i] !== labels[i]; });
      if (!changed.length) {
        frame('Atamalar sabit kaldı', 'Hiçbir nokta küme değiştirmedi. H de bir merkeze atandı. Hata kareleri toplamı ' + loss() + '. Bu başlangıç için işlem tamam.', labels, draw());
        break;
      }
      var i = round === 1 ? 1 : changed[0];
      frame(round + '. tur · En yakına ata', names[i] + ' için uzaklıklar ' + fmt(dist(points[i], centers[0])) + ' ve ' +
        fmt(dist(points[i], centers[1])) + '. Küme ' + (labels[i] + 1) + ' daha yakın. ' +
        (round > 1 ? 'Küme değiştirenler ' + members(changed) + '. ' : '') + 'Hata kareleri toplamı ' + loss() + '.', labels, draw());
      centers = centers.map(function (_, k) {
        var group = points.filter(function (_, i) { return labels[i] === k; });
        return [0, 1].map(function (axis) {
          return group.reduce(function (s, p) { return s + p[axis]; }, 0) / group.length;
        });
      });
      frame(round + '. tur · Merkezleri taşı', 'Her grupta x ve y değerlerinin ayrı ayrı ortalamasını al. Yeni merkezler ' +
        centers.map(function (p) { return '(' + p.map(fmt).join(' / ') + ')'; }).join(' ve ') +
        '. Hata kareleri toplamı ' + loss() + '. Şimdi atamaları tekrar kontrol et.', labels, draw());
    }
  }

  function singleLink() {
    var labels = points.map(function (_, i) { return i; }), edges = '';
    frame('Sekiz ayrı küme', 'Her nokta kendi kümesinde. İki kümenin uzaklığı, aralarındaki en kısa nokta çiftinin uzaklığıdır. Eşitlikte alfabetik sırayı kullan.', labels);
    for (var left = points.length - 1; left > 0; left--) {
      var a, b, min = Infinity;
      points.forEach(function (p, i) {
        points.forEach(function (q, j) {
          if (i >= j || labels[i] === labels[j]) return;
          var d = dist(p, q);
          if (d < min) { min = d; a = i; b = j; }
        });
      });
      var from = labels[b], to = labels[a];
      labels = labels.map(function (v) { return v === from ? to : v; });
      frame(names[a] + ' ile ' + names[b] + ' arasını bağla', 'Farklı kümeler arasındaki en kısa mesafe ' + fmt(min) +
        ' birim. ' + left + ' küme kaldı.' + (left === 2 ? ' İki küme istenirse burada dur. H, E üzerinden sağdaki kümeye katıldı.' :
          left === 1 ? ' Son birleşmeyle bütün noktalar tek kümede.' : ''), labels, edges + line(points[a], points[b], true));
      edges += line(points[a], points[b]);
    }
  }

  function dbscan() {
    var labels = points.map(function () { return -1; }), visited = new Set(), cluster = -1;
    frame('Komşuları say', 'ε = 2 birim ve MinPts = 3. Noktanın kendisi de sayılır. Önce A noktasını incele.', labels);
    points.forEach(function (_, start) {
      if (visited.has(start)) return;
      var queue = [start];
      while (queue.length) {
        var i = queue.shift();
        if (visited.has(i)) continue;
        visited.add(i);
        var near = [];
        points.forEach(function (p, j) { if (dist(points[i], p) <= 2) near.push(j); });
        var action;
        if (near.length >= 3) {
          if (i === start) cluster++;
          var rescued = near.filter(function (j) { return labels[j] === -2; });
          near.forEach(function (j) {
            if (labels[j] < 0) labels[j] = cluster;
            if (!visited.has(j) && queue.indexOf(j) === -1) queue.push(j);
          });
          action = (i === start ? 'Yeni küme başlat.' : 'Çekirdek noktadan kümeyi genişlet.') +
            (rescued.length ? ' ' + members(rescued) + ' artık sınır noktası.' : '');
        } else if (labels[i] < 0) {
          labels[i] = -2;
          action = 'Şimdilik gürültü. Bir çekirdeğin çevresine girerse bu karar değişebilir.';
        } else action = 'Sınır noktası. Buradan genişleme yok.';
        frame(names[i] + ' · ' + near.length + ' komşu', 'Çemberin içinde veya sınırında ' + members(near) + ' var. ' + action,
          labels, '<circle cx="' + x(points[i]) + '" cy="' + y(points[i]) +
          '" r="64" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2" stroke-dasharray="6 4"/>');
      }
    });
    frame('İki küme ve bir gürültü noktası', 'A yeterince yoğun değildi ama B sayesinde kümeye girdi. H hiçbir çekirdeğin çevresine girmedi. K-ortalamalarda H bir kümeye atanmıştı.', labels);
  }

  ({ means: kmeans, link: singleLink, density: dbscan })[root.dataset.walk]();
  var colors = ['#5145cd','#087663','#b04413','#a83270','#2262a8','#6b5282','#406921','#85510e'];
  var at = 0;
  root.innerHTML = '<div class="walk-plot"><svg viewBox="0 0 460 342" role="img" aria-label="Kümeleme düzlemi"></svg></div>' +
    '<div class="walk-side"><div aria-live="polite"><small></small><h3></h3><p></p><div class="walk-groups"></div></div>' +
    '<div class="walk-actions"><button type="button" class="btn">Geri</button><button type="button" class="btn primary">İleri</button>' +
    '<button type="button" class="btn">Başa dön</button></div></div>';
  var buttons = root.querySelectorAll('button');
  var grid = '';
  for (var col = 0; col <= 13; col++) {
    grid += '<path d="M' + x([col]) + ' 20v288"/><text x="' + x([col]) + '" y="332">' + col + '</text>';
  }
  for (var row = 0; row <= 9; row++) {
    grid += '<path d="M25 ' + y([0,row]) + 'h416"/><text x="10" y="' + (y([0,row])+5) + '">' + row + '</text>';
  }
  function render() {
    var f = frames[at], groups = new Map();
    var diagram = points.map(function (p, i) {
      var k = f.groups[i];
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(i);
      return '<g transform="translate(' + x(p) + ' ' + y(p) + ')"><circle r="14" fill="' +
        (k === -1 ? '#596579' : k === -2 ? '#b32138' : colors[k]) + '"/><text y="6" fill="white" font-weight="700">' + names[i] + '</text></g>';
    }).join('');
    root.querySelector('svg').innerHTML = '<g class="walk-grid">' + grid + '</g>' + f.overlay + diagram;
    root.querySelector('small').textContent = 'Adım ' + (at + 1) + ' / ' + frames.length;
    root.querySelector('h3').textContent = f.title;
    root.querySelector('p').textContent = f.text;
    var legend = root.querySelector('.walk-groups');
    legend.textContent = '';
    groups.forEach(function (ids, k) {
      var entry = document.createElement('span');
      entry.style.borderColor = k < 0 ? 'var(--muted)' : colors[k];
      entry.textContent = (k === -1 ? 'Bekliyor' : k === -2 ? 'Gürültü' : 'K' + (k + 1)) + ' · ' + members(ids);
      legend.appendChild(entry);
    });
    buttons[0].disabled = buttons[2].disabled = at === 0;
    buttons[1].disabled = at === frames.length - 1;
  }
  buttons[0].onclick = function () { at--; render(); };
  buttons[1].onclick = function () { at++; render(); };
  buttons[2].onclick = function () { at = 0; render(); };
  render();
})();
