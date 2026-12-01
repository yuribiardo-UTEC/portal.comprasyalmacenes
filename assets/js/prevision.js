/* Previsión de combustibles: visor del flujograma y lista de verificación.
   Solo guarda en el navegador el estado de las casillas (clave pc-checklist-v1). */
(function () {
  'use strict';

  /* ---------- Flujograma: ampliar, reducir, ajustar, pantalla completa ---------- */
  var flujo = document.getElementById('flujo');
  if (flujo) {
    var view = flujo.querySelector('.flujo__view');
    var svg = flujo.querySelector('.flujo__svg');
    var lvl = flujo.querySelector('.flujo__lvl');
    var zoom = 1;
    var BASE = 760; // ancho natural del dibujo
    function fitWidth() { return Math.max(0.2, (view.clientWidth - 2) / BASE); }
    function apply() {
      svg.style.width = Math.round(BASE * zoom) + 'px';
      lvl.textContent = Math.round(zoom * 100) + ' %';
    }
    function setZoom(z) { zoom = Math.min(4, Math.max(0.3, z)); apply(); }
    flujo.addEventListener('click', function (e) {
      var b = e.target.closest('[data-zoom]');
      if (!b) return;
      var a = b.getAttribute('data-zoom');
      if (a === 'in') setZoom(zoom * 1.25);
      else if (a === 'out') setZoom(zoom / 1.25);
      else if (a === 'fit') setZoom(fitWidth());
      else if (a === 'full') {
        var req = flujo.requestFullscreen || flujo.webkitRequestFullscreen;
        if (document.fullscreenElement || document.webkitFullscreenElement) {
          (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        } else if (req) {
          req.call(flujo);
        } else {
          window.open(flujo.getAttribute('data-src') || svg.getAttribute('data-src') || '#', '_blank');
        }
      }
    });
    document.addEventListener('fullscreenchange', function () { setTimeout(function () { setZoom(fitWidth()); }, 60); });
    setZoom(Math.min(1, fitWidth()));
  }

  /* ---------- Lista de verificación ---------- */
  var box = document.querySelector('.chk');
  if (!box) return;
  var KEY = 'pc-checklist-v1';
  var inputs = Array.prototype.slice.call(box.querySelectorAll('input[type="checkbox"]'));
  var fill = document.querySelector('.chk__fill');
  var pct = document.querySelector('.chk__pct');
  var meter = document.querySelector('.chk__meter');

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }
  function save(ids) {
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) { /* sin almacenamiento: la lista funciona igual */ }
  }
  function update() {
    var done = inputs.filter(function (i) { return i.checked; });
    var p = inputs.length ? Math.round(done.length * 100 / inputs.length) : 0;
    fill.style.width = p + '%';
    pct.textContent = p + ' % · ' + done.length + ' de ' + inputs.length;
    meter.setAttribute('aria-valuenow', String(p));
    Array.prototype.forEach.call(box.querySelectorAll('.chk__group'), function (g) {
      var all = g.querySelectorAll('input'), ok = g.querySelectorAll('input:checked');
      var c = g.querySelector('.chk__count');
      if (c) c.textContent = '(' + ok.length + '/' + all.length + ')';
      g.classList.toggle('is-done', all.length > 0 && ok.length === all.length);
    });
    save(done.map(function (i) { return i.getAttribute('data-id'); }));
  }
  var saved = load();
  inputs.forEach(function (i) {
    if (saved.indexOf(i.getAttribute('data-id')) !== -1) i.checked = true;
    i.addEventListener('change', update);
  });
  document.getElementById('chk-reset').addEventListener('click', function () {
    inputs.forEach(function (i) { i.checked = false; });
    update();
  });
  document.getElementById('chk-print').addEventListener('click', function () {
    document.body.classList.add('print-checklist');
    window.print();
  });
  window.addEventListener('afterprint', function () { document.body.classList.remove('print-checklist'); });
  update();
})();
