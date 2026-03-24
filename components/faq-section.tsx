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
    <section id="faq" className="relative bg-background py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-[150px]" />
      
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-neon-cyan tracking-wide uppercase px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5">
            FAQ
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Frequently asked <span className="text-neon-cyan neon-text-cyan">questions</span>
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="divide-y divide-border rounded-xl border border-border overflow-hidden">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`transition-all duration-300 ${openIndex === index ? 'bg-surface-elevated' : 'bg-surface hover:bg-surface-elevated/50'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-start justify-between w-full text-left gap-4 p-6"
              >
                <span className={`text-lg font-medium transition-colors duration-300 ${openIndex === index ? 'text-neon-cyan' : 'text-foreground'}`}>
                  {faq.question}
                </span>
                <span className="flex-shrink-0 mt-1">
                  {openIndex === index ? (
                    <div className="w-6 h-6 rounded-full bg-neon-cyan/20 flex items-center justify-center shadow-[0_0_10px_var(--neon-cyan-glow)]">
                      <Minus className="h-4 w-4 text-neon-cyan" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-surface-elevated border border-border flex items-center justify-center hover:border-neon-cyan/30 transition-colors">
                      <Plus className="h-4 w-4 text-muted-foreground" />
                    </div>
                  )}
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                <p className="px-6 pb-6 text-muted-foreground leading-relaxed pr-12">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            Still have questions?{" "}
            <a href="#" className="text-neon-cyan hover:underline font-medium transition-all hover:drop-shadow-[0_0_10px_var(--neon-cyan)]">
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
