import { ClientsGrid, clients } from "@/components/clients-grid"

export default function WorkPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-16 md:py-24">
        <h1 className="text-balance text-4xl font-semibold md:text-5xl">Selected projects</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A deeper look at recent collaborations. Each project is tailored for clarity, speed, and measurable results.
        </p>
      </section>
      <ClientsGrid heading="Client case studies" limit={clients.length} />
    </main>
  )
}
