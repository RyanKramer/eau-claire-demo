/* City of Eau Claire prototype - DynamicDuo LLC */
(function(){
  'use strict';
  document.documentElement.classList.add('js');

  /* Mobile menu: disclosure button */
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {

    btn.addEventListener('click', function(){
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        btn.focus();
      }
    });
    var mq = window.matchMedia('(min-width: 861px)');
    var reset = function(){ if (mq.matches) { btn.setAttribute('aria-expanded','false'); nav.classList.remove('open'); } };
    if (mq.addEventListener) mq.addEventListener('change', reset);
  }

  /* Staff homepage editor (demo only, saved in this browser) */
  var editor = document.getElementById('editor');
  if (editor) initEditor();

  function initEditor(){
    var initial = {"notice": "", "news": [
      {"title": "2026 Outdoor Rink Update", "date": "2026-12-28", "url": "https://www.eauclairewi.gov/CivicAlerts.aspx?AID=95"},
      {"title": "City Manager's Update", "date": "2026-12-23", "url": "https://www.eauclairewi.gov/CivicAlerts.aspx?AID=93"},
      {"title": "2026 Outdoor Rinks Update", "date": "2026-12-22", "url": "https://www.eauclairewi.gov/CivicAlerts.aspx?AID=91"},
      {"title": "City of Eau Claire Update", "date": "2026-12-10", "url": "https://www.eauclairewi.gov/CivicAlerts.aspx?AID=87"}
    ]};
    var key = 'eau-claire-dynamicduo-prototype-v2';
    var copy = function(x){ return JSON.parse(JSON.stringify(x)); };
    var state = copy(initial);
    try {
      var saved = JSON.parse(localStorage.getItem(key));
      if (saved && Array.isArray(saved.news) && typeof saved.notice === 'string') state = saved;
    } catch(e){}
    var $ = function(id){ return document.getElementById(id); };
    function safeUrl(url){ try { var u = new URL(url); return u.protocol === 'https:' ? u.href : null; } catch(e){ return null; } }
    function formatDate(d){ return new Date(d + 'T12:00:00').toLocaleDateString('en-US', {year:'numeric', month:'long', day:'numeric'}); }
    function render(){
      $('notice-area').hidden = !state.notice;
      $('notice-text').textContent = state.notice;
      var list = $('news-list');
      list.replaceChildren();
      state.news.slice().sort(function(a,b){ return b.date.localeCompare(a.date); }).forEach(function(n){
        var li = document.createElement('li'), time = document.createElement('time'), div = document.createElement('div'), h = document.createElement('h3'), a = document.createElement('a');
        time.dateTime = n.date; time.textContent = formatDate(n.date);
        a.textContent = n.title; a.href = safeUrl(n.url) || 'https://www.eauclairewi.gov/';
        h.append(a); div.append(h); li.append(time, div); list.append(li);
      });
    }
    function addField(n, focus){
      var fs = document.createElement('fieldset');
      fs.className = 'news-item-fields';
      var legend = document.createElement('legend');
      fs.append(legend);
      function field(label, value, type){
        var wrap = document.createElement('div'); wrap.className = 'field';
        var input = document.createElement('input'); input.type = type; input.required = true; input.value = value;
        input.id = 'edit-' + Math.random().toString(36).slice(2);
        var l = document.createElement('label'); l.htmlFor = input.id; l.textContent = label;
        wrap.append(l, input); fs.append(wrap); return input;
      }
      var title = field('Headline', n.title, 'text'); title.maxLength = 180; title.dataset.kind = 'title';
      var date = field('Publication date', n.date, 'date'); date.dataset.kind = 'date';
      var url = field('Article link (starts with https://)', n.url, 'url'); url.dataset.kind = 'url';
      var remove = document.createElement('button'); remove.type = 'button'; remove.className = 'btn secondary'; remove.textContent = 'Remove this news item';
      remove.addEventListener('click', function(){
        fs.remove(); renumber(); $('add-news').focus();
        $('editor-status').textContent = 'News item removed from the editor. Select "Save preview changes" to update the homepage.';
      });
      fs.append(remove); $('news-fields').append(fs); renumber();
      if (focus) title.focus();
    }
    function renumber(){
      Array.prototype.forEach.call($('news-fields').children, function(f, i){
        f.querySelector('legend').textContent = 'News item ' + (i + 1);
        f.querySelector('button').textContent = 'Remove news item ' + (i + 1);
      });
    }
    function fillEditor(){ $('notice').value = state.notice; $('news-fields').replaceChildren(); state.news.forEach(function(n){ addField(n); }); }
    editor.addEventListener('submit', function(ev){
      ev.preventDefault();
      var news = Array.prototype.map.call($('news-fields').children, function(f){
        return { title: f.querySelector('[data-kind=title]').value.trim(), date: f.querySelector('[data-kind=date]').value, url: f.querySelector('[data-kind=url]').value.trim(), el: f };
      });
      var bad = news.filter(function(n){ return !n.title || !safeUrl(n.url); })[0];
      if (bad) {
        var input = bad.el.querySelector(!bad.title ? '[data-kind=title]' : '[data-kind=url]');
        input.setCustomValidity(!bad.title ? 'Enter a headline.' : 'Enter a complete article link beginning with https://.');
        input.reportValidity();
        input.addEventListener('input', function(){ input.setCustomValidity(''); }, {once:true});
        return;
      }
      state = { notice: $('notice').value.trim(), news: news.map(function(n){ return {title:n.title, date:n.date, url:n.url}; }) };
      render();
      try { localStorage.setItem(key, JSON.stringify(state)); $('editor-status').textContent = 'Preview changes saved in this browser.'; }
      catch(e){ $('editor-status').textContent = 'Preview updated. This browser could not save the changes for later.'; }
    });
    $('add-news').addEventListener('click', function(){ addField({title:'', date:new Date().toLocaleDateString('en-CA'), url:'https://www.eauclairewi.gov/'}, true); });
    $('reset').addEventListener('click', function(){
      state = copy(initial);
      try { localStorage.removeItem(key); } catch(e){}
      render(); fillEditor();
      $('editor-status').textContent = 'Original content restored.';
    });
    render(); fillEditor();
  }
})();
