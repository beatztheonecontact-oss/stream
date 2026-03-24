"use client"

import { Button } from "@/components/ui/button"
import { ArrowUpRight, TrendingUp, Building2, Wrench } from "lucide-react"

const reasons = [
  {
    icon: TrendingUp,
    title: "Add a New Revenue Stream",
    description: "Start offering website services to your clients immediately. No hiring, no training, no overhead.",
  },
  {
    icon: Building2,
    title: "Deliver Under Your Brand",
    description: "Your clients never see our name. Every website is delivered as if your agency built it in-house.",
  },
  {
    icon: Wrench,
    title: "We Handle Everything Technical",
    description: "From hosting to updates to support requests - you focus on selling, we focus on building.",
  },
]

export function AgenciesSection() {
  return (
    <section id="agencies" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: '#070720' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full neon-orb" style={{ background: 'rgba(214, 249, 1, 0.06)' }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full neon-orb" style={{ background: 'rgba(0, 240, 255, 0.06)', animationDelay: '2s' }} />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span 
              className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full"
              style={{ 
                color: '#d6f901',
                border: '1px solid rgba(214, 249, 1, 0.3)',
                background: 'rgba(214, 249, 1, 0.05)'
              }}
            >
              For Agencies
            </span>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance" style={{ color: '#f5f5f5' }}>
              Resell websites{" "}
              <span className="neon-text-lime">under your brand</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed" style={{ color: '#a0a0b0' }}>
              Join our white-label program and add website development to your service offering without any of the complexity.
            </p>

            <div className="mt-8 space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4 group">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{ 
                      background: 'rgba(214, 249, 1, 0.1)',
                      border: '1px solid rgba(214, 249, 1, 0.2)'
                    }}
                  >
                    <reason.icon className="h-6 w-6" style={{ color: '#d6f901' }} />
                  </div>
                  <div>
                    <h3 className="font-semibold transition-colors duration-300 group-hover:text-[#d6f901]" style={{ color: '#f5f5f5' }}>
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-sm" style={{ color: '#a0a0b0' }}>{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button 
                className="rounded-full px-6 font-medium transition-all duration-300 hover:scale-105"
                style={{ 
                  background: '#d6f901', 
                  color: '#030014',
                  boxShadow: '0 0 20px rgba(214, 249, 1, 0.3)'
                }}
              >
                Become a Partner
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div 
            className="relative backdrop-blur-sm rounded-xl p-8 lg:p-10 group transition-all duration-500 overflow-hidden neon-card"
            style={{ 
              background: 'rgba(3, 0, 20, 0.5)',
              border: '1px solid rgba(26, 26, 62, 0.8)'
            }}
          >
            <h3 className="relative text-xl font-semibold mb-8" style={{ color: '#f5f5f5' }}>
              The Math is Simple
            </h3>
            
            <div className="relative space-y-6">
              <div className="flex justify-between items-center pb-4" style={{ borderBottom: '1px solid rgba(26, 26, 62, 0.8)' }}>
                <span style={{ color: '#a0a0b0' }}>You sell to your client</span>
                <span className="text-2xl font-bold" style={{ color: '#f5f5f5' }}>$500</span>
              </div>
              <div className="flex justify-between items-center pb-4" style={{ borderBottom: '1px solid rgba(26, 26, 62, 0.8)' }}>
                <span style={{ color: '#a0a0b0' }}>You pay Streamologia</span>
                <span className="text-2xl font-bold" style={{ color: '#f5f5f5' }}>$200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium" style={{ color: '#f5f5f5' }}>You keep</span>
                <span className="text-3xl font-bold neon-text-lime">$300</span>
              </div>
            </div>

            <div className="relative mt-8 pt-6" style={{ borderTop: '1px solid rgba(26, 26, 62, 0.8)' }}>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { clients: 10, profit: "$3,000" },
                  { clients: 20, profit: "$6,000" },
                  { clients: 50, profit: "$15,000" },
                ].map((item, index) => (
                  <div key={index} className="group/stat">
                    <div className="text-2xl font-bold transition-colors duration-300 group-hover/stat:text-[#d6f901]" style={{ color: '#f5f5f5' }}>
                      {item.clients}
                    </div>
                    <div className="text-xs" style={{ color: '#a0a0b0' }}>clients/year</div>
                    <div className="text-sm font-medium mt-1" style={{ color: '#d6f901' }}>{item.profit}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
