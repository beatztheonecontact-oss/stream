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
    <section id="testimonials" className="relative bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Loved by business owners worldwide
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-background p-8 lg:p-10 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="flex-1">
                <p className="text-foreground leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-center gap-4">
                  {/* Avatar Placeholder */}
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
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
