"use client"

import { useState } from "react"
import { useBooking, SelectedOption } from "@/lib/booking-context"
import { PourQuiStep } from "@/components/booking/pour-qui"
import { LogementOptions } from "@/components/booking/logement-options"
import {
  formatPrice,
  formatPriceSpaced,
  PRICING,
  prixCanape,
  prixTapis,
  type CanapeOption,
  type RevetementCanape,
  type TapisOption,
  type VoieTapis,
  SUPPLEMENTS,
  vapeurPossible,
} from "@/lib/pricing"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { PackUpsell } from "@/components/booking/pack-upsell"

const TAPIS_LABELS: Record<string, string> = {
  petit: "Petit — 100x160cm (1.5m²)",
  moyen: "Moyen — 140x200cm (2-3m²)",
  grand: "Grand — 160x230cm (3.5-4m²)",
  "tres-grand": "Tres grand — 200x290cm (5-6m²)",
  xxl: "XXL — 240x330cm+ (7m²+)",
}

export function OptionsSelectionStep() {
  const { state, addOption, removeOption, basculerVapeur } = useBooking()

  if (state.selectedServices.length === 0) {
    return (
      <div className="rounded-lg border border-secondary/30 bg-muted p-6 text-center">
        <p className="text-muted-foreground">Selectionnez d&apos;abord un ou plusieurs services</p>
      </div>
    )
  }

  const logement = state.selectedServices.includes("logement")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          {logement ? "Votre logement, puis votre prix" : "Precisez vos options"}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {logement
            ? "La surface et l'état suffisent à calculer le prix"
            : "Vous pouvez ajouter plusieurs articles par service"}
        </p>
      </div>

      {/*
        « Ce nettoyage, c'est pour… » EN TÊTE DE L'ÉTAPE, avant les cartes
        d'articles : elles portent des prix, et la ligne du crédit d'impôt
        doit accompagner le PREMIER d'entre eux (#570, écart 1). Poser la
        question plus bas reviendrait à montrer un montant sans elle, puis
        à le corriger — c'est exactement ce que l'écart 1 retire.
      */}
      <PourQuiStep />

      <div className="space-y-6">
        {logement && <LogementOptions />}
        {state.selectedServices.includes("canape") && (
          <MultiItemService
            serviceType="canape"
            title="Canapes"
            options={state.selectedOptions.filter((opt) => opt.type === "canape")}
            addOption={addOption}
            removeOption={removeOption}
            basculerVapeur={basculerVapeur}
          >
            <CanapeSelector onSelect={(opt) => addOption(opt)} />
          </MultiItemService>
        )}
        {state.selectedServices.includes("matelas") && (
          <MultiItemService
            serviceType="matelas"
            title="Matelas"
            options={state.selectedOptions.filter((opt) => opt.type === "matelas")}
            addOption={addOption}
            removeOption={removeOption}
            basculerVapeur={basculerVapeur}
          >
            <MatelasSelector onSelect={(opt) => addOption(opt)} />
          </MultiItemService>
        )}
        {state.selectedServices.includes("tapis") && (
          <MultiItemService
            serviceType="tapis"
            title="Tapis"
            options={state.selectedOptions.filter((opt) => opt.type === "tapis")}
            addOption={addOption}
            removeOption={removeOption}
            basculerVapeur={basculerVapeur}
          >
            <TapisSelector onSelect={(opt) => addOption(opt)} />
          </MultiItemService>
        )}
        {state.selectedServices.includes("chaises") && (
          <ChaisesOptions />
        )}
        {state.selectedServices.includes("auto") && (
          <AutoOptions />
        )}
        {state.selectedServices.includes("moquette") && (
          <MoquetteOptions />
        )}
      </div>

      {/* Reproduit l'upsell que Seyffe fait au téléphone : ne s'affiche que
          s'il manque exactement un article pour déclencher le pack. */}
      <PackUpsell />
    </div>
  )
}

function MultiItemService({
  serviceType,
  title,
  options,
  removeOption,
  basculerVapeur,
  children,
}: {
  serviceType: string
  title: string
  options: SelectedOption[]
  addOption: (opt: Omit<SelectedOption, "id">) => void
  removeOption: (id: string) => void
  basculerVapeur: (id: string, actif: boolean) => void
  children: React.ReactNode
}) {
  return (
    <div className="rounded-lg border border-secondary/30 bg-background p-4 space-y-4">
      <div className="flex items-center justify-between">
        <p className="font-medium text-foreground">{title}</p>
        <span className="text-sm text-muted-foreground">{options.length} selectionne{options.length > 1 ? "s" : ""}</span>
      </div>

      {options.length > 0 && (
        <div className="space-y-2 pb-3 border-b border-secondary/20">
          {options.map((opt) => (
            <div
              key={opt.id}
              className="flex items-center justify-between bg-muted rounded-lg px-3 py-2"
            >
              <div className="min-w-0">
                <span className="text-sm font-medium text-foreground">{opt.label}</span>
                <span className="ml-2 text-sm text-primary font-semibold">{opt.price} €</span>
                {/*
                  L'option vapeur est proposee PAR ARTICLE, et seulement
                  quand elle est possible. Quand elle ne l'est pas, on DIT
                  pourquoi au lieu de la masquer : un client qui ne voit
                  rien croit qu'on ne la fait pas du tout.

                  🔑 LE LIBELLE DONNE LES DEUX PRIX, PAS UN SUPPLEMENT.
                  Pose le 09/11/2026, go de Seyffe (« oui dans tunnel, mais
                  pas pour toutes les matieres » -- le filtrage par matiere
                  etait deja tenu par vapeurPossible(), c'est le libelle qui
                  changeait). Motif, 00_ARGUMENTAIRE « Regle d'annonce des
                  supplements, mesuree 7 sur 8 » : un supplement INTEGRE AU
                  TOTAL passe 7 fois sur 8 ; le seul refus observe est le
                  seul annonce en LIGNE SEPAREE apres le prix.
                  ⚠️ Et c'est confirme sur nos propres fiches le 09/11 : ce
                  qui est accepte est annonce en un seul prix (« 110 € vapeur
                  incluse », « 109 + 25 = 134 €, accepte »), ce qui cale est
                  annonce en « option +25 € a confirmer sur place » -- ~14
                  interventions sur 48 sont mortes comme ca.
                  ⛔ LA CASE RESTE DECOCHEE PAR DEFAUT. Une option PAYANTE
                  pre-cochee est privee d'effet : le consentement a un
                  paiement supplementaire doit etre EXPRES (directive
                  2011/83/UE art. 22). On change les mots, pas le defaut.
                */}
                {(() => {
                  const v = vapeurPossible(opt)
                  if (!v.ok)
                    return (
                      <p className="mt-1 text-xs text-muted-foreground">
                        Vapeur impossible ici : {v.motif}.
                      </p>
                    )
                  return (
                    <label className="mt-1 flex items-start gap-2 text-xs text-muted-foreground">
                      <input
                        type="checkbox"
                        className="mt-0.5 shrink-0"
                        checked={!!opt.vapeur}
                        onChange={(e) => basculerVapeur(opt.id, e.target.checked)}
                      />
                      <span>
                        Assainissement vapeur, zones de contact —{" "}
                        <strong className="text-foreground">
                          {formatPriceSpaced(opt.price + SUPPLEMENTS.vapeur.prix)} au lieu
                          de {formatPriceSpaced(opt.price)}
                        </strong>{" "}
                        pour cet article
                      </span>
                    </label>
                  )
                })()}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeOption(opt.id)}
                className="h-8 w-8 shrink-0 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <div>
        <p className="text-xs text-muted-foreground mb-2">
          <Plus className="h-3 w-3 inline mr-1" />
          Ajouter un {serviceType}
        </p>
        {children}
      </div>
    </div>
  )
}

function CanapeSelector({ onSelect }: { onSelect: (opt: Omit<SelectedOption, "id">) => void }) {
  /*
    Le revetement se choisit AVANT la taille, comme la voie du tapis : le
    cuir n'ouvre pas une grille nouvelle, c'est un palier de matiere sur le
    meme article. Autorise par Seyffe le 09/10/2026.
  */
  const [revetement, setRevetement] = useState<RevetementCanape>("tissu")
  /*
    Une seule question, et elle se repond A L'OEIL : pas besoin de photo.
    Elle ne change PAS le prix -- 30_TARIFS ne donne pas de palier laine
    sur le canape -- elle sert uniquement a savoir si la vapeur est
    possible. Si un palier matiere canape est trancheun jour, c'est ici
    qu'il se branchera.
  */
  const [tissuSensible, setTissuSensible] = useState(false)

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {([
          { v: "tissu", label: "Tissu" },
          { v: "cuir", label: "Cuir" },
        ] as { v: RevetementCanape; label: string }[]).map((m) => (
          <button
            key={m.v}
            onClick={() => setRevetement(m.v)}
            className={`flex-1 rounded-lg border-2 px-3 py-2 text-sm transition-all ${
              revetement === m.v
                ? "border-primary bg-primary/10 font-medium text-foreground"
                : "border-secondary/30 bg-background text-muted-foreground hover:border-primary/50"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {revetement === "tissu" && (
        <label className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            checked={tissuSensible}
            onChange={(e) => setTissuSensible(e.target.checked)}
            className="mt-0.5"
          />
          <span>
            C{"'"}est de la <strong className="text-foreground">laine, du velours ou de l{"'"}Alcantara</strong>
            {" "}— ces tissus demandent un protocole particulier.
          </span>
        </label>
      )}

      {revetement === "cuir" && (
        <p className="text-xs leading-relaxed text-muted-foreground">
          Le cuir se nettoie puis se <strong className="text-foreground">nourrit</strong>, avec un
          produit dedie et sans extraction : comptez <strong className="text-foreground">+50 %</strong>.
        </p>
      )}

      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(PRICING.canape) as CanapeOption[]).map((key) => {
          const price = prixCanape(key, revetement)
          return (
            <button
              key={key}
              onClick={() =>
                onSelect({
                  type: "canape",
                  value: key,
                  price,
                  revetement,
                  tissuSensible: revetement === "tissu" ? tissuSensible : undefined,
                  label: `Canape ${formatLabel(key)}${revetement === "cuir" ? " — cuir" : ""}`,
                })
              }
              className="rounded-lg border-2 border-secondary/30 bg-background px-3 py-2 text-sm transition-all hover:border-primary/50 hover:bg-primary/5"
            >
              <div>{formatLabel(key)}</div>
              <div className="text-xs text-muted-foreground">{price} €</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function MatelasSelector({ onSelect }: { onSelect: (opt: Omit<SelectedOption, "id">) => void }) {
  /*
    🔑 DEUX BOUTONS EQUIVALENTS, C'ETAIT LA QUESTION OUVERTE.
    30_TARIFS §matelas, tranche le 09/10/2026 : « on ne demande plus "une
    face ou deux ?", on annonce le recto+verso et le client reduit s'il le
    souhaite. Une question ouverte invite au minimum ; une annonce invite a
    confirmer. »
    Donc le recto-verso porte le prix et la recommandation ; le recto reste
    accessible, mais comme une REDUCTION demandee, pas comme un choix a
    egalite. Le client garde la main, l'ecran ne l'invite plus au minimum.
  */
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted-foreground">
        Nous chiffrons les deux faces : on retourne le matelas et on traite l{"'"}autre
        cote. Si vous preferez seulement le dessus, choisissez « une face ».
      </p>
      {Object.entries(PRICING.matelas).map(([size, prices]) => (
        <div
          key={size}
          className="flex items-center justify-between gap-3 rounded-lg border-2 border-secondary/30 bg-background p-3"
        >
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">{formatLabel(size)}</p>
            <button
              type="button"
              onClick={() =>
                onSelect({
                  type: "matelas",
                  value: `${size}-recto`,
                  price: prices.recto,
                  label: `Matelas ${formatLabel(size)} Recto`,
                })
              }
              className="mt-1 text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
            >
              une face seulement — {formatPrice(prices.recto)}
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              onSelect({
                type: "matelas",
                value: `${size}-rectoVerso`,
                price: prices.rectoVerso,
                label: `Matelas ${formatLabel(size)} R/V`,
              })
            }
            className="shrink-0 rounded-lg border-2 border-primary/40 bg-primary/5 px-4 py-2 text-sm font-medium transition-all hover:border-primary hover:bg-primary/10"
          >
            <div className="text-foreground">Deux faces</div>
            <div className="text-xs text-primary">{formatPrice(prices.rectoVerso)}</div>
          </button>
        </div>
      ))}
    </div>
  )
}

function TapisSelector({ onSelect }: { onSelect: (opt: Omit<SelectedOption, "id">) => void }) {
  // La matière est LA question que Seyffe pose au téléphone (30_TARIFS.md) :
  // un tapis en laine coûte +50 %. La poser ici évite d'avoir à
  // réajuster le prix devant le client le jour de l'intervention.
  const [voie, setVoie] = useState<VoieTapis>("synthetique")
  /*
    La surface n'est demandee QUE en voie seche et seulement sur le XXL :
    c'est le seul cas ou elle change le prix (30_TARIFS v4.9, 30 €/m²
    au-dela de 8 m²). Le forfait XXL couvrait « >= 7 m² » indifferemment,
    donc 8 m² comme 25 m² — a 12 m² le site facturait 240 € pour un travail
    que le marche specialiste chiffre ~720 €. Vide = on garde le forfait,
    on n'invente pas une surface.
  */
  const [surfaceM2, setSurfaceM2] = useState<string>("")
  const surface = Number.parseFloat(surfaceM2.replace(",", "."))
  const surfaceConnue = Number.isFinite(surface) && surface > 0

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-secondary/30 bg-background p-3">
        <p className="text-sm font-medium text-foreground">Matiere de votre tapis</p>
        {/*
          TROIS voies depuis le 19/09/2026 (30_TARIFS §matiere), et non
          plus deux : la soie et la viscose ont quitte le +40 % pour le
          ×2 — elles etaient facturees moitie prix. La voie seche n'admet
          ni extraction ni rincage.
        */}
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {([
            { v: "synthetique", label: "Synthetique" },
            { v: "delicate", label: "Laine, berbere" },
            { v: "sec", label: "Soie, viscose, jute" },
          ] as { v: VoieTapis; label: string }[]).map((m) => (
            <button
              key={m.v}
              type="button"
              onClick={() => setVoie(m.v)}
              className={`rounded-lg border-2 px-3 py-2 text-sm font-medium transition-all ${
                voie === m.v
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-secondary/30 bg-background text-muted-foreground hover:border-primary/50"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {voie === "sec"
            ? "Ni extraction ni rincage possibles : tout se fait a la main, lentement. Le tarif ci-dessous en tient compte."
            : voie === "delicate"
              ? "Produit pH neutre, sechage plus long, intervention plus lente : le tarif ci-dessous en tient compte."
              : "Coton, polypropylene, polyester, acrylique."}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Nous confirmons la matiere sur place par un test discret en coin cache.
        </p>

        {voie === "sec" && (
          <div className="mt-3 border-t border-secondary/20 pt-3">
            <label htmlFor="surface-tapis" className="text-sm font-medium text-foreground">
              Surface, si votre tapis depasse {PRICING.tapisSecAuM2.seuilM2} m²
            </label>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="surface-tapis"
                type="number"
                inputMode="decimal"
                min={0}
                step="0.5"
                value={surfaceM2}
                onChange={(e) => setSurfaceM2(e.target.value)}
                placeholder="12"
                className="w-28 rounded-lg border-2 border-secondary/30 bg-background px-3 py-2 text-sm"
              />
              <span className="text-sm text-muted-foreground">m²</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Au-dela de {PRICING.tapisSecAuM2.seuilM2} m², le prix passe au metre carre
              ({formatPrice(PRICING.tapisSecAuM2.prixM2)}/m²). En dessous, le forfait de
              la taille s{"'"}applique — laissez vide si vous ne savez pas.
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2">
        {(Object.keys(PRICING.tapis) as TapisOption[]).map((size) => {
          const price = prixTapis(size, voie, surfaceConnue ? surface : undefined)
          return (
            <button
              key={size}
              onClick={() =>
                onSelect({
                  type: "tapis",
                  value: size,
                  price,
                  label: `Tapis ${TAPIS_LABELS[size] || size}${
                    voie === "sec" ? " — soie/viscose" : voie === "delicate" ? " — laine" : ""
                  }`,
                  matiere: voie,
                })
              }
              className="rounded-lg border-2 border-secondary/30 bg-background px-3 py-3 text-sm transition-all hover:border-primary/50 hover:bg-primary/5 text-left flex justify-between items-center"
            >
              <div>{TAPIS_LABELS[size] || size}</div>
              <div className="text-primary font-semibold">{formatPrice(price)}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function MoquetteOptions() {
  const { state, updateField } = useBooking()

  return (
    <div className="rounded-lg border border-secondary/30 bg-background p-4 space-y-4">
      <div>
        <p className="font-medium text-foreground">Moquette — Sur devis</p>
        <p className="mt-1 text-xs text-muted-foreground">Precisez votre situation pour un devis rapide</p>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">Type de client</p>
        <div className="grid grid-cols-2 gap-2">
          {(["particulier", "professionnel"] as const).map((type) => (
            <button
              key={type}
              onClick={() => updateField("moquetteType", type)}
              className={`rounded-lg border-2 px-3 py-2.5 text-sm transition-all ${
                state.moquetteType === type
                  ? "border-primary bg-primary/5 text-primary font-medium"
                  : "border-secondary/30 bg-background hover:border-primary/50"
              }`}
            >
              {type === "particulier" ? "Particulier" : "Professionnel"}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="moquetteSurface" className="text-sm font-medium text-foreground">
          Surface approximative (m²) *
        </label>
        <input
          id="moquetteSurface"
          type="number"
          min="1"
          placeholder="Ex: 25"
          value={state.moquetteSurface}
          onChange={(e) => updateField("moquetteSurface", e.target.value)}
          className="w-full rounded-lg border-2 border-secondary/30 bg-background px-3 py-2.5 text-sm transition-all focus:border-primary focus:outline-none"
        />
      </div>
    </div>
  )
}

function ChaisesOptions() {
  const { state, addOption, removeOption } = useBooking()
  const chaisesOptions = PRICING.chaises
  const selectedChaises = state.selectedOptions.find((opt) => opt.type === "chaises")

  return (
    <div className="rounded-lg border border-secondary/30 bg-background p-4">
      <p className="mb-3 font-medium text-foreground">Nombre de chaises</p>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {Object.entries(chaisesOptions).map(([count, price]) => {
          const isSelected = selectedChaises?.value === count
          return (
            <button
              key={count}
              onClick={() => {
                if (selectedChaises) removeOption(selectedChaises.id)
                addOption({
                  type: "chaises",
                  value: count,
                  price,
                  label: `${count} chaise${count !== "1" ? "s" : ""}`,
                })
              }}
              className={`rounded-lg border-2 px-2 py-2 text-sm transition-all ${
                isSelected
                  ? "border-primary bg-primary/5 text-primary font-medium"
                  : "border-secondary/30 bg-background hover:border-primary/50"
              }`}
            >
              <div>{count}</div>
              <div className="text-xs text-muted-foreground">{price} €</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const AUTO_DESCRIPTIONS: Record<string, { title: string; items: string[] }> = {
  essentiel: {
    title: "Essentiel Interieur",
    items: ["Aspiration complete sieges/sols/coffre", "Nettoyage plastiques + tableau de bord", "Vitres interieures"],
  },
  premium: {
    title: "Shampouinage Sieges Premium",
    items: ["Shampouinage sieges tissu", "Brossage mecanique + extraction", "Traitement anti-odeur", "Aspiration + plastiques rapide"],
  },
  integral: {
    title: "Interieur Integral Detailing",
    items: ["Shampouinage sieges", "Shampouinage tapis & moquettes", "Detailing complet plastiques", "Aspiration totale + vitres", "Desodorisation"],
  },
}

const AUTO_OPTIONS_ORDER = ["exterieur", "plafonnier", "plastiques", "desinfection", "coffre"] as const

const AUTO_OPTIONS_LABELS: Record<string, string> = {
  exterieur: "Lavage exterieur (carrosserie + vitres)",
  plafonnier: "Nettoyage plafonnier (ciel de toit)",
  plastiques: "Dressing plastiques (protection + ravivage)",
  desinfection: "Assainissement vapeur, sans produit chimique",
  coffre: "Coffre profond (lavage + shampouinage)",
}

function AutoOptions() {
  const { state, addOption, removeOption } = useBooking()
  const autoOptions = PRICING.auto
  const selectedAuto = state.selectedOptions.find((opt) => opt.type === "auto")
  const selectedAutoOptions = state.selectedOptions.filter((opt) => opt.type === "auto-option")

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-secondary/30 bg-background p-4">
        <p className="mb-3 font-medium text-foreground">Prestation auto</p>
        <div className="space-y-2">
          {Object.entries(autoOptions)
            .filter(([key]) => key !== "options")
            .map(([type, price]) => {
              const isSelected = selectedAuto?.value === type
              const desc = AUTO_DESCRIPTIONS[type]
              return (
                <button
                  key={type}
                  onClick={() => {
                    if (selectedAuto) removeOption(selectedAuto.id)
                    addOption({
                      type: "auto",
                      value: type,
                      price: price as number,
                      label: `Auto ${desc?.title || formatLabel(type)}`,
                    })
                  }}
                  className={`w-full rounded-lg border-2 p-3 text-left transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-secondary/30 bg-background hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-medium ${isSelected ? "text-primary" : "text-foreground"}`}>
                      {desc?.title || formatLabel(type)}
                    </span>
                    <span className="text-sm font-semibold text-primary">{price} €</span>
                  </div>
                  {desc && (
                    <ul className="mt-2 space-y-0.5">
                      {desc.items.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                  )}
                </button>
              )
            })}
        </div>
      </div>

      {selectedAuto && (
        <div className="rounded-lg border border-secondary/30 bg-background p-4">
          <p className="mb-3 font-medium text-foreground">Options supplementaires</p>
          <div className="space-y-2">
            {AUTO_OPTIONS_ORDER.map((option) => {
              const price = autoOptions.options[option]
              const existingOption = selectedAutoOptions.find((opt) => opt.value === option)
              const isSelected = !!existingOption
              return (
                <button
                  key={option}
                  onClick={() => {
                    if (isSelected && existingOption) {
                      removeOption(existingOption.id)
                    } else {
                      addOption({
                        type: "auto-option",
                        value: option,
                        price,
                        label: AUTO_OPTIONS_LABELS[option] || formatLabel(option),
                      })
                    }
                  }}
                  className={`w-full rounded-lg border-2 px-3 py-2.5 text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? "border-primary bg-primary/5 text-primary font-medium"
                      : "border-secondary/30 bg-background hover:border-primary/50"
                  }`}
                >
                  <span className="text-sm flex-1">{AUTO_OPTIONS_LABELS[option] || formatLabel(option)}</span>
                  <span className="text-sm font-semibold text-primary whitespace-nowrap ml-2">+{price} €</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

function formatLabel(label: string): string {
  const labels: Record<string, string> = {
    fauteuil: "Fauteuil",
    "2-places": "2 places",
    "3-places": "3 places",
    "angle-4-5": "Angle 4-5 pl.",
    "xxl-6+": "XXL 6+ pl.",
    bebe: "Bebe",
    "1-place": "1 place",
    "queen-king": "Queen/King",
    xxl: "XXL",
    essentiel: "Essentiel",
    premium: "Premium",
    integral: "Integral",
    plafonnier: "Plafonnier",
    plastiques: "Plastiques",
    desinfection: "Assainissement vapeur",
    coffre: "Coffre",
  }
  return labels[label] || label.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
}
