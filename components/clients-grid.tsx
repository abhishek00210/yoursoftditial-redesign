

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export type Client = {
  name: string
  url: string
  blurb: string
  image: string
}

export const clients: Client[] = [
  {
    name: "CleanScape Team",
    url: "https://cleanscapeteam.ca",
    blurb: "Landscaping services site with service pages and quote leads.",
    image: "/clients/cleanscapeteam.jpg",
  },
  {
    name: "Langley Home Furnishings",
    url: "https://langleyhomefurnishings.ca",
    blurb: "Product-first furniture site focused on local discovery.",
      image: "/clients/Langley-home-furnishings.jpg",
  },
  {
    name: "Discount Furniture",
    url: "https://discount-furniture.ca",
    blurb: "Deal-driven catalog layout with clear CTAs.",
      image: "/clients/dicount-furniture.jpg",
  },
  {
    name: "Probox Automation",
    url: "https://proboxautomation.com",
    blurb: "Industrial automation brand with capabilities overview.",
     image: "/clients/Probox-automations.jpg",
  },
  {
    name: "Archville Developments",
    url: "https://archvilledevelopments.com",
    blurb: "Real estate development portfolio and project pages.",
      image: "/clients/Archville-development.jpg",
  },
  {
    name: "SPS Truck Repair",
    url: "https://spstruckrepair.com",
    blurb: "Service-forward site with booking prompts.",
      image: "/clients/sps-truck-repair.jpg",
  },
]

export function ClientsGrid({
  heading = "Recent work",
  limit = 2,
}: {
  heading?: string
  limit?: number
}) {
  const items = typeof limit === "number" ? clients.slice(0, limit) : clients
  return (
    <section className="container mx-auto px-4 py-14 md:py-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold md:text-4xl">{heading}</h2>
          <p className="mt-2 text-muted-foreground">A selection of sites we’ve designed and built.</p>
        </div>
        <Button asChild variant="outline" className="hidden md:inline-flex bg-transparent">
          <Link href="/work">All projects</Link>
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <Card key={c.url} className="group overflow-hidden border bg-card">
            <img
              src={c.image}
              alt={`${c.name} preview`}
              width={640} // set width
              height={320}
              className="h-44 w-full object-cover md:h-48"
            />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{c.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-end justify-between gap-2">
              <p className="text-sm text-muted-foreground">{c.blurb}</p>
              <Button asChild size="sm" className="shrink-0">
                <a href={c.url} target="_blank" rel="noreferrer">
                  Visit
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
