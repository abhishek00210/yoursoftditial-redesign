import Link from "next/link"
import PageHero from "@/components/page-hero"
import SectionCTA from "@/components/section-cta"

export default function DigitalMarketingPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHero
        title="Digital Marketing"
        subtitle="SEO, SMO, paid, and content — measurable strategies that grow your brand."
        imageSrc="/digital-marketing-dashboard.png"
        imageAlt="Analytics dashboard on screen"
      />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-pretty">Digital Marketing</h1>
        <p className="mt-6 leading-relaxed">
          Our approach encompasses a diverse range of strategies aimed at maximizing online presence, driving traffic,
          and generating leads. We specialize in leveraging multiple digital channels to craft compelling,
          audience‑specific campaigns that deliver measurable results.
        </p>
        <p className="mt-4 leading-relaxed">
          We manage your Digital Marketing with agile, adaptable strategies focused on sustainable growth.
        </p>

        <div className="mt-10 space-y-8 leading-relaxed">
          <section id="seo">
            <h2 className="text-2xl font-semibold">Search Engine Optimization (SEO)</h2>
            <p className="mt-2">
              SEO is integral to ensuring websites are discoverable and competitive in search. We help Small &
              Medium‑sized businesses reach top rankings across the Lower Mainland, Vancouver.
            </p>
            <div className="mt-3">
              <Link href="#seo" className="underline underline-offset-4">
                READ MORE
              </Link>
            </div>
          </section>

          <section id="smo">
            <h2 className="text-2xl font-semibold">Social Media Optimization (SMO)</h2>
            <p className="mt-2">
              We enhance clients’ social presence with content and engagement strategies tailored to platform behavior
              and audience expectations.
            </p>
            <div className="mt-3">
              <Link href="#smo" className="underline underline-offset-4">
                READ MORE
              </Link>
            </div>
          </section>

          <section id="paid">
            <h2 className="text-2xl font-semibold">Paid Marketing</h2>
            <p className="mt-2">
              We amplify reach with targeted paid campaigns aligned to audience intent, optimizing for conversions and
              ROI.
            </p>
            <div className="mt-3">
              <Link href="#paid" className="underline underline-offset-4">
                READ MORE
              </Link>
            </div>
          </section>

          <section id="content">
            <h2 className="text-2xl font-semibold">Content Marketing</h2>
            <p className="mt-2">
              Content is the backbone of outreach and engagement. We plan, create, and distribute assets that build
              authority and drive action across channels.
            </p>
            <div className="mt-3">
              <Link href="#content" className="underline underline-offset-4">
                READ MORE
              </Link>
            </div>
          </section>
        </div>

        <div className="mt-12 rounded-lg border p-5">
          <h3 className="text-xl font-semibold">Explore Now</h3>
          <p className="mt-2 leading-relaxed">
            YourSoft Digital helps SMBs increase visibility and capture demand with end‑to‑end digital marketing.
          </p>
        </div>
      </section>
      <SectionCTA />
    </main>
  )
}
