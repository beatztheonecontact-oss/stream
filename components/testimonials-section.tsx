"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "I was skeptical about getting a website in 48 hours, but Streamologia delivered exactly what they promised. My restaurant bookings have doubled since we went live.",
    author: "Youssef Bennani",
    role: "Restaurant Owner",
    location: "Marrakech, Morocco",
  },
  {
    quote: "As a salon owner, I needed something beautiful and professional without spending a fortune. Streamologia gave me exactly that. My clients constantly compliment the website.",
    author: "Marie Dubois",
    role: "Salon Owner",
    location: "Lyon, France",
  },
  {
    quote: "We tried building our clinic website ourselves for months. Streamologia did it in two days and it looks ten times better than anything we could have made.",
    author: "Dr. Fatima Al-Hassan",
    role: "Clinic Director",
    location: "Dubai, UAE",
  },
  {
    quote: "The white-label program is a game changer for our agency. We now offer website services to all our clients without any of the development headaches.",
    author: "Michael Chen",
    role: "Agency Founder",
    location: "Toronto, Canada",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: 'rgb(3, 0, 20)' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full neon-orb" style={{ background: 'rgba(0, 240, 255, 0.08)' }} />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full neon-orb" style={{ background: 'rgba(214, 249, 1, 0.06)', animationDelay: '2s' }} />
      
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
            Testimonials
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance" style={{ color: '#f5f5f5' }}>
            Loved by business owners{" "}
            <span className="neon-text-cyan">worldwide</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div 
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px rounded-xl overflow-hidden"
          style={{ border: '1px solid rgba(26, 26, 62, 0.8)' }}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 lg:p-10 flex flex-col group transition-all duration-500"
              style={{ background: 'rgba(7, 7, 32, 0.8)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(15, 15, 48, 0.9)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(7, 7, 32, 0.8)'
              }}
            >
              {/* Stars */}
              <div className="relative flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="h-4 w-4 transition-all duration-300 group-hover:drop-shadow-[0_0_5px_#d6f901]" 
                    style={{ fill: '#d6f901', color: '#d6f901' }}
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="relative flex-1">
                <p className="leading-relaxed" style={{ color: '#f5f5f5' }}>
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="relative mt-8 pt-6" style={{ borderTop: '1px solid rgba(26, 26, 62, 0.8)' }}>
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(214, 249, 1, 0.2))',
                      border: '1px solid rgba(0, 240, 255, 0.3)'
                    }}
                  >
                    <span className="text-sm font-medium" style={{ color: '#00f0ff' }}>
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium transition-colors duration-300 group-hover:text-[#00f0ff]" style={{ color: '#f5f5f5' }}>
                      {testimonial.author}
                    </div>
                    <div className="text-sm" style={{ color: '#a0a0b0' }}>
                      {testimonial.role} - {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
