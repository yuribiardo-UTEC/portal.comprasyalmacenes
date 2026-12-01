/* Previsión de combustibles: visor del flujograma, modelos de comunicación y lista de verificación.
   Solo guarda en el navegador el estado de las casillas, por ejercicio (claves pc-checklist-AAAA)
   y el último ejercicio elegido (pc-checklist-year). No guarda datos institucionales ni personales. */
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

  /* ---------- Modelos de comunicación ---------- */
  var modelsEl = document.getElementById('pc-models');
  if (modelsEl) {
    var MODELS = {};
    try { MODELS = JSON.parse(modelsEl.textContent); } catch (e) { MODELS = {}; }
    var fEj = document.getElementById('m-ejercicio');
    var fPl = document.getElementById('m-plazo');
    var blocks = Array.prototype.slice.call(document.querySelectorAll('.pc-model'));
    function render() {
      var ej = (fEj.value || '').trim() || '[AAAA]';
      var pl = (fPl.value || '').trim() || '[día, fecha y hora]';
      blocks.forEach(function (b) {
        var t = MODELS[b.getAttribute('data-model')] || '';
        var adj = (b.querySelector('[data-adj]').value || '').trim() || '[documentación adjunta]';
        b.querySelector('textarea').value = t.split('{ejercicio}').join(ej).split('{plazo}').join(pl).split('{adjuntos}').join(adj);
      });
    }
    [fEj, fPl].forEach(function (i) { i.addEventListener('input', render); });
    blocks.forEach(function (b) {
      b.querySelector('[data-adj]').addEventListener('input', render);
      var msg = b.querySelector('.pc-msg');
      b.querySelector('[data-copy]').addEventListener('click', function () {
        var ta = b.querySelector('textarea');
        function ok() { msg.textContent = 'Texto copiado.'; setTimeout(function () { msg.textContent = ''; }, 2500); }
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(ta.value).then(ok, function () { ta.select(); document.execCommand('copy'); ok(); });
        } else { ta.select(); document.execCommand('copy'); ok(); }
      });
      b.querySelector('[data-save]').addEventListener('click', function () {
        var ta = b.querySelector('textarea');
        var ej = (fEj.value || '').trim();
        var name = this.getAttribute('data-save') + (ej ? '_' + ej : '') + '.txt';
        var blob = new Blob([ta.value + '\n'], { type: 'text/plain;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
      });
    });
    render();
  }

  /* ---------- Lista de verificación ---------- */
  var box = document.querySelector('.chk');
  if (!box) return;
  var inputs = Array.prototype.slice.call(box.querySelectorAll('input[type="checkbox"]'));
  var fill = document.querySelector('.chk__fill');
  var pct = document.querySelector('.chk__pct');
  var meter = document.querySelector('.chk__meter');
  var sel = document.getElementById('chk-year');

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento: la lista funciona igual */ } }
  function del(k) { try { localStorage.removeItem(k); } catch (e) { /* nada */ } }

  // Ejercicio que se prepara: la recopilación de noviembre del año A corresponde al ejercicio A + 1.
  var now = new Date();
  var next = now.getFullYear() + (now.getMonth() >= 11 ? 2 : 1);
  var first = 2027, last = Math.max(next + 2, 2029);
  for (var y = last; y >= first; y--) {
    var o = document.createElement('option'); o.value = String(y); o.textContent = String(y); sel.appendChild(o);
  }
  // Migra el avance guardado por la versión anterior (sin ejercicio) al ejercicio 2027.
  var legacy = get('pc-checklist-v1');
  if (legacy !== null) { if (get('pc-checklist-2027') === null) set('pc-checklist-2027', legacy); del('pc-checklist-v1'); }
  var stored = get('pc-checklist-year');
  sel.value = (stored && sel.querySelector('option[value="' + stored + '"]')) ? stored : String(next);
  function key() { return 'pc-checklist-' + sel.value; }
  function load() { try { return JSON.parse(get(key()) || '[]'); } catch (e) { return []; } }
  function save(ids) { set(key(), JSON.stringify(ids)); }
  function apply() {
    var saved = load();
    inputs.forEach(function (i) { i.checked = saved.indexOf(i.getAttribute('data-id')) !== -1; });
    update();
  }
  sel.addEventListener('change', function () { set('pc-checklist-year', sel.value); apply(); });

  function update() {
    var done = inputs.filter(function (i) { return i.checked; });
    var p = inputs.length ? Math.round(done.length * 100 / inputs.length) : 0;
    fill.style.width = p + '%';
    pct.textContent = 'Ejercicio ' + sel.value + ': ' + p + ' % · ' + done.length + ' de ' + inputs.length;
    meter.setAttribute('aria-valuenow', String(p));
    Array.prototype.forEach.call(box.querySelectorAll('.chk__group'), function (g) {
      var all = g.querySelectorAll('input'), ok = g.querySelectorAll('input:checked');
      var c = g.querySelector('.chk__count');
      if (c) c.textContent = '(' + ok.length + '/' + all.length + ')';
      g.classList.toggle('is-done', all.length > 0 && ok.length === all.length);
    });
    save(done.map(function (i) { return i.getAttribute('data-id'); }));
  }
  inputs.forEach(function (i) { i.addEventListener('change', update); });
  document.getElementById('chk-reset').addEventListener('click', function () {
    inputs.forEach(function (i) { i.checked = false; });
    update();
  });
  document.getElementById('chk-print').addEventListener('click', function () {
    document.body.classList.add('print-checklist');
    window.print();
  });
  window.addEventListener('afterprint', function () { document.body.classList.remove('print-checklist'); });
  apply();
})();
