"""Dibuja las seis ilustraciones isométricas del Inicio y las inserta en
index.html, entre las marcas ILU de cada acceso.
Uso: python herramientas/ilustraciones.py
"""
import pathlib, re
RAIZ = pathlib.Path(__file__).resolve().parent.parent


class Iso:
    def __init__(s, cx, cy, u): s.cx, s.cy, s.u = cx, cy, u
    def p(s, x, y, z=0):
        return f"{s.cx + (x - y) * .866 * s.u:.1f},{s.cy + (x + y) * .5 * s.u - z * s.u:.1f}"
    def cara(s, pts, c): return f'<polygon class="{c}" points="{" ".join(s.p(*q) for q in pts)}"/>'
    def piso(s, x, y, a, b, z=0, c="f1"):
        return s.cara([(x, y, z), (x + a, y, z), (x + a, y + b, z), (x, y + b, z)], c)
    def caja(s, x, y, z, a, b, h, arriba="f0"):
        return (s.cara([(x, y + b, z), (x + a, y + b, z), (x + a, y + b, z + h), (x, y + b, z + h)], "f1")
                + s.cara([(x + a, y, z), (x + a, y + b, z), (x + a, y + b, z + h), (x + a, y, z + h)], "f2")
                + s.cara([(x, y, z + h), (x + a, y, z + h), (x + a, y + b, z + h), (x, y + b, z + h)], arriba))
    def linea(s, a, b, c="l"):
        x1, y1 = s.p(*a).split(","); x2, y2 = s.p(*b).split(",")
        return f'<line class="{c}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>'


def solicitar():
    i = Iso(112, 74, 11)
    caja = i.caja(-1.6, -1.6, .2, 3.2, 3.2, 2.7) + i.linea((0, -1.6, 2.9), (0, 1.6, 2.9)) + i.linea((0, 1.6, 2.9), (0, 1.6, 1.9))
    hoja = ('<rect class="f0" x="10" y="14" width="46" height="58" rx="4"/><path class="n" d="M44 14v10h12"/>'
            + "".join(f'<line class="t" x1="18" y1="{y}" x2="{x}" y2="{y}"/>' for y, x in ((32, 40), (40, 48), (48, 42), (56, 36)))
            + '<circle class="f2" cx="52" cy="68" r="9"/><path class="v" d="M48 68l3 3.2 5.4-6"/>')
    return i.piso(-3, -3, 6, 6) + f'<g class="m-caja">{caja}</g>{hoja}<path class="d m-flujo" d="M62 40C80 14 98 16 108 32"/><path class="n" d="M103 29l5.4 4.4 1-7"/>'


def servicio():
    i = Iso(76, 72, 9)
    def rueda(x):
        a, b = i.p(x, 2, .1).split(",")
        return f'<ellipse class="f3" cx="{a}" cy="{b}" rx="5" ry="6.4"/><ellipse class="f0" cx="{a}" cy="{b}" rx="2" ry="2.7"/>'
    camion = (i.caja(-4.6, -1.5, .5, 9.2, 3, .5) + i.caja(-4.6, -1.5, 1, 6, 3, 3.6)
              + "".join(i.linea((x, 1.5, 1), (x, 1.5, 4.6)) for x in (-3.1, -1.6, -.1))
              + i.caja(1.9, -1.5, 1, 2.6, 3, 2.6) + i.cara([(4.5, -1.1, 2.2), (4.5, 1.1, 2.2), (4.5, 1.1, 3.3), (4.5, -1.1, 3.3)], "f0")
              + i.cara([(2.5, 1.5, 2.2), (3.9, 1.5, 2.2), (3.9, 1.5, 3.3), (2.5, 1.5, 3.3)], "f0") + rueda(-2.9) + rueda(3.1))
    dientes = "".join(f'<rect class="f2" x="125.6" y="13" width="6.8" height="7" rx="1" transform="rotate({k * 45} 129 31)"/>' for k in range(8))
    return (i.piso(-6, -3.4, 12, 6.8) + f'<g class="m-camion">{camion}</g>'
            + f'<g class="m-giro">{dientes}<circle class="f2" cx="129" cy="31" r="12.5"/><circle class="f0" cx="129" cy="31" r="5"/></g>')


def estado():
    i = Iso(80, 76, 10)
    barras, puntos = "", []
    for k, h in enumerate((1.5, 2.6, 3.6, 5.2)):
        x = -3.9 + k * 2.1
        barras += f'<g class="m-barra">{i.caja(x, -.8, 0, 1.4, 1.6, h, "f0" if k < 3 else "f3")}</g>'
        puntos.append(i.p(x + .7, 0, h + 1.2))
    return (i.piso(-5, -2.6, 10, 5.2) + "".join(i.linea((-5, y, 0), (5, y, 0), "r") for y in (-1.3, 1.8)) + barras
            + f'<polyline class="d m-flujo" points="{" ".join(puntos)}"/>'
            + "".join('<circle class="f0" cx="%s" cy="%s" r="3"/>' % tuple(q.split(",")) for q in puntos))


def fondos():
    def pila(x, y, n):
        s = ""
        for k in range(n):
            t = y - k * 7
            s += (f'<g class="m-moneda"><path class="f1" d="M{x - 19} {t}v6a19 9.5 0 0 0 38 0v-6z"/>'
                  f'<ellipse class="f0" cx="{x}" cy="{t}" rx="19" ry="9.5"/><ellipse class="n" cx="{x}" cy="{t}" rx="12.5" ry="5.8"/></g>')
        return s
    i = Iso(86, 84, 10)
    rec = ('<path class="f0" d="M14 12h42v62l-5.2-4-5.3 4-5.2-4-5.3 4-5.2-4-5.3 4-5.2-4-5.3 4z"/>'
           + "".join(f'<line class="t" x1="21" y1="{y}" x2="{x}" y2="{y}"/>' for y, x in ((24, 40), (34, 48), (43, 44))) + '<line class="v" x1="34" y1="56" x2="48" y2="56"/>')
    return i.piso(-1.9, -4.1, 6.6, 6.6) + rec + pila(120, 70, 5) + pila(86, 90, 3)


def documentos():
    i = Iso(80, 84, 11)
    s = i.piso(-3.7, -3.7, 7.4, 7.4)
    for k, z in enumerate((.7, 2.2, 3.7)):
        h = i.piso(-2.4, -3, 4.8, 6, z, ("f1", "f2", "f0")[k])
        if k == 2:
            h += "".join(i.linea((-1.6, y, z), (f, y, z), "t") for y, f in ((-2, 1), (-1, 1.7), (0, 1.3), (1, 1.7)))
        s += f'<g class="m-hoja">{h}</g>'
    return s + '<circle class="f3" cx="124" cy="27" r="11"/><path class="w" d="M124 21v11M119.4 28l4.6 4.6 4.6-4.6"/>' + i.linea((0, 0, 4.1), (0, 0, 6.2), "d")


def planificacion():
    i = Iso(78, 70, 11)
    s = i.caja(-3.8, -3.4, 0, 7.6, 6.8, .7) + i.piso(-3.8, -3.4, 7.6, 1.4, .7, "f2")
    marcadas = {(1, 0), (2, 1), (4, 1), (3, 2)}
    for f in range(3):
        for c in range(5):
            s += f'<g class="{"m-dia" if (c, f) in marcadas else ""}">{i.piso(-3.4 + c * 1.4, -1.5 + f * 1.55, 1.1, 1.15, .7, "f3" if (c, f) in marcadas else "f0")}</g>'
    for x in (-2, 2): s += i.linea((x, -2.7, .7), (x, -2.7, 2), "v")
    a, b = i.p(2.75, .6, .7).split(","); a, b = float(a), float(b)
    return s + f'<g class="m-pin"><path class="f0" d="M{a:.1f} {b:.1f}c-3-7-10-11-10-19a10 10 0 0 1 20 0c0 8-7 12-10 19z"/><circle class="f3" cx="{a:.1f}" cy="{b - 19:.1f}" r="4"/></g>'


ILU = [("como-empezar", "azul", solicitar), ("servicios", "verde", servicio), ("seguimiento", "violeta", estado),
       ("fondos-permanentes", "arena", fondos), ("documentos", "celeste", documentos), ("planificacion", "teal", planificacion)]
f = RAIZ / "index.html"
t = f.read_text(encoding="utf-8")
for pag, color, dibujo in ILU:
    svg = f'<svg class="ilu" viewBox="0 0 160 120" aria-hidden="true" focusable="false">{dibujo()}</svg>'
    t, n = re.subn(rf'<a class="task[^"]*" href="{pag}\.html">(?:<span class="task__icon">.*?</span>|<!--ILU-->.*?<!--/ILU-->)',
                   lambda m: f'<a class="task task--{color}" href="{pag}.html"><!--ILU-->{svg}<!--/ILU-->', t, count=1, flags=re.S)
    assert n == 1, pag
f.write_text(t, encoding="utf-8")
print("6 ilustraciones insertadas")
