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
    title: "Technology-Powered, Human-Polished",
    description: "Our proprietary technology generates your content and structure in minutes. Then our expert team refines every detail for a pixel-perfect result.",
  },
]

export function SolutionSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-secondary/30">
      {/* Subtle Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-muted/30 blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-muted/20 blur-3xl animate-float delay-300" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full border border-border text-foreground bg-background">
            The Solution
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
            We build your website.{" "}
            <span className="text-muted-foreground">You focus on your business.</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Streamologia handles everything so you can get back to what you do best.
          </p>
        </div>

        {/* Benefits */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative rounded-xl p-8 lg:p-10 transition-all duration-300 bg-card border border-border hover-lift hover:border-foreground/20"
            >
              {/* Icon */}
              <div className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-secondary border border-border transition-all duration-300 group-hover:scale-105">
                <benefit.icon className="h-7 w-7 text-foreground" />
              </div>

              {/* Content */}
              <h3 className="relative text-xl font-semibold mb-3 text-foreground transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="relative leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
