import { NETTOYAGE_GENERAL, prixLogement, prixVitrerie, type CranLogement } from "./pricing"

/**
 * « TOUT LE LOGEMENT » dans le tunnel (#550, #570) : ce que le client saisit,
 * et les lignes de panier qui en sortent. Les PRIX n'habitent pas ici : ils
 * viennent de `prixLogement` et `prixVitrerie` (lib/pricing.ts).
 */

/** La condition du prix sans visite. Elle se dit AVEC le prix, jamais après. */
export const CONDITION_PRIX_LOGEMENT =
  "Ce prix vaut pour ce que vous avez décrit : si c'est différent sur place, on vous le dit avant de commencer, et vous restez libre de refuser."

/** Sous le seuil d'intervention : pas de prix, cette phrase à la place. */
export const MESSAGE_SOUS_LE_SEUIL =
  "À cette surface, on associe le nettoyage aux vitres ou à un textile. Ajoutez-en un, le prix se recalcule, ou appelez-nous : 07 56 88 13 39."

export type Echeance = "" | "etat-des-lieux" | "arrivee-locataire" | "fin-de-chantier"

export const ECHEANCES: { valeur: Exclude<Echeance, "">; label: string; finAvant: boolean }[] = [
  { valeur: "etat-des-lieux", label: "État des lieux", finAvant: true },
  { valeur: "arrivee-locataire", label: "Arrivée du locataire", finAvant: true },
  // On nettoie APRÈS les travaux : cette date se transmet, elle ne ferme aucun créneau.
  { valeur: "fin-de-chantier", label: "Fin du chantier", finAvant: false },
]

export type SaisieLogement = {
  logementSurface: string
  logementEtat: CranLogement | ""
  logementVitres: string
}

/** « 65 », « 65,5 », « 65.5 » → nombre ; tout le reste → 0. */
export function lireSurface(saisie: string): number {
  const n = Number.parseFloat((saisie || "").replace(",", "."))
  return Number.isFinite(n) && n > 0 ? n : 0
}

/** Trois chiffres et une décimale au plus : une faute de frappe ne fait pas un prix. */
export function nettoyerSurface(saisie: string): string {
  return saisie.replace(/[^\d.,]/g, "").match(/^\d{0,3}(?:[.,]\d?)?/)?.[0] ?? ""
}

/** Les lignes de panier d'une saisie. Vide tant que la surface ou l'état manque. */
export function lignesLogement(s: SaisieLogement) {
  if (!s.logementEtat) return []
  const m2 = lireSurface(s.logementSurface)
  const prix = prixLogement(m2, s.logementEtat)
  const niveau = NETTOYAGE_GENERAL.niveaux.find((n) => n.id === s.logementEtat)
  if (prix === null || !niveau) return []

  const lignes = [
    {
      id: "logement",
      type: "logement",
      value: s.logementEtat as string,
      price: prix,
      label: `Tout le logement, ${m2.toLocaleString("fr-FR")} m² — ${niveau.rang} ${niveau.titre}, cuisine et salle de bain comprises`,
    },
  ]
  const m2Vitres = lireSurface(s.logementVitres)
  const vitres = prixVitrerie(m2Vitres)
  if (vitres !== null) {
    lignes.push({
      id: "logement-vitres",
      type: "logement-vitres",
      value: s.logementVitres,
      price: vitres,
      label: `Vitres, ${m2Vitres.toLocaleString("fr-FR")} m² — intérieur et extérieur`,
    })
  }
  return lignes
}

/** « État des lieux le 12/01/2027 » : part avec l'accès, que le pipeline lit déjà. */
export function libelleEcheance(echeance: Echeance, date: string): string {
  const e = ECHEANCES.find((x) => x.valeur === echeance)
  if (!e) return ""
  const [a, m, j] = (date || "").split("-")
  return a && m && j ? `${e.label} le ${j}/${m}/${a}` : e.label
}

/** La date fait-elle manquer l'échéance ? Dates ISO, donc comparables telles quelles. */
export function dateTropTardive(dateISO: string, echeance: Echeance, date: string): boolean {
  const e = ECHEANCES.find((x) => x.valeur === echeance)
  return Boolean(e?.finAvant && date && dateISO >= date)
}
