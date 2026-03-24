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
    <section id="how-it-works" className="relative py-24 lg:py-32 overflow-hidden bg-background">
      {/* Subtle Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-muted/10 blur-3xl" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full border border-border text-foreground bg-secondary">
            How it Works
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
            From idea to live website in{" "}
            <span className="text-muted-foreground">4 simple steps</span>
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
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-border">
                    <ArrowRight className="absolute -right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                  </div>
                )}

                {/* Step Card */}
                <div className="relative p-6 rounded-xl transition-all duration-300 hover:bg-secondary/50 border border-transparent hover:border-border">
                  {/* Step Number */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl lg:text-6xl font-bold text-muted-foreground/20 transition-colors duration-300 group-hover:text-muted-foreground/40">
                      {step.number}
                    </span>
                  </div>

                  {/* Indicator dot */}
                  <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-2 text-foreground transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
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
