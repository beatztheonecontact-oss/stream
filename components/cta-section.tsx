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
    <section className="relative bg-surface py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-neon-cyan/10 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-neon-lime/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[80px]" />
      
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Main CTA */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
          Ready to get your business{" "}
          <span className="text-neon-cyan neon-text-cyan">online?</span>
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Start today and have your professional website live in 48 hours. No risk, no hassle, just results.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90 rounded-full px-8 h-14 text-lg font-semibold transition-all duration-300 hover:scale-105 animate-glow-pulse"
          >
            Get Started Now
            <ArrowUpRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full px-8 h-14 text-lg border-border hover:border-neon-cyan/50 hover:bg-neon-cyan/5 transition-all duration-300 group"
          >
            <span className="group-hover:text-neon-cyan transition-colors">View Portfolio</span>
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          {trustBadges.map((badge, index) => (
            <div key={index} className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center group-hover:border-neon-cyan/50 group-hover:shadow-[0_0_15px_var(--neon-cyan-glow)] transition-all duration-300">
                <badge.icon className="h-4 w-4 text-neon-cyan" />
              </div>
              <span className="group-hover:text-foreground transition-colors">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
