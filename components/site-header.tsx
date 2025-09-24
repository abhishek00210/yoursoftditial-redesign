"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const phone = "+1 (236) 234-1294"

  const services = [
    { href: "/services/web-development", label: "Web Development" },
    { href: "/services/app-development", label: "App Development" },
    { href: "/services/digital-marketing", label: "Digital Marketing" },
    { href: "/services/graphic-design", label: "Graphic Design" },
  ]

  const packages = [
    { href: "/website-packages/ready-to-go", label: "Ready to Go Website" },
    { href: "/website-packages/everything-you-need", label: "Everything You Need Website" },
    { href: "/website-packages/all-you-want", label: "All You Want Website" },
  ]

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <div className="flex items-center gap-4">
          <button
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="text-foreground">
              {mobileOpen ? (
                <path
                  fill="currentColor"
                  d="M18.3 5.71L12 12.01l-6.3-6.3-1.4 1.41L10.59 13.4l-6.3 6.3 1.41 1.41 6.3-6.3 6.29 6.3 1.42-1.41-6.3-6.3 6.3-6.3z"
                />
              ) : (
                <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
              )}
            </svg>
          </button>

         <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
                  <img
    src="/your-soft-digital-logo.png"
    alt="Logo"
    className="h-16 md:h-20 lg:h-25 w-auto" // Make logo much bigger for all screens
    style={{ maxHeight: "5rem" }} // Ensures logo is large and matches text size
  />
             
            </Link>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {/* Removed Home link */}
          <Link className="text-sm text-foreground hover:underline underline-offset-4" href="/about">
            About Us
          </Link>
          <Link className="text-sm text-foreground hover:underline underline-offset-4" href="/privacy">
            Privacy Policy
          </Link>

          {/* Services dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className={cn("text-sm text-foreground hover:underline underline-offset-4")}>Services</button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Services</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {services.map((s) => (
                <DropdownMenuItem key={s.href} asChild>
                  <Link href={s.href}>{s.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Website Packages dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="text-sm text-foreground hover:underline underline-offset-4">Website Packages</button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Website Packages</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {packages.map((p) => (
                <DropdownMenuItem key={p.href} asChild>
                  <Link href={p.href}>{p.label}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/website-packages">View all packages</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link className="text-sm text-foreground hover:underline underline-offset-4" href="/contact">
            Contact Us
          </Link>
        </nav>

        {/* Phone CTA */}
        <div className="hidden md:block">
          <Button asChild>
            <a href="tel:+12362341294" aria-label="Call us at +1 (236) 234-1294">
              Call: {phone}
            </a>
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <div className="flex flex-col gap-3">
              {/* Removed Home link from mobile */}
              <Link className="text-sm text-foreground" href="/about" onClick={() => setMobileOpen(false)}>
                About Us
              </Link>
              <Link className="text-sm text-foreground" href="/privacy" onClick={() => setMobileOpen(false)}>
                Privacy Policy
              </Link>

              <details>
                <summary className="cursor-pointer text-sm text-foreground">Services</summary>
                <div className="mt-2 flex flex-col gap-2 pl-4">
                  {services.map((s) => (
                    <Link
                      key={s.href}
                      className="text-sm text-muted-foreground"
                      href={s.href}
                      onClick={() => setMobileOpen(false)}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </details>

              <details>
                <summary className="cursor-pointer text-sm text-foreground">Website Packages</summary>
                <div className="mt-2 flex flex-col gap-2 pl-4">
                  {packages.map((p) => (
                    <Link
                      key={p.href}
                      className="text-sm text-muted-foreground"
                      href={p.href}
                      onClick={() => setMobileOpen(false)}
                    >
                      {p.label}
                    </Link>
                  ))}
                  <Link
                    className="text-sm text-muted-foreground"
                    href="/website-packages"
                    onClick={() => setMobileOpen(false)}
                  >
                    View all packages
                  </Link>
                </div>
              </details>

              <Link className="text-sm text-foreground" href="/contact" onClick={() => setMobileOpen(false)}>
                Contact Us
              </Link>

              <div className="pt-2">
                <Button asChild className="w-full">
                  <a href="tel:+12362341294" aria-label="Call us at +1 (236) 234-1294">
                    Call: {phone}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default SiteHeader
