"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "How long does it take to get my website?",
    answer: "Your website will be ready within 48 hours after you complete the intake form. Complex projects with many custom features may take up to 72 hours.",
  },
  {
    question: "What do I need to provide?",
    answer: "Just fill out our 10-question intake form. We'll ask about your business, services, contact information, and any preferences you have. You can also share your logo, photos, and any content you'd like to include.",
  },
  {
    question: "Is hosting included in the price?",
    answer: "Yes! Your yearly subscription includes premium hosting, SSL certificate, domain connection, and ongoing technical maintenance. There are no hidden fees.",
  },
  {
    question: "Can I update my website after it's live?",
    answer: "Absolutely. Pro and Premium plans include revision rounds. For additional updates, you can request changes anytime and we'll handle them for you, usually within 24 hours.",
  },
  {
    question: "What if I'm not happy with the result?",
    answer: "We offer a 30-day satisfaction guarantee. If you're not completely happy with your website, we'll revise it until you are, or refund your payment in full.",
  },
  {
    question: "Do you build websites in languages other than English?",
    answer: "Yes! We build websites in any language. Our technology can generate content in multiple languages, and our team includes native speakers of French, Arabic, Spanish, and more.",
  },
  {
    question: "What happens when my subscription renews?",
    answer: "Your subscription automatically renews at the same rate. You'll receive a reminder email 14 days before renewal. Your website stays live as long as your subscription is active.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes, you can cancel anytime before your renewal date. Your website will remain live until the end of your current subscription period.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: 'rgb(3, 0, 20)' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" 
        style={{ background: 'rgba(0, 240, 255, 0.05)', filter: 'blur(150px)' }} 
      />
      
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span 
            className="inline-block text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full"
            style={{ 
              color: '#00f0ff',
              border: '1px solid rgba(0, 240, 255, 0.3)',
              background: 'rgba(0, 240, 255, 0.05)'
            }}
          >
            FAQ
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: '#f5f5f5' }}>
            Frequently asked <span className="neon-text-cyan">questions</span>
          </h2>
        </div>

        {/* FAQ Items */}
        <div 
          className="rounded-xl overflow-hidden"
          style={{ border: '1px solid rgba(26, 26, 62, 0.8)' }}
        >
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="transition-all duration-300"
              style={{ 
                background: openIndex === index ? 'rgba(15, 15, 48, 0.9)' : 'rgba(7, 7, 32, 0.8)',
                borderBottom: index < faqs.length - 1 ? '1px solid rgba(26, 26, 62, 0.8)' : 'none'
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-start justify-between w-full text-left gap-4 p-6"
              >
                <span 
                  className="text-lg font-medium transition-colors duration-300"
                  style={{ color: openIndex === index ? '#00f0ff' : '#f5f5f5' }}
                >
                  {faq.question}
                </span>
                <span className="flex-shrink-0 mt-1">
                  {openIndex === index ? (
                    <div 
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(0, 240, 255, 0.2)', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                    >
                      <Minus className="h-4 w-4" style={{ color: '#00f0ff' }} />
                    </div>
                  ) : (
                    <div 
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-colors"
                      style={{ background: 'rgba(15, 15, 48, 0.8)', border: '1px solid rgba(26, 26, 62, 0.8)' }}
                    >
                      <Plus className="h-4 w-4" style={{ color: '#a0a0b0' }} />
                    </div>
                  )}
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                <p className="px-6 pb-6 leading-relaxed pr-12" style={{ color: '#a0a0b0' }}>
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p style={{ color: '#a0a0b0' }}>
            Still have questions?{" "}
            <a 
              href="#" 
              className="font-medium transition-all hover:underline"
              style={{ color: '#00f0ff' }}
            >
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
