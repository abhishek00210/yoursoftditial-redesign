import PageHero from "@/components/page-hero"
import SectionCTA from "@/components/section-cta"

export default function AppDevelopmentPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHero
        title="App Development"
        subtitle="Native and cross‑platform apps with user‑centric design and performance."
        imageSrc="/mobile-app-design-mockup.jpg"
        imageAlt="Mobile app mockups"
      />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-pretty">App Development</h1>
        <p className="mt-6 leading-relaxed">
          Our approach is rooted in innovation and tailored solutions. We collaborate closely with clients, leveraging
          agile methodologies to translate ideas into intuitive and impactful mobile applications. From concept to
          deployment, we focus on user‑centric design, modern technologies, robust coding practices, and on‑time
          delivery.
        </p>

        <div className="mt-10 space-y-8 leading-relaxed">
          <section id="iphone">
            <h2 className="text-2xl font-semibold">iPhone App Development</h2>
            <p className="mt-2">
              Bespoke iOS applications built with Swift and Objective‑C, optimized for performance, usability, and
              security, aligned with Apple’s latest guidelines and frameworks.
            </p>
          </section>

          <section id="android">
            <h2 className="text-2xl font-semibold">Android App Development</h2>
            <p className="mt-2">
              High‑performing Android apps using Java and Kotlin with intuitive interfaces, seamless navigation, and
              features that align with your brand vision across devices.
            </p>
          </section>

          <section id="hybrid">
            <h2 className="text-2xl font-semibold">Hybrid App Development</h2>
            <p className="mt-2">
              Cross‑platform apps with a single codebase leveraging frameworks like React Native and Ionic for
              efficient, cost‑effective delivery and wide audience reach.
            </p>
          </section>
        </div>
      </section>
      <SectionCTA />
    </main>
  )
}
