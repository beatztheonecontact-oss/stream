"use client"

import { XCircle, DollarSign, Clock, Code } from "lucide-react"

const painPoints = [
  {
    icon: XCircle,
    title: "No Online Presence",
    description: "Your competitors are getting customers that should be yours because they can't find you online.",
  },
  {
    icon: DollarSign,
    title: "Expensive Agencies",
    description: "Traditional web agencies charge thousands of dollars and take months to deliver a simple website.",
  },
  {
    icon: Code,
    title: "DIY Tools Are Complicated",
    description: "Website builders promise simplicity but leave you frustrated with templates that never look right.",
  },
  {
    icon: Clock,
    title: "No Time to Deal With It",
    description: "You're busy running your business. Learning web design shouldn't be another full-time job.",
  },
]

export function ProblemSection() {
  return (
    <section className="relative bg-background py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-destructive/10 rounded-full blur-[100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-sm font-medium text-destructive tracking-wide uppercase px-3 py-1 rounded-full border border-destructive/30 bg-destructive/5">
            The Problem
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Getting online shouldn&apos;t be{" "}
            <span className="text-destructive">this hard</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Small businesses face impossible choices when it comes to building a website.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-1 rounded-xl overflow-hidden border border-border">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="relative bg-surface p-8 lg:p-10 group transition-all duration-500 hover:bg-surface-elevated"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent" />
              </div>
              
              {/* Icon */}
              <div className="relative w-12 h-12 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-6 group-hover:border-destructive/40 group-hover:shadow-[0_0_20px_rgba(255,51,102,0.2)] transition-all duration-300">
                <point.icon className="h-6 w-6 text-destructive" />
              </div>

              {/* Content */}
              <h3 className="relative text-xl font-semibold text-foreground mb-3 group-hover:text-destructive transition-colors duration-300">
                {point.title}
              </h3>
              <p className="relative text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
