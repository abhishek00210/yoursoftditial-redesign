import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import PageHero from "@/components/page-hero"
import SectionCTA from "@/components/section-cta"

export default function ServicesIndexPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHero
        title="Services"
        subtitle="Web and app development, digital marketing, and design — tailored to your goals."
        imageSrc="/web-development-app-marketing-collage.jpg"
        imageAlt="Collage of development and marketing visuals"
      />
      <section className="container mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-pretty">Services</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          We craft performant websites and apps, and drive growth with digital marketing—tailored to your goals.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Card asChild>
            <Link href="/services/web-development" aria-label="Web Development">
              <div>
                <CardHeader>
                  <CardTitle>Web Development</CardTitle>
                  <CardDescription>Robust, scalable builds across modern stacks.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                    <li>PHP, .NET, WordPress</li>
                    <li>React, Angular</li>
                    <li>Accessible, responsive UI</li>
                  </ul>
                </CardContent>
              </div>
            </Link>
          </Card>

          <Card asChild>
            <Link href="/services/app-development" aria-label="App Development">
              <div>
                <CardHeader>
                  <CardTitle>App Development</CardTitle>
                  <CardDescription>iOS, Android, and cross‑platform experiences.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                    <li>Swift, Kotlin</li>
                    <li>React Native, Ionic</li>
                    <li>User‑centric delivery</li>
                  </ul>
                </CardContent>
              </div>
            </Link>
          </Card>

          <Card asChild>
            <Link href="/services/digital-marketing" aria-label="Digital Marketing">
              <div>
                <CardHeader>
                  <CardTitle>Digital Marketing</CardTitle>
                  <CardDescription>SEO, SMO, and paid growth programs.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                    <li>Search Engine Optimization</li>
                    <li>Social Media Optimization</li>
                    <li>Paid & Content marketing</li>
                  </ul>
                </CardContent>
              </div>
            </Link>
          </Card>
        </div>
      </section>
      <SectionCTA />
    </main>
  )
}
