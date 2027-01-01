"use client"

import { useBooking } from "@/lib/booking-context"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Check, Home, Plus } from "lucide-react"
import { NETTOYAGE_GENERAL, VITRERIE, formatPriceSpaced } from "@/lib/pricing"
import { CONDITION_PRIX_LOGEMENT, MESSAGE_SOUS_LE_SEUIL, nettoyerSurface } from "@/lib/logement"

/**
 * « TOUT LE LOGEMENT », étape 2 : deux questions, puis le prix ferme.
 *
 * Avant le prix on ne demande que ce qui le fait : la surface et l'état
 * (composition du 08/12, #570). ⛔ On ne propose pas au client de déclarer une
 * pièce « pire » ou « en plus » : ça se constate (#533).
 *
 * Le prix attend la réponse à « Ce nettoyage, c'est pour » : Seyffe, 09/12,
 * « avant le prix il faut savoir l'éligibilité ».
 */
const TEXTILES = [
  { id: "canape", label: "Un canapé" },
  { id: "matelas", label: "Un matelas" },
  { id: "tapis", label: "Un tapis" },
]

export function LogementOptions() {
  const { state, majLogement, toggleService, getMasquePrix } = useBooking()
  const ligne = state.selectedOptions.find((o) => o.type === "logement")
  const vitres = state.selectedOptions.find((o) => o.type === "logement-vitres")
  const masque = getMasquePrix()

  return (
    <div className="space-y-5 rounded-lg border border-secondary/30 bg-background p-4">
      <p className="flex items-center gap-2 font-medium text-foreground">
        <Home className="h-5 w-5 text-primary" />
        Tout le logement
      </p>

      <div className="space-y-2">
        <Label htmlFor="logement-surface">Surface en m² (elle figure sur votre bail)</Label>
        <div className="flex items-center gap-2">
          <Input
            id="logement-surface"
            inputMode="decimal"
            placeholder="65"
            value={state.logementSurface}
            onChange={(e) => majLogement({ logementSurface: nettoyerSurface(e.target.value) })}
            className="h-12 max-w-[8rem]"
          />
          <span className="text-sm text-muted-foreground">m², toutes pièces comprises</span>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">{NETTOYAGE_GENERAL.questionEtat}</p>
        <div className="space-y-2" role="group" aria-label={NETTOYAGE_GENERAL.questionEtat}>
          {NETTOYAGE_GENERAL.niveaux.map((n) => {
            const choisi = state.logementEtat === n.id
            return (
              <button
                key={n.id}
                type="button"
                aria-pressed={choisi}
                onClick={() => majLogement({ logementEtat: n.id })}
                className={`w-full rounded-lg border-2 px-3 py-2.5 text-left text-sm transition-all ${
                  choisi
                    ? "border-primary bg-primary/5 font-medium text-primary"
                    : "border-secondary/30 bg-background hover:border-primary/50"
                }`}
              >
                {n.rang} {n.reponse}
                {n.reponseDetail && (
                  <span className="block text-xs font-normal text-muted-foreground">{n.reponseDetail}</span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {ligne && masque === "profil" && (
        <p className="rounded-lg bg-muted p-4 text-sm text-foreground">
          Il manque une réponse : dites-nous plus haut pour qui est ce nettoyage, votre prix s&apos;affiche.
        </p>
      )}

      {ligne && masque === "seuil" && (
        <p className="rounded-lg bg-muted p-4 text-sm text-foreground">{MESSAGE_SOUS_LE_SEUIL}</p>
      )}

      {ligne && masque === null && (
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
          <p className="text-sm text-muted-foreground">Votre prix, cuisine et salle de bain comprises</p>
          <p className="text-3xl font-bold text-primary">{formatPriceSpaced(ligne.price)}</p>
          <p className="mt-1 text-sm text-foreground">Déplacement compris</p>
          <p className="mt-2 text-sm text-muted-foreground">{CONDITION_PRIX_LOGEMENT}</p>
        </div>
      )}

      {ligne && masque !== "profil" && (
        <div className="space-y-5 border-t border-secondary/20 pt-4">
          <div className="space-y-2">
            <Label htmlFor="logement-vitres">Les vitres aussi ?</Label>
            <div className="flex flex-wrap items-center gap-2">
              <Input
                id="logement-vitres"
                inputMode="decimal"
                placeholder="8"
                value={state.logementVitres}
                onChange={(e) => majLogement({ logementVitres: nettoyerSurface(e.target.value) })}
                className="h-12 max-w-[8rem]"
              />
              <span className="text-sm text-muted-foreground">m² de vitres, un seul côté</span>
              {vitres && (
                <span className="text-sm font-semibold text-primary">+ {formatPriceSpaced(vitres.price)}</span>
              )}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Une fenêtre courante fait environ 1,7 m². Le prix couvre l&apos;intérieur et l&apos;extérieur :{" "}
              {formatPriceSpaced(VITRERIE.minimum)} minimum, {VITRERIE.taux} €/m² jusqu&apos;à {VITRERIE.jusquaM2} m²,{" "}
              {VITRERIE.tauxAuDela} €/m² au-delà.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Un canapé, un matelas, un tapis en même temps ?</p>
            <div className="grid grid-cols-3 gap-2">
              {TEXTILES.map((t) => {
                const choisi = state.selectedServices.includes(t.id)
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={choisi}
                    onClick={() => toggleService(t.id)}
                    className={`flex items-center justify-center gap-1 rounded-lg border-2 px-2 py-2.5 text-sm transition-all ${
                      choisi
                        ? "border-primary bg-primary/5 font-medium text-primary"
                        : "border-secondary/30 bg-background hover:border-primary/50"
                    }`}
                  >
                    {choisi ? <Check className="h-3.5 w-3.5 shrink-0" /> : <Plus className="h-3.5 w-3.5 shrink-0" />}
                    {t.label}
                  </button>
                )
              })}
            </div>
            <p className="text-xs text-muted-foreground">
              Le choix s&apos;ouvre juste en dessous, et le total se recalcule.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
