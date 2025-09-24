"use client"

import type React from "react"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [message, setMessage] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const max = 1024

  const remaining = useMemo(() => Math.max(0, max - message.length), [message])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = {
      firstName: (form.elements.namedItem("firstName") as HTMLInputElement)?.value,
      lastName: (form.elements.namedItem("lastName") as HTMLInputElement)?.value,
      email: (form.elements.namedItem("email") as HTMLInputElement)?.value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement)?.value,
      countryCode: (form.elements.namedItem("countryCode") as HTMLInputElement)?.value || "+1",
      service: (form.elements.namedItem("service") as HTMLInputElement)?.value,
      message,
    }
    setSubmitting(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to send")
      alert("Thanks! Your message has been sent.")
      form.reset()
      setMessage("")
    } catch (err) {
      alert("Sorry, something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-6">
      <h2 className="text-2xl font-semibold">Request Free Consultation</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">
            First Name <span aria-hidden="true">*</span>
          </Label>
          <Input id="firstName" name="firstName" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" name="lastName" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">
            Email Address <span aria-hidden="true">*</span>
          </Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <div className="flex gap-2">
            <Input id="countryCode" name="countryCode" defaultValue="+1" className="w-20" aria-label="Country code" />
            <Input id="phone" name="phone" type="tel" className="flex-1" />
          </div>
          <p className="text-xs text-muted-foreground">Canada +1</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="service">Select Service</Label>
        <Select name="service">
          <SelectTrigger id="service">
            <SelectValue placeholder="Choose a service" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Web Development">Web Development</SelectItem>
            <SelectItem value="App Development">App Development</SelectItem>
            <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
            <SelectItem value="Business Staffing">Business Staffing</SelectItem>
            <SelectItem value="Designing">Designing</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">
          Message <span aria-hidden="true">*</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          maxLength={max}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share brief details about your project..."
          className="min-h-[128px]"
        />
        <div className="text-right text-xs text-muted-foreground">
          {max - message.length} / {max}
        </div>
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  )
}

export default ContactForm
