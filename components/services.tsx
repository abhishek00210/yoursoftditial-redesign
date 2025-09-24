import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  { title: "Web Design", desc: "Clean, conversion-focused UI with modern typography and layout." },
  { title: "Development", desc: "Fast Next.js builds with best practices and accessibility baked in." },
  { title: "SEO & Performance", desc: "Technical SEO, Core Web Vitals, and content structure for growth." },
]

export function Services() {
  return (
    <section className="container mx-auto px-4 py-14 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">What we do</h2>
        <p className="mt-3 text-muted-foreground">End-to-end websites that look great and perform even better.</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {services.map((s) => (
          <Card key={s.title} className="border bg-card">
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">{s.desc}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
