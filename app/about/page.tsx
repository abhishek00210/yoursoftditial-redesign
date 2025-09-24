import PageHero from "@/components/page-hero"
import SectionCTA from "@/components/section-cta"

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHero
        title="About Us"
        subtitle="We help SMEs across Canada grow with modern websites and digital marketing."
        imageSrc="/modern-office-collaboration.png"
        imageAlt="Team collaborating in a modern office"
      />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-pretty">About Us</h1>
        <div className="mt-6 space-y-5 leading-relaxed">
          <p>
            Welcome to YourSoft Digital, your premier destination for cutting-edge web development and digital marketing
            services tailored specifically for small and medium-sized enterprises (SMEs) across Canada. Our mission is
            clear: to drive your business forward by harnessing the power of the digital landscape and delivering
            measurable results.
          </p>
          <p>
            At YourSoft Digital, we understand the unique challenges facing Canadian businesses in today’s competitive
            market. That’s why we offer a comprehensive suite of services designed to elevate your online presence,
            boost your search engine rankings, and ultimately increase your bottom line.
          </p>
          <p>
            With our team of seasoned experts, we specialize in crafting bespoke web development solutions that not only
            showcase your brand’s identity but also provide a seamless user experience. From responsive design to
            intuitive navigation, we ensure that your website not only attracts visitors but also converts them into
            loyal customers.
          </p>
          <p>
            But we don’t stop there. Our digital marketing strategies are second to none, leveraging the latest
            techniques and technologies to drive targeted traffic to your site and enhance your visibility on search
            engines. Whether it’s search engine optimization (SEO), pay-per-click (PPC) advertising, or social media
            marketing, we have the tools and expertise to help you stand out in a crowded digital landscape.
          </p>
          <p>
            At YourSoft Digital, we’re more than just a service provider – we’re your trusted partner in success. By
            combining creativity, innovation, and a deep understanding of your business goals, we deliver solutions that
            exceed your expectations and drive real, tangible results.
          </p>
          <p>
            So why wait? Take the first step towards digital success and partner with YourSoft Digital today. Let us
            help you unlock the full potential of your business and achieve your goals in the ever-evolving online
            world.
          </p>

          <h2 className="mt-8 text-2xl font-semibold">Transparent Business</h2>
          <p>
            At YourSoft Digital, transparency isn’t just a buzzword; it’s our guiding principle. We believe in clear
            communication, honest pricing, and accessible information at every step. From our upfront pricing to our
            accessible policies, we strive to keep you informed and involved. Your feedback matters, and we’re here to
            listen, learn, and improve. With strict data privacy measures in place, you can trust us to handle your
            information with care. At the core of it all, our commitment to transparency is about building trust and
            delivering results you can rely on.
          </p>

          <h2 className="mt-8 text-2xl font-semibold">Business Ethics</h2>
          <p>
            At YourSoft Digital, ethical business practices are not just a requirement but a way of life. We uphold the
            highest standards of integrity, honesty, and respect in all our interactions. From our dealings with clients
            and partners to our internal processes, ethical conduct guides every decision we make. We prioritize
            fairness, accountability, and responsibility in all aspects of our operations. Our commitment to ethical
            business goes beyond compliance; it’s about doing what’s right, even when no one is watching. With YourSoft
            Digital, you can trust that your business is in the hands of a company that values integrity above all else.
          </p>
        </div>
      </section>
      <SectionCTA />
    </main>
  )
}
