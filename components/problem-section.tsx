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
    <section className="relative bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">
            The Problem
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Getting online shouldn&apos;t be this hard
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Small businesses face impossible choices when it comes to building a website.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="bg-background p-8 lg:p-10"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center mb-6">
                <point.icon className="h-5 w-5 text-destructive" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {point.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
