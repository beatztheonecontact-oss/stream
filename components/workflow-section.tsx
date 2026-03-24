"use client"

import { ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Fill the Intake Form",
    description: "Answer 10 simple questions about your business. It takes less than 10 minutes.",
  },
  {
    number: "02",
    title: "Streamologia Generates Your Content",
    description: "Our proprietary technology creates compelling copy, suggests images, and structures your entire website.",
  },
  {
    number: "03",
    title: "We Build and Polish",
    description: "Our expert team transforms the output into a beautiful, custom website.",
  },
  {
    number: "04",
    title: "Review and Go Live",
    description: "You review the final result, request any changes, and launch your new website.",
  },
]

export function WorkflowSection() {
  return (
    <section id="how-it-works" className="relative bg-background py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-neon-cyan/5 rounded-full blur-[150px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-sm font-medium text-neon-cyan tracking-wide uppercase px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5">
            How it Works
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            From idea to live website in{" "}
            <span className="text-neon-cyan neon-text-cyan">4 simple steps</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No technical skills required. We handle everything for you.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-r from-neon-cyan/50 to-transparent relative">
                      {/* Animated glow traveling along the line */}
                      <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-transparent via-neon-cyan to-transparent animate-pulse" />
                    </div>
                    <ArrowRight className="absolute -right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-neon-cyan/50" />
                  </div>
                )}

                {/* Step Card */}
                <div className="relative p-6 rounded-xl border border-transparent hover:border-neon-cyan/30 hover:bg-surface-elevated/50 transition-all duration-500 group">
                  {/* Step Number */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl lg:text-6xl font-bold text-neon-cyan/20 group-hover:text-neon-cyan/40 transition-colors duration-300 neon-text-cyan" style={{ textShadow: 'none' }}>
                      {step.number}
                    </span>
                  </div>

                  {/* Glowing dot indicator */}
                  <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-neon-cyan/30 group-hover:bg-neon-cyan group-hover:shadow-[0_0_10px_var(--neon-cyan)] transition-all duration-300" />

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-neon-cyan transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
