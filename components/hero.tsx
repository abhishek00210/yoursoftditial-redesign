"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm text-muted-foreground">YourSoft Digital</p>
        <h1 className="mt-3 text-pretty text-4xl font-semibold leading-tight md:text-6xl">
          We design and build modern websites that convert.
        </h1>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Strategy, design, and development for ambitious brands and local businesses.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button asChild>
            <Link href="/work">View our work</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="#contact">Get in touch</Link>
          </Button>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        <img
          src="/homepage-hero-web-design.jpg"
          alt="Selected project preview"
          className="h-56 w-full rounded-lg border bg-muted object-cover md:h-64"
        />
        <img
          src="/responsive-website-mockups.jpg"
          alt="Responsive website mockups"
          className="h-56 w-full rounded-lg border bg-muted object-cover md:h-64"
        />
        <img
          src="/clean-ui-components.jpg"
          alt="Clean UI components"
          className="h-56 w-full rounded-lg border bg-muted object-cover md:h-64"
        />
      </div>
    </section>
  )
}
