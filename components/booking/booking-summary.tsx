"use client"

import { useBooking } from "@/lib/booking-context"
import { DEPLACEMENT, fraisDeplacement, formatPrice } from "@/lib/pricing"
import { LigneCreditImpot } from "@/components/booking/ligne-credit-impot"
import { CONDITION_PRIX_LOGEMENT, MESSAGE_SOUS_LE_SEUIL } from "@/lib/logement"

export function BookingSummary() {
  const { state, calculateDiscount, getSubtotal, getEligibleCount, getDiscountRate, getZoneDeplacement, getForfaits, getDeplacement, getTotalAvecDeplacement, getMasquePrix } = useBooking()
  const masque = getMasquePrix()
  const zone = getZoneDeplacement()
  const forfaits = getForfaits()
  const deplacement = getDeplacement()
  // Prix masqué : aucun montant nulle part, y compris dans les messages de
  // déplacement plus bas, qui se déclenchent sur `totalDu`.
  const totalDu = masque ? 0 : getTotalAvecDeplacement()

  // Les services se choisissent a l'etape 1, les options a l'etape 2 : tant que
  // selectedOptions est vide, il n'y a aucun montant a totaliser. Depuis que le
  // code postal est demande des l'etape 1, la zone peut etre connue AVANT le
  // premier prix — le panneau affichait alors « Total estime 20,00 € » sous
  // « Selectionnez vos services pour voir le prix ». Un prix pour rien, sur
  // l'etape la plus fréquentée. L'annonce precoce du deplacement reste faite,
  // mais par le message sous le champ CP, pas par un total sans contenu.
  const aUnPrix = state.selectedOptions.length > 0 && !masque

  const subtotal = getSubtotal()
  const discount = calculateDiscount()
  const eligibleCount = getEligibleCount()
  // La remise ne touche ni le logement ni les vitres (PACK_RULES.horsAssiette).
  const surTextiles = state.selectedServices.includes("logement") ? " sur les textiles" : ""
  const discountRate = getDiscountRate()

  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-6 w-full">
      <h3 className="font-bold text-lg mb-4">Votre estimation</h3>

      {aUnPrix ? (
        <>
          <div className="space-y-2 mb-4 pb-4 border-b border-primary-foreground/20 max-h-48 overflow-y-auto">
            {state.selectedOptions.map((opt) => (
              <div key={opt.id} className="flex justify-between text-sm">
                <span className="truncate mr-2">{opt.label}</span>
                <span className="flex-shrink-0">{opt.price.toFixed(2)} €</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span>Sous-total</span>
              <span>{subtotal.toFixed(2)} €</span>
            </div>

            {/*
              🔴 Les forfaits hors assiette (vapeur, bouloche) doivent se
              VOIR. Sans cette ligne on passait de « sous-total 89 » a
              « total 114 » sans rien entre les deux : le client voit 25 €
              surgir de nulle part. Meme defaut que le deplacement en
              octobre, et meme correctif.
            */}
            {forfaits > 0 && (
              <div className="flex justify-between text-sm">
                <span>Assainissement vapeur</span>
                <span>+{forfaits.toFixed(2)} €</span>
              </div>
            )}

            {discount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-green-200">
                  Reduction pack ({Math.round(discountRate * 100)}%)
                </span>
                <span className="text-green-200 font-semibold">-{discount.toFixed(2)} €</span>
              </div>
            )}

            {eligibleCount > 0 && eligibleCount < 2 && (
              <div className="text-xs text-primary-foreground/70 bg-primary-foreground/10 rounded p-2">
                Ajoutez {2 - eligibleCount} service{2 - eligibleCount > 1 ? "s" : ""} eligible{2 - eligibleCount > 1 ? "s" : ""} pour -15%{surTextiles}
              </div>
            )}

            {eligibleCount === 2 && (
              <div className="text-xs text-green-200 bg-primary-foreground/10 rounded p-2">
                +1 service eligible = -20%{surTextiles}
              </div>
            )}

            {eligibleCount === 3 && (
              <div className="text-xs text-green-200 bg-primary-foreground/10 rounded p-2">
                Remise maximale atteinte
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="text-sm text-primary-foreground/70 mb-4 pb-4 border-b border-primary-foreground/20">
          {masque === "seuil"
            ? MESSAGE_SOUS_LE_SEUIL
            : masque === "profil"
              ? "Dites-nous pour qui est ce nettoyage, votre prix s'affiche ici."
              : "Selectionnez vos services pour voir le prix"}
        </div>
      )}

      {/*
        🔴 LE DEPLACEMENT EST ANNONCE AVANT LA CONFIRMATION, PAS A L'APPEL.
        Carte rect2dipOkBmLmPEH (P1) : le 24/09, deux clients ont decouvert
        les +20 € de Paris AU TELEPHONE, apres avoir reserve. L'un a
        renonce, l'autre a dit « j'ai confirme sur la base du prix affiche
        sur le site ». Le montant n'etait pas en cause — c'etait le moment.
        Paris est la seule zone deductible sans inventer de mapping.

        Repartition des roles, depuis que le CP est demande des l'etape 1 :
        le MESSAGE sous le champ CP fait l'annonce (« +20 €, offert des
        150 € »), des l'etape 1 et sans qu'aucun prix existe encore ; CETTE
        LIGNE-CI fait l'arithmetique, donc seulement quand il y a un montant
        auquel l'ajouter. Sans ce garde-fou le panneau affichait
        « Total estime 20,00 € » sous « Selectionnez vos services ».
      */}
      {aUnPrix && zone === "paris" && deplacement > 0 && (
        <div className="mb-2 flex justify-between text-sm">
          <span>Deplacement Paris</span>
          <span>+{formatPrice(deplacement)}</span>
        </div>
      )}
      {aUnPrix && zone === "paris" && deplacement === 0 && totalDu > 0 && (
        <div className="mb-2 flex justify-between text-sm">
          <span>Deplacement Paris</span>
          <span className="line-through opacity-70">
            {formatPrice(fraisDeplacement("paris") ?? 0)}
          </span>
        </div>
      )}

      {aUnPrix && (
        <div className="bg-primary-foreground/20 rounded-lg p-3">
          <div className="text-sm text-primary-foreground/80 mb-1">Total estime</div>
          <div className="text-3xl font-bold">{totalDu.toFixed(2)} €</div>
          <div className="text-xs text-primary-foreground/60 mt-1">Paiement apres intervention</div>
        </div>
      )}

      {aUnPrix && state.selectedOptions.some((o) => o.type === "logement") && (
        <p className="mt-3 text-xs leading-relaxed text-primary-foreground/70">{CONDITION_PRIX_LOGEMENT}</p>
      )}

      {/*
        LE PREMIER PRIX DU TUNNEL EST CELUI-CI, en grand écran : c'est donc
        ici que la ligne du crédit d'impôt accompagne le montant, dès
        l'étape 2, sans clic (#570, écart 2).

        🔑 Sous l'encadré, jamais dedans — l'avantage reste détaché du
        prix (arrêté du 17/03/2015 art. 5), et le total au-dessus demeure
        le prix de grille, ni divisé ni rayé (CLAUDE.md §0.4).

        `aUnPrix` la garde avec son montant : une promesse sans prix en
        face n'accompagne rien.
      */}
      {aUnPrix && state.step < 5 && (
        <LigneCreditImpot className="mt-3 text-primary-foreground/70" />
      )}

      {zone === "paris" && deplacement === 0 && totalDu > 0 && (
        <p className="mt-3 text-xs leading-relaxed text-primary-foreground/70">
          Deplacement Paris offert : votre total depasse {formatPrice(DEPLACEMENT.offertDes)}.
        </p>
      )}

      {/*
        Hors Paris, la grille raisonne en distance depuis Epinay et aucune
        fiche ne donne de correspondance commune → zone. On annonce donc la
        FOURCHETTE REELLE plutot qu'un montant invente — mais on l'annonce,
        au lieu de laisser la decouverte a l'appel.
      */}
      {zone === null && totalDu > 0 && totalDu < DEPLACEMENT.offertDes && (
        <p className="mt-3 text-xs leading-relaxed text-primary-foreground/70">
          Selon votre commune, un deplacement de{" "}
          <strong className="text-primary-foreground">0 a {formatPrice(25)}</strong> peut
          s{"'"}ajouter — <strong className="text-primary-foreground">offert des {formatPrice(DEPLACEMENT.offertDes)}</strong> de
          prestation. Le montant exact vous est donne avant toute confirmation.
        </p>
      )}
      {zone === null && totalDu >= DEPLACEMENT.offertDes && (
        <p className="mt-3 text-xs leading-relaxed text-primary-foreground/70">
          Deplacement offert : votre total depasse {formatPrice(DEPLACEMENT.offertDes)}.
        </p>
      )}
    </div>
  )
}
