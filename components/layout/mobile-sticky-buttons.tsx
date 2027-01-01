"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Phone, CalendarDays } from "lucide-react"

export function MobileStickyButtons() {
  const pathname = usePathname()
  
  // Hide on /reserver pages - they have their own sticky bar
  if (pathname?.startsWith("/reserver")) {
    return null
  }

  // `/fin-de-chantier` n'a qu'une action : ouvrir la réservation avec « Tout le
  // logement » déjà choisi (#570, composition du 01/01/2027, question 6).
  const logement = pathname === "/fin-de-chantier"

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
      <a
        href="tel:0756881339"
        className="flex flex-1 items-center justify-center gap-2 border-r border-t bg-background py-4 text-sm font-semibold text-primary"
      >
        <Phone className="h-5 w-5" />
        Appeler
      </a>
      <Link
        href={logement ? "/reserver?service=logement" : "/reserver"}
        className="flex flex-1 items-center justify-center gap-2 border-t bg-primary py-4 text-sm font-semibold text-primary-foreground"
      >
        <CalendarDays className="h-5 w-5" />
        {logement ? "Voir mon prix" : "Devis gratuit"}
      </Link>
    </div>
  )
}
