#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Envoie un dossier préparé par preparer_publication.py vers le serveur, en FTP chiffré (FTPES).

Usage : python3 tools/envoyer_site.py DOSSIER
Variables : FTP_HOTE, FTP_UTILISATEUR, FTP_MOT_DE_PASSE, FTP_DOSSIER (/ par défaut),
            MODE (simulation ou publication), NETTOYER (true ou false).

Chaque fichier part sous un nom provisoire, sa taille est comparée à l'original, puis il
remplace l'ancien : un envoi interrompu ne laisse pas de page tronquée. Rien n'est effacé,
sauf la liste ANCIENS quand NETTOYER vaut true en mode publication.
"""
import ftplib, os, ssl, sys

ANCIENS = ("src", "docs", "tools", "scripts", "templates", "schemas", "build.py", "CNAME", "CITATION.cff",
           "README.md", "CHANGELOG.md", "CONTRIBUTING.md", "SETUP-CHECKLIST.md", "LICENSE", "LICENSE-DATA",
           "styleguide.html")
ATTENDUS = ("index.html", "ch", "fr", "trajectoires", "assets")
PROVISOIRE = ".publication-en-cours"


class FTPES(ftplib.FTP_TLS):
    """Reprend la session TLS de la connexion principale, que ProFTPD exige pour les transferts."""
    def ntransfercmd(self, cmd, rest=None):
        conn, taille = ftplib.FTP.ntransfercmd(self, cmd, rest)
        return self.context.wrap_socket(conn, server_hostname=self.host, session=self.sock.session), taille


def connexion():
    ctx = ssl.create_default_context(cafile=os.environ.get("FTP_CERTIFICAT_ESSAI") or None)
    ctx.maximum_version = ssl.TLSVersion.TLSv1_2  # la reprise de session ci-dessus en dépend
    hote, _, port = os.environ["FTP_HOTE"].strip().partition(":")
    ftp = FTPES(context=ctx, timeout=60)
    ftp.connect(hote, int(port or 21))
    ftp.login(os.environ["FTP_UTILISATEUR"], os.environ["FTP_MOT_DE_PASSE"])
    ftp.prot_p()
    ftp.cwd(os.environ.get("FTP_DOSSIER") or "/")
    ftp.voidcmd("TYPE I")
    return ftp


def contenu(ftp, dossier=""):
    return [os.path.basename(n.rstrip("/")) for n in ftp.nlst(*([dossier] if dossier else []))]


def envoyer(ftp, source, cible):
    tmp = cible + PROVISOIRE
    with open(source, "rb") as f:
        ftp.storbinary("STOR " + tmp, f)
    ftp.voidcmd("TYPE I")
    recu, voulu = ftp.size(tmp), os.path.getsize(source)
    if recu != voulu:
        ftp.delete(tmp)
        raise OSError(f"{cible} : {recu} octets reçus sur {voulu}")
    ftp.rename(tmp, cible)


def supprimer(ftp, chemin):
    try:
        ftp.delete(chemin)
        return
    except ftplib.error_perm:
        pass
    for n in contenu(ftp, chemin):
        if n not in (".", ".."):
            supprimer(ftp, f"{chemin}/{n}")
    ftp.rmd(chemin)


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    site, mode = sys.argv[1], os.environ.get("MODE", "simulation")
    if mode not in ("simulation", "publication"):
        sys.exit(f"MODE inconnu : {mode}")
    for v in ("FTP_HOTE", "FTP_UTILISATEUR", "FTP_MOT_DE_PASSE"):
        if not os.environ.get(v):
            sys.exit(f"Réglage manquant : {v} (GitHub, Settings, Secrets and variables, Actions)")
    fichiers = [os.path.relpath(os.path.join(d, f), site).replace(os.sep, "/") for d, _, fs in os.walk(site) for f in fs]
    # Les ressources d'abord, les pages ensuite : une page en ligne trouve toujours ses fichiers.
    fichiers.sort(key=lambda f: (f.endswith(".html"), f))

    ftp = connexion()
    presents = contenu(ftp)
    absents = [a for a in ATTENDUS if a not in presents]
    if absents:
        sys.exit(f"Le dossier distant ne ressemble pas au site (absents : {', '.join(absents)}). Rien n'a été envoyé.")
    restes = [a for a in ANCIENS if a in presents]
    print("Connexion chiffrée, dossier distant reconnu")
    print("Anciens fichiers de travail sur le serveur :", ", ".join(restes) or "aucun")
    if mode == "simulation":
        print(f"Simulation : {len(fichiers)} fichiers seraient envoyés. Rien n'a été modifié.")
        return

    for d in sorted({os.path.dirname(f) for f in fichiers} - {""}):
        chemin = ""
        for p in d.split("/"):
            parent, chemin = chemin, f"{chemin}/{p}".lstrip("/")
            if p not in contenu(ftp, parent):
                ftp.mkd(chemin)
    for f in fichiers:
        for essai in range(3):
            try:
                envoyer(ftp, os.path.join(site, f), f)
                break
            except (OSError, EOFError, ftplib.error_temp) as e:
                if essai == 2:
                    sys.exit(f"Envoi interrompu sur {f} : {e}")
                ftp.close()
                ftp = connexion()
    print(f"{len(fichiers)} fichiers envoyés, tailles vérifiées")
    if os.environ.get("NETTOYER") == "true":
        for a in restes:
            supprimer(ftp, a)
        print("Supprimés du serveur :", ", ".join(restes) or "rien")
    ftp.quit()


if __name__ == "__main__":
    main()
