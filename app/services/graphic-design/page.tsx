import PageHero from "@/components/page-hero"
import SectionCTA from "@/components/section-cta"

export default function GraphicDesignPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHero
        title="Graphic Design"
        subtitle="UI/UX and brand‑aligned graphics that improve clarity, conversion, and trust."
        imageSrc="/graphic-design-workspace.jpg"
        imageAlt="Design workspace with tools"
      />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-semibold tracking-tight text-pretty">Graphic Design</h1>
        <p className="mt-4 text-muted-foreground">
          We manage your designing work — UI/UX design and brand-aligned graphics that improve clarity, conversion, and
          trust.
        </p>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-medium text-foreground">UI/UX Design</h2>
          <p className="text-muted-foreground">
            User-centered interfaces that balance aesthetics and accessibility while guiding visitors toward action.
          </p>
        </section>

        <section className="mt-6 space-y-3">
          <h2 className="text-xl font-medium text-foreground">Graphic Design</h2>
          <p className="text-muted-foreground">
            Visual systems, layouts, and assets that communicate your message clearly across web and marketing
            materials.
          </p>
        </section>
      </div>
      <SectionCTA />
    </main>
  )
}
