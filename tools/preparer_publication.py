#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rassemble dans un dossier ce qui doit être en ligne, et rien d'autre.

Usage : python3 tools/preparer_publication.py DOSSIER
DOSSIER ne doit pas exister, ou être vide. Le script s'arrête avec une erreur si
un fichier JSON est illisible ou si une page renvoie vers un fichier du site absent.
Les fichiers cachés (.htaccess compris) ne sont jamais copiés : ceux du serveur restent.
"""
import json, os, re, shutil, subprocess, sys
from urllib.parse import unquote, urlsplit

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOSSIERS = ("assets", "briefings", "ch", "fr", "infographies", "observatoires", "trajectoires")
FICHIERS = ("robots.txt", "sitemap.xml")
PAS_EN_LIGNE = ("styleguide.html",)
SITE = "observatoire.naullynicolas.ch"


def a_publier(f):
    if any(p.startswith(".") for p in f.split("/")):
        return False
    if "/" in f:
        return f.split("/")[0] in DOSSIERS
    return f in FICHIERS or (f.endswith(".html") and f not in PAS_EN_LIGNE)


def liens_casses(sortie, pages):
    casses = []
    for p in pages:
        s = open(os.path.join(sortie, p), encoding="utf-8").read()
        s = re.sub(r"<script\b(?![^>]*\bsrc=)[^>]*>.*?</script>|<!--.*?-->", "", s, flags=re.S)
        for lien in re.findall(r"<(?:a|link|script|img|source|iframe)\b[^>]*?\s(?:href|src)=\"([^\"]+)\"", s):
            u = urlsplit(lien)
            if (u.scheme or u.netloc) and u.netloc != SITE or "{" in lien or not u.path:
                continue
            base = "" if u.path.startswith("/") else os.path.dirname(p)
            cible = os.path.normpath(os.path.join(sortie, base, unquote(u.path).lstrip("/")))
            if os.path.isdir(cible):
                cible = os.path.join(cible, "index.html")
            if not os.path.isfile(cible):
                casses.append(f"{p} -> {lien}")
    return casses


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sortie = os.path.abspath(sys.argv[1])
    if os.path.isdir(sortie) and os.listdir(sortie):
        sys.exit(f"{sortie} n'est pas vide")
    suivis = subprocess.run(["git", "ls-files", "-z"], cwd=RACINE, check=True, capture_output=True).stdout
    liste = [f for f in suivis.decode().split("\0") if f and a_publier(f)]
    for f in liste:
        os.makedirs(os.path.dirname(os.path.join(sortie, f)), exist_ok=True)
        shutil.copyfile(os.path.join(RACINE, f), os.path.join(sortie, f))
    erreurs = []
    for f in liste:
        if f.endswith(".json"):
            try:
                json.load(open(os.path.join(sortie, f), encoding="utf-8"))
            except ValueError as e:
                erreurs.append(f"JSON illisible, {f} : {e}")
    erreurs += ["lien cassé, " + c for c in liens_casses(sortie, [f for f in liste if f.endswith(".html")])]
    if erreurs:
        sys.exit("\n".join(erreurs))
    poids = sum(os.path.getsize(os.path.join(sortie, f)) for f in liste) / 1e6
    print(f"{len(liste)} fichiers prêts, {poids:.0f} Mo")


if __name__ == "__main__":
    main()
