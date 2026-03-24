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
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 grid-bg" />
      
      {/* Subtle Gradient Orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-muted/20 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full bg-muted/15 blur-3xl animate-float delay-200" />
      
      {/* Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-foreground animate-pulse" />
            <span className="text-xs font-medium tracking-wide uppercase text-muted-foreground">
              Professional Web Solutions
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-balance text-foreground animate-fade-in-up delay-100">
            Your Professional Website,{" "}
            <span className="text-muted-foreground">Ready in 48 Hours</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed text-muted-foreground animate-fade-in-up delay-200">
            We build stunning, high-converting websites for small businesses and restaurants. No tech skills needed. Just answer 10 questions and we handle the rest.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up delay-300">
            <Button 
              size="lg" 
              className="rounded-full px-8 h-12 font-semibold hover-lift transition-all duration-300"
            >
              Get Started Now
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full px-8 h-12 transition-all duration-300 hover-lift"
            >
              See Examples
            </Button>
          </div>

          {/* Trust Line */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up delay-400">
            {trustItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2 group cursor-default">
                <item.icon className="h-4 w-4 transition-all duration-300 group-hover:text-foreground" />
                <span className="group-hover:text-foreground transition-colors">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Proof Bar */}
      <div className="relative border-t border-border/50 bg-secondary/30 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <span className="text-sm font-medium text-muted-foreground">Trusted by businesses worldwide:</span>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 stagger-children">
              {socialProof.map((item, index) => (
                <span 
                  key={index} 
                  className="text-sm px-4 py-1.5 rounded-full border border-border bg-background/50 text-foreground/80 transition-all duration-300 cursor-default hover-lift hover:border-foreground/20"
                >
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
