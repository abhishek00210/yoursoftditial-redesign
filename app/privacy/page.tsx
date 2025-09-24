import PageHero from "@/components/page-hero"
import SectionCTA from "@/components/section-cta"

export default function PrivacyPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHero
        title="Privacy Policy"
        subtitle="Your privacy matters. Learn how we collect, use, and protect your data."
        imageSrc="/privacy-policy-and-data-protection-abstract-lock.jpg"
        imageAlt="Abstract lock representing data privacy"
      />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-pretty">Privacy Policy</h1>
        <div className="mt-6 space-y-5 leading-relaxed">
          <p>
            We respect your privacy and are committed to protecting it through our compliance with this privacy policy
            (“Policy”). This Policy describes the types of information we may collect from you or that you may provide
            (“Personal Information”) on the yoursoftdigital.ca website (“Website” or “Service”) and any of its related
            products and services (collectively, “Services”), and our practices for collecting, using, maintaining,
            protecting, and disclosing that Personal Information. It also describes the choices available to you
            regarding our use of your Personal Information and how you can access and update it.
          </p>
          <p>
            This Policy is a legally binding agreement between you (“User”, “you” or “your”) and Yousoft Digital Inc.
            (“Yousoft Digital Inc.”, “we”, “us” or “our”). By accessing and using the Website and Services, you
            acknowledge that you have read, understood, and agree to be bound by the terms of this Policy.
          </p>

          <h2 className="mt-8 text-2xl font-semibold">Table of contents</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Collection of information</li>
            <li>Use and processing of collected information</li>
            <li>Disclosure of information</li>
            <li>Retention of information</li>
            <li>Data analytics</li>
            <li>Privacy of children</li>
            <li>Do Not Track signals</li>
            <li>Links to other resources</li>
            <li>Information security</li>
            <li>Data breach</li>
            <li>Changes and amendments</li>
            <li>Acceptance of this policy</li>
            <li>Contacting us</li>
          </ul>

          <h3 className="mt-8 text-xl font-semibold">Collection of information</h3>
          <p>
            Our top priority is customer data security and, as such, we exercise the no logs policy. We may process only
            minimal user data, only as much as it is absolutely necessary to maintain the Website and Services.
            Information collected automatically is used only to identify potential cases of abuse and establish
            statistical information regarding the usage and traffic of the Website and Services.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Use and processing of collected information</h3>
          <p>
            We act as a data controller and a data processor when handling Personal Information, depending on the
            situation. Processing may be based on consent, contract performance, legal obligation, public interest, or
            legitimate interests pursued by us or a third party.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Disclosure of information</h3>
          <p>
            We may share information with contracted companies and service providers as necessary to operate the Website
            and Services, under privacy obligations consistent with ours. We may also disclose Personal Information if
            required by law or to protect rights, safety, and investigate fraud.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Retention of information</h3>
          <p>
            We retain and use Personal Information as necessary to comply with legal obligations, enforce policies, and
            resolve disputes. Once the retention period expires, Personal Information is deleted.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Data analytics</h3>
          <p>
            We may use third-party analytics tools that use cookies or similar technologies to compile statistical
            reports on user activity (e.g., visits, pages, duration) to monitor performance and improve our Website and
            Services.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Privacy of children</h3>
          <p>
            We do not knowingly collect any Personal Information from children under the age of 18. If you are under 18,
            please do not submit any Personal Information.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Do Not Track signals</h3>
          <p>
            The Website and Services are not yet set up to interpret or respond to Do Not Track signals communicated by
            your browser. We limit our use and collection of your Personal Information as described throughout this
            Policy.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Links to other resources</h3>
          <p>
            The Website and Services contain links to other resources not owned or controlled by us. We are not
            responsible for the privacy practices of such resources. Please read their privacy statements.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Information security</h3>
          <p>
            While we strive to protect your Personal Information, you acknowledge the limitations of Internet security.
            Data may be viewed or tampered with in transit by a third party despite best efforts.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Data breach</h3>
          <p>
            If we become aware of a security compromise or disclosure of Personal Information, we may take appropriate
            measures including investigation, reporting, and notifying affected individuals and authorities as required.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Changes and amendments</h3>
          <p>
            We may modify this Policy at our discretion. Updates take effect upon posting. Your continued use of the
            Website and Services after the effective date constitutes your consent to changes.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Acceptance of this policy</h3>
          <p>
            You acknowledge that you have read this Policy and agree to all its terms and conditions. If you do not
            agree, you are not authorized to access or use the Website and Services.
          </p>

          <h3 className="mt-8 text-xl font-semibold">Contacting us</h3>
          <p>
            https://yoursoftdigital.ca/index.php/contact-us/
            <br />
            info@yoursoftdigital.ca
            <br />
            This document was last updated on April 4, 2024
          </p>
        </div>
      </section>
      <SectionCTA />
    </main>
  )
}
