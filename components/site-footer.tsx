"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Top CTA row */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-pretty">Get a Quote</h2>
            <p className="mt-1 text-muted-foreground">Let’s start talking about your project goals.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild>
              <Link href="/contact">Get a Quote</Link>
            </Button>
            <Button asChild variant="secondary">
              <a href="tel:+12362341294" aria-label="Call Yoursoft Digital +1-236-234-1294">
                Let’s Start Talking
              </a>
            </Button>
          </div>
        </div>

        {/* Middle columns */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-medium">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link className="hover:underline underline-offset-4" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:underline underline-offset-4" href="/privacy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="hover:underline underline-offset-4" href="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="hover:underline underline-offset-4" href="/contact">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Info */}
          <div>
            <h3 className="text-lg font-medium">Official Info</h3>
            <div className="mt-3 space-y-2 text-sm">
              <p className="text-foreground">Surrey, British Columbia, Canada</p>
              <p>
                Phone:{" "}
                <a className="underline underline-offset-4" href="tel:+12362341294">
                  +1-236-234-1294
                </a>
              </p>
              <p>Open Hours:</p>
              <p>Mon – Sat: 9:00 am – 5:00 pm</p>
              <p>Sunday: CLOSED</p>
              <p>
                Website:{" "}
                <a
                  className="underline underline-offset-4"
                  href="https://yoursoftdigital.ca/"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://yoursoftdigital.ca/
                </a>
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-medium">Newsletter</h3>
            <p className="mt-3 text-sm text-muted-foreground">Stay Ahead With Our Upcoming Releases! Subscribe Now.</p>
            <form
              className="mt-4 flex max-w-md items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                // no-op subscription placeholder
                // consider integrating a provider later
              }}
            >
              <div className="flex-1">
                <Label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </Label>
                <Input id="newsletter-email" type="email" placeholder="you@example.com" required />
              </div>
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t pt-6">
          <p className="text-center text-sm text-muted-foreground">Copyright © 2025 Yoursoft Digital Inc.</p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
