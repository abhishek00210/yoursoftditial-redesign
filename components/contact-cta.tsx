"use client"

import { Button } from "@/components/ui/button"

export function ContactCTA() {
  return (
    <section id="contact" className="container mx-auto px-4 py-16 md:py-24">
      <div className="rounded-xl border bg-card p-6 md:p-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">Ready to start?</h2>
          <p className="mt-3 text-muted-foreground">
            Share a link, timeline, and goals. We’ll reply within 1 business day.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Button asChild>
              <a href="mailto:hello@yoursoftdigital.ca" aria-label="Email YourSoft Digital">
                Email us
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href="tel:+12362341294" aria-label="Call YourSoft Digital at +1 (236) 234-1294">
                Call +1 (236) 234-1294
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
