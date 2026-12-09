"use client"

import { useBooking } from "@/lib/booking-context"
import { CREDIT_IMPOT, ligneCreditImpotDue } from "@/lib/pricing"

/**
 * ════════════════════════════════════════════════════════════════════
 *  LA LIGNE DU CRÉDIT D'IMPÔT — un seul composant, une seule condition
 * ════════════════════════════════════════════════════════════════════
 *
 * CLAUDE.md §0.4 : la ligne vit sous le total du tunnel, et nulle part
 * ailleurs sur le site. Elle est ici dans UN composant pour que ce « nulle
 * part ailleurs » reste vrai : on ne recopie pas une phrase, on l'appelle.
 *
 * 🔑 LE TOTAL DU TUNNEL S'AFFICHE SUR DEUX PORTEURS SELON L'ÉCRAN — le
 * panneau d'estimation en grand écran, le récapitulatif à l'étape 5 ; la
 * barre collante mobile, elle, est trop courte pour une phrase. La ligne
 * accompagne le total qui est À L'ÉCRAN, jamais deux fois sur le même.
 *
 * 🔑 HORS du cadre du total, jamais dedans : l'arrêté du 17/03/2015 art. 5
 * demande que l'avantage soit DÉTACHÉ du prix. Dans l'encadré, il se
 * lirait comme une composante du montant, ce qu'il n'est pas.
 *
 * ⛔ Le texte n'est pas écrit ici. Il vient de CREDIT_IMPOT.texte
 * (lib/pricing.ts), recopié mot pour mot de `credit-impot` §5, pour
 * qu'une retouche de mise en page ne puisse pas réécrire une phrase
 * validée par Seyffe.
 *
 * ⛔ La condition n'est pas écrite ici non plus : `ligneCreditImpotDue`
 * est le seul test. Un `profil === "eligible"` tapé dans un composant
 * rouvrirait la porte à un bailleur le jour où la règle bouge.
 */
export function LigneCreditImpot({ className = "" }: { className?: string }) {
  const { getProfil } = useBooking()

  if (!ligneCreditImpotDue(getProfil())) return null

  return (
    <p className={`text-[11px] leading-relaxed ${className}`}>
      {CREDIT_IMPOT.texte}
    </p>
  )
}
