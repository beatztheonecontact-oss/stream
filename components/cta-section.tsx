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
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: '#070720' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full animate-pulse" 
        style={{ background: 'rgba(0, 240, 255, 0.1)', filter: 'blur(150px)' }} 
      />
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full neon-orb" style={{ background: 'rgba(214, 249, 1, 0.06)' }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full neon-orb" style={{ background: 'rgba(0, 240, 255, 0.06)', animationDelay: '3s' }} />
      
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Main CTA */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance" style={{ color: '#f5f5f5' }}>
          Ready to get your business{" "}
          <span className="neon-text-cyan">online?</span>
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: '#a0a0b0' }}>
          Start today and have your professional website live in 48 hours. No risk, no hassle, just results.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="neon-btn rounded-full px-8 h-14 text-lg font-semibold animate-glow-pulse"
          >
            Get Started Now
            <ArrowUpRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full px-8 h-14 text-lg transition-all duration-300 group hover:scale-105"
            style={{ 
              borderColor: 'rgba(26, 26, 62, 0.8)', 
              background: 'transparent',
              color: '#f5f5f5'
            }}
          >
            <span className="group-hover:text-[#00f0ff] transition-colors">View Portfolio</span>
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm" style={{ color: '#a0a0b0' }}>
          {trustBadges.map((badge, index) => (
            <div key={index} className="flex items-center gap-2 group">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                style={{ 
                  background: 'rgba(0, 240, 255, 0.1)',
                  border: '1px solid rgba(0, 240, 255, 0.2)'
                }}
              >
                <badge.icon className="h-4 w-4" style={{ color: '#00f0ff' }} />
              </div>
              <span className="group-hover:text-white transition-colors">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
