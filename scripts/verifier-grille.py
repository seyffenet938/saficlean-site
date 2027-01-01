#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
verifier-grille.py — le site dit-il les mêmes prix que la fiche ?

    python3 scripts/verifier-grille.py
    python3 scripts/verifier-grille.py --autotest

POURQUOI CE SCRIPT EXISTE, ET POURQUOI EN PYTHON.
Sept fois en une journée, dans deux dépôts, le même défaut : une table qui
annonce une version que personne ne relit. L'en-tête de `lib/pricing.ts` a
annoncé « miroir de v4.8 » pendant quatre versions de la fiche. Les valeurs
étaient justes — c'est l'étiquette qui mentait, et rien ne pouvait le dire.

Trois sorties avaient été envisagées : générer l'en-tête au build, la
supprimer, ou un contrôle qui casse le build. **Les deux premières options
de build sont impossibles** : `SafiClean-Docs` est un dépôt SÉPARÉ, il
n'existe pas pendant le build Vercel. Et aucun runtime JS n'est installé
sur la machine de travail — node, npx, bun, deno, tsx : les cinq absents.
Python, lui, est là. Donc ce contrôle tourne LOCALEMENT, là où les deux
dépôts coexistent, et c'est la seule place où il peut tourner.

🔑 CE QU'IL NE FAIT PAS. Il ne compare pas des versions, il compare des
PRIX. Une étiquette de version qui correspond ne prouve rien ; des montants
qui correspondent prouvent quelque chose. C'est la leçon du matelas : les
deux nombres étaient justes et l'usage divergeait — alors ici on va chercher
les nombres, pas les numéros.

⚠️ ET IL EST ÉCRIT CONTRE SES PROPRES FAÇONS DE MENTIR (règle 17).
Mon premier extracteur, le 09/10, a mélangé les colonnes d'une table à trois
colonnes et annoncé deux écarts qui n'existaient pas. Donc ici :
  · `exige()` refuse de conclure si une table n'a pas été trouvée ou si
    elle n'a pas le bon nombre de lignes — un contrôle qui n'apparie rien
    doit CRIER, pas bénir ;
  · chaque table déclare la COLONNE qu'elle lit, explicitement ;
  · `--autotest` le fait tourner sur un cas dont la réponse est connue.
"""
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
FICHE = RACINE.parent / "SafiClean-Docs" / "05-tarifs" / "30_TARIFS.md"
MIROIR = RACINE / "lib" / "pricing.ts"

ECARTS: list[str] = []
NOTES: list[str] = []


def exige(condition, message):
    """Un socle absent ARRÊTE le contrôle. Ne jamais conclure « conforme »
    sur une table qu'on n'a pas su lire."""
    if not condition:
        sys.exit(f"❌ SOCLE ABSENT — rien n'est affirmé.\n   {message}")


def colonne_de_table(texte, titre, index_colonne, attendu):
    """Montants € de la colonne `index_colonne` de la première table sous
    `titre`. `attendu` = nombre de lignes exigé : s'il manque, on sort."""
    i = texte.find(titre)
    exige(i >= 0, f"titre introuvable dans la fiche : {titre!r}")
    valeurs = []
    for ligne in texte[i : i + 1400].splitlines():
        if not ligne.strip().startswith("|"):
            continue
        cellules = [c.strip() for c in ligne.strip().strip("|").split("|")]
        if len(cellules) <= index_colonne:
            continue
        m = re.search(r"(\d+)\s*€", cellules[index_colonne])
        if m:
            valeurs.append(int(m.group(1)))
        if len(valeurs) >= attendu:
            break
    exige(
        len(valeurs) == attendu,
        f"{titre!r} colonne {index_colonne} : {len(valeurs)} montants lus, {attendu} attendus. "
        f"La table a peut-être changé de forme — corriger le lecteur AVANT de conclure.",
    )
    return valeurs


def bloc_du_miroir(texte, cle, attendu):
    """Montants d'un objet `cle: { ... }` de pricing.ts.

    ⚠️ Appariement d'accolades, PAS une regex non gourmande : `matelas`
    contient des objets imbriqués (`bebe: { recto, rectoVerso }`) et un
    `\{(.*?)\}` s'arrête à la première accolade fermante. Ça a été attrapé
    par `exige()` au premier passage — 2 montants lus au lieu de 10 — au
    lieu de comparer dix valeurs contre deux en silence."""
    i = texte.find(cle + ":")
    exige(i >= 0, f"clé introuvable dans le miroir : {cle}")
    debut = texte.find("{", i)
    exige(debut >= 0, f"{cle} : accolade ouvrante introuvable")
    profondeur, fin = 0, None
    for j in range(debut, len(texte)):
        if texte[j] == "{":
            profondeur += 1
        elif texte[j] == "}":
            profondeur -= 1
            if profondeur == 0:
                fin = j
                break
    exige(fin is not None, f"{cle} : accolade fermante introuvable")
    valeurs = [int(x) for x in re.findall(r":\s*(\d+)", texte[debut:fin])]
    exige(
        len(valeurs) == attendu,
        f"{cle} : {len(valeurs)} montants lus, {attendu} attendus.",
    )
    return valeurs


def bascules_de_la_fiche(texte):
    """Les couples (forfait, seuil de bascule) de la table du cran ③.

    Lecteur à part parce que ses valeurs ne sont pas des entiers : un seuil
    s'écrit « au-delà de **5,4 m²** ». `colonne_de_table` ne lit que des
    montants entiers — l'y faire passer aurait rendu 54, ou rien."""
    i = texte.find("| Ligne | Forfait | Bascule au ")
    exige(i >= 0, "table des bascules du ③ introuvable dans la fiche")
    lignes = []
    for ligne in texte[i:].split("\n")[2:]:
        if not ligne.startswith("|"):
            break
        cols = [c.strip() for c in ligne.strip().strip("|").split("|")]
        if len(cols) < 3:
            break
        mf = re.search(r"(\d+)\s*€", cols[1])
        mb = re.search(r"(\d+)[,.](\d+)\s*m", cols[2])
        exige(
            mf is not None and mb is not None,
            f"ligne de bascule illisible : {ligne.strip()!r}",
        )
        lignes.append((int(mf.group(1)), float(f"{mb.group(1)}.{mb.group(2)}")))
    return lignes


def champ_du_miroir(texte, cle, champ, attendu):
    """Valeurs du champ NOMMÉ `champ` dans le bloc `cle` de pricing.ts.

    🔑 Pourquoi un lecteur de plus, et pas `bloc_du_miroir` : celui-ci lit
    TOUS les `: nombre` d'un bloc, dans l'ordre du fichier. Ça va pour une
    table homogène de cinq prix ; ça casse en silence sur un bloc qui mêle
    des prix au m², un plancher et des forfaits — il suffit qu'on ajoute un
    champ numérique ou qu'on réordonne pour que la comparaison se décale
    d'un cran et compare 65 à 50 sans rien dire. Ici on demande le champ
    par son nom : ajouter un champ ne casse rien, et en renommer un fait
    CRIER l'instrument au lieu de le rendre aveugle."""
    i = texte.find(cle)
    exige(i >= 0, f"clé introuvable dans le miroir : {cle}")
    # ⚠️ Le bloc peut s'ouvrir sur `{` (objet) OU sur `[` (tableau) :
    # `forfaitsPieces`
    # est une LISTE d'objets. Ne chercher que `{` tombait sur l'accolade du
    # PREMIER élément et ne lisait qu'un montant sur quatre. Attrapé par
    # `exige()` plutôt qu'en comparant trois prix contre un en silence.
    candidats = [p for p in (texte.find("{", i), texte.find("[", i)) if p >= 0]
    exige(bool(candidats), f"{cle} : ouvrant introuvable")
    debut = min(candidats)
    ouvrant = texte[debut]
    fermant = "}" if ouvrant == "{" else "]"
    profondeur, fin = 0, None
    for j in range(debut, len(texte)):
        if texte[j] == ouvrant:
            profondeur += 1
        elif texte[j] == fermant:
            profondeur -= 1
            if profondeur == 0:
                fin = j
                break
    exige(fin is not None, f"{cle} : {fermant!r} de fermeture introuvable")
    valeurs = [int(x) for x in re.findall(champ + r":\s*(\d+)", texte[debut:fin])]
    exige(
        len(valeurs) == attendu,
        f"{cle}.{champ} : {len(valeurs)} montants lus, {attendu} attendus. "
        f"Corriger le lecteur AVANT de conclure.",
    )
    return valeurs


def compare(nom, fiche, site):
    if fiche == site:
        print(f"  ✓ {nom:22} {fiche}")
    else:
        ECARTS.append(f"{nom} — fiche {fiche} · site {site}")
        print(f"  🔴 {nom:22} fiche={fiche}")
        print(f"     {'':22} site ={site}")


def controler(texte_fiche, texte_miroir):
    print("\nLe site dit-il les mêmes prix que la fiche ?\n")
    version = re.search(r'^version:\s*"?(v[\d.]+)"?', texte_fiche, re.M)
    print(f"  fiche : {version.group(1) if version else 'version introuvable'}\n")

    compare("Canapé tissu",
            colonne_de_table(texte_fiche, "## 🛋️ Canapé & Fauteuil", 1, 5),
            bloc_du_miroir(texte_miroir, "canape", 5))
    compare("Canapé cuir",
            colonne_de_table(texte_fiche, "#### 🆕 LE CUIR", 2, 5),
            bloc_du_miroir(texte_miroir, "canapeCuir", 5))
    compare("Chaises",
            colonne_de_table(texte_fiche, "## 🪑 Chaises rembourrées", 1, 7),
            bloc_du_miroir(texte_miroir, "chaises", 7))
    compare("Tapis synthétique",
            colonne_de_table(texte_fiche, "## 🪣 Tapis", 2, 5),
            bloc_du_miroir(texte_miroir, "tapis", 5))
    compare("Tapis délicat",
            colonne_de_table(texte_fiche, "**Sur les tapis :**", 2, 5),
            bloc_du_miroir(texte_miroir, "tapisDelicat", 5))
    compare("Tapis voie sèche",
            colonne_de_table(texte_fiche, "**Sur les tapis :**", 3, 5),
            bloc_du_miroir(texte_miroir, "tapisSec", 5))

    # Matelas : deux colonnes dans la même table, donc deux lectures.
    mat = bloc_du_miroir(texte_miroir, "matelas", 10)
    compare("Matelas recto",
            colonne_de_table(texte_fiche, "## 🛏️ Matelas", 1, 5), mat[0::2])
    compare("Matelas recto-verso",
            colonne_de_table(texte_fiche, "## 🛏️ Matelas", 2, 5), mat[1::2])

    # ── Non-textile, ajouté le 12/11/2026 avec la page « fin de chantier ».
    #
    # 🔴 POURQUOI C'EST ICI ET PAS « PLUS TARD » : la carte recZDqdhlyktcK63J
    #    reproche nommément à cet instrument d'avoir affiché vert en ne
    #    couvrant que les tables de prix, pendant que cinq divergences hors
    #    table passaient sous son radar — « un contrôle qui couvre 3 écarts
    #    sur 8 donne une fausse assurance ». Publier huit prix de plus sans
    #    les brancher ici referait exactement ça.
    compare("Nettoyage général €/m²",
            colonne_de_table(texte_fiche, "## 🧹 Nettoyage général", 2, 3),
            champ_du_miroir(texte_miroir, "NETTOYAGE_GENERAL", "prixM2", 3))
    compare("Cuisine (forfait)",
            colonne_de_table(texte_fiche, "### 🆕 LA CUISINE EST UN FORFAIT", 1, 1),
            champ_du_miroir(texte_miroir, "forfaitsPieces", "prix", 4)[:1])
    compare("Pièces d'eau",
            colonne_de_table(texte_fiche, "### 🚽 Les pièces d'eau", 1, 3),
            champ_du_miroir(texte_miroir, "forfaitsPieces", "prix", 4)[1:])
    # 🔧 CORRIGÉ LE 01/12/2026 — cet ancrage a rendu l'instrument MUET du
    # 25/11 au 01/12. La v5.51 a renommé « LE PLANCHER D'INTERVENTION » en
    # « LE SEUIL D'INTERVENTION » (arbitrage du 26/11 : « un go/no-go, pas
    # un prix »), et le `re.search` rendait None : `.group(1)` levait une
    # AttributeError qui arrêtait le script APRÈS « Pièces d'eau ». Les
    # contrôles 13 et 14 n'ont plus rien dit pendant six jours — ni oui,
    # ni non. (Même panne, même semaine, côté doc : `valider-prix-propages`,
    # réparé le 27/11 ; cette copie-ci avait été oubliée.)
    #
    # 🔑 La leçon est dans le MODE d'échec, pas dans le mot : un ancrage
    #    textuel vers une fiche qu'une autre conversation réécrit DOIT
    #    échouer en le DISANT. On accepte donc les deux mots — l'ancien
    #    reste lu pour qu'un retour en arrière de la fiche ne casse rien —
    #    et l'absence des deux devient un message, pas une trace de pile.
    socle = re.search(r"LE (?:SEUIL|PLANCHER) D'INTERVENTION\s*:\s*\*\*(\d+)\s*€",
                      texte_fiche)
    exige(
        socle is not None,
        "Ni « LE SEUIL D'INTERVENTION : **150 €** » ni son "
        "ancien nom « LE PLANCHER » ne se lisent dans la fiche. La section a "
        "été renommée : relire 30_TARIFS et réaligner cette ancre AVANT de "
        "croire un résultat au vert.",
    )
    compare("Seuil d'intervention",
            [int(socle.group(1))],
            champ_du_miroir(texte_miroir, "NETTOYAGE_GENERAL", "seuilIntervention", 1))

    # ── Dégressif (12/12), vitrerie (16/12), four et frigo (13/12), ajoutés le
    #    01/01/2027. Cet outil affichait ✅ alors que le site ignorait les deux
    #    premiers : il ne lisait que la première colonne des taux. Un vert ne
    #    vaut que pour ce qui est branché ici.
    au_dela = colonne_de_table(texte_fiche, "## 🧹 Nettoyage général", 3, 3)
    compare("Général, m² au-delà", au_dela,
            champ_du_miroir(texte_miroir, "NETTOYAGE_GENERAL", "prixM2AuDela", 3))
    palier = re.search(r"DÉGRESSIF DE SURFACE.*?Au-delà de \*\*(\d+) m²\*\*", texte_fiche)
    exige(palier is not None, "seuil du dégressif introuvable dans la fiche")
    compare("Général, seuil dégressif", [int(palier.group(1))],
            champ_du_miroir(texte_miroir, "NETTOYAGE_GENERAL", "seuilDegressifM2", 1))

    # Les repères publiés par la fiche, recalculés avec les taux DU SITE.
    reperes = re.findall(r"\*\*(\d+) m² ([①②③]) = ([\d \u202f\u00a0]+) €\*\*", texte_fiche)
    exige(len(reperes) >= 2, f"repères du dégressif : {len(reperes)} lus, 2 attendus au moins")
    plein = champ_du_miroir(texte_miroir, "NETTOYAGE_GENERAL", "prixM2", 3)
    reduit = champ_du_miroir(texte_miroir, "NETTOYAGE_GENERAL", "prixM2AuDela", 3)
    seuil = champ_du_miroir(texte_miroir, "NETTOYAGE_GENERAL", "seuilDegressifM2", 1)[0]
    attendus, calcules = [], []
    for m2, cran, prix in reperes:
        m2, k = int(m2), "①②③".index(cran)
        attendus.append(int(re.sub(r"\D", "", prix)))
        calcules.append(min(m2, seuil) * plein[k] + max(m2 - seuil, 0) * reduit[k])
    compare("Général, repères", attendus, calcules)

    vitre = re.search(r"\| \*\*Vitrerie\*\* \| \*\*(\d+) € minimum le passage\*\* · (\d+) €/m² "
                      r"jusqu'à (\d+) m², (\d+) € au-delà", texte_fiche)
    exige(vitre is not None, "ligne Vitrerie illisible dans §Ce qui s'ajoute")
    compare("Vitrerie", [int(x) for x in vitre.groups()],
            [champ_du_miroir(texte_miroir, "export const VITRERIE", c, 1)[0]
             for c in ("minimum", "taux", "jusquaM2", "tauxAuDela")])

    four = re.search(r"\| 🆕 `four-frigo` \|.*?\*\*(\d+) / (\d+) / (\d+) €\*\*", texte_fiche)
    exige(four is not None, "ligne four-frigo illisible dans la table des ancres")
    compare("Four et frigo", [int(x) for x in four.groups()],
            champ_du_miroir(texte_miroir, "export const FOUR_FRIGO", "prix", 3))

    # 🔴 CONTRÔLE 14 — LES BASCULES DU CRAN ③, AJOUTÉ LE 12/11/2026.
    #
    # La règle de sortie du m² DÉPEND DU CRAN depuis l'arbitrage de Seyffe
    # (« au 3 rentre dans le m2 », fiche v5.30) : en ① et ② la pièce est au
    # forfait, en ③ elle rentre dans le m² avec le forfait pour plancher.
    # Le seuil de bascule n'est donc pas un prix de plus, c'est un QUOTIENT
    # — forfait ÷ le €/m² du ③. (Depuis le 01/01/2027 la page ne le montre
    # plus : cuisine et pièces d'eau sont dans le m², #533.)
    #
    # 🔑 Ce que ce contrôle attrape, et aucun autre : la fiche publie les
    #    quatre seuils en clair (5,4 · 4,2 · 4,2 · 5,8). Le jour où un
    #    forfait ou le €/m² du ③ bouge, la fiche gardera ses anciens seuils
    #    et la page en affichera de nouveaux, sans qu'une seule table de
    #    prix diverge. C'est exactement la panne hors table que la carte
    #    recZDqdhlyktcK63J reproche à cet instrument.
    prix_m2_lourd = champ_du_miroir(texte_miroir, "NETTOYAGE_GENERAL", "prixM2", 3)[2]
    lignes_bascule = bascules_de_la_fiche(texte_fiche)
    exige(
        len(lignes_bascule) == 4,
        f"Bascules ③ : {len(lignes_bascule)} lignes lues, 4 attendues.",
    )
    compare(
        "Bascules au cran ③ (dérivées du forfait)",
        [b for _, b in lignes_bascule],
        [round(f / prix_m2_lourd, 1) for f, _ in lignes_bascule],
    )

    # Forfaits : un montant isolé de chaque côté.
    for nom, motif_fiche, cle in [
        # Le gras autour de « par article » a disparu en v5.21 : le lecteur
        # est devenu aveugle et ne l'a dit qu'en NOTES. On tolere les deux formes.
        ("Bouloché", r"\*\*Prix\*\*\s*\|\s*\**(\d+)\s*€\**\s*\**par article", "bouloche"),
        ("Déplacement Paris", r'id:\s*"paris".*?frais:\s*(\d+)', None),
    ]:
        if cle:
            mf = re.search(motif_fiche, texte_fiche)
            if mf:
                ms = re.search(re.escape(cle) + r":\s*\{\s*prix:\s*(\d+)", texte_miroir)
                exige(ms is not None, f"{nom} : prix introuvable dans le miroir")
                compare(nom, [int(mf.group(1))], [int(ms.group(1))])
            else:
                NOTES.append(f"{nom} : non trouvé dans la fiche, non contrôlé")


# 🔴 LES SOUDURES — AJOUTÉES LE 06/12/2026, ET ELLES NE REGARDENT PAS LA FICHE.
#
# 🔑 CE QUE LES 14 CONTRÔLES CI-DESSUS NE PEUVENT PAS VOIR, PAR CONSTRUCTION.
#    Ils comparent une table de la fiche à une table du site. Le 26/11 la
#    voie sèche portait 30 €/m² dans la fiche ET 30 €/m² dans le site :
#    « les deux côtés sont d'accord, et les deux sont faux » (#516). Un
#    comparateur ne détecte jamais ça. Seule une identité INTERNE le fait.
#
# 🔑 POURQUOI CES DEUX-LÀ, ET PAS LES SIX DE #516. Celles-ci gardent une
#    JONCTION : un article passe du forfait au €/m², et de part et d'autre
#    du seuil le prix doit être le MÊME. Si la soudure casse, un article
#    PLUS GRAND coûte MOINS CHER — le défaut exact que la règle du 19/09
#    a été écrite pour supprimer, et qui est revenu le 25/11 quand la
#    hausse a majoré les forfaits en enjambant leur taux au m².
#    ⬜ Les autres identités de #516 sont datées du 23/11 contre la v5.36
#       et plusieurs de leurs nombres ont bougé depuis : elles ne sont pas
#       recopiées ici sans être revérifiées une par une.
def soudures(texte_miroir):
    """Vérifie les continuités internes au site. Aucune lecture de la fiche."""

    def nombre(motif, nom):
        m = re.search(motif, texte_miroir)
        exige(m is not None, f"soudure {nom} : valeur introuvable dans le miroir.")
        return float(m.group(1))

    # ── ① VOIE SÈCHE : le forfait XXL et le €/m² se rejoignent au seuil ──
    seuil_sec = nombre(r"tapisSecAuM2: \{ seuilM2: (\d+)", "voie sèche (seuil)")
    m2_sec = nombre(r"tapisSecAuM2: \{ seuilM2: \d+, prixM2: ([\d.]+)", "voie sèche (€/m²)")
    xxl_sec = nombre(r"tapisSec: \{[^}]*?xxl: ([\d.]+)", "voie sèche (forfait XXL)")
    compare(f"Soudure voie sèche : {seuil_sec:.0f} m² x {m2_sec:.0f} EUR/m2",
            [int(xxl_sec)], [int(seuil_sec * m2_sec)])

    # ── ② MOQUETTE : son 1er palier rejoint le forfait tapis XXL ──
    seuil_moq = nombre(r"seuilM2: (\d+),\n\s+/\*\*", "moquette (seuil)")
    m2_moq = nombre(r"\{ min: 10, max: 50, prixM2: ([\d.]+) \}", "moquette (1er palier)")
    xxl_tapis = nombre(r"  tapis: \{[^}]*?xxl: ([\d.]+)", "tapis (forfait XXL)")
    compare(f"Soudure moquette : {seuil_moq:.0f} m² x {m2_moq:.0f} EUR/m2",
            [int(xxl_tapis)], [int(seuil_moq * m2_moq)])

    # ── ③ MOQUETTE : les paliers DESCENDENT, sans exception ──
    paliers = [float(x) for x in re.findall(r"min: \d+, max: (?:\d+|null), prixM2: ([\d.]+)",
                                            texte_miroir)]
    exige(len(paliers) == 4, f"moquette : {len(paliers)} paliers lus, 4 attendus.")
    decroissants = all(a > b for a, b in zip(paliers, paliers[1:]))
    if not decroissants:
        ECARTS.append("moquette")
        print(f"  🔴 Paliers moquette NON décroissants : {paliers}")
    else:
        print(f"  ✓ Paliers moquette décroissants  {paliers}")


def autotest():
    """Fait tourner le lecteur sur un cas dont la réponse est connue.
    🔑 Un contrôle qui ne trouve rien n'a pas prouvé qu'il n'y a rien : il a
    peut-être prouvé qu'il ne cherche pas. Ici on lui donne un faux et on
    exige qu'il le voie."""
    fiche = (
        "---\nversion: \"v9.9\"\n---\n"
        "## 🛋️ Canapé & Fauteuil\n"
        "| Type | Prix | Durée |\n|---|---|---|\n"
        "| Fauteuil | 45 € | ~25 min |\n| Canapé 2 places | 79 € | ~30 min |\n"
        "| Canapé 3 places | 89 € | ~45 min |\n| Canapé angle | 119 € | ~1h |\n"
        "| Canapé XXL | 159 € | ~1h15 |\n"
    )
    bon = 'canape: {\n fauteuil: 45,\n "2-places": 79,\n "3-places": 89,\n "angle-4-5": 119,\n "xxl-6+": 159,\n}'
    faux = bon.replace("89", "99")

    for libelle, miroir, doit_voir in (("cas juste", bon, False), ("cas faux", faux, True)):
        ECARTS.clear()
        compare("autotest",
                colonne_de_table(fiche, "## 🛋️ Canapé & Fauteuil", 1, 5),
                bloc_du_miroir(miroir, "canape", 5))
        vu = len(ECARTS) > 0
        if vu != doit_voir:
            sys.exit(
                f"❌ AUTOTEST ÉCHOUÉ sur le {libelle} : l'instrument "
                f"{'n a pas vu' if doit_voir else 'a invente'} un écart. "
                f"Ne pas se fier à sa sortie."
            )
        print(f"  ✓ autotest, {libelle} : l'instrument {'voit' if doit_voir else 'ne crie pas'}")
    ECARTS.clear()
    print("\n✅ L'instrument réagit correctement sur un cas connu.\n")


if __name__ == "__main__":
    if "--autotest" in sys.argv:
        autotest()
        sys.exit(0)

    exige(FICHE.exists(), f"fiche absente : {FICHE}. Ce contrôle a besoin des DEUX dépôts.")
    exige(MIROIR.exists(), f"miroir absent : {MIROIR}")
    autotest()
    controler(FICHE.read_text(encoding="utf-8"), MIROIR.read_text(encoding="utf-8"))
    soudures(MIROIR.read_text(encoding="utf-8"))

    for n in NOTES:
        print(f"\n  ⬜ {n}")
    if ECARTS:
        print(f"\n🔴 {len(ECARTS)} écart(s). La fiche fait foi — corriger le site.\n")
        sys.exit(1)
    print("\n✅ Le site dit les mêmes prix que la fiche.\n")
