/* =========================================================
   Portal de Compras y Almacenes · V5.1 · app.js
   JavaScript sin dependencias. El sitio se puede leer y
   navegar sin JavaScript; este archivo agrega el menú móvil
   y el buscador.
   ========================================================= */

/* EDITAR AQUÍ: datos generales que se muestran en todas las páginas */
const CONFIG = {
  version: "V5.1",
  correo: "comprasyalmacenes.suministros@imm.gub.uy"
};

/* EDITAR AQUÍ: índice del buscador.
   t: título · p: página · u: enlace · k: palabras clave */
const SEARCH_INDEX = [
  { t: "Planificación anual: adquisiciones planificadas y previsión de combustibles", p: "Planificación anual", u: "planificacion.html", k: "planificacion anual" },
  { t: "Adquisiciones planificadas 2027", p: "Planificación anual", u: "planificacion.html#adquisiciones", k: "planificacion anual adquisiciones 2027 historico consumos compras mantenimiento almacenes en preparacion" },
  { t: "Plan borrador y cronograma 2027 (alta rotación, centralizadas)", p: "Planificación", u: "planificacion.html#documentos-plan", k: "plan borrador adquisiciones 2027 flota cronograma tentativo centralizadas alta rotacion repuestos consumibles" },
  { t: "Inicio", p: "Inicio", u: "index.html", k: "inicio portal mantenimiento compras trabajo conjunto" },
  { t: "¿Por dónde empiezo?", p: "Inicio", u: "como-empezar.html", k: "empezar empiezo orientacion guia necesito" },
  { t: "Procedimientos PR-01 a PR-04", p: "Procedimientos", u: "procedimientos.html", k: "procedimientos guias circuito pr01 pr02 pr03 pr04" },
  { t: "Diferencias entre compra descentralizada y centralizada", p: "Procedimientos", u: "procedimientos.html#comparacion", k: "diferencia comparacion descentralizada centralizada u5320 escribano pliego" },
  { t: "PR-01 Compras descentralizadas", p: "Procedimientos", u: "pr-01.html", k: "pr-01 pr01 descentralizada compra solicitud publicacion tres dias u5881 informe tecnico adjudicacion" },
  { t: "PR-02 Compras centralizadas", p: "Procedimientos", u: "pr-02.html", k: "pr-02 pr02 centralizada u5320 escribano pliego condiciones validar adjudicacion" },
  { t: "PR-03 Utilización de servicios contratados", p: "Procedimientos", u: "pr-03.html", k: "pr-03 pr03 servicio contratado pedido sap saldo remito conformidad hoja de servicio" },
  { t: "Cómo pedir un servicio contratado", p: "PR-03", u: "pr-03.html#como-pedir", k: "pedir servicio correo jefatura unidad sim matricula urgencia" },
  { t: "PR-04 Compras directas sin publicación y por excepción", p: "Procedimientos", u: "pr-04.html", k: "pr-04 pr04 sin publicacion excepcion cde tocaf articulo 33 literal d causal desarme urgencia exclusividad" },
  { t: "Criterios según el monto estimado", p: "PR-04", u: "pr-04.html#montos", k: "monto montos tope topes 2027 tramo limite cotizaciones tres 35 65 100 lit c calcular consultar" },
  { t: "Montos límites TOCAF 2027 (INE, PDF)", p: "Modelos y documentos", u: "documentos.html#marco", k: "tocaf topes montos limites 2027 ine normativa licitacion abreviada concurso de precios" },
  { t: "Causales del art. 33, lit. D", p: "PR-04", u: "pr-04.html#causales", k: "causal numeral 7 desarme 3 exclusividad 10 urgencia 2 desierto 12 escasez" },
  { t: "Creación y aceptación de hojas de entrada de servicios en SAP", p: "Guías y tutoriales", u: "guias.html#hoja-entrada-servicios-sap", k: "tutorial guia pdf hoja de entrada servicios sap aceptacion facturacion facturar" },
  { t: "Guías y tutoriales", p: "Guías y tutoriales", u: "guias.html", k: "guias tutoriales videos instructivos capacitacion" },
  { t: "Previsión de combustibles", p: "Previsión de combustibles", u: "prevision-combustibles.html", k: "prevision combustibles combustible gasoil nafta vales conve contrato marco anual flujograma plantilla control memoria checklist lista verificacion" },
  { t: "Modelos y documentos", p: "Modelos y documentos", u: "documentos.html", k: "modelos documentos word descargar plantillas pdf" },
  { t: "Anexo de artículos (requisitos y especificaciones técnicas)", p: "Modelos y documentos", u: "documentos.html#modelos", k: "anexo articulos ret requisitos especificaciones tecnicas repuestos bienes word" },
  { t: "Anexo de servicios (requisitos y especificaciones técnicas)", p: "Modelos y documentos", u: "documentos.html#modelos", k: "anexo servicios ret requisitos especificaciones tecnicas word" },
  { t: "Constancia de recepción de muestras", p: "Modelos y documentos", u: "documentos.html#modelos", k: "constancia recepcion muestras word" },
  { t: "Intimación por incumplimiento de entrega", p: "Modelos y documentos", u: "documentos.html#modelos", k: "intimacion entrega incumplimiento proveedor atraso word" },
  { t: "Protocolo de Actuación de Almacenes y Compras", p: "Modelos y documentos", u: "documentos.html#marco", k: "protocolo documento marco numerales" },
  { t: "Servicios contratados: Dashboard de Cuentas Corrientes", p: "Servicios contratados", u: "servicios.html", k: "dashboard cuentas corrientes google sheets planilla consumo saldo servicios" },
  { t: "Seguimientos de Compras Mantenimiento", p: "Seguimiento de Compras de Artículos", u: "seguimiento.html", k: "seguimiento estado solicitudes compras SP solicitud de pedido retenida grabada adjudicada tablero etapa inicio en proceso finalizada flujo mapa de calor registro planilla google sheets" },
  { t: "Cómo empezar una solicitud", p: "Cómo empezar", u: "como-empezar.html", k: "iniciar empezar solicitud necesidad justificacion cantidades plazo prioridad documentacion tecnica" },
  { t: "Preguntas frecuentes y contacto", p: "Preguntas frecuentes", u: "preguntas.html", k: "preguntas frecuentes dudas contacto correo consulta" },
  { t: "Previsión de combustibles: procedimiento paso a paso", p: "Previsión de combustibles", u: "prevision-combustibles.html#procedimiento", k: "procedimiento pasos solicitud prevision consolidacion elevacion plazo" },
  { t: "Previsión de combustibles: flujograma", p: "Previsión de combustibles", u: "prevision-combustibles.html#flujograma", k: "flujograma diagrama flujo combustibles" },
  { t: "Previsión de combustibles: lista de verificación por ejercicio", p: "Previsión de combustibles", u: "prevision-combustibles.html#checklist-sec", k: "lista verificacion checklist control ejercicio imprimir" },
  { t: "Previsión de combustibles: plantilla de control (Excel)", p: "Previsión de combustibles", u: "prevision-combustibles.html#herramientas", k: "plantilla excel control herramientas xlsx" },
  { t: "Previsión de combustibles: nuevo ejercicio, cronograma y modelos de comunicación", p: "Previsión de combustibles", u: "prevision-combustibles.html#nuevo", k: "nuevo ejercicio cronograma modelo correo recordatorio actuacion elevacion" },
  { t: "Previsión de combustibles: memoria y lecciones aprendidas", p: "Previsión de combustibles", u: "prevision-combustibles.html#memoria", k: "memoria 2027 antecedentes lecciones aprendidas historico" },
  { t: "Previsión de combustibles: descargas y kit", p: "Previsión de combustibles", u: "prevision-combustibles.html#descargas", k: "descargas kit zip guia pdf" },
  { t: "Planilla descargable para realizar los Estudios Técnicos", p: "Modelos y documentos", u: "documentos.html#modelos", k: "estudio tecnico planilla excel comparar ofertas proveedor precio conformidad mantenimiento de oferta modelo" },
  { t: "Flujograma: desde la SP hasta la adjudicación (PDF)", p: "Seguimiento de Compras de Artículos", u: "seguimiento.html#flujograma", k: "flujograma flujo sp adjudicacion retenida grabada sap solped zas pasos" },
  { t: "Tablero de compras V7 · piloto (Google Sheets)", p: "Seguimiento de Compras de Artículos", u: "seguimiento.html#registro", k: "tablero v7 piloto registro sp solped zas estado" },
  { t: "Artículos críticos: lubricantes, urea, baterías, filtros, neumáticos", p: "Seguimiento de Compras de Artículos", u: "seguimiento.html", k: "criticos prioridad lubricantes aceites hidraulicos urea baterias filtros neumaticos" },
  { t: "Servicios críticos: recauchutaje de neumáticos e ITV", p: "Servicios contratados", u: "servicios.html", k: "criticos prioridad recauchutaje neumaticos itv inspeccion tecnica" },
  { t: "Fondos permanentes (en preparación)", p: "Fondos permanentes", u: "fondos-permanentes.html", k: "fondos permanentes caja chica efectivo rendicion en preparacion" },
  { t: "Criterios de publicación, protección y acceso a la información", p: "Uso responsable de la información", u: "criterios.html", k: "criterios publicacion proteccion acceso informacion datos personales uso interno permisos 18331 18381 guia pdf" },
  { t: "Solicitar una compra", p: "¿Qué necesitás hacer?", u: "como-empezar.html", k: "solicitar compra solicitud pedido comprar" },
  { t: "Utilizar un servicio contratado", p: "¿Qué necesitás hacer?", u: "servicios.html", k: "utilizar servicio contratado pedir servicio conformidad consumo" },
  { t: "Consultar el estado de una compra", p: "¿Qué necesitás hacer?", u: "seguimiento.html", k: "estado compra seguimiento tablero sp solped" },
  { t: "Cómo trabajamos juntos: roles de Mantenimiento y Compras", p: "Solicitar una compra", u: "como-empezar.html#juntos", k: "roles quien hace que mantenimiento compras trabajo conjunto" }
];

(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* Datos de configuración */
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var v = CONFIG[el.getAttribute("data-cfg")];
    if (v) { el.textContent = v; }
  });

  /* Compatibilidad V5.0: anclas del Inicio anterior que pasaron a otras páginas */
  var MOVED = { "#juntos": "como-empezar.html#juntos", "#por-donde": "index.html#accesos", "#por-donde-t": "index.html#accesos", "#sobre": "criterios.html", "#atajos": "index.html#accesos" };
  if (document.body.classList.contains("home") && MOVED[window.location.hash]) { window.location.replace(MOVED[window.location.hash]); }

  /* Menú desplegable (todas las pantallas) */
  var toggle = document.querySelector(".nav-toggle");
  var side = document.getElementById("menu");
  function setMenu(open, focusToggle) {
    toggle.setAttribute("aria-expanded", String(open));
    side.classList.toggle("is-open", open);
    if (!open && focusToggle) { toggle.focus(); }
  }
  if (toggle && side) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setMenu(open, false);
      if (open) { var first = side.querySelector("input, a"); if (first) { first.focus(); } }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && side.classList.contains("is-open")) { setMenu(false, true); }
    });
    document.addEventListener("click", function (e) {
      if (side.classList.contains("is-open") && !side.contains(e.target) && !toggle.contains(e.target)) { setMenu(false, false); }
    });
  }

  /* Buscador: funciona en cada formulario .search de la página
     (menú lateral y, en Inicio, el buscador principal) */
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function setup(form) {
    var input = form.querySelector("input[type=search]");
    var list = form.querySelector(".search-results");
    if (!input || !list) { return; }
    form.hidden = false;
    function render(q) {
      list.innerHTML = "";
      if (q.length < 2) { list.hidden = true; return; }
      var words = norm(q).split(/\s+/).filter(Boolean);
      var hits = SEARCH_INDEX.filter(function (it) {
        var hay = norm(it.t + " " + it.p + " " + it.k);
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      }).slice(0, 8);
      if (!hits.length) {
        var li = document.createElement("li");
        li.className = "r-empty";
        li.textContent = "Sin resultados. Probá con otra palabra o escribí a Compras.";
        list.appendChild(li);
      }
      hits.forEach(function (it) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = it.u;
        var t = document.createElement("span"); t.className = "r-t"; t.textContent = it.t;
        var p = document.createElement("span"); p.className = "r-p"; p.textContent = it.p;
        a.appendChild(t); a.appendChild(p); li.appendChild(a); list.appendChild(li);
      });
      list.hidden = false;
    }
    input.addEventListener("input", function () { render(input.value.trim()); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { var f = list.querySelector("a"); if (f) { e.preventDefault(); f.focus(); } }
      if (e.key === "Escape") { input.value = ""; render(""); }
    });
    list.addEventListener("keydown", function (e) {
      var links = Array.prototype.slice.call(list.querySelectorAll("a"));
      var i = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); if (i > 0) { links[i - 1].focus(); } else { input.focus(); } }
      if (e.key === "Escape") { input.focus(); input.value = ""; render(""); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = list.querySelector("a");
      if (f) { window.location.href = f.getAttribute("href"); }
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("form.search"), setup);
})();
