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
    description: "Our expert team transforms the AI output into a beautiful, custom website.",
  },
  {
    number: "04",
    title: "Review and Go Live",
    description: "You review the final result, request any changes, and launch your new website.",
  },
]

export function WorkflowSection() {
  return (
    <section id="how-it-works" className="relative bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">
            How it Works
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            From idea to live website in 4 simple steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No technical skills required. We handle everything for you.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px">
                    <div className="w-full h-full bg-gradient-to-r from-border to-transparent" />
                    <ArrowRight className="absolute -right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-border" />
                  </div>
                )}

                {/* Step Card */}
                <div className="relative">
                  {/* Step Number */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl lg:text-5xl font-bold text-primary/20">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-2">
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
