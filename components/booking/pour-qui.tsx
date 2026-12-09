"use client"

import { useBooking } from "@/lib/booking-context"
import { QUESTION_POUR_QUI } from "@/lib/pricing"

/**
 * ════════════════════════════════════════════════════════════════════
 *  « CE NETTOYAGE, C'EST POUR… » — l'étape 2, AVANT le premier prix
 * ════════════════════════════════════════════════════════════════════
 *
 * #570, écart 1 (Business, 09/12/2026, sur demande de Seyffe) : la
 * question était à l'étape 4, après le prix ; elle passe ici, en deux
 * clics au plus, parce que la ligne du crédit d'impôt doit voyager
 * AVEC le premier prix et non le rattraper trois écrans plus loin.
 *
 * 🔑 LE SECOND CLIC NE S'AFFICHE QUE SI LE PREMIER DIT « mon logement ».
 * Demander ses revenus à une SCI n'a pas de sens, et chaque question
 * posée pour rien est une marche de plus avant le prix.
 *
 * ⛔ CE COMPOSANT NE CALCULE RIEN ET NE MONTRE AUCUN PRIX. Les quatre
 * réponses mènent au même total, celui de la grille. Il ouvre ou ferme
 * une phrase, pas un tarif (CLAUDE.md §0.4).
 *
 * ⛔ AUCUN « ceci ne vous concerne pas » au non-éligible ni au pro :
 * ils voient le prix, et rien sur le dispositif (#570, écart 4).
 *
 * Les libellés viennent de QUESTION_POUR_QUI (lib/pricing.ts) : ils
 * sont la moitié d'une promesse, ils vivent où vit l'autre moitié.
 */
export function PourQuiStep() {
  const { state, updateField } = useBooking()

  return (
    <div className="rounded-lg border border-secondary/30 bg-background p-4 space-y-4">
      <div className="space-y-2">
        <p className="font-medium text-foreground">{QUESTION_POUR_QUI.titre}</p>
        <div className="space-y-2">
          {QUESTION_POUR_QUI.options.map((option) => (
            <button
              key={option.valeur}
              type="button"
              onClick={() => {
                updateField("pourQui", option.valeur)
                // Changer d'avis au premier clic doit effacer le second :
                // sinon un « oui » donné à « mon logement » survivrait à un
                // passage par « mon entreprise » et rouvrirait la ligne au
                // retour. L'état ne garde pas une réponse hors de sa question.
                if (option.valeur !== "mon-logement") {
                  updateField("revenusFrance", "")
                }
              }}
              className={`w-full rounded-lg border-2 px-3 py-2.5 text-left text-sm transition-all ${
                state.pourQui === option.valeur
                  ? "border-primary bg-primary/5 text-primary font-medium"
                  : "border-secondary/30 bg-background hover:border-primary/50"
              }`}
            >
              {option.label}
              {option.precision && (
                <span className="block text-xs font-normal text-muted-foreground">
                  {option.precision}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {state.pourQui === "mon-logement" && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">
            {QUESTION_POUR_QUI.seconde.titre}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(["oui", "non"] as const).map((reponse) => (
              <button
                key={reponse}
                type="button"
                onClick={() => updateField("revenusFrance", reponse)}
                className={`rounded-lg border-2 px-3 py-2.5 text-sm transition-all ${
                  state.revenusFrance === reponse
                    ? "border-primary bg-primary/5 text-primary font-medium"
                    : "border-secondary/30 bg-background hover:border-primary/50"
                }`}
              >
                {reponse === "oui"
                  ? QUESTION_POUR_QUI.seconde.oui
                  : QUESTION_POUR_QUI.seconde.non}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
