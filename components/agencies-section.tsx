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
    <section id="agencies" className="relative bg-secondary/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-sm font-medium text-primary tracking-wide uppercase">
              For Agencies
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
              Resell websites under your brand
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Join our white-label program and add website development to your service offering without any of the complexity.
            </p>

            <div className="mt-8 space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <reason.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{reason.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
                Become a Partner
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="bg-background border border-border rounded-lg p-8 lg:p-10">
            <h3 className="text-xl font-semibold text-foreground mb-8">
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
                <span className="text-foreground font-medium">You keep</span>
                <span className="text-3xl font-bold text-primary">$300</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-foreground">10</div>
                  <div className="text-xs text-muted-foreground">clients/year</div>
                  <div className="text-sm font-medium text-primary mt-1">$3,000</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">20</div>
                  <div className="text-xs text-muted-foreground">clients/year</div>
                  <div className="text-sm font-medium text-primary mt-1">$6,000</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">50</div>
                  <div className="text-xs text-muted-foreground">clients/year</div>
                  <div className="text-sm font-medium text-primary mt-1">$15,000</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
