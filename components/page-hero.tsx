import Link from "next/link"
import { Button } from "@/components/ui/button"

type PageHeroProps = {
  title: string
  subtitle?: string
  imageSrc: string
  imageAlt?: string
}

export default function PageHero({ title, subtitle, imageSrc, imageAlt = "Page illustration" }: PageHeroProps) {
  return (
    <section className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-pretty text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
            {subtitle ? (
              <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">{subtitle}</p>
            ) : null}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href="tel:+12362341294" aria-label="Call YourSoft Digital">
                  Call +1 (236) 234-1294
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact" aria-label="Contact YourSoft Digital">
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <img
              src={imageSrc || "/placeholder.svg"}
              width={640}
              height={360}
              alt={imageAlt}
              className="h-auto w-full rounded-lg border bg-card object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
