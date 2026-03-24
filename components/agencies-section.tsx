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
    <section id="agencies" className="relative bg-surface py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-neon-lime/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-neon-cyan/5 rounded-full blur-[100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-sm font-medium text-neon-lime tracking-wide uppercase px-3 py-1 rounded-full border border-neon-lime/30 bg-neon-lime/5">
              For Agencies
            </span>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
              Resell websites{" "}
              <span className="text-neon-lime neon-text-lime">under your brand</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Join our white-label program and add website development to your service offering without any of the complexity.
            </p>

            <div className="mt-8 space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center flex-shrink-0 group-hover:border-neon-lime/50 group-hover:shadow-[0_0_20px_var(--neon-lime-glow)] transition-all duration-300">
                    <reason.icon className="h-6 w-6 text-neon-lime" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-neon-lime transition-colors duration-300">{reason.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button className="bg-neon-lime text-primary-foreground hover:bg-neon-lime/90 rounded-full px-6 font-medium transition-all duration-300 hover:shadow-[0_0_30px_var(--neon-lime-glow)]">
                Become a Partner
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="relative bg-background/50 backdrop-blur-sm border border-border rounded-xl p-8 lg:p-10 group hover:border-neon-lime/30 transition-all duration-500 overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-lime/5 via-transparent to-neon-cyan/5" />
            </div>
            
            <h3 className="relative text-xl font-semibold text-foreground mb-8">
              The Math is Simple
            </h3>
            
            <div className="relative space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-border group-hover:border-neon-lime/20 transition-colors">
                <span className="text-muted-foreground">You sell to your client</span>
                <span className="text-2xl font-bold text-foreground">$500</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border group-hover:border-neon-lime/20 transition-colors">
                <span className="text-muted-foreground">You pay Streamologia</span>
                <span className="text-2xl font-bold text-foreground">$200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">You keep</span>
                <span className="text-3xl font-bold text-neon-lime neon-text-lime">$300</span>
              </div>
            </div>

            <div className="relative mt-8 pt-6 border-t border-border group-hover:border-neon-lime/20 transition-colors">
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { clients: 10, profit: "$3,000" },
                  { clients: 20, profit: "$6,000" },
                  { clients: 50, profit: "$15,000" },
                ].map((item, index) => (
                  <div key={index} className="group/stat">
                    <div className="text-2xl font-bold text-foreground group-hover/stat:text-neon-lime transition-colors duration-300">{item.clients}</div>
                    <div className="text-xs text-muted-foreground">clients/year</div>
                    <div className="text-sm font-medium text-neon-lime mt-1">{item.profit}</div>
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
