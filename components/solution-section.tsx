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
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: '#070720' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full neon-orb" style={{ background: 'rgba(0, 240, 255, 0.08)' }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full neon-orb" style={{ background: 'rgba(214, 249, 1, 0.06)', animationDelay: '3s' }} />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span 
            className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full"
            style={{ 
              color: '#00f0ff',
              border: '1px solid rgba(0, 240, 255, 0.3)',
              background: 'rgba(0, 240, 255, 0.05)'
            }}
          >
            The Solution
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance" style={{ color: '#f5f5f5' }}>
            We build your website.{" "}
            <span className="neon-text-cyan">You focus on your business.</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed" style={{ color: '#a0a0b0' }}>
            Streamologia handles everything so you can get back to what you do best.
          </p>
        </div>

        {/* Benefits */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative backdrop-blur-sm rounded-xl p-8 lg:p-10 transition-all duration-500 neon-card overflow-hidden"
              style={{ 
                background: 'rgba(3, 0, 20, 0.5)',
                border: '1px solid rgba(26, 26, 62, 0.8)'
              }}
            >
              {/* Icon */}
              <div 
                className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300"
                style={{ 
                  background: benefit.color === 'cyan' ? 'rgba(0, 240, 255, 0.1)' : 'rgba(214, 249, 1, 0.1)',
                  border: `1px solid ${benefit.color === 'cyan' ? 'rgba(0, 240, 255, 0.2)' : 'rgba(214, 249, 1, 0.2)'}`
                }}
              >
                <benefit.icon 
                  className="h-7 w-7" 
                  style={{ color: benefit.color === 'cyan' ? '#00f0ff' : '#d6f901' }} 
                />
              </div>

              {/* Content */}
              <h3 
                className="relative text-xl font-semibold mb-3 transition-colors duration-300 group-hover:text-[#00f0ff]"
                style={{ color: '#f5f5f5' }}
              >
                {benefit.title}
              </h3>
              <p className="relative leading-relaxed" style={{ color: '#a0a0b0' }}>
                {benefit.description}
              </p>
              
              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"
                style={{ background: benefit.color === 'cyan' ? '#00f0ff' : '#d6f901' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
