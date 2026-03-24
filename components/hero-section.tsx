"use client"

import { Button } from "@/components/ui/button"
import { ArrowUpRight, Clock, Globe, CheckCircle } from "lucide-react"

const trustItems = [
  { icon: Clock, text: "Delivered in 48 hours" },
  { icon: Globe, text: "Trusted by businesses worldwide" },
  { icon: CheckCircle, text: "100% satisfaction guarantee" },
]

const socialProof = [
  "Restaurants",
  "Salons",
  "Clinics",
  "Local Shops",
  "Agencies",
  "Service Businesses",
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Subtle grid background */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                            linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-muted-foreground font-medium tracking-wide uppercase">
              Professional Web Solutions
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] text-balance">
            Your Professional Website,{" "}
            <span className="text-primary">Ready in 48 Hours</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We build stunning, high-converting websites for small businesses and restaurants. No tech skills needed. Just answer 10 questions and we handle the rest.
          </p>

          {/* CTAs */}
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
              See Examples
            </Button>
          </div>

          {/* Trust Line */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            {trustItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <item.icon className="h-4 w-4 text-primary" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Proof Bar */}
      <div className="relative border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <span className="text-sm text-muted-foreground font-medium">Trusted by businesses worldwide:</span>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {socialProof.map((item, index) => (
                <span key={index} className="text-sm text-foreground/80 px-3 py-1 bg-secondary rounded-full border border-border">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
