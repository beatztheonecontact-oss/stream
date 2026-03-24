"use client"

import { Zap, CreditCard, Sparkles } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Ready in 48 Hours",
    description: "No more waiting months for your website. Fill out our quick intake form and have your professional website live in just two days.",
  },
  {
    icon: CreditCard,
    title: "All-Inclusive Yearly Subscription",
    description: "One simple price covers everything: design, development, hosting, SSL, and ongoing support. No hidden fees, no surprises.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered, Human-Polished",
    description: "Our AI generates your content and structure in minutes. Then our expert team refines every detail for a pixel-perfect result.",
  },
]

export function SolutionSection() {
  return (
    <section className="relative bg-secondary/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">
            The Solution
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            We build your website. You focus on your business.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Streamologia handles everything so you can get back to what you do best.
          </p>
        </div>

        {/* Benefits */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="relative bg-background border border-border rounded-lg p-8 lg:p-10 hover:border-primary/50 transition-colors"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
