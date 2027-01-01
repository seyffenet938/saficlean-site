import type { Metadata } from "next"
import Link from "next/link"
import { Phone, Ruler, Sparkles, Square, Sofa, Check, CalendarCheck, CalendarClock, Plug, DoorOpen } from "lucide-react"
// `formatPriceSpaced` et non `formatPrice` sur CETTE page : les montants (69 €)
// et les prix au m² (5 €/m²) tombent dans le même écran, et « 5€/m² » est
// illisible. On garde la cohérence DANS la page.
import {
  DEPLACEMENT,
  FOUR_FRIGO,
  formatPriceSpaced,
  NETTOYAGE_GENERAL,
  prixLogement,
  VITRERIE,
  type CranLogement,
} from "@/lib/pricing"
import { CONDITION_PRIX_LOGEMENT } from "@/lib/logement"
import { SocialProof } from "@/components/sections/social-proof"
import { Testimonials } from "@/components/sections/testimonials"
import { ZoneIntervention } from "@/components/sections/cta-final"
import { getReviews } from "@/lib/reviews"

/**
 * PAGE « FIN DE CHANTIER » : la situation de logement complet.
 *
 * 🧩 LE TEXTE VIENT D'UNE COMPOSITION, PAS D'ICI (#570) :
 *    `SafiClean-Docs/98-outputs/compositions/2027-01-01_site_fin-de-chantier_page.md`
 *    (six questions, contrôle du moteur au vert). Pour changer une phrase ou
 *    l'ordre des sections : recomposer d'abord, corriger la page ensuite.
 *
 * 🔑 UNE PAGE DE SITUATION, PAS UNE PAGE PAR GESTE. Mesuré au Keyword Planner
 *    (`recherche-mots-cles` §1) : `nettoyage vitres` fait du volume à 0,11 € du
 *    clic, `nettoyage fin de chantier` fait 1 k-10 k/mois à 0,76-0,99 €. Les
 *    gestes vivent donc en sections avec ancre ici, jamais en pages à eux.
 *
 * 🔴 LE TITRE EST MENÉ PAR « FIN DE CHANTIER » (1 300/mois, cinq fois « après
 *    travaux »). « Fin de bail » reste dans le texte seulement.
 *
 * ⛔ LE MOT « MÉNAGE » N'APPARAÎT PAS : devant un particulier, il importe la
 *    comparaison à 25-49 €/h au premier contact (`30_TARIFS#le-mot`).
 *
 * ✅ CETTE PAGE MÈNE À LA RÉSERVATION (#550, #570). Le prix d'un nettoyage est
 *    ferme sans visite depuis le 27/11/2026 (`30_TARIFS` §LE PRIX SANS VISITE),
 *    avec sa condition dite EN MÊME TEMPS que lui. ⛔ Ne pas réécrire « devis
 *    après visite » : c'est l'ancienne règle.
 *
 * ✅ CUISINE ET PIÈCES D'EAU SONT DANS LE M² (périmètre du 24/11/2026, #533).
 *    ⛔ Ne pas republier les forfaits de pièce ici : une pièce ne sort du m²
 *    que si on le constate, et le client n'a pas à le déclarer.
 *
 * ⚠️ AUCUN PRIX EN DUR : tout vient de `lib/pricing.ts`, miroir de `30_TARIFS`.
 *
 * ⛔ VOLONTAIREMENT ABSENTS : le débarras (geste non outillé), la location de
 *    matériel (coût interne), les rideaux, et le crédit d'impôt, qui dépend de
 *    QUI PAIE : cette page ne le demande pas, le tunnel si (CLAUDE.md §0.4).
 *    Les SOLS DURS au traitement lourd aussi : pas d'ancre dans la grille, et
 *    un prix qui change sous une certaine surface. Le lavage des sols, lui, est
 *    dans le m².
 *
 * ⛔ UNE SEULE ACTION, « Voir mon prix ». Ne pas remettre `CTAFinal` : son
 *    bouton ouvre la réservation sans « Tout le logement ».
 */

const TITRE = "Nettoyage fin de chantier et après travaux en Île-de-France"
// ⚠️ Pas de « à partir de 5 €/m² » : un studio de 20 m² à ce taux resterait sous
// le seuil d'intervention, on annoncerait un prix qu'on ne prendrait pas.
const DESCRIPTION =
  "Nettoyage de tout le logement après travaux, fin de chantier ou déménagement, cuisine et salle de bain comprises. Votre prix selon la surface et l'état, réservation en ligne."

/** La porte du tunnel, service déjà choisi. */
const RESERVER = "/reserver?service=logement"

export const metadata: Metadata = {
  title: `${TITRE} | SafiClean`,
  description: DESCRIPTION,
  alternates: { canonical: "/fin-de-chantier" },
  openGraph: {
    title: `${TITRE} | SafiClean`,
    description: DESCRIPTION,
    url: "/fin-de-chantier",
    siteName: "SafiClean",
    type: "website",
    locale: "fr_FR",
  },
}

const ANCRES = [
  { href: "#niveaux", label: "Le prix au m²", icon: Ruler },
  { href: "#compris", label: "Ce qui est compris", icon: Sparkles },
  { href: "#ajouts", label: "Ce qui s'ajoute", icon: Square },
  { href: "#textile", label: "Textile", icon: Sofa },
  { href: "#avant", label: "Avant notre passage", icon: CalendarClock },
]

/** `06-operations/prestations/nettoyage-general.md` §1bis, 13/12/2026. */
const COMPRIS = [
  {
    piece: "Toutes les pièces",
    detail:
      "Sols aspirés et lavés, plinthes, portes et poignées, interrupteurs et prises, poussière, taches sur les murs, rebords de fenêtres, radiateurs, intérieur des placards vides.",
  },
  {
    piece: "Cuisine",
    detail:
      "Plan de travail, crédence, évier et robinetterie, façades et intérieur des placards vides, extérieur des appareils et de la hotte.",
  },
  {
    piece: "Salle de bain et WC",
    detail:
      "Lavabo, douche ou baignoire, murs de douche et paroi vitrée, WC, robinetterie, miroir, carrelage mural, joints.",
  },
]

/** Ce que le client prépare : le tunnel, §2 « à savoir avant de chiffrer », nettoyage-general §2. */
const AVANT = [
  {
    icon: CalendarClock,
    titre: "Une date à tenir ?",
    texte:
      "État des lieux ou arrivée du locataire : indiquez-la en réservant, les créneaux proposés tombent avant.",
  },
  {
    icon: Plug,
    titre: "L'eau et l'électricité",
    texte: "Elles doivent marcher sur place. Sinon, appelez-nous avant de réserver.",
  },
  {
    icon: DoorOpen,
    titre: "Les placards",
    texte: "Ils se nettoient vides. Le four et le frigo aussi, et le frigo débranché.",
  },
]

/** Des surfaces courantes. Le prix, lui, est toujours CALCULÉ. */
const EXEMPLES: { m2: number; cran: CranLogement }[] = [
  { m2: 45, cran: "entretien" },
  { m2: 65, cran: "remise-a-blanc" },
  { m2: 65, cran: "lourd" },
  { m2: 120, cran: "remise-a-blanc" },
]

function BoutonPrix({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href={RESERVER}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-4 text-lg font-bold transition-opacity hover:opacity-90 ${
        inverse ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground"
      }`}
    >
      <CalendarCheck className="h-5 w-5" />
      Voir mon prix
    </Link>
  )
}

export default async function FinDeChantierPage() {
  const reviews = await getReviews()
  const { niveaux, seuilDegressifM2, ajouts } = NETTOYAGE_GENERAL
  const taux = niveaux.map((n) => n.prixM2)
  const volets = ajouts.find((a) => a.id === "volets")!
  const murs = ajouts.find((a) => a.id === "murs-plafonds")!

  return (
    <>
      {/* ── Hero : on fait son cas ─────────────────────────────── */}
      <section className="bg-gradient-to-b from-primary/5 to-background px-4 pt-8 pb-12">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Nettoyage fin de chantier, après déménagement : tout le logement
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-lg text-muted-foreground">
            Après des travaux, un déménagement ou une fin de bail : on nettoie
            tout le logement, cuisine et salle de bain comprises. Indiquez la
            surface et l&apos;état, votre prix s&apos;affiche : de{" "}
            {Math.min(...taux)} à {Math.max(...taux)} €/m², déplacement compris.
          </p>
          <div className="mb-6 flex flex-col items-center gap-3">
            <BoutonPrix />
            <a href="tel:0756881339" className="text-sm font-medium text-primary hover:underline">
              ou appelez le 07 56 88 13 39
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {["Prix affiché en ligne", "Cuisine et salle de bain comprises", "Déplacement compris"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
              >
                <Check className="h-4 w-4" /> {t}
              </span>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-sm text-muted-foreground">{CONDITION_PRIX_LOGEMENT}</p>
        </div>
      </section>

      <SocialProof />

      {/* ── Nav d'ancres ───────────────────────────────────────── */}
      <nav className="scrollbar-hide sticky top-0 z-40 overflow-x-auto border-b border-secondary/20 bg-background px-4 py-3">
        <div className="container mx-auto">
          <div className="flex min-w-max justify-start gap-4 md:justify-center">
            {ANCRES.map((a) => (
              <a
                key={a.href}
                href={a.href}
                className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                <a.icon className="h-4 w-4" />
                {a.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Les trois niveaux ──────────────────────────────────── */}
      <section id="niveaux" className="scroll-mt-20 bg-background px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-3 flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
            <Ruler className="h-8 w-8 text-primary" />
            Le prix tient en deux questions
          </h2>
          <p className="mb-6 text-muted-foreground">
            Combien de mètres carrés, et dans quel état. Ce qui décide du
            niveau, c&apos;est la cuisine et la salle de bain : juste à
            nettoyer, à décrasser, ou après travaux.
          </p>

          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-4 py-3 font-semibold text-foreground">Cuisine et salle de bain</th>
                    <th className="px-4 py-3 text-right font-semibold text-foreground">
                      Jusqu&apos;à {seuilDegressifM2} m²
                    </th>
                    <th className="px-4 py-3 text-right font-semibold text-foreground">Chaque m² au-delà</th>
                  </tr>
                </thead>
                <tbody>
                  {niveaux.map((n) => (
                    <tr key={n.id} className="border-b border-border last:border-0">
                      <td className="px-4 py-4 align-top">
                        <span className="font-semibold text-foreground">
                          {n.rang} {n.reponse}
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {n.reponseDetail ? `${n.reponseDetail} · ` : ""}
                          {n.pour}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-right align-top text-lg font-bold text-primary">
                        {n.prixM2} €/m²
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-right align-top text-lg font-semibold text-foreground">
                        {n.prixM2AuDela} €/m²
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className="mb-3 mt-8 text-lg font-semibold text-foreground">Ce que ça donne</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXEMPLES.map(({ m2, cran }) => {
              const niveau = niveaux.find((n) => n.id === cran)!
              return (
                <div key={`${m2}-${cran}`} className="rounded-xl border border-border bg-card p-4">
                  <p className="text-sm text-muted-foreground">
                    {m2} m², {niveau.rang} {niveau.reponse.toLowerCase()}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-primary">{formatPriceSpaced(prixLogement(m2, cran)!)}</p>
                </div>
              )
            })}
          </div>

          {/*
            Le déplacement compris n'est pas une offre : le seuil d'intervention
            atteint d'office DEPLACEMENT.offertDes. Et le seuil n'est PAS un
            minimum de facture : en dessous, on propose d'ajouter, on ne remonte pas.
          */}
          <p className="mt-6 text-sm text-muted-foreground">
            Le déplacement est offert dès {formatPriceSpaced(DEPLACEMENT.offertDes)} de prestation, il est donc toujours
            compris ici. Pour une petite surface, on associe le nettoyage aux vitres ou à un textile.
          </p>
        </div>
      </section>

      {/* ── Ce qui est compris ─────────────────────────────────── */}
      <section id="compris" className="scroll-mt-20 bg-muted/30 px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          {/* Anciennes ancres de la page, gardées pour les liens déjà partagés. */}
          <span id="cuisine" className="block scroll-mt-24" />
          <span id="pieces-deau" className="block scroll-mt-24" />
          <h2 className="mb-3 flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
            <Sparkles className="h-8 w-8 text-primary" />
            Cuisine et salle de bain comprises
          </h2>
          <p className="mb-6 text-muted-foreground">
            Le prix au mètre carré couvre le logement entier. La cuisine, la
            salle de bain et les WC sont dedans : rien ne s&apos;ajoute pour
            elles.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {COMPRIS.map((c) => (
              <div key={c.piece} className="rounded-xl border border-border bg-card p-5">
                <p className="mb-2 font-semibold text-foreground">{c.piece}</p>
                <p className="text-sm text-muted-foreground">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ce qui s'ajoute ────────────────────────────────────── */}
      <section id="ajouts" className="scroll-mt-20 bg-background px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          {/* Anciennes ancres de la page, gardées pour les liens déjà partagés. */}
          <span id="vitrerie" className="block scroll-mt-24" />
          <span id="murs" className="block scroll-mt-24" />
          <h2 className="mb-3 flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
            <Square className="h-8 w-8 text-primary" />
            Ce qui s&apos;ajoute, si vous en avez besoin
          </h2>
          {/* Vitres et volets jamais vendus seuls : mesuré, `nettoyage vitres` vaut 0,11 € du clic. */}
          <p className="mb-6 text-muted-foreground">
            Les vitres se choisissent dans la réservation. Les volets, les murs,
            le four et le frigo ne se choisissent pas encore en ligne :
            appelez-nous, on les ajoute à votre réservation.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="mb-2 font-semibold text-foreground">Vitres, intérieur et extérieur</p>
              <p className="text-lg font-bold text-primary">
                {VITRERIE.taux} €/m² · {formatPriceSpaced(VITRERIE.minimum)} minimum
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                On mesure un seul côté de la vitre, le prix couvre les deux. Au-delà de {VITRERIE.jusquaM2} m², chaque
                mètre passe à {VITRERIE.tauxAuDela} €.
              </p>
            </div>
            <div id="volets" className="scroll-mt-24 rounded-xl border border-border bg-card p-5">
              <p className="mb-2 font-semibold text-foreground">{volets.label}</p>
              <p className="text-lg font-bold text-primary">{volets.prix}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Petit = volet de fenêtre, jusqu&apos;à 1,50 m de large. Grand =
                baie vitrée, porte-fenêtre large, garage. On nettoie le tablier,
                les lames, le coffre et les rails, des deux côtés. On ne touche
                pas à la mécanique.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="mb-2 font-semibold text-foreground">{murs.label}</p>
              <p className="text-lg font-bold text-primary">{murs.prix}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Les taches sur les murs sont déjà comprises dans le nettoyage :
                ce prix est celui du lessivage complet. Un mur à repeindre ne se
                lessive pas, c&apos;est le travail d&apos;un peintre.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="mb-3 font-semibold text-foreground">Intérieur du four et du frigo</p>
              <ul className="space-y-1.5 text-sm">
                {FOUR_FRIGO.map((f) => (
                  <li key={f.etat} className="flex justify-between gap-4">
                    <span className="text-muted-foreground">{f.etat}</span>
                    <span className="whitespace-nowrap font-semibold text-primary">{formatPriceSpaced(f.prix)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted-foreground">Prix par appareil, selon son état.</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Les vitres et les volets s&apos;ajoutent à un nettoyage, on ne les fait pas seuls.
          </p>
        </div>
      </section>

      {/* ── Le textile garde sa grille ─────────────────────────── */}
      <section id="textile" className="scroll-mt-20 bg-muted/30 px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-3 flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
            <Sofa className="h-8 w-8 text-primary" />
            Un canapé, un matelas, un tapis en même temps
          </h2>
          {/* 30_TARIFS : le textile garde sa grille, jamais noyé dans le m². */}
          <p className="mb-6 text-muted-foreground">
            Le textile a son prix à l&apos;article, il n&apos;est pas compris
            dans le mètre carré. Vous l&apos;ajoutez dans la même réservation,
            et le total se recalcule.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/canape", label: "Canapé et fauteuil" },
              { href: "/matelas", label: "Matelas" },
              { href: "/tapis", label: "Tapis" },
              { href: "/moquette", label: "Moquette" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-xl border border-border bg-card p-4 text-center font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </div>
          {/*
            Le tunnel prend la surface de moquette, il n'en donne pas le prix :
            ne pas écrire que le total se recalcule pour elle. Et 30_TARIFS,
            règle du recouvrement : la moquette porte le sol, le m² du logement
            ne compte que le reste.
          */}
          <p className="mt-6 text-sm text-muted-foreground">
            La moquette se compte à sa surface : indiquez-la dans la réservation, on vous rappelle avec son prix. Le sol
            qu&apos;elle couvre n&apos;est pas compté deux fois.
          </p>
        </div>
      </section>

      {/* ── Avant notre passage ────────────────────────────────── */}
      <section id="avant" className="scroll-mt-20 bg-background px-4 py-12">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
            <CalendarClock className="h-8 w-8 text-primary" />
            Avant notre passage
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {AVANT.map((a) => (
              <div key={a.titre} className="rounded-xl border border-border bg-card p-5">
                <p className="mb-2 flex items-center gap-2 font-semibold text-foreground">
                  <a.icon className="h-5 w-5 text-primary" />
                  {a.titre}
                </p>
                <p className="text-sm text-muted-foreground">{a.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ZoneIntervention />
      <Testimonials googleReviews={reviews} />

      {/* ── Réserver ───────────────────────────────────────────── */}
      <section className="bg-primary px-4 py-14 text-primary-foreground">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-2xl font-bold md:text-3xl">La surface, l&apos;état, et vous avez votre prix</h2>
          <p className="mb-8 text-primary-foreground/90">{CONDITION_PRIX_LOGEMENT}</p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <BoutonPrix inverse />
            <a
              href="tel:0756881339"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground px-7 py-4 text-lg font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <Phone className="h-5 w-5" />
              07 56 88 13 39
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
