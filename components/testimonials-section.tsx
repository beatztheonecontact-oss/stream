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
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden bg-background">
      {/* Subtle Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-muted/20 blur-3xl animate-float" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-muted/15 blur-3xl animate-float delay-300" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full border border-border text-foreground bg-secondary">
            Testimonials
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
            Loved by business owners{" "}
            <span className="text-muted-foreground">worldwide</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px rounded-xl overflow-hidden border border-border">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 lg:p-10 flex flex-col bg-card group transition-all duration-300 hover:bg-secondary/50"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="h-4 w-4 fill-foreground text-foreground" 
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="flex-1">
                <p className="leading-relaxed text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-secondary border border-border">
                    <span className="text-sm font-medium text-foreground">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-foreground">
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
