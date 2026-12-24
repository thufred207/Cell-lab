(function () {
  var FIRST = 12; // 一開始顯示的篇數
  var all = window.PUBLICATIONS || [];
  var list = document.getElementById('pub-list');
  var count = document.getElementById('count');
  var more = document.getElementById('more');
  var buttons = document.querySelectorAll('.filters button');
  var topic = 'all', open = false;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  // 作者超過 10 位時縮短，但一定保留 Chao WT
  function authors(str) {
    var a = str.split(', ');
    if (a.length > 10) {
      var i = a.indexOf('Chao WT'), last = a.length - 1;
      var out = a.slice(0, 5);
      if (i > 4 && i < last) out.push('…', 'Chao WT');
      if (i < 5 || i < last - 1) out.push('…');
      out.push(a[last]);
      a = out;
    }
    var p = document.createDocumentFragment();
    a.forEach(function (name, k) {
      if (k) p.append(', ');
      p.append(name === 'Chao WT' ? el('b', '', name) : name);
    });
    return p;
  }

  function item(p) {
    var li = el('li');
    var url = p.doi ? 'https://doi.org/' + p.doi : p.pmid ? 'https://pubmed.ncbi.nlm.nih.gov/' + p.pmid + '/' : '';
    var t = el(url ? 'a' : 'span', 't', p.title);
    t.lang = 'en';
    if (url) t.href = url;
    var m = el('p', 'm');
    m.lang = 'en';
    m.append(authors(p.authors), '. ', el('i', '', p.journal), p.ref ? ' ' + p.ref : '');
    li.append(t, m);
    return li;
  }

  function render() {
    var hits = all.filter(function (p) { return topic === 'all' || p.topic === topic; });
    var shown = open ? hits : hits.slice(0, FIRST);
    list.textContent = '';
    var year = null, ul;
    shown.forEach(function (p) {
      if (p.year !== year) {
        year = p.year;
        var box = el('div', 'year');
        ul = el('ul');
        box.append(el('h3', '', String(year)), ul);
        list.append(box);
      }
      ul.append(item(p));
    });
    count.textContent = '共 ' + hits.length + ' 篇';
    more.hidden = shown.length === hits.length;
    more.textContent = '顯示其餘 ' + (hits.length - shown.length) + ' 篇';
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      topic = b.dataset.topic;
      open = false;
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render();
    });
  });
  more.addEventListener('click', function () { open = true; render(); });
  render();
})();
