"use client"

import { Zap, Target, BarChart3, Sparkles, ArrowUpRight } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Campaigns",
    description: "Generate high-converting campaigns in seconds with our advanced AI. Automatically optimize copy, targeting, and bidding in real-time.",
    highlight: "2x faster creation",
  },
  {
    icon: Target,
    title: "Precision Targeting",
    description: "Reach your ideal audience with ML-driven segmentation. Our algorithms analyze behavior patterns to find high-intent prospects.",
    highlight: "40% better targeting",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track every metric that matters with live dashboards. Get actionable insights and automated recommendations to improve performance.",
    highlight: "Live insights",
  },
  {
    icon: Zap,
    title: "Seamless Automation",
    description: "Set up sophisticated workflows without code. Trigger actions based on user behavior, schedule campaigns, and scale effortlessly.",
    highlight: "Zero manual work",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">
            Features
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Everything you need to dominate your market
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Powerful tools designed for modern marketing teams. Built for speed, optimized for results.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-background p-8 lg:p-10 hover:bg-secondary/50 transition-colors"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {feature.description}
              </p>

              {/* Highlight Tag */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center text-sm text-primary font-medium">
                  {feature.highlight}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
