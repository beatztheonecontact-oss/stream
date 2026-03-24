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
    <section id="agencies" className="relative py-24 lg:py-32 overflow-hidden bg-secondary/30">
      {/* Subtle Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-muted/15 blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-muted/20 blur-3xl animate-float delay-200" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full border border-border text-foreground bg-background">
              For Agencies
            </span>
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
              Resell websites{" "}
              <span className="text-muted-foreground">under your brand</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Join our white-label program and add website development to your service offering without any of the complexity.
            </p>

            <div className="mt-8 space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-secondary border border-border transition-all duration-300 group-hover:scale-105">
                    <reason.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button className="rounded-full px-6 font-medium hover-scale transition-all duration-300">
                Become a Partner
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="relative rounded-xl p-8 lg:p-10 bg-card border border-border hover-lift transition-all duration-300">
            <h3 className="text-xl font-semibold mb-8 text-foreground">
              The Math is Simple
            </h3>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="text-muted-foreground">You sell to your client</span>
                <span className="text-2xl font-bold text-foreground">$500</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <span className="text-muted-foreground">You pay Streamologia</span>
                <span className="text-2xl font-bold text-foreground">$200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-foreground">You keep</span>
                <span className="text-3xl font-bold text-foreground">$300</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { clients: 10, profit: "$3,000" },
                  { clients: 20, profit: "$6,000" },
                  { clients: 50, profit: "$15,000" },
                ].map((item, index) => (
                  <div key={index} className="group">
                    <div className="text-2xl font-bold text-foreground transition-colors duration-300">
                      {item.clients}
                    </div>
                    <div className="text-xs text-muted-foreground">clients/year</div>
                    <div className="text-sm font-medium mt-1 text-foreground">{item.profit}</div>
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
