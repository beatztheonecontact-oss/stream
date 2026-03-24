"use client"

import { Zap, CreditCard, Sparkles } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Ready in 48 Hours",
    description: "No more waiting months for your website. Fill out our quick intake form and have your professional website live in just two days.",
    color: "cyan",
  },
  {
    icon: CreditCard,
    title: "All-Inclusive Yearly Subscription",
    description: "One simple price covers everything: design, development, hosting, SSL, and ongoing support. No hidden fees, no surprises.",
    color: "lime",
  },
  {
    icon: Sparkles,
    title: "Technology-Powered, Human-Polished",
    description: "Our proprietary technology generates your content and structure in minutes. Then our expert team refines every detail for a pixel-perfect result.",
    color: "cyan",
  },
]

export function SolutionSection() {
  return (
    <section className="relative bg-surface py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-neon-lime/5 rounded-full blur-[100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-sm font-medium text-neon-cyan tracking-wide uppercase px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5">
            The Solution
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            We build your website.{" "}
            <span className="text-neon-cyan neon-text-cyan">You focus on your business.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Streamologia handles everything so you can get back to what you do best.
          </p>
        </div>

        {/* Benefits */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-background/50 backdrop-blur-sm border border-border rounded-xl p-8 lg:p-10 transition-all duration-500 neon-card overflow-hidden"
            >
              {/* Animated gradient border on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-neon-cyan/10 via-transparent to-neon-lime/10" />
              </div>
              
              {/* Icon */}
              <div className={`relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${
                benefit.color === 'cyan' 
                  ? 'bg-neon-cyan/10 border border-neon-cyan/20 group-hover:border-neon-cyan/50 group-hover:shadow-[0_0_30px_var(--neon-cyan-glow)]' 
                  : 'bg-neon-lime/10 border border-neon-lime/20 group-hover:border-neon-lime/50 group-hover:shadow-[0_0_30px_var(--neon-lime-glow)]'
              }`}>
                <benefit.icon className={`h-7 w-7 ${benefit.color === 'cyan' ? 'text-neon-cyan' : 'text-neon-lime'}`} />
              </div>

              {/* Content */}
              <h3 className="relative text-xl font-semibold text-foreground mb-3 group-hover:text-neon-cyan transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="relative text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
              
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className={`absolute top-4 right-4 w-2 h-2 rounded-full ${benefit.color === 'cyan' ? 'bg-neon-cyan' : 'bg-neon-lime'} animate-pulse`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
