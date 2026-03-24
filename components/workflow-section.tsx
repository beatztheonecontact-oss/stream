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
    <section id="how-it-works" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: 'rgb(3, 0, 20)' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full" 
        style={{ background: 'rgba(0, 240, 255, 0.05)', filter: 'blur(150px)' }} 
      />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span 
            className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full"
            style={{ 
              color: '#00f0ff',
              border: '1px solid rgba(0, 240, 255, 0.3)',
              background: 'rgba(0, 240, 255, 0.05)'
            }}
          >
            How it Works
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance" style={{ color: '#f5f5f5' }}>
            From idea to live website in{" "}
            <span className="neon-text-cyan">4 simple steps</span>
          </h2>
          <p className="mt-4 text-lg" style={{ color: '#a0a0b0' }}>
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
                    <div 
                      className="w-full h-full relative shimmer"
                      style={{ background: 'linear-gradient(90deg, rgba(0, 240, 255, 0.5), transparent)' }}
                    />
                    <ArrowRight className="absolute -right-2 top-1/2 -translate-y-1/2 h-3 w-3" style={{ color: 'rgba(0, 240, 255, 0.5)' }} />
                  </div>
                )}

                {/* Step Card */}
                <div 
                  className="relative p-6 rounded-xl transition-all duration-500 group"
                  style={{ border: '1px solid transparent' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.3)'
                    e.currentTarget.style.background = 'rgba(15, 15, 48, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'transparent'
                    e.currentTarget.style.background = 'transparent'
                  }}
                >
                  {/* Step Number */}
                  <div className="flex items-center gap-4 mb-4">
                    <span 
                      className="text-5xl lg:text-6xl font-bold transition-colors duration-300"
                      style={{ color: 'rgba(0, 240, 255, 0.2)' }}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Glowing dot indicator */}
                  <div 
                    className="absolute top-6 right-6 w-2 h-2 rounded-full transition-all duration-300 opacity-30 group-hover:opacity-100"
                    style={{ background: '#00f0ff', boxShadow: '0 0 10px #00f0ff' }}
                  />

                  {/* Content */}
                  <h3 
                    className="text-xl font-semibold mb-2 transition-colors duration-300 group-hover:text-[#00f0ff]"
                    style={{ color: '#f5f5f5' }}
                  >
                    {step.title}
                  </h3>
                  <p className="leading-relaxed" style={{ color: '#a0a0b0' }}>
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
