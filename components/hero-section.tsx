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
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-background" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-neon-lime/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-[150px]" />
      
      {/* Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-cyan/30 bg-surface-glass backdrop-blur-sm mb-8 animate-fade-in-up neon-border-cyan">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" style={{ boxShadow: '0 0 10px var(--neon-cyan)' }} />
            <span className="text-xs text-neon-cyan font-medium tracking-wide uppercase">
              Professional Web Solutions
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] text-balance animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Your Professional Website,{" "}
            <span className="text-neon-cyan neon-text-cyan">Ready in 48 Hours</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            We build stunning, high-converting websites for small businesses and restaurants. No tech skills needed. Just answer 10 questions and we handle the rest.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button 
              size="lg" 
              className="bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90 rounded-full px-8 h-12 font-semibold transition-all duration-300 hover:scale-105 animate-glow-pulse"
            >
              Get Started Now
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full px-8 h-12 border-border hover:border-neon-cyan/50 hover:bg-neon-cyan/5 transition-all duration-300 group"
            >
              <span className="group-hover:text-neon-cyan transition-colors">See Examples</span>
            </Button>
          </div>

          {/* Trust Line */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {trustItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2 group">
                <item.icon className="h-4 w-4 text-neon-cyan group-hover:drop-shadow-[0_0_8px_var(--neon-cyan)] transition-all" />
                <span className="group-hover:text-foreground transition-colors">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Proof Bar */}
      <div className="relative border-t border-neon-cyan/10 bg-surface/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <span className="text-sm text-muted-foreground font-medium">Trusted by businesses worldwide:</span>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 stagger-children">
              {socialProof.map((item, index) => (
                <span 
                  key={index} 
                  className="text-sm text-foreground/80 px-4 py-1.5 bg-surface-elevated rounded-full border border-border hover:border-neon-cyan/30 hover:bg-neon-cyan/5 transition-all duration-300 cursor-default"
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
