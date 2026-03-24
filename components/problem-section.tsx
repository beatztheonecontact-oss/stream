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
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: 'rgb(3, 0, 20)' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div 
        className="absolute top-1/2 left-0 w-64 h-64 rounded-full neon-orb" 
        style={{ background: 'rgba(255, 51, 102, 0.1)' }} 
      />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span 
            className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full"
            style={{ 
              color: '#ff3366',
              border: '1px solid rgba(255, 51, 102, 0.3)',
              background: 'rgba(255, 51, 102, 0.05)'
            }}
          >
            The Problem
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance" style={{ color: '#f5f5f5' }}>
            Getting online shouldn&apos;t be{" "}
            <span style={{ color: '#ff3366', textShadow: '0 0 20px rgba(255, 51, 102, 0.5)' }}>this hard</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed" style={{ color: '#a0a0b0' }}>
            Small businesses face impossible choices when it comes to building a website.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div 
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px rounded-xl overflow-hidden"
          style={{ border: '1px solid rgba(26, 26, 62, 0.8)' }}
        >
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="relative p-8 lg:p-10 group transition-all duration-500"
              style={{ background: 'rgba(7, 7, 32, 0.8)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(15, 15, 48, 0.9)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(7, 7, 32, 0.8)'
              }}
            >
              {/* Icon */}
              <div 
                className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300"
                style={{ 
                  background: 'rgba(255, 51, 102, 0.1)',
                  border: '1px solid rgba(255, 51, 102, 0.2)'
                }}
              >
                <point.icon className="h-6 w-6" style={{ color: '#ff3366' }} />
              </div>

              {/* Content */}
              <h3 
                className="relative text-xl font-semibold mb-3 transition-colors duration-300 group-hover:text-[#ff3366]"
                style={{ color: '#f5f5f5' }}
              >
                {point.title}
              </h3>
              <p className="relative leading-relaxed" style={{ color: '#a0a0b0' }}>
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
