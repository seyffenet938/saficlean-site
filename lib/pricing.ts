/**
 * ════════════════════════════════════════════════════════════════════
 *  SOURCE UNIQUE DES PRIX DU SITE
 * ════════════════════════════════════════════════════════════════════
 *
 * Miroir de `../SafiClean-Docs/05-tarifs/30_TARIFS.md`. LA FICHE FAIT FOI.
 *
 * ════════════════════════════════════════════════════════════════════
 *  🔑 CET EN-TETE N'ANNONCE PLUS UNE VERSION. Arbitre le 09/10/2026.
 * ════════════════════════════════════════════════════════════════════
 *
 * Il a annonce « miroir de v2.1 » pendant un mois, puis « v4.8 » pendant
 * quatre versions. Les PRIX etaient justes les deux fois : c'est
 * l'etiquette qui mentait. Et sept fois le meme jour, dans les deux
 * depots, on a retrouve le meme defaut — une table qui annonce une
 * version que personne ne relit.
 *
 * 🔴 UN NUMERO DE VERSION AFFIRME UN ETAT, et un etat pourrit en silence.
 *    Une date de verification affirme un ACTE : elle ne pourrit pas, elle
 *    vieillit, et ca se voit.
 *
 * ▶ DERNIERE COLLATION : 24 octobre 2026 contre 30_TARIFS v5.7 — alignement
 *   sur la refonte d'assiette du 18/10 (v5.0). 8 tables sur 8 conformes
 *   (canape tissu et cuir, chaises, matelas recto et recto-verso, tapis
 *   synthetique, delicat et voie seche).
 *
 * ▶ POUR LA REFAIRE, une commande, et elle se verifie elle-meme :
 *       python3 scripts/verifier-grille.py
 *   Elle lit la fiche ET ce fichier, compare les MONTANTS (pas les
 *   numeros de version : la lecon du matelas est que deux nombres justes
 *   peuvent cacher un usage faux), et commence par un autotest sur un cas
 *   dont la reponse est connue.
 *
 * ⚠️ Elle ne peut tourner QUE sur une machine ou les deux depots
 *    coexistent. `SafiClean-Docs` est un depot SEPARE : il n'existe pas
 *    pendant le build Vercel, donc ce controle ne peut pas y etre branche.
 *
 * ⚠️  LA FICHE FAIT FOI. Ne jamais modifier un prix ici sans l'avoir lu
 *     et verifie la-bas d'abord. Jamais l'inverse. L'en-tete annoncait
 * encore v2.1 alors que les valeurs etaient a jour — une provenance
 * perimee est un piege, elle fait croire a un retard qui n'existe pas et
 * invite a « resynchroniser » ce qui est deja juste.

 *
 * ⚠️  AUCUN PRIX EN DUR AILLEURS. Toute page, section, hero, FAQ ou
 *     métadonnée qui affiche un prix doit l'importer d'ici.
 *     Un prix = un seul endroit.
 */

// ── Grille tarifaire (valeurs brutes, utilisées par le calculateur /reserver) ──

export const PRICING = {
  canape: {
    fauteuil: 98,
    "2-places": 119,
    "3-places": 134,
    "angle-4-5": 179,
    "xxl-6+": 239,
  },
  matelas: {
    bebe: { recto: 60, rectoVerso: 83 },
    "1-place": { recto: 74, rectoVerso: 104 },
    "2-places": { recto: 83, rectoVerso: 113 },
    "queen-king": { recto: 104, rectoVerso: 134 },
    xxl: { recto: 180, rectoVerso: 225 },
  },
  /**
   * 🆕 CUIR — +40 %, autorisé par Seyffe le 09/10/2026.
   *
   * ⚠️ Ce sont les valeurs ARRONDIES de 30_TARIFS §cuir, PAS price × 1,4 :
   * la fiche écrit 125 € là où le calcul donne 124,60, et 111 € là où il
   * donne 110,60. Même convention que `tapisDelicat` — la fiche fait foi,
   * on affiche ce que Seyffe facture.
   *
   * 🔑 Le cuir n'ouvre PAS une grille nouvelle : c'est un palier de
   * matière, comme la laine. Même article, autre voie technique.
   *
   * ⏳ Ce qui ferait monter à ×2 : UNE mesure. Si nettoyer et nourrir un
   * 3 places dépasse 68 min, le +40 % tombe sous le plancher de 110 €/h
   * et le palier doit changer. C'est le prix qui est posé, pas la cadence.
   */
  canapeCuir: {
    fauteuil: 146,
    "2-places": 178,
    "3-places": 200,
    "angle-4-5": 268,
    "xxl-6+": 358,
  },
  chaises: { 1: 30, 2: 51, 3: 72, 4: 90, 5: 113, 6: 135, 8: 180 },
  tapis: {
    petit: 75,
    moyen: 90,
    grand: 119,
    "tres-grand": 134,
    xxl: 180,
  },
  /**
   * Tapis en matière délicate (laine, soie, viscose, berbère noué main).
   * ⚠️ Ce sont les valeurs ARRONDIES de 30_TARIFS.md, PAS price × 1,4 :
   * la fiche écrit 85 € là où le calcul donne 84, et 110 € là où il donne
   * 110,60. La fiche fait foi — on affiche ce que Seyffe facture.
   */
  tapisDelicat: {
    petit: 113,
    moyen: 135,
    grand: 178,
    "tres-grand": 200,
    xxl: 270,
  },
  /**
   * 🔴 VOIE SÈCHE — ×2, arbitré par Seyffe le 19/09/2026.
   * Soie · viscose (rayonne) · jute, sisal, coir · velours à poil viscose.
   * ⚠️ Ces matières étaient rangées avec la laine à +40 % : elles étaient
   * donc facturées MOITIÉ PRIX. Aucune extraction, aucun rinçage — tout
   * est manuel, et une auréole sur de la viscose ne se rattrape pas,
   * elle se remplace. Le ×2 paie la cadence et la responsabilité, pas
   * le consommable (2 € d'écart).
   * Valeurs exactement doublées, sans arrondi, contrairement au +40 %.
   */
  /**
   * 🆕 VOIE SÈCHE AU-DELÀ DE 8 m² — 30 €/m², ajouté par 30_TARIFS v4.9.
   *
   * 🔑 Pourquoi 45 : 8 m² × 45 € = 360 €, exactement le forfait XXL. La
   * bascule est CONTINUE, il n'y a aucun effet de seuil — règle du 19/09.
   * 🔴 ET C'EST LA SOUDURE QUI A FAILLI SAUTER. La hausse du 25/11 a
   * majoré les forfaits (240 → 360 €) ; ce taux était resté à 30 dans la
   * règle qui l'explique, alors que la table disait déjà 45 (v5.39). À 30,
   * un tapis de 9 m² revenait à 270 € quand un 8 m² coûtait 360 € :
   * **le plus grand coûtait 90 € de MOINS.** Contrôlée depuis le 06/12.
   *
   * 🔴 Ce que ça corrige : le forfait XXL couvrait « ≥ 7 m² »
   * indifféremment, donc 8 m² comme 25 m². À 12 m² le site facturait
   * 240 € quand le marché spécialiste est à ~720 €.
   */
  tapisSecAuM2: { seuilM2: 8, prixM2: 45 },
  tapisSec: {
    petit: 150,
    moyen: 180,
    grand: 237,
    "tres-grand": 267,
    xxl: 360,
  },
  /**
   * Moquette et grande surface — 30_TARIFS v2.7 (17/09/2026).
   * ⚠️ PRIX DE BASE DU GESTE, valable sur TOUS les canaux, particulier
   * compris. Avant le 17/09 la fiche disait « sur devis » côté particulier
   * et au m² côté pro seulement : c'est ce double régime qui a laissé
   * « 3€ à 6€/m² » inventé six semaines en ligne.
   * 🔴 Sous 20 m², c'est la grille TAPIS à l'article. Le €/m² y donnerait
   *    un prix PLUS BAS que l'article : il est interdit.
   */
  moquette: {
    /**
     * 🔴 Seuil abaissé de 20 à 10 m² le 19/09/2026 (30_TARIFS v4.4).
     * La jonction est EXACTE : 10 m² × 18 € = 180 € = tapis XXL (180 €),
     * et elle l'est RESTÉE à travers la hausse du 25/11/2026 parce que ses
     * deux côtés ont été majorés ensemble. `scripts/verifier-grille.py`
     * la contrôle depuis le 06/12 — c'est une soudure, pas un commentaire.
     * La courbe est monotone de bout en bout.
     * Ce n'était pas qu'un lissage : un 19 m² se facturait 120 €, soit
     * 6,3 €/m², la moitié de la tranche juste au-dessus.
     */
    seuilM2: 10,
    /**
     * 🔴 Au-delà de cette surface, on n'affiche PAS de prix (arbitrage
     * Seyffe du 19/09) : ce n'est plus la surface qui décide mais le
     * dégagement du mobilier, la fenêtre de fermeture, l'accès et la
     * distance au point de vidange — et la cadence au-delà de 50 m²
     * n'est pas mesurée. « Sur devis » ne veut pas dire « sans prix » :
     * la grille reste le PLANCHER, la visite ne peut que faire monter.
     */
    seuilAffichage: 200,
    paliers: [
      { min: 10, max: 50, prixM2: 18 },
      { min: 50, max: 200, prixM2: 12 },
      { min: 200, max: 500, prixM2: 9 },
      { min: 500, max: null, prixM2: 7.5 },
    ],
  },
  auto: {
    essentiel: 50,
    premium: 60,
    integral: 110,
    options: {
      plafonnier: 25,
      plastiques: 12,
      desinfection: 22,
      coffre: 12,
      exterieur: 25,
    },
  },
} as const

/**
 * Durée d'INTERVENTION par type de canapé — pas de séchage (4 à 12 h).
 * Divisées par deux le 11/09/2026 sur décision de Seyffe : les anciennes
 * valeurs (45 min · 1h · 1h30 · 2h · 2h30) surestimaient le temps réel.
 * Arrondi vers le haut (fauteuil 22,5 → 25 min) : une durée annoncée trop
 * courte fâche le client, une durée un peu longue ne gêne personne.
 * Étaient écrites EN DUR dans /tarifs — centralisées ici avec le reste.
 */
export const DUREE_CANAPE: Record<keyof typeof PRICING.canape, string> = {
  fauteuil: "~25 min",
  "2-places": "~30 min",
  "3-places": "~45 min",
  "angle-4-5": "~1h",
  "xxl-6+": "~1h15",
}

export const PACK_RULES = {
  minPrice: 40,
  excluded: ["chaises", "moquette", "logement", "logement-vitres"],
  /**
   * HORS ASSIETTE : ces lignes ne comptent pas pour déclencher le pack, et
   * la remise ne porte pas dessus non plus. 30_TARIFS §Pack : « nettoyage
   * général, vitrerie (au m² : le dégressif est déjà dans l'unité) ».
   * Un logement + deux textiles : −15 % sur les textiles, pas sur le tout.
   */
  horsAssiette: ["logement", "logement-vitres"],
  autoCap: 0.1,
  /*
    🔴 v5.0 du 18/10 : le −25 % EST SUPPRIME. Le bareme est desormais
    « 2 articles −15 %, 3 articles ET PLUS −20 % ». Quatre articles ne
    donnent plus un palier de plus — la marge ne le supportait pas.
  */
  discounts: { 2: 0.15, 3: 0.2 },
} as const

// ── Suppléments article (v2.0 / v2.1) ───────────────────────────────────
//
// Ils s'appliquent AVANT le pack : la remise porte sur le sous-total
// suppléments compris (cf. « Ordre d'application » dans 30_TARIFS.md).
// Matière et odeurs SE CUMULENT — ce sont deux causes différentes : un
// tapis en laine souillé d'urine porte les deux.

export const SUPPLEMENTS = {
  /**
   * ⚠️ DEUX paliers depuis le 19/09/2026 — parce qu'il y a deux VOIES
   * TECHNIQUES. La soie et la viscose ont QUITTÉ le +40 % pour le ×2 :
   * elles étaient facturées moitié prix.
   */
  matiereSec: {
    rate: 1.0,
    matieres: ["soie", "viscose", "jute", "sisal", "velours à poil viscose"],
    raison:
      "aucune extraction ni rinçage possible : aspiration lente, tamponnage et brossage à la main, et une auréole ne se rattrape pas",
  },
  /**
   * +40 % — nettoyage PUIS nourrissage, produit dédié, aucune extraction.
   * Déclaré traité par Seyffe le 02/10, autorisé sur le site le 09/10.
   * Pourquoi +40 % et pas ×2 : la règle du ×2 est « la cadence
   * s'effondre », et ce n'est pas mesuré sur le cuir — on ne reprend pas
   * un argument qu'on n'a pas.
   */
  matiereCuir: {
    rate: 0.5,
    matieres: ["cuir d'ameublement"],
    raison:
      "nettoyage puis nourrissage avec un produit dédié, sans extraction : le cuir ne se rince pas",
  },
  /** +50 % — voie humide, pH neutre, eau ≤ 35-40 °C. Le taux vit dans
   * `rate` ci-dessous ; la table `tapisDelicat` fait foi sur le prix. */
  matiereDelicate: {
    rate: 0.5,
    matieres: ["laine", "berbère noué main"],
    /** Ce qui justifie le supplément — à dire au client, pas à cacher. */
    raison:
      "produit pH neutre obligatoire, risque de feutrage et de dégorgement, séchage plus long, intervention plus lente",
  },
  /**
   * 🪒 RÉNOVATION TISSU BOULOCHÉ — 20 €/article, validé le 01/10/2026.
   *
   * 🔑 Pourquoi celle-ci se vend alors que d'autres options ont été
   * écartées : le client VOIT le résultat. C'est un bien d'expérience, il
   * vérifie après — un canapé bouloché parfaitement nettoyé reste laid.
   *
   * ⛔ Pas sur les sièges en volume : à 15-17 €/u, 20 € de supplément est
   *    incohérent.
   * 🔴 Contrainte qui tient le prix : ≤ 16 min/article (30 € ÷ 110 €/h =
   *    16,4 min) depuis la hausse du 25/11/2026. ⏳ Si l'essai dépasse, ce
   *    n'est PAS le prix qu'il faut monter, c'est l'option qu'il faut
   *    abandonner — le plafond de nocivité reste 25 % du prix de l'article.
   */
  bouloche: {
    prix: 30,
    raison: "le rasoir antibouloche retire les peluches : le rendu se voit, il ne se raconte pas",
  },
  /**
   * 🦠 DÉSINFECTION CIBLÉE À LA VAPEUR — 25 €/article, tranchée le 07/10/2026.
   *
   * 🔑 Ce qu'on vend exactement : des ZONES DE CONTACT, jamais une surface
   * entière. 120 secondes par zone, SIX zones par article — c'est la mesure
   * qui donne les 4,9 log₁₀.
   * 🔴 ET CE SIX EST FIGÉ DEPUIS LE 26/11/2026 : il se dérivait du prix
   * (25 € ÷ 110 €/h = 13,6 min → six zones) ; à 40 € le plancher en
   * couvrirait 21,8 min. **On n'en vend pas plus pour autant** — six zones,
   * c'est ce que le script et les kits annoncent au client (#506). Une
   * contrainte dure ne se re-dérive plus du prix. Un matelas entier
   * « désinfecté » n'est pas faisable, et ça n'a rien à voir avec le prix.
   *
   * ⛔ JAMAIS sur : laine, soie, viscose, CUIR, Alcantara, velours acrylique.
   * ⛔ Ni sur les sièges en volume.
   * 🔴 Ni sur une tache protéique non traitée à froid d'abord : la chaleur
   *    la cuit dans la fibre, c'est irréversible.
   *
   * ⚠️ C'est pour ces exclusions que ni cette option ni le bouloché ne sont
   *    vendables en libre-service dans le tunnel : elles demandent de savoir
   *    la matière et d'avoir vu le tissu. Même traitement que les odeurs,
   *    annoncées ici et qualifiées à l'appel.
   */
  vapeur: {
    prix: 40,
    exclues: ["laine", "soie", "viscose", "cuir", "Alcantara", "velours acrylique"],
    raison:
      "près de 100 °C au contact, sans aucun produit — on traite les zones de contact, pas une surface entière",
  },
  /**
   * Traitement odeurs et souillures organiques : FORFAIT PAR ZONE, pas un
   * pourcentage. Une tache d'urine demande le même travail sur un petit
   * tapis à 50 € que sur un XXL à 120 €.
   */
  odeurs: {
    leger: 25,
    /** Souillure ancienne, ça a PÉNÉTRÉ. 40 → 45 € en v5.0 (18/10). */
    marque: 45,
    /** Imprégné À CŒUR. 60 → 80 € en v5.0, puis sur devis après constat. */
    saturation: 80,
  },
} as const

export type OdeurNiveau = keyof typeof SUPPLEMENTS.odeurs

/** Libellés client des trois niveaux — les mêmes mots qu'au téléphone. */
export const ODEUR_NIVEAUX = [
  { id: "leger" as const, label: "Accident isolé, tache récente", prix: SUPPLEMENTS.odeurs.leger },
  { id: "marque" as const, label: "Souillure ancienne, odeur installée, auréole", prix: SUPPLEMENTS.odeurs.marque },
  { id: "saturation" as const, label: "Répété au même endroit, imprégné à cœur", prix: SUPPLEMENTS.odeurs.saturation, devis: true },
]

// ── Frais de déplacement (v2.0) ─────────────────────────────────────────
//
// ⚠️ S'appliquent AU TOTAL de l'intervention, une seule fois, PAS par
// article. Exclus de l'assiette du pack : la remise ne porte jamais dessus.

export const DEPLACEMENT = {
  /** Offerts dès ce montant de prestations (après remise). Levier d'upsell. */
  offertDes: 150,
  zones: [
    { id: "proche", label: "Épinay et ≤ 15 km (93, proche 92 et 95)", frais: 0 },
    { id: "paris", label: "Paris intra-muros", frais: 20, note: "accès et stationnement" },
    // Décision Seyffe 10/09 : TOUT le 78 est à +15 €, quelle que soit la
    // distance. Mareil-Marly (78750) était dans la tranche 25-40 km à
    // +25 € — il passe à +15 €. Le sud 94 et Fresnes restent à +25 €.
    { id: "moyenne", label: "15 à 25 km (Herblay, Pontoise) et tout le 78", frais: 15 },
    { id: "eloignee", label: "25 à 40 km hors 78 (sud 94, Fresnes)", frais: 25 },
    { id: "devis", label: "Au-delà de 40 km", frais: null },
  ],
} as const

/**
 * 🪟 VITRERIE : l'échelle unique du 16/12/2026 (30_TARIFS, ancre `vitrerie`).
 * Elle remplace le paquet « 69 € jusqu'à 5 vitres ». On mesure UNE face, le
 * prix couvre l'intérieur et l'extérieur. Jamais vendue seule.
 */
export const VITRERIE = {
  minimum: 69,
  taux: 8,
  jusquaM2: 20,
  tauxAuDela: 3,
} as const

/**
 * 🍳 INTÉRIEUR DU FOUR ET DU FRIGO : en option, jamais dans le m² (Seyffe,
 * 13/12/2026, ancre `four-frigo`). Prix PAR APPAREIL, selon l'état constaté
 * sur photos ou sur place : le tunnel l'annonce, il ne le fait pas déclarer.
 */
export const FOUR_FRIGO = [
  { etat: "Propre ou peu sale", prix: 28 },
  { etat: "Sale : graisse, taches", prix: 55 },
  { etat: "Très sale : four carbonisé, frigo givré", prix: 83 },
] as const

/**
 * ════════════════════════════════════════════════════════════════════
 *  🧹 NETTOYAGE GÉNÉRAL — le non-textile, au m², par niveau de salissure
 * ════════════════════════════════════════════════════════════════════
 *
 * Miroir de `30_TARIFS` §Nettoyage général (v5.3, arbitré par Seyffe le
 * 24/10/2026 ; cuisine et pièces d'eau re-dérivées en v5.25 le 10/11).
 * Collationné le 01/01/2027, dégressif (12/12) et vitrerie (16/12) compris.
 *
 * 🔑 UNE SEULE UNITÉ POUR TOUT LE NON-TEXTILE : LE MÈTRE CARRÉ, PAR
 *    NIVEAU DE SALISSURE. Deux questions suffisent à chiffrer n'importe
 *    quelle situation — combien de m², et dans quel état.
 *
 * 🔴 ET ÇA NE S'APPELLE JAMAIS « MÉNAGE » DEVANT UN PARTICULIER.
 *    Règle `30_TARIFS#le-mot`, v5.21 du 29/10, confirmée et PRÉCISÉE le
 *    12/11 (carte `recYFmFx9zYWJSqJD`) : le mot se règle par
 *    l'INTERLOCUTEUR, pas par la place qu'il occupe dans la page.
 *    Titre, accroche, question posée au visiteur, devis — devant un
 *    particulier ⛔ PARTOUT ; devant un pro ✅ partout. Le motif est
 *    mécanique : le mot importe son unité au premier contact, là où la
 *    comparaison à 25-49 €/h se fige quand on est à ~96 €/h.
 *    ⚠️ Le ① seul est de l'entretien ; les ② et ③ sont de la remise en
 *    état — mot juste pour NOMMER un cran, mauvais mot d'accroche
 *    (`remise en état appartement` = 10-100 recherches/mois).
 */
export const NETTOYAGE_GENERAL = {
  /**
   * DÉGRESSIF DE SURFACE (Seyffe, 12/12/2026) : au-delà de `seuilDegressifM2`,
   * chaque mètre SUPPLÉMENTAIRE se paie au taux du cran en dessous. Marginal
   * et continu : les 90 premiers m² restent au taux plein, aucun effet de
   * seuil. Le calcul vit dans `prixLogement`, nulle part ailleurs.
   */
  seuilDegressifM2: 90,
  /** La question du tunnel : elle décide du cran, et elle se pose au client. */
  questionEtat: "La cuisine et la salle de bain sont :",
  niveaux: [
    {
      id: "entretien",
      rang: "①",
      titre: "Entretien",
      prixM2: 5,
      prixM2AuDela: 5,
      reponse: "Juste à nettoyer",
      reponseDetail: "",
      critere: "le logement était tenu — on remet en ordre, on ne décrasse pas",
      pour: "surfaces déjà tenues, remise en ordre",
    },
    {
      id: "remise-a-blanc",
      rang: "②",
      titre: "Remise à blanc",
      prixM2: 8,
      prixM2AuDela: 5,
      reponse: "À décrasser",
      reponseDetail: "gras, calcaire, plinthes noires",
      critere:
        "le logement n'était plus tenu — du gras en cuisine, du calcaire en salle de bain, des plinthes noires",
      pour: "entre deux occupants, préparation avant arrivée",
    },
    {
      id: "lourd",
      rang: "③",
      titre: "Lourd",
      prixM2: 12,
      prixM2AuDela: 8,
      reponse: "Après travaux ou très encrassées",
      reponseDetail: "poussière de plâtre, traces",
      critere: "poussière de plâtre, résidus, traces — ou très encrassé",
      pour: "après travaux, fin de chantier, après déménagement",
    },
  ],
  /**
   * LE SEUIL D'INTERVENTION : en dessous, on ne se déplace pas pour du
   * nettoyage général. C'est un oui ou un non, ⛔ JAMAIS un minimum de
   * facture (arbitré le 26/11/2026). Sous le seuil, le tunnel ne donne pas de
   * prix : il propose d'ajouter les vitres ou un textile.
   *
   * 🔑 Il atteint d'office `DEPLACEMENT.offertDes` : sur cette famille le
   *    déplacement est donc toujours compris.
   */
  seuilIntervention: 150,
  /**
   * 🔴 LES QUATRE FORFAITS DE PIÈCE : POUR UNE PIÈCE VENDUE SEULE.
   *
   * Règle du PÉRIMÈTRE (Seyffe, 24/11/2026, `30_TARIFS` §pieces-deau ; #533) :
   * sur un LOGEMENT COMPLET, cuisine et pièces d'eau sont DANS le m², au cran
   * du logement, sans aucune ligne de forfait. Le taux au m² est tout-compris ;
   * ajouter un forfait les comptait deux fois.
   *
   * Elles n'en sortent que dans trois cas : pièces vendues seules · pièce PIRE
   * que le reste · pièce EN PLUS de la typologie. ⛔ Les deux derniers se
   * CONSTATENT (photo ou sur place) : ni la page ni le tunnel ne les font
   * déclarer. Il n'y a donc pas de calcul de sortie dans ce fichier.
   */
  forfaitsPieces: [
    { id: "cuisine", label: "Cuisine", prix: 70, couvre: "dégraissage, hotte, plaques, placards, joints" },
    {
      id: "salle-de-bain",
      label: "Salle de bain",
      precision: "avec baignoire",
      prix: 65,
      couvre: "sol, plinthes, parois, évier, robinetterie, détartrage des joints, VMC, meuble",
    },
    {
      id: "salle-d-eau",
      label: "Salle d'eau",
      precision: "douche et évier, sans baignoire",
      prix: 50,
      couvre: "même contenu, sans la baignoire",
    },
    { id: "wc", label: "WC séparé", prix: 50, couvre: "cuvette, abattant, détartrage, sol, lave-mains, VMC" },
  ],
  /**
   * ⚠️ CE QUI S'AJOUTE, EN LIGNES SÉPARÉES, JAMAIS FONDU DANS LE M².
   *
   * 🔴 LA VITRERIE ET LES VOLETS NE SE VENDENT JAMAIS SEULS. Ils
   *    s'ajoutent à un chantier. Motif mesuré : le marché du geste nu est
   *    relevé à 16-24 €/h quand notre plancher maison est à ~110 €/h, et
   *    `nettoyage vitres` vaut 0,11 € du clic — du volume sans acheteurs
   *    (`recherche-mots-cles` §3).
   *
   * 📌 La vitrerie se chiffre avec `prixVitrerie`, échelle du 16/12/2026.
   */
  ajouts: [
    {
      id: "vitrerie",
      label: "Vitrerie",
      prix: `${VITRERIE.minimum} € minimum · ${VITRERIE.taux} €/m² jusqu'à ${VITRERIE.jusquaM2} m², ${VITRERIE.tauxAuDela} €/m² au-delà`,
      jamaisSeul: true,
    },
    { id: "volets", label: "Volets — roulant, battant, persienne", prix: "35 € petit · 55 € grand", jamaisSeul: true },
    {
      id: "murs-plafonds",
      label: "Murs et plafonds — lessivage",
      prix: "12 €/m²",
      jamaisSeul: false,
      /** `sur_devis_au_dela: true` dans l'artefact : aucun prix écrit au-delà. */
      surDevisAuDela: true,
    },
    { id: "sols-durs", label: "Sols durs — marbre, carrelage, PVC, béton", prix: "au niveau ③", jamaisSeul: false },
  ],
  /**
   * ⛔ CE QUI N'EST PAS SUR CETTE PAGE, ET POURQUOI — à relire avant d'y toucher.
   *
   * · DÉBARRAS (50 €/m³, minimum 150 €) : le prix existe dans la fiche,
   *   LE GESTE N'EST PAS OUTILLÉ. CLAUDE.md §0.3 — on ne promet pas un
   *   service non réalisé. Ni affiché, ni réservable.
   * · LOCATION DE MATÉRIEL : 🔒 coût interne, ABSORBÉE DANS LE PRIX.
   *   Arbitrage Seyffe du 24/10 — « la location tu l'affiche pas au
   *   devis, c'est pour nous ». Le générateur de l'artefact l'exclut et
   *   la NOMME dans `ancres_internes_non_publiees` pour que personne ne
   *   « répare l'oubli ». Ne jamais l'écrire sur une page publique.
   * · CRÉDIT D'IMPÔT / SAP : 🔄 AFFICHÉ depuis le 06/12/2026 (Seyffe,
   *   « je passe par Unipros »), mais à UN SEUL ENDROIT — sous le total
   *   du tunnel. ⛔ Pas ici, et pas sur cette page : l'éligibilité dépend
   *   de QUI PAIE, que `/fin-de-chantier` ne demande pas (#191). Et
   *   mesuré le 11/11 : `crédit d'impôt nettoyage` ne renvoie AUCUNE
   *   donnée — ce n'est pas une porte d'entrée, donc rien à y gagner en
   *   SEO. Bornes complètes : CLAUDE.md §0.4.
   * · TEXTILE : il garde sa grille à l'article et n'est JAMAIS noyé dans
   *   le m², sinon on brade le geste le mieux maîtrisé de l'entreprise.
   *   La page renvoie vers /canape, /matelas, /tapis, /moquette.
   */
} as const

/**
 * 🔄 CRÉDIT D'IMPÔT / AVANCE IMMÉDIATE — AFFICHÉ DEPUIS LE 06/12/2026.
 *
 * Seyffe, 06/12 : « Le crédit d'impôt s'affiche, je passe par Unipros ».
 * Le verrou qui tenait depuis l'origine du site est levé ; les bornes
 * sont au §0.4 du CLAUDE.md et viennent de #569.
 *
 * 🔑 POURQUOI LE TEXTE VIT ICI ET PAS DANS LE COMPOSANT. Ce n'est pas de
 *    la mise en page, c'est une phrase à portée juridique et commerciale
 *    rédigée par Business et validée par Seyffe. La mettre dans le JSX,
 *    c'est accepter qu'elle soit réécrite par qui retouche un bouton.
 *    Un prix = un seul endroit ; une promesse aussi.
 *
 * ⛔ CE QUE LA PHRASE NE FAIT PAS, ET C'EST VOULU : elle ne divise aucun
 *    prix, ne raye aucun prix, ne chiffre rien. Le prix affiché reste le
 *    prix de grille, celui que TOUT LE MONDE paie — l'éligibilité se
 *    décide au devis, jamais dans la publicité. Elle dit « certaines
 *    prestations » et « peuvent » parce que c'est vrai : le périmètre SAP
 *    ne couvre pas tout ce que le tunnel vend.
 *
 * 🔒 `affiche` est un DRAPEAU, pas une décoration. Il existe pour que la
 *    ligne s'éteigne en une ligne de code sans toucher à un seul prix —
 *    le jour où Unipros s'arrête, où un contrôle tombe, ou simplement où
 *    Seyffe veut la retirer. Un `revert` du commit de bascule, lui,
 *    ramènerait aussi l'ancienne grille : ce n'est PAS le même geste.
 *
 * 📌 Placement imposé : SOUS le total, détaché du prix, en plus petit —
 *    arrêté du 17/03/2015 art. 5. ⛔ Jamais dans un titre, un h1, une
 *    métadonnée, des données structurées, une accroche ou un SMS.
 */
export const CREDIT_IMPOT = {
  affiche: true,
  texte:
    "Vous êtes un particulier et c'est pour votre logement ? Certaines prestations " +
    "d'entretien à domicile peuvent relever de l'avance immédiate du crédit d'impôt : " +
    "vous ne réglez alors que la moitié, dans la limite du plafond annuel. Une " +
    "inscription en ligne se fait avant l'intervention. On regarde avec vous ce qui " +
    "entre dedans.",
} as const

/**
 * À QUI LA LIGNE EST DUE — la question posée à l'étape 2 du tunnel,
 * AVANT le premier prix (#570 ; Business, 09/12/2026, sur demande de Seyffe).
 *
 * Deux clics au plus. Le second ne se pose que si le premier dit
 * « mon logement » : c'est la règle des deux conditions de `credit-impot`
 * §5 — la CATÉGORIE (un geste d'entretien chez soi) et la RÉSIDENCE
 * (qui paie, et où il déclare).
 *
 * 🔑 Pourquoi la question vient AVANT le prix : la ligne doit voyager
 * avec le premier prix affiché, sans clic, sans repli, sans infobulle. On
 * ne peut pas annoncer un avantage après avoir montré un montant sans lui.
 *
 * ⛔ Le profil ne change AUCUN prix. Il ouvre ou ferme une PHRASE.
 * Le total reste le prix de grille dans les quatre cas.
 */
export type PourQui = "mon-logement" | "loue-ou-gere" | "entreprise" | ""
export type RevenusFrance = "oui" | "non" | ""
export type ProfilClient = "eligible" | "non-eligible" | "pro" | "inconnu"

export const QUESTION_POUR_QUI = {
  titre: "Ce nettoyage, c'est pour :",
  options: [
    {
      valeur: "mon-logement" as const,
      label: "Mon logement",
      precision: "j'y habite, j'y entre ou je le quitte",
    },
    {
      valeur: "loue-ou-gere" as const,
      label: "Un logement que je loue ou que je gère",
      precision: "",
    },
    {
      valeur: "entreprise" as const,
      label: "Mon entreprise, une société, une SCI",
      precision: "",
    },
  ],
  seconde: {
    titre: "Vous déclarez vos revenus en France ?",
    oui: "Oui",
    non: "Non",
  },
} as const

/**
 * Le profil, déduit des deux réponses — et de rien d'autre.
 *
 * ⚠️ `moquetteType` est une TROISIÈME déclaration du même fait, posée
 * depuis bien avant celle-ci et seulement quand la moquette est choisie.
 * On ne la fusionne pas (elle peut rester vide), mais on refuse qu'elles
 * se contredisent : un client qui s'est déclaré professionnel là-bas ne
 * peut pas devenir éligible ici. La contradiction se tranche vers le bas,
 * jamais vers l'avantage.
 */
export function profilClient(
  pourQui: PourQui,
  revenusFrance: RevenusFrance,
  moquetteType: "particulier" | "professionnel" | "" = "",
): ProfilClient {
  if (moquetteType === "professionnel") return "pro"
  if (pourQui === "entreprise") return "pro"
  if (pourQui === "loue-ou-gere") return "non-eligible"
  if (pourQui === "mon-logement") {
    if (revenusFrance === "oui") return "eligible"
    if (revenusFrance === "non") return "non-eligible"
    return "inconnu"
  }
  return "inconnu"
}

/**
 * ✅ LE SEUL TEST QUI AUTORISE LA PHRASE.
 *
 * Tout rendu de `CREDIT_IMPOT.texte` passe par ici. Un `profil === "eligible"`
 * écrit à la main dans un composant rouvrirait la porte à un bailleur le
 * jour où la règle bouge : la règle vit dans cette fonction, pas dans le JSX.
 *
 * ⛔ Au non-éligible et au pro : le prix seul. Pas un mot sur le dispositif,
 * et surtout pas un « ceci ne vous concerne pas » (#570, écart 4).
 */
export function ligneCreditImpotDue(profil: ProfilClient): boolean {
  return CREDIT_IMPOT.affiche && profil === "eligible"
}

export type CranLogement = (typeof NETTOYAGE_GENERAL.niveaux)[number]["id"]

/**
 * PRIX D'UN LOGEMENT COMPLET : surface × cran, dégressif compris.
 *
 * La surface est la surface TOTALE : cuisine et pièces d'eau sont dedans
 * (règle du périmètre, 24/11/2026). Aucune ligne de forfait ne s'y ajoute.
 * Repères publiés par la fiche et contrôlés par `verifier-grille.py` :
 * 120 m² ② = 870 € · 150 m² ③ = 1 560 €.
 *
 * Renvoie `null` sans surface exploitable : pas de surface, pas de prix.
 */
export function prixLogement(m2: number, cran: CranLogement): number | null {
  if (!Number.isFinite(m2) || m2 <= 0) return null
  const niveau = NETTOYAGE_GENERAL.niveaux.find((n) => n.id === cran)
  if (!niveau) return null
  const seuil = NETTOYAGE_GENERAL.seuilDegressifM2
  const pleins = Math.min(m2, seuil)
  const surplus = Math.max(m2 - seuil, 0)
  return Math.round(pleins * niveau.prixM2 + surplus * niveau.prixM2AuDela)
}

/** Prix des vitres ajoutées à un chantier. `m2` = une seule face. */
export function prixVitrerie(m2: number): number | null {
  if (!Number.isFinite(m2) || m2 <= 0) return null
  const brut =
    Math.min(m2, VITRERIE.jusquaM2) * VITRERIE.taux +
    Math.max(m2 - VITRERIE.jusquaM2, 0) * VITRERIE.tauxAuDela
  return Math.max(VITRERIE.minimum, Math.round(brut))
}

/**
 * Prix d'un chantier de moquette. Renvoie `null` sous le seuil :
 * la grille TAPIS à l'article s'applique, et afficher un €/m² y serait
 * une sous-facturation (cf. 30_TARIFS v2.8).
 *
 * 🔴 RÈGLE DU MIEUX-DISANT (30_TARIFS v2.8, arbitrée le 18/09/2026) :
 * on ne facture JAMAIS plus que le plancher du palier supérieur.
 * Sans elle, la grille produisait une absurdité que le client peut
 * calculer depuis la page — 49 m² à 588 € contre 50 m² à 400 €.
 * Elle ne fait jamais MONTER un prix : au pire elle en retire 188 €
 * sur un 49 m², 392 € sur un 199 m², 494 € sur un 499 m².
 */
export function prixMoquette(
  m2: number,
): { prixM2: number; total: number; plafonne: boolean } | null {
  if (m2 < PRICING.moquette.seuilM2) return null
  const i = PRICING.moquette.paliers.findIndex(
    (x) => m2 >= x.min && (x.max === null || m2 < x.max),
  )
  if (i === -1) return null
  const p = PRICING.moquette.paliers[i]
  const brut = m2 * p.prixM2

  // Plancher du palier suivant : le prix d'entrée de la tranche d'après.
  const suivant = PRICING.moquette.paliers[i + 1]
  const plafond = suivant ? suivant.min * suivant.prixM2 : Number.POSITIVE_INFINITY

  const total = Math.round(Math.min(brut, plafond))
  return { prixM2: p.prixM2, total, plafonne: brut > plafond }
}

/** Libellé de surface d'un palier : « 20 à 50 m² », « plus de 500 m² ». */
export function libellePalierMoquette(p: (typeof PRICING.moquette.paliers)[number]): string {
  return p.max === null ? `Plus de ${p.min} m²` : `${p.min} à ${p.max} m²`
}

export type ZoneDeplacement = (typeof DEPLACEMENT.zones)[number]["id"]

/** Les trois voies techniques du tapis — cf. 30_TARIFS §matiere. */
export type VoieTapis = "synthetique" | "delicate" | "sec"

/** Prix d'un tapis selon sa taille et sa voie — la grille, jamais un calcul. */
export function prixTapis(
  taille: TapisOption,
  voie: VoieTapis = "synthetique",
  surfaceM2?: number,
): number {
  if (voie === "sec") {
    /*
      Au-dela du seuil, on quitte le forfait pour le m². La bascule est
      continue : a 8 m² les deux donnent 240 €, donc pas de marche. En
      dessous du seuil, ou sans surface connue, le forfait de la taille
      s'applique — on n'invente pas une surface qu'on n'a pas demandee.
    */
    const { seuilM2, prixM2 } = PRICING.tapisSecAuM2
    if (surfaceM2 !== undefined && surfaceM2 > seuilM2) return Math.round(surfaceM2 * prixM2)
    return PRICING.tapisSec[taille]
  }
  if (voie === "delicate") return PRICING.tapisDelicat[taille]
  return PRICING.tapis[taille]
}

/**
 * 🔴 Zone de déplacement déduite du CODE POSTAL — uniquement quand elle
 * est CERTAINE.
 *
 * Paris intra-muros est la SEULE zone déductible sans inventer de
 * correspondance commune → zone : 30_TARIFS la tarife explicitement à
 * +20 €, et tout code postal en 75 est dans Paris. Partout ailleurs la
 * grille raisonne en distance depuis Épinay — aucune fiche ne dit dans
 * quelle tranche tombe Sarcelles ou Créteil, et l'inventer produirait
 * des devis faux (décision du 10/09, toujours valable).
 *
 * ⚠️ POURQUOI CETTE FONCTION EXISTE — carte `rect2dipOkBmLmPEH`, P1.
 * Le 24/09, DEUX clients ont découvert les +20 € au téléphone après
 * avoir réservé. L'un a renoncé (« à 80 €, autant que je m'achète un
 * tapis »), l'autre a dit : « j'ai confirmé sur la base du prix affiché
 * sur le site, ce qui est je pense la norme » — et a conditionné le
 * supplément au résultat. Le montant n'était pas en cause : c'est le
 * MOMENT où il apparaissait.
 */
/** Revêtement d'un canapé : tissu (grille) ou cuir (+50 %, valeurs de la fiche). */
export type RevetementCanape = "tissu" | "cuir"

/**
 * ════════════════════════════════════════════════════════════════════
 *  LA VAPEUR EST-ELLE POSSIBLE SUR CET ARTICLE ?
 * ════════════════════════════════════════════════════════════════════
 *
 * 🔑 UNE SEULE FONCTION DÉCIDE, et elle porte les exclusions de
 * 30_TARIFS §vapeur. L'écran ne connaît pas la règle : il pose les
 * questions et affiche le motif que cette fonction lui rend.
 *
 * 🔴 POURQUOI PAR QUESTION ET NON PAR PHOTO : une photo ne tranche pas la
 * matière — `qualification.yaml` l'écrit, « soie et viscose se ressemblent
 * à l'œil ». En revanche le client SAIT si son canapé est en cuir, et il
 * voit si c'est de la laine ou du velours. La question coûte deux
 * secondes ; la photo coûte un aller-retour et ne conclut pas.
 *
 * Exclusions de la fiche, telles quelles : laine · soie · viscose · cuir ·
 * Alcantara · velours acrylique, et jamais sur les sièges en volume (à
 * 15-17 €/u, 25 € de supplément est incohérent).
 */
export type ArticleVapeur = {
  type: string
  /** Canapé : tissu ou cuir, déjà demandé par le tunnel. */
  revetement?: RevetementCanape
  /** Tapis : la voie technique, déjà demandée par le tunnel. */
  matiere?: VoieTapis
  /** Canapé en tissu : laine, velours ou Alcantara ? Se répond à l'œil. */
  tissuSensible?: boolean
}

export function vapeurPossible(a: ArticleVapeur): { ok: boolean; motif?: string } {
  if (a.type === "chaises")
    return { ok: false, motif: "sur un siège, le supplément dépasserait le prix du geste" }
  if (a.revetement === "cuir")
    return { ok: false, motif: "le cuir ne supporte pas la vapeur" }
  if (a.matiere === "delicate")
    return { ok: false, motif: "la laine ne supporte pas la vapeur" }
  if (a.matiere === "sec")
    return { ok: false, motif: "la soie et la viscose ne supportent pas la vapeur" }
  if (a.tissuSensible)
    return { ok: false, motif: "la laine, le velours et l'Alcantara ne supportent pas la vapeur" }
  return { ok: true }
}

/**
 * Prix d'un canapé selon son revêtement. Même rôle que `prixTapis` pour
 * la voie : UN seul endroit décide, et il lit la grille.
 */
export function prixCanape(
  option: CanapeOption,
  revetement: RevetementCanape = "tissu",
): number {
  return revetement === "cuir" ? PRICING.canapeCuir[option] : PRICING.canape[option]
}

export function zoneDepuisCP(cp: string): ZoneDeplacement | null {
  const c = (cp || "").replace(/\D/g, "")
  if (c.length !== 5) return null
  return c.startsWith("75") ? "paris" : null
}

export function fraisDeplacement(zone: ZoneDeplacement): number | null {
  return DEPLACEMENT.zones.find((z) => z.id === zone)?.frais ?? 0
}

export type ServiceKey = keyof typeof PRICING
export type CanapeOption = keyof typeof PRICING.canape
export type MatelasOption = keyof typeof PRICING.matelas
export type MatelasType = "recto" | "rectoVerso"
export type ChaisesOption = keyof typeof PRICING.chaises
export type TapisOption = keyof typeof PRICING.tapis
export type AutoOption = keyof typeof PRICING.auto.options

// ── Helpers d'affichage ──

/**
 * 79 → "79€" · 22.35 → "22,35€"
 * Virgule décimale : on écrit pour des clients français, « 22.35€ » fait
 * traduction automatique. Les entiers restent sans décimales inutiles.
 */
export function formatPrice(n: number): string {
  if (Number.isInteger(n)) return `${n}€`
  return `${n.toFixed(2).replace(".", ",")}€`
}

/** 79 → "79 €" (variante espacée, pour les accroches « A partir de ») */
export function formatPriceSpaced(n: number): string {
  if (Number.isInteger(n)) return `${n} €`
  return `${n.toFixed(2).replace(".", ",")} €`
}

/** Prix d'entrée d'un service, calculé depuis la grille. */
/**
 * ════════════════════════════════════════════════════════════════════
 *  CE QU'ON ANNONCE — et pourquoi ce n'est pas toujours le moins cher
 * ════════════════════════════════════════════════════════════════════
 *
 * 🔑 UNE DÉCISION DE COMPORTEMENT, ÉCRITE ICI COMME UNE DONNÉE.
 *
 * 30_TARIFS §matelas, tranché par Seyffe le 09/10/2026 : « ON CHIFFRE LES
 * DEUX FACES D'OFFICE. On ne demande plus "une face ou deux ?", on annonce
 * le recto+verso et le client réduit s'il le souhaite. Une question ouverte
 * invite au minimum ; une annonce invite à confirmer. »
 *
 * 🔴 Tant que `startingFrom` calculait un MINIMUM, il annonçait 40 € alors
 * qu'on chiffre 55 € — c'est-à-dire exactement l'écart affiché/annoncé qui
 * a coûté deux leads le 24/09. Les deux nombres étaient justes ; c'est
 * l'USAGE qui contredisait la décision, et aucun contrôle de prix ne peut
 * voir ça.
 *
 * ▶ D'où cette table : la variante qu'on met en avant est DÉCLARÉE, pas
 *   déduite. Elle devient vérifiable.
 */
export const VARIANTE_ANNONCEE = {
  /** On annonce les deux faces, pas la moins chère. */
  matelas: "rectoVerso",
} as const

/**
 * Prix d'un matelas DANS LA VARIANTE ANNONCÉE.
 *
 * 🔑 À utiliser partout où le site ANNONCE un prix (carte d'accueil, pages
 * locales, proposition de pack). Les tables comparatives, elles, montrent
 * les deux colonnes : c'est leur sujet.
 *
 * ⚠️ Ce helper existe parce que corriger `startingFrom` n'a pas suffi : la
 * carte d'accueil lisait encore `.recto` en direct et affichait « à partir
 * de 55 € » au-dessus de « Bébé 40 € », dans le même encart. Un accès
 * direct à une variante est une politique implicite de plus — celle-ci
 * passe par la déclaration.
 */
export function prixMatelasAnnonce(taille: MatelasOption): number {
  return PRICING.matelas[taille][VARIANTE_ANNONCEE.matelas]
}

export function startingFrom(
  service: "canape" | "matelas" | "tapis" | "auto" | "chaises",
): number {
  switch (service) {
    case "canape":
      return Math.min(...Object.values(PRICING.canape))
    case "matelas":
      // Le minimum de la variante ANNONCÉE, pas le minimum tout court.
      return Math.min(
        ...Object.values(PRICING.matelas).map((m) => m[VARIANTE_ANNONCEE.matelas]),
      )
    case "tapis":
      return Math.min(...Object.values(PRICING.tapis))
    case "auto":
      return Math.min(PRICING.auto.essentiel, PRICING.auto.premium, PRICING.auto.integral)
    case "chaises":
      return PRICING.chaises[1]
  }
}

/** Applique une remise pack et arrondit à l'euro. */
export function applyDiscount(total: number, discount: number): number {
  return Math.round(total * (1 - discount))
}

// ── Calcul du Pack Multi-Meubles — SOURCE UNIQUE ────────────────────────
//
// ⚠️ Ce calcul était auparavant écrit EN DUR à deux endroits :
// `lib/booking-context.tsx` (ce que voit le client) et
// `app/reserver/actions.ts` (ce qui part en email et dans Airtable).
// Les deux avaient déjà divergé — le client excluait les options auto de
// l'éligibilité, pas le serveur, et les arrondis différaient.
// Un écart entre le prix affiché et le prix enregistré est un problème
// d'argent : il ne doit exister qu'une seule implémentation.

export type PackItem = { type: string; price: number }

export type PackResult = {
  subtotal: number
  eligibleCount: number
  discountRate: number
  discount: number
  total: number
}

/** Un article compte dans le pack s'il est assez cher et non exclu. */
function isEligible(item: PackItem): boolean {
  if (item.price < PACK_RULES.minPrice) return false
  if ((PACK_RULES.excluded as readonly string[]).includes(item.type)) return false
  // Les options auto (plafonnier, coffre…) sont des suppléments, pas des articles.
  if (item.type.startsWith("auto-option")) return false
  return true
}

/**
 * Calcule sous-total, remise pack et total à partir des articles choisis.
 * Utilisé À LA FOIS par l'affichage temps réel du tunnel et par la
 * soumission serveur, pour qu'ils ne puissent jamais diverger.
 */
export function computePack(items: PackItem[]): PackResult {
  const subtotal = items.reduce((sum, i) => sum + i.price, 0)
  const eligibleCount = items.filter(isEligible).length

  const discountRate =
    // 3 articles ET PLUS : meme taux. Le palier 4 n'existe plus (v5.0).
    eligibleCount >= 3
      ? PACK_RULES.discounts[3]
      : eligibleCount === 2
          ? PACK_RULES.discounts[2]
          : 0

  // La remise porte sur son assiette, pas sur le sous-total : un logement au
  // m² a son propre dégressif (30_TARIFS §L'assiette de la remise).
  const assiette = items
    .filter((i) => !(PACK_RULES.horsAssiette as readonly string[]).includes(i.type))
    .reduce((sum, i) => sum + i.price, 0)

  let discount = assiette * discountRate

  // L'intérieur auto compte comme un article, mais plafonne la remise à 10 %
  // de son propre prix (règle métier — cf. 05-tarifs/30_TARIFS.md).
  const autoItem = items.find((i) => i.type === "auto")
  if (autoItem) {
    discount = Math.min(discount, autoItem.price * PACK_RULES.autoCap)
  }

  discount = Math.round(discount * 100) / 100
  const total = Math.round((subtotal - discount) * 100) / 100

  return { subtotal, eligibleCount, discountRate, discount, total }
}

// ── Devis complet — ORDRE D'APPLICATION de 30_TARIFS.md ─────────────────
//
// L'ordre n'est pas cosmétique, il change le montant facturé :
//   1. prix de base de chaque article
//   2. + suppléments article (matière +40 % ET/OU odeurs forfaitaires)
//   3. = sous-total prestations → c'est l'assiette de la remise
//   4. − une seule remise (la plus avantageuse)
//   5. + frais de déplacement, JAMAIS remisés, offerts dès 150 €
//
// Appliquer la remise avant les suppléments, ou remiser le déplacement,
// donnerait un total différent de celui que Seyffe annonce au téléphone.

export type QuoteItem = PackItem & {
  /** Laine, soie, viscose, berbère noué main → +40 %. */
  matiereDelicate?: boolean
  /**
   * Prix « matière délicate » lu dans la grille, quand elle en donne un
   * (tapis). Il prime sur le calcul +40 % : la fiche arrondit, et c'est
   * son montant qui est facturé. Sans lui, on retombe sur les +40 %.
   */
  prixDelicate?: number
  /** Souillure organique → forfait par zone traitée. */
  odeurs?: OdeurNiveau | null
  /** Rénovation tissu bouloché → forfait par article. */
  bouloche?: boolean
  /** Désinfection ciblée à la vapeur → forfait par article. */
  vapeur?: boolean
}

export type QuoteResult = {
  /** Somme des prix de grille, avant tout supplément. */
  base: number
  supplementMatiere: number
  supplementOdeurs: number
  /** Bouloché + vapeur : forfaits par article. */
  supplementForfaits: number
  /** base + suppléments — l'assiette sur laquelle porte la remise. */
  sousTotal: number
  eligibleCount: number
  discountRate: number
  discount: number
  /** sousTotal − remise. C'est ce qui déclenche les 150 €. */
  prestations: number
  deplacement: number
  deplacementOffert: boolean
  deplacementPlafonne: boolean
  deplacementSurDevis: boolean
  /** prestations + déplacement. Le montant réellement dû. */
  total: number
}

const round2 = (n: number) => Math.round(n * 100) / 100

export function computeQuote(
  items: QuoteItem[],
  zone: ZoneDeplacement = "proche",
): QuoteResult {
  const base = items.reduce((sum, i) => sum + i.price, 0)

  // Étapes 1 et 2 : chaque article porte ses propres suppléments.
  let supplementMatiere = 0
  let supplementOdeurs = 0
  let supplementForfaits = 0
  /*
    🔴 L'ASSIETTE A CHANGÉ EN v5.0 (18/10) : SEULE LA MATIÈRE Y ENTRE.
    La fiche, étape 4bis de l'ordre d'application : « + ODEURS et OPTIONS
    (vapeur, déboulochage, imperméabilisant, odorisation) — APRÈS la
    remise, donc jamais rabotées. »
    🔑 Le motif : c'est du temps qu'aucun lot ne raccourcit. Un pack ne
    rend pas une urine plus rapide à traiter.
    Avant ce correctif, odeurs et forfaits entraient dans le prix de
    l'article AVANT computePack : ils étaient donc remisés de 15 à 20 %.
  */
  const ajustes: PackItem[] = items.map((i) => {
    const m = !i.matiereDelicate
      ? 0
      : i.prixDelicate !== undefined
        ? i.prixDelicate - i.price // valeur arrondie de la grille
        : i.price * SUPPLEMENTS.matiereDelicate.rate
    const o = i.odeurs ? SUPPLEMENTS.odeurs[i.odeurs] : 0
    // Forfaits par article, à l'étape 2 comme matière et odeurs.
    const f = (i.bouloche ? SUPPLEMENTS.bouloche.prix : 0) + (i.vapeur ? SUPPLEMENTS.vapeur.prix : 0)
    supplementMatiere += m
    supplementOdeurs += o
    supplementForfaits += f
    // L'éligibilité au pack se juge sur le prix suppléments compris :
    // c'est ce qui est réellement facturé pour cet article.
    // Seule la matière entre dans l'assiette ; `o` et `f` s'ajoutent après.
    return { type: i.type, price: i.price + m }
  })

  // Étapes 3 et 4 : une seule implémentation de la remise, celle du pack.
  const pack = computePack(ajustes)

  /*
    Étape 5 : le déplacement s'ajoute APRÈS la remise et n'est pas remisé.

    🔴 ET IL EST PLAFONNÉ — correctif du 01/10 de 30_TARIFS, que le site
    n'appliquait pas. La fiche écrit la règle en une ligne :

        facture = min(sous-total + déplacement ; max(150 € ; sous-total))

    🔑 POURQUOI CE PLAFOND EXISTE : sans lui, la facture BAISSE quand le
    sous-total monte. Un panier à 148,80 € en zone éloignée payait 173,80 €
    (148,80 + 25) ; en AJOUTANT un fauteuil le sous-total passait à 173,25 €,
    le déplacement devenait offert, et la facture tombait à 173,25 €. Payer
    plus coûtait moins.

    Le plafond supprime la marche : personne ne paie plus que le seuil
    tant que ses prestations sont sous le seuil. Mesuré avant correction :
    8 cas, jusqu'à +24 € factures en trop, tous avec un sous-total juste
    sous 150 €.
  */
  // Étape 4bis : odeurs et options, APRÈS la remise et jamais rabotées.
  const horsAssiette = round2(supplementOdeurs + supplementForfaits)
  const prestations = round2(pack.total + horsAssiette)

  const frais = fraisDeplacement(zone)
  const deplacementSurDevis = frais === null
  const brut = deplacementSurDevis ? 0 : (frais ?? 0)
  // Le plafond absorbe aussi la règle « offert dès 150 € » : au-delà du
  // seuil, max(seuil, sousTotal) vaut sousTotal, donc le déplacement tombe
  // à zéro tout seul. Une seule règle au lieu de deux qui se superposent.
  const plafond = Math.max(DEPLACEMENT.offertDes, prestations)
  const deplacement = round2(Math.min(prestations + brut, plafond) - prestations)
  const deplacementOffert = brut > 0 && deplacement === 0
  const deplacementPlafonne = brut > 0 && deplacement > 0 && deplacement < brut

  return {
    base: round2(base),
    supplementMatiere: round2(supplementMatiere),
    supplementOdeurs: round2(supplementOdeurs),
    supplementForfaits: round2(supplementForfaits),
    sousTotal: pack.subtotal,
    eligibleCount: pack.eligibleCount,
    discountRate: pack.discountRate,
    discount: pack.discount,
    prestations,
    deplacement,
    deplacementOffert,
    /** Le déplacement a été réduit par le plafond, sans être offert. */
    deplacementPlafonne,
    deplacementSurDevis,
    total: round2(prestations + deplacement),
  }
}

/**
 * Un logement est au panier, mais l'ensemble reste sous le seuil
 * d'intervention : on n'affiche PAS de prix et on ne réserve pas.
 *
 * ⛔ Jamais de remontée à 150 € : le seuil décide d'y aller, rien d'autre.
 * La moquette n'a pas de ligne de prix dans le tunnel (« sur devis ») mais
 * elle compte ici à son prix de grille : elle paie le déplacement.
 */
export function logementSousLeSeuil(items: QuoteItem[], moquetteM2 = 0): boolean {
  if (!items.some((i) => i.type === "logement")) return false
  const moquette = prixMoquette(moquetteM2)?.total ?? 0
  return computeQuote(items).prestations + moquette < NETTOYAGE_GENERAL.seuilIntervention
}

// ── Catalogues d'affichage (libellés + prix tirés de PRICING) ──

export const CANAPE_TARIFS = [
  {
    type: "Fauteuil",
    price: PRICING.canape.fauteuil,
    description: "1 place, club, bergere...",
    popular: false,
  },
  {
    type: "Canape 2 places",
    price: PRICING.canape["2-places"],
    description: "Jusqu'a 160 cm de large",
    popular: false,
  },
  {
    type: "Canape 3 places",
    price: PRICING.canape["3-places"],
    description: "Jusqu'a 220 cm de large",
    popular: true,
  },
  {
    type: "Canape d'angle (4-5 places)",
    price: PRICING.canape["angle-4-5"],
    description: "Forme L, modulable",
    popular: false,
  },
  {
    type: "Canape XXL (6+ places)",
    price: PRICING.canape["xxl-6+"],
    description: "Grand angle, panoramique",
    popular: false,
  },
  {
    type: "Chaise",
    price: PRICING.chaises[1],
    description: "Salle a manger, bureau...",
    popular: false,
  },
]

export const MATELAS_TARIFS = [
  { type: "Matelas bebe", ...PRICING.matelas.bebe, description: "60x120, 70x140 cm", popular: false },
  { type: "Matelas 1 place", ...PRICING.matelas["1-place"], description: "90x190, 90x200 cm", popular: true },
  { type: "Matelas 2 places", ...PRICING.matelas["2-places"], description: "140x190, 140x200 cm", popular: false },
  { type: "Queen / King Size", ...PRICING.matelas["queen-king"], description: "160x200, 180x200 cm", popular: false },
  { type: "Matelas XXL", ...PRICING.matelas.xxl, description: "200x200 cm et plus", popular: false },
]

export const TAPIS_TARIFS = [
  { type: "Petit", dimensions: "100x160 cm", surface: "≤1.5 m²", price: PRICING.tapis.petit, popular: false },
  { type: "Moyen", dimensions: "140x200 cm", surface: "≈2-3 m²", price: PRICING.tapis.moyen, popular: true },
  { type: "Grand", dimensions: "160x230 cm", surface: "≈3.5-4 m²", price: PRICING.tapis.grand, popular: false },
  { type: "Tres grand", dimensions: "200x290 cm", surface: "≈5-6 m²", price: PRICING.tapis["tres-grand"], popular: false },
  { type: "XXL", dimensions: "240x330 cm+", surface: "≥7 m²", price: PRICING.tapis.xxl, popular: false },
]

export const AUTO_FORMULES = [
  {
    name: "Essentiel Interieur",
    price: PRICING.auto.essentiel,
    popular: false,
    items: [
      "Aspiration complete sieges/sols/coffre",
      "Nettoyage plastiques + tableau de bord",
      "Vitres interieures",
    ],
  },
  {
    name: "Shampouinage Sieges Premium",
    price: PRICING.auto.premium,
    popular: true,
    items: [
      "Shampouinage sieges tissu",
      "Brossage mecanique + extraction",
      "Traitement anti-odeur",
      "Aspiration + plastiques rapide",
    ],
  },
  {
    name: "Interieur Integral Detailing",
    price: PRICING.auto.integral,
    popular: false,
    items: [
      "Shampouinage sieges",
      "Shampouinage tapis & moquettes",
      "Detailing complet plastiques",
      "Aspiration totale + vitres",
      "Desodorisation",
    ],
  },
]

export const AUTO_OPTIONS = [
  { name: "Lavage exterieur (carrosserie + vitres)", price: PRICING.auto.options.exterieur },
  { name: "Nettoyage plafonnier (ciel de toit)", price: PRICING.auto.options.plafonnier },
  { name: "Dressing plastiques (protection + ravivage)", price: PRICING.auto.options.plastiques },
  { name: "Assainissement vapeur, sans produit chimique", price: PRICING.auto.options.desinfection },
  { name: "Coffre profond (lavage + shampouinage)", price: PRICING.auto.options.coffre },
]

// ── Exemples de packs (calculés, jamais figés) ──

// Même règle que startingFrom : le pack annonce les deux faces.
const PACK_2_TOTAL =
  PRICING.canape["3-places"] + PRICING.matelas["2-places"][VARIANTE_ANNONCEE.matelas]
const PACK_3_TOTAL = PACK_2_TOTAL + PRICING.tapis.moyen

export const PACK_EXAMPLES = [
  {
    articles: "2 articles",
    discount: PACK_RULES.discounts[2],
    label: "Canape 3 places + Matelas 2 places",
    full: PACK_2_TOTAL as number | null,
    discounted: applyDiscount(PACK_2_TOTAL, PACK_RULES.discounts[2]) as number | null,
  },
  {
    articles: "3 articles",
    discount: PACK_RULES.discounts[3],
    label: "Canape 3 places + Matelas 2 places + Tapis moyen",
    full: PACK_3_TOTAL as number | null,
    discounted: applyDiscount(PACK_3_TOTAL, PACK_RULES.discounts[3]) as number | null,
  },
  {
    articles: "4 articles ou +",
    discount: PACK_RULES.discounts[4],
    label: "Maximum d'economies",
    full: null as number | null,
    discounted: null as number | null,
  },
]
