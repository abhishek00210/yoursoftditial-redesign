import Link from "next/link"
import { Button } from "@/components/ui/button"

type SectionCTAProps = {
  heading?: string
  subheading?: string
  primaryHref?: string
  primaryLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
}

export default function SectionCTA({
  heading = "Ready to grow with a better website?",
  subheading = "We build modern, fast, and conversion-focused websites for local businesses.",
  primaryHref = "/contact",
  primaryLabel = "Get a Free Quote",
  secondaryHref = "tel:+12362341294",
  secondaryLabel = "Call +1 (236) 234-1294",
}: SectionCTAProps) {
  return (
    <section className="w-full border-t bg-muted/30">
      <div className="mx-auto max-w-5xl px-4 py-10 text-center md:py-14">
        <h2 className="text-balance text-2xl font-semibold md:text-3xl">{heading}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {subheading}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
          <Button asChild variant="outline">
            <a href={secondaryHref}>{secondaryLabel}</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
