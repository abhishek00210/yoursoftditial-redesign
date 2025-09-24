import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { ClientsGrid } from "@/components/clients-grid"
import { ContactCTA } from "@/components/contact-cta"

export default function HomePage() {
  return (
    <main>
      {/* <header> block removed - header now lives in layout.tsx */}
      <Hero />
      <Services />
      <ClientsGrid limit={3} />
      <ContactCTA />
    </main>
  )
}
