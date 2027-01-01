"use client"

import React, { createContext, useContext, useState, ReactNode } from "react"
import {
  computePack,
  computeQuote,
  logementSousLeSeuil,
  profilClient,
  zoneDepuisCP,
  type PourQui,
  type ProfilClient,
  type RevenusFrance,
} from "@/lib/pricing"
import { lignesLogement, lireSurface, type Echeance, type SaisieLogement } from "@/lib/logement"

export interface SelectedOption {
  id: string // Unique identifier for each item
  type: string
  value: string | number
  /** Prix DÉJÀ ajusté à la matière : c'est lui qui est facturé. */
  price: number
  label: string
  /**
   * Voie technique du textile — cf. 30_TARIFS §matiere.
   * Trois états depuis le 19/09/2026 : la soie et la viscose ont quitté
   * le +40 % pour le ×2, elles étaient facturées moitié prix.
   * Informatif ici : `price` porte déjà le montant facturé.
   */
  matiere?: import("@/lib/pricing").VoieTapis
  /** Canapé : tissu ou cuir. Donnée, pas un bout de libellé. */
  revetement?: import("@/lib/pricing").RevetementCanape
  /** Canapé en tissu : laine, velours ou Alcantara ? Gate la vapeur. */
  tissuSensible?: boolean
  /**
   * Assainissement vapeur sur CET article (+25 €). Lu par computeQuote
   * comme un forfait hors assiette — jamais raboté par la remise.
   */
  vapeur?: boolean
}

export interface BookingState {
  step: number
  selectedServices: string[]
  selectedOptions: SelectedOption[]
  date: string
  timeSlot: string
  firstName: string
  lastName: string
  phone: string
  email: string
  address: string
  postalCode: string
  city: string
  accessInfo: string
  acceptContact: boolean
  // Moquette specific
  moquetteType: "particulier" | "professionnel" | ""
  moquetteSurface: string
  /**
   * « Ce nettoyage, c'est pour… » — posée à l'étape 2, avant le premier
   * prix (#570). Ces deux champs ne touchent AUCUN montant : ils décident
   * si la phrase du crédit d'impôt accompagne le prix, et ils voyagent
   * avec la demande pour que le pipeline ne repose pas la question.
   */
  pourQui: PourQui
  revenusFrance: RevenusFrance
  /**
   * « Tout le logement » (#550). Saisie brute : les lignes de panier s'en
   * déduisent dans `majLogement`, jamais à la main dans un composant.
   */
  logementSurface: string
  logementEtat: SaisieLogement["logementEtat"]
  /** m² de vitres, une seule face. Vide = pas de vitres. */
  logementVitres: string
  /** « Une date à tenir ? », étape 3, logement seulement. */
  echeance: Echeance
  echeanceDate: string
}

/** Pourquoi le prix d'un logement ne s'affiche pas encore. `null` = il s'affiche. */
export type MasquePrix = "profil" | "seuil" | null

interface BookingContextType {
  state: BookingState
  updateStep: (step: number) => void
  toggleService: (service: string) => void
  addOption: (option: Omit<SelectedOption, "id">) => void
  removeOption: (optionId: string) => void
  basculerVapeur: (id: string, actif: boolean) => void
  /** Modifie la saisie du logement ET ses lignes de panier, d'un seul geste. */
  majLogement: (saisie: Partial<SaisieLogement>) => void
  getMasquePrix: () => MasquePrix
  updateField: (field: keyof BookingState, value: any) => void
  calculateTotal: () => number
  calculateDiscount: () => number
  getSubtotal: () => number
  getEligibleCount: () => number
  getDiscountRate: () => number
  getZoneDeplacement: () => ReturnType<typeof zoneDepuisCP>
  /** Bouloché + vapeur : forfaits ajoutés APRÈS la remise. */
  getForfaits: () => number
  getDeplacement: () => number
  getTotalAvecDeplacement: () => number
  /** Le profil déduit des deux réponses — jamais recalculé dans un composant. */
  getProfil: () => ProfilClient
  reset: () => void
}

const initialState: BookingState = {
  step: 1,
  selectedServices: [],
  selectedOptions: [],
  date: "",
  timeSlot: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  address: "",
  postalCode: "",
  city: "",
  accessInfo: "",
  acceptContact: false,
  moquetteType: "",
  moquetteSurface: "",
  pourQui: "",
  revenusFrance: "",
  logementSurface: "",
  logementEtat: "",
  logementVitres: "",
  echeance: "",
  echeanceDate: "",
}

const BookingContext = createContext<BookingContextType | undefined>(undefined)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>(initialState)

  const updateStep = (step: number) => {
    setState((prev) => ({ ...prev, step }))
  }

  const toggleService = (service: string) => {
    setState((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(service)
        ? prev.selectedServices.filter((s) => s !== service)
        : [...prev.selectedServices, service],
      // Remove all options of this service type when deselected
      selectedOptions: prev.selectedServices.includes(service)
        ? prev.selectedOptions.filter((opt) => opt.type !== service && !opt.type.startsWith(`${service}-`))
        : prev.selectedOptions,
      // Décocher « Tout le logement » efface aussi sa saisie : sinon elle
      // survivrait sans ligne de panier, et la date à tenir partirait seule.
      ...(service === "logement" && prev.selectedServices.includes("logement")
        ? { logementSurface: "", logementEtat: "" as const, logementVitres: "", echeance: "" as const, echeanceDate: "" }
        : {}),
    }))
  }

  const majLogement = (saisie: Partial<SaisieLogement>) => {
    setState((prev) => {
      const suivant = { ...prev, ...saisie }
      return {
        ...suivant,
        selectedOptions: [
          ...lignesLogement(suivant),
          ...prev.selectedOptions.filter((o) => o.type !== "logement" && o.type !== "logement-vitres"),
        ],
      }
    })
  }

  const addOption = (option: Omit<SelectedOption, "id">) => {
    const id = `${option.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    setState((prev) => ({
      ...prev,
      selectedOptions: [...prev.selectedOptions, { ...option, id }],
    }))
  }

  const removeOption = (optionId: string) => {
    setState((prev) => ({
      ...prev,
      selectedOptions: prev.selectedOptions.filter((opt) => opt.id !== optionId),
    }))
  }

  /** Active ou retire l'assainissement vapeur sur UN article précis. */
  const basculerVapeur = (id: string, actif: boolean) => {
    setState((prev) => ({
      ...prev,
      selectedOptions: prev.selectedOptions.map((o) =>
        o.id === id ? { ...o, vapeur: actif } : o,
      ),
    }))
  }

  const updateField = (field: keyof BookingState, value: any) => {
    setState((prev) => ({ ...prev, [field]: value }))
  }

  // Tout le calcul vient de computePack (lib/pricing.ts) : une seule
  // implémentation partagée avec la soumission serveur.
  const pack = () => computePack(state.selectedOptions)

  /**
   * Devis complet, déplacement compris — dès que le code postal est connu.
   * Zone inconnue → "proche" (0 €) : on n'ajoute rien qu'on n'ait pas
   * déduit, et l'encart affiche la fourchette à la place.
   */
  const getZoneDeplacement = () => zoneDepuisCP(state.postalCode)
  const devis = () =>
    computeQuote(state.selectedOptions, getZoneDeplacement() ?? "proche")

  const getForfaits = () => devis().supplementForfaits
  const getDeplacement = () => devis().deplacement
  const getTotalAvecDeplacement = () => devis().total

  const getSubtotal = () => pack().subtotal
  const getEligibleCount = () => pack().eligibleCount
  const getDiscountRate = () => pack().discountRate
  const calculateDiscount = () => pack().discount
  const calculateTotal = () => pack().total

  /**
   * Le profil du client, déduit — jamais saisi tel quel.
   * La règle vit dans `profilClient` (lib/pricing.ts), au même endroit que
   * la phrase qu'elle autorise : une promesse et sa condition ne se rangent
   * pas dans deux fichiers.
   */
  const getProfil = () =>
    profilClient(state.pourQui, state.revenusFrance, state.moquetteType)

  /**
   * Le prix d'un logement attend deux choses : savoir pour qui il est (la
   * ligne du crédit d'impôt voyage avec le premier prix), et atteindre le
   * seuil d'intervention. Sans logement au panier, rien n'est jamais masqué.
   */
  const getMasquePrix = (): MasquePrix => {
    if (!state.selectedOptions.some((o) => o.type === "logement")) return null
    if (getProfil() === "inconnu") return "profil"
    return logementSousLeSeuil(state.selectedOptions, lireSurface(state.moquetteSurface)) ? "seuil" : null
  }

  const reset = () => {
    setState(initialState)
  }

  return (
    <BookingContext.Provider
      value={{
        state,
        updateStep,
        toggleService,
        addOption,
        removeOption,
        basculerVapeur,
        majLogement,
        getMasquePrix,
        updateField,
        calculateTotal,
        calculateDiscount,
        getSubtotal,
        getEligibleCount,
        getDiscountRate,
        getZoneDeplacement,
        getForfaits,
        getDeplacement,
        getTotalAvecDeplacement,
        getProfil,
        reset,
      }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider")
  }
  return context
}
