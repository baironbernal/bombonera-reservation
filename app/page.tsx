import { Toaster } from "@/components/ui/sonner"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { BookingSystem } from "@/components/booking-system"
import { CanchasSection } from "@/components/canchas-section"
import { InfoSection, SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <BookingSystem />
      <CanchasSection />
      <InfoSection />
      <SiteFooter />
      <Toaster position="top-center" richColors />
    </main>
  )
}
