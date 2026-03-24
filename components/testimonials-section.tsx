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
    <section id="testimonials" className="relative bg-background py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-neon-cyan/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-neon-lime/5 rounded-full blur-[80px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-sm font-medium text-neon-cyan tracking-wide uppercase px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5">
            Testimonials
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Loved by business owners{" "}
            <span className="text-neon-cyan neon-text-cyan">worldwide</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-1 rounded-xl overflow-hidden border border-border">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-surface p-8 lg:p-10 flex flex-col group transition-all duration-500 hover:bg-surface-elevated"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent" />
              </div>
              
              {/* Stars */}
              <div className="relative flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="h-4 w-4 fill-neon-lime text-neon-lime transition-all duration-300 group-hover:drop-shadow-[0_0_5px_var(--neon-lime)]" 
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="relative flex-1">
                <p className="text-foreground leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="relative mt-8 pt-6 border-t border-border">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-lime/20 border border-neon-cyan/30 flex items-center justify-center group-hover:border-neon-cyan/50 group-hover:shadow-[0_0_15px_var(--neon-cyan-glow)] transition-all duration-300">
                    <span className="text-sm font-medium text-neon-cyan">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-foreground group-hover:text-neon-cyan transition-colors duration-300">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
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
