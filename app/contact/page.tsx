import { ContactForm } from "@/components/contact-form"

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground text-pretty">Contact Us</h1>
      <p className="mt-4 text-muted-foreground">
        We’d love to learn about your project. Fill out the form below and our team will reach out shortly.
      </p>
      <ContactForm />
    </main>
  )
}
