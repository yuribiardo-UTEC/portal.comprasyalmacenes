/* Consulta de tramo del PR-04. Lee el tope de #tramos (data-tope) y marca
   la fila de la tabla. No guarda ni envía el monto. */
(function () {
  "use strict";
  var c = document.getElementById("tramos");
  if (!c) { return; }
  var tope = Number(c.getAttribute("data-tope")), anio = c.getAttribute("data-anio");
  var input = c.querySelector("input"), marca = c.querySelector(".tramos__marca"), res = c.querySelector(".tramos__res");
  var filas = Array.prototype.slice.call(document.querySelectorAll("#montos tbody tr"));
  var segs = Array.prototype.slice.call(c.querySelectorAll(".tramos__escala i"));
  var inicial = res.textContent;
  if (filas.length !== 4 || !tope) { return; }
  c.hidden = false;
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  input.addEventListener("input", function () {
    /* se descartan centavos escritos con coma */
    var d = input.value.split(",")[0].replace(/\D/g, "").slice(0, 10);
    var n = Number(d);
    if (input.value.indexOf(",") === -1) { input.value = d ? fmt(n) : ""; }
    filas.concat(segs).forEach(function (x) { x.classList.remove("activo"); });
    if (!n) { c.classList.remove("con-monto"); res.textContent = inicial; return; }
    var t = [Math.round(tope * 0.35), Math.round(tope * 0.65), tope];
    var i = n <= t[0] ? 0 : n <= t[1] ? 1 : n <= t[2] ? 2 : 3;
    filas[i].classList.add("activo"); segs[i].classList.add("activo"); c.classList.add("con-monto");
    /* el 86 % del ancho representa hasta el tope; el resto, lo que lo supera */
    marca.style.left = (n <= tope ? n / tope * 86 : Math.min(98, 88 + n / tope * 2)) + "%";
    res.textContent = "";
    var b = document.createElement("strong");
    b.textContent = filas[i].children[1].textContent + ". ";
    res.appendChild(b);
    res.appendChild(document.createTextNode(filas[i].children[2].textContent + " (Montos " + anio + ")"));
  });
})();
