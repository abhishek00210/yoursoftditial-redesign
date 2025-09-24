import PageHero from "@/components/page-hero"
import SectionCTA from "@/components/section-cta"

export default function WebDevelopmentPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHero
        title="Web Development"
        subtitle="Robust, scalable builds across modern stacks tailored to your needs."
        imageSrc="/coding-laptop-code-editor-web-development.jpg"
        imageAlt="Laptop with code editor open"
      />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-pretty">Web Development</h1>
        <p className="mt-6 leading-relaxed">
          At YourSoft Digital, we pride ourselves on efficiently managing top-notch web development services tailored to
          each client’s unique needs. Our agile approach allows us to adapt to evolving requirements, ensuring seamless
          communication and collaboration throughout the project lifecycle. We combine creativity, technical expertise,
          and client feedback loops to deliver high-quality websites and applications.
        </p>

        <div className="mt-10 space-y-8 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold">PHP Development</h2>
            <p className="mt-2">
              We create robust, scalable, and interactive web applications using PHP. From e‑commerce platforms to
              content management systems, our team delivers custom solutions that integrate with your infrastructure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">.NET Development</h2>
            <p className="mt-2">
              We build scalable and interactive applications with .NET, integrating seamlessly with existing systems and
              delivering high performance for enterprise needs.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">WordPress Development</h2>
            <p className="mt-2">
              Versatile WordPress solutions with responsive design, seamless navigation, and user-friendly editing. From
              blogs and e‑commerce to corporate sites, we empower easy content management.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">React JS Development</h2>
            <p className="mt-2">
              We leverage React’s component model to build dynamic SPAs and complex systems with a strong focus on
              responsiveness, performance, and scalability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">HTML Development</h2>
            <p className="mt-2">
              Semantic, accessible, and SEO‑friendly HTML as the foundation of every build, ensuring cross‑browser and
              cross‑device compatibility.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">Angular Development</h2>
            <p className="mt-2">
              Building dynamic single‑page applications and enterprise systems with Angular’s modular, component‑based
              architecture for seamless user experiences.
            </p>
          </section>
        </div>
      </section>
      <SectionCTA />
    </main>
  )
}
