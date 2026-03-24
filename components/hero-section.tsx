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
    <section className="relative min-h-screen overflow-hidden" style={{ background: 'rgb(3, 0, 20)' }}>
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-background" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full neon-orb" style={{ background: 'rgba(0, 240, 255, 0.15)' }} />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full neon-orb" style={{ background: 'rgba(214, 249, 1, 0.12)', animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full" style={{ background: 'rgba(0, 240, 255, 0.08)', filter: 'blur(120px)' }} />
      
      {/* Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-in-up glass neon-border-cyan"
          >
            <span 
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: '#00f0ff', boxShadow: '0 0 10px #00f0ff, 0 0 20px #00f0ff' }}
            />
            <span className="text-xs font-medium tracking-wide uppercase" style={{ color: '#00f0ff' }}>
              Professional Web Solutions
            </span>
          </div>

          {/* Main Headline */}
          <h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-balance animate-fade-in-up"
            style={{ color: '#f5f5f5', animationDelay: '0.1s' }}
          >
            Your Professional Website,{" "}
            <span className="neon-text-cyan">Ready in 48 Hours</span>
          </h1>

          {/* Subheadline */}
          <p 
            className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
            style={{ color: '#a0a0b0', animationDelay: '0.2s' }}
          >
            We build stunning, high-converting websites for small businesses and restaurants. No tech skills needed. Just answer 10 questions and we handle the rest.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button 
              size="lg" 
              className="neon-btn rounded-full px-8 h-12 font-semibold"
            >
              Get Started Now
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full px-8 h-12 transition-all duration-300 group hover:scale-105"
              style={{ 
                borderColor: 'rgba(26, 26, 62, 0.8)', 
                background: 'transparent',
                color: '#f5f5f5'
              }}
            >
              <span className="group-hover:text-[#00f0ff] transition-colors">See Examples</span>
            </Button>
          </div>

          {/* Trust Line */}
          <div 
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm animate-fade-in-up"
            style={{ color: '#a0a0b0', animationDelay: '0.4s' }}
          >
            {trustItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2 group cursor-default">
                <item.icon 
                  className="h-4 w-4 transition-all duration-300 group-hover:drop-shadow-[0_0_8px_#00f0ff]"
                  style={{ color: '#00f0ff' }}
                />
                <span className="group-hover:text-white transition-colors">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Proof Bar */}
      <div 
        className="relative backdrop-blur-sm"
        style={{ borderTop: '1px solid rgba(0, 240, 255, 0.1)', background: 'rgba(7, 7, 32, 0.5)' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <span className="text-sm font-medium" style={{ color: '#a0a0b0' }}>Trusted by businesses worldwide:</span>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 stagger-children">
              {socialProof.map((item, index) => (
                <span 
                  key={index} 
                  className="text-sm px-4 py-1.5 rounded-full transition-all duration-300 cursor-default hover:scale-105"
                  style={{ 
                    color: 'rgba(245, 245, 245, 0.8)',
                    background: 'rgba(15, 15, 48, 0.8)',
                    border: '1px solid rgba(26, 26, 62, 0.8)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.5)'
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 240, 255, 0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(26, 26, 62, 0.8)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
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
