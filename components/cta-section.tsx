"use client"

import { Button } from "@/components/ui/button"
import { ArrowUpRight, Shield, Clock, Headphones } from "lucide-react"

const trustBadges = [
  { icon: Shield, text: "30-day money-back guarantee" },
  { icon: Clock, text: "Ready in 48 hours" },
  { icon: Headphones, text: "Dedicated support team" },
]

export function CTASection() {
  return (
    <section className="relative bg-secondary/30 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Main CTA */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
          Ready to get your business online?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Start today and have your professional website live in 48 hours. No risk, no hassle, just results.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 h-12">
            Get Started Now
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full px-8 h-12 border-border hover:bg-secondary"
          >
            View Portfolio
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          {trustBadges.map((badge, index) => (
            <div key={index} className="flex items-center gap-2">
              <badge.icon className="h-4 w-4 text-primary" />
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
