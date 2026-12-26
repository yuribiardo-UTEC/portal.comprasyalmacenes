"""Verifica los enlaces del portal: archivos, anclas y sitios externos.
Uso: python herramientas/verificar_enlaces.py [--sin-externos]
Termina con error si falta un archivo o un ancla, o si un sitio externo
responde 404 o 410. Las planillas con permiso (401/403) no son un error y
los sitios que no responden se informan como aviso.
"""
import pathlib, re, sys, urllib.error, urllib.parse, urllib.request

RAIZ = pathlib.Path(__file__).resolve().parent.parent
paginas = {p.name: p.read_text(encoding="utf-8") for p in RAIZ.glob("*.html")}
ids = {n: set(re.findall(r'\bid="([^"]+)"', t)) for n, t in paginas.items()}
errores, avisos, externos = [], [], {}


def interno(origen, destino):
    ruta, _, ancla = destino.partition("#")
    ruta = urllib.parse.unquote(ruta.split("?")[0]) or origen
    if not (RAIZ / ruta).exists():
        errores.append(f"{origen}: no existe {ruta}")
    elif ancla and ruta in ids and ancla not in ids[ruta]:
        errores.append(f"{origen}: no existe el ancla {ruta}#{ancla}")


for nombre, texto in paginas.items():
    for destino in re.findall(r'(?:href|src|poster)="([^"]+)"', texto):
        if destino.startswith(("http://", "https://")):
            externos.setdefault(destino.replace("&amp;", "&").split("#")[0], nombre)
        elif not re.match(r"[a-z]+:", destino):
            interno(nombre, destino)
for destino in re.findall(r'\bu: "([^"]+)"', (RAIZ / "assets/js/app.js").read_text(encoding="utf-8")):
    interno("buscador", destino)

if "--sin-externos" not in sys.argv:
    for url, nombre in externos.items():
        try:
            pedido = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (verificacion de enlaces)"})
            urllib.request.urlopen(pedido, timeout=25).close()
        except urllib.error.HTTPError as e:
            (errores if e.code in (404, 410) else avisos).append(f"{nombre}: {url} responde {e.code}")
        except Exception as e:
            avisos.append(f"{nombre}: {url} no responde ({type(e).__name__})")

print(f"{len(paginas)} páginas, {len(externos)} enlaces externos")
for a in avisos: print("AVISO", a)
for e in errores: print("ERROR", e)
sys.exit(1 if errores else 0)
