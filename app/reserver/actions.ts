"use server"

import { BookingState } from "@/lib/booking-context"
import {
  sendBookingConfirmationToCustomer,
  sendBookingNotificationToAdmin,
  type BookingEmailData,
} from "@/lib/email"
import { sendBookingToPipeline } from "@/lib/pipeline"
import { computeQuote, profilClient, zoneDepuisCP } from "@/lib/pricing"
import { CONDITION_PRIX_LOGEMENT, libelleEcheance } from "@/lib/logement"

const SERVICE_NAMES: Record<string, string> = {
  canape: "Canape & Fauteuil",
  matelas: "Matelas",
  chaises: "Chaises",
  tapis: "Tapis",
  moquette: "Moquette",
  auto: "Interieur Auto",
  logement: "Tout le logement",
}

export async function submitBooking(bookingState: BookingState) {
  try {
    // Generate reservation ID
    const bookingId = `SF-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Même calcul que celui affiché au client dans le tunnel : le montant
    // enregistré ne peut pas diverger de celui qu'il a validé.
    // ⚠️ MÊME CALCUL QUE L'AFFICHAGE, déplacement compris. Un écart entre
    // le prix validé par le client et le prix enregistré est un problème
    // d'argent — c'est pour ça que computeQuote est l'unique implémentation.
    const zone = zoneDepuisCP(bookingState.postalCode) ?? "proche"
    const { sousTotal: subtotal, discount, total } = computeQuote(
      bookingState.selectedOptions,
      zone,
    )

    // Format date for display
    const dateObj = new Date(bookingState.date)
    const formattedDate = dateObj.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })

    // La date à tenir voyage avec l'accès : c'est le champ libre que les
    // mails affichent et que WF-RESA-SITE écrit déjà dans Airtable. Un champ
    // neuf serait ignoré par n8n en silence.
    const echeance = libelleEcheance(bookingState.echeance, bookingState.echeanceDate)
    const accessInfo = [bookingState.accessInfo, echeance && `Date à tenir : ${echeance}`]
      .filter(Boolean)
      .join(" · ")

    // Prepare email data
    const emailData: BookingEmailData = {
      customerName: `${bookingState.firstName} ${bookingState.lastName}`,
      customerEmail: bookingState.email,
      customerPhone: bookingState.phone,
      address: bookingState.address,
      postalCode: bookingState.postalCode,
      city: bookingState.city,
      date: formattedDate,
      timeSlot: bookingState.timeSlot,
      services: bookingState.selectedServices.map((s) => SERVICE_NAMES[s] || s),
      options: bookingState.selectedOptions.map((opt) => ({
        label: opt.label,
        price: opt.price,
      })),
      subtotal,
      discount,
      total,
      accessInfo,
      condition: bookingState.selectedOptions.some((o) => o.type === "logement")
        ? CONDITION_PRIX_LOGEMENT
        : undefined,
    }

    // Emails + entrée dans le pipeline, en parallèle et sans dépendance
    // mutuelle : aucun des deux ne doit faire échouer la réservation.
    const [emailResult, pipelineResult] = await Promise.allSettled([
      Promise.all([
        sendBookingConfirmationToCustomer(emailData),
        sendBookingNotificationToAdmin(emailData),
      ]),
      sendBookingToPipeline({
        bookingId,
        firstName: bookingState.firstName,
        lastName: bookingState.lastName,
        phone: bookingState.phone,
        email: bookingState.email,
        address: bookingState.address,
        postalCode: bookingState.postalCode,
        city: bookingState.city,
        date: formattedDate,
        timeSlot: bookingState.timeSlot,
        services: emailData.services,
        options: emailData.options,
        subtotal,
        discount,
        total,
        accessInfo,
        profil: profilClient(
          bookingState.pourQui,
          bookingState.revenusFrance,
          bookingState.moquetteType,
        ),
        pourQui: bookingState.pourQui,
        revenusFrance: bookingState.revenusFrance,
      }),
    ])

    if (emailResult.status === "rejected") {
      console.error("[Booking Email Error]", emailResult.reason)
    }
    // sendBookingToPipeline ne lève pas : on lit son statut.
    if (pipelineResult.status === "fulfilled" && !pipelineResult.value.ok) {
      console.error(
        `[Booking] ${bookingId} NON transmise au pipeline (${pipelineResult.value.reason}) — lead à rattraper à la main`,
      )
    }

    console.log(`[Booking] ID: ${bookingId}`)
    console.log(`[Booking] Customer: ${bookingState.firstName} ${bookingState.lastName}`)
    console.log(`[Booking] Email: ${bookingState.email}`)
    console.log(`[Booking] Total: ${total}€`)

    return {
      success: true,
      bookingId,
      message: "Demande envoyee avec succes",
    }
  } catch (error) {
    console.error("[Booking Error]", error)
    return {
      success: false,
      error: "Erreur lors de l'envoi de la demande",
    }
  }
}

