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
    <section className="relative py-24 lg:py-32 overflow-hidden bg-secondary/30">
      {/* Subtle Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-muted/20 blur-3xl" />
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-muted/15 blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-muted/15 blur-3xl animate-float delay-300" />
      
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Main CTA */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
          Ready to get your business{" "}
          <span className="text-muted-foreground">online?</span>
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
          Start today and have your professional website live in 48 hours. No risk, no hassle, just results.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="rounded-full px-8 h-14 text-lg font-semibold hover-lift transition-all duration-300"
          >
            Get Started Now
            <ArrowUpRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full px-8 h-14 text-lg transition-all duration-300 hover-lift"
          >
            View Portfolio
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          {trustBadges.map((badge, index) => (
            <div key={index} className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-secondary border border-border">
                <badge.icon className="h-4 w-4 text-foreground" />
              </div>
              <span className="group-hover:text-foreground transition-colors">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
