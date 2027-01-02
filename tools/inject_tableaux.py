#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Injecte la charte Ciel & Marine dans les deux tableaux de bord treemap.

Pages : ch/index.html (Suisse) et fr/index.html (France).
  - assets/ciel-marine-tableaux.css  -> bloc <style> juste avant <body>
  - assets/ciel-marine-tableaux.js   -> bloc <script> juste avant </body>

Les deux pages reçoivent exactement les mêmes blocs : une règle ou une
fonction modifiée vaut pour les deux pays. Idempotent : un bloc existant
est remplacé. Opère par indices de chaîne, sans toucher aux données inline.

Usage :  python3 tools/inject_tableaux.py            (injecte ou met à jour)
         python3 tools/inject_tableaux.py --remove   (retire les deux blocs)
         python3 tools/inject_tableaux.py --check    (vérifie, sans écrire)
"""
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ["ch/index.html", "fr/index.html"]
CSS = "assets/ciel-marine-tableaux.css"
JS = "assets/ciel-marine-tableaux.js"
CSS_BEGIN, CSS_END = '<style id="cmTableaux">/* CMT:BEGIN */', '/* CMT:END */</style>'
JS_BEGIN, JS_END = '<script id="cmTableauxJs">/* CMT:BEGIN */', '/* CMT:END */</script>'


def read(rel):
    return io.open(os.path.join(ROOT, rel), encoding="utf-8").read()


def strip(s, begin, end):
    while begin in s:
        a = s.index(begin)
        b = s.index(end, a) + len(end)
        if s[b:b + 1] == "\n":
            b += 1
        s = s[:a] + s[b:]
    return s


def inject(s, css, js):
    s = strip(strip(s, CSS_BEGIN, CSS_END), JS_BEGIN, JS_END)
    i = s.index("<body")
    s = s[:i] + CSS_BEGIN + "\n" + css.rstrip() + "\n" + CSS_END + "\n" + s[i:]
    j = s.rindex("</body>")
    s = s[:j] + JS_BEGIN + "\n" + js.rstrip() + "\n" + JS_END + "\n" + s[j:]
    return s


def main():
    css, js = read(CSS), read(JS)
    assert "</style" not in css and "</script" not in js
    mode = "--remove" if "--remove" in sys.argv else ("--check" if "--check" in sys.argv else "")
    ok = True
    for rel in PAGES:
        s = read(rel)
        out = strip(strip(s, CSS_BEGIN, CSS_END), JS_BEGIN, JS_END) if mode == "--remove" else inject(s, css.replace("url('polices.css')", "url('" + "../" * rel.count("/") + "assets/polices.css')"), js)
        if mode == "--check":
            same = out == s
            ok &= same
            print(("à jour   " if same else "à refaire") + "  " + rel)
            continue
        if out != s:
            io.open(os.path.join(ROOT, rel), "w", encoding="utf-8", newline="").write(out)
        print(("retiré   " if mode else "injecté  ") + "  " + rel)
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
