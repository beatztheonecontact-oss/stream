"use client"

import { Button } from "@/components/ui/button"
import { Check, ArrowUpRight } from "lucide-react"

const pricingTiers = [
  {
    name: "Starter",
    price: "$200",
    period: "/year",
    tagline: "Perfect for getting online fast.",
    features: [
      "Professional one-page website",
      "Mobile-responsive design",
      "Hosting included",
      "SSL security certificate",
      "Contact form integration",
    ],
    cta: "Get Started",
    popular: false,
    ideal: "Ideal for freelancers and micro-businesses.",
  },
  {
    name: "Pro",
    price: "$400",
    period: "/year",
    tagline: "Everything you need to grow.",
    features: [
      "Multi-page website (up to 5 pages)",
      "Custom design elements",
      "SEO optimization",
      "Google Analytics setup",
      "Social media integration",
      "Priority support",
      "1 revision round included",
    ],
    cta: "Get Pro",
    popular: true,
    ideal: "Perfect for restaurants and local businesses.",
  },
  {
    name: "Premium",
    price: "$800",
    period: "/year",
    tagline: "Maximum impact for serious businesses.",
    features: [
      "Unlimited pages",
      "Advanced custom design",
      "Online booking integration",
      "Menu or product catalog",
      "Blog functionality",
      "Monthly performance reports",
      "Dedicated account manager",
      "Unlimited revisions",
      "Priority 24h support",
    ],
    cta: "Get Premium",
    popular: false,
    ideal: "Built for growing businesses and multi-location brands.",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: '#070720' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full neon-orb" style={{ background: 'rgba(0, 240, 255, 0.08)' }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full neon-orb" style={{ background: 'rgba(214, 249, 1, 0.06)', animationDelay: '2s' }} />
      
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
            Pricing
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance" style={{ color: '#f5f5f5' }}>
            Simple, <span className="neon-text-cyan">transparent</span> pricing
          </h2>
          <p className="mt-4 text-lg" style={{ color: '#a0a0b0' }}>
            One yearly subscription. Everything included. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative backdrop-blur-sm rounded-xl p-8 transition-all duration-500 group overflow-hidden ${
                tier.popular ? 'neon-glow-cyan' : ''
              }`}
              style={{ 
                background: 'rgba(3, 0, 20, 0.5)',
                border: tier.popular ? '1px solid #00f0ff' : '1px solid rgba(26, 26, 62, 0.8)'
              }}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2">
                  <div className="relative">
                    <div 
                      className="absolute inset-0 blur-md opacity-50"
                      style={{ background: '#00f0ff' }}
                    />
                    <span 
                      className="relative text-xs font-semibold px-4 py-1.5 rounded-b-lg"
                      style={{ background: '#00f0ff', color: '#030014' }}
                    >
                      Most Popular
                    </span>
                  </div>
                </div>
              )}

              {/* Tier Header */}
              <div className="relative text-center pb-6" style={{ borderBottom: '1px solid rgba(26, 26, 62, 0.8)' }}>
                <h3 className="text-xl font-semibold" style={{ color: '#f5f5f5' }}>{tier.name}</h3>
                <p className="mt-1 text-sm" style={{ color: '#a0a0b0' }}>{tier.tagline}</p>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span 
                    className={`text-5xl font-bold ${tier.popular ? 'neon-text-cyan' : ''}`}
                    style={{ color: tier.popular ? '#00f0ff' : '#f5f5f5' }}
                  >
                    {tier.price}
                  </span>
                  <span style={{ color: '#a0a0b0' }}>{tier.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="relative mt-6 space-y-4">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3 group/item">
                    <div 
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300"
                      style={{ background: tier.popular ? 'rgba(0, 240, 255, 0.2)' : 'rgba(0, 240, 255, 0.1)' }}
                    >
                      <Check className="h-3 w-3" style={{ color: '#00f0ff' }} />
                    </div>
                    <span className="text-sm" style={{ color: '#f5f5f5' }}>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="relative mt-8">
                <Button 
                  className={`w-full rounded-full font-medium transition-all duration-300 ${tier.popular ? 'neon-btn' : ''}`}
                  style={tier.popular ? {} : { 
                    background: 'rgba(15, 15, 48, 0.8)', 
                    color: '#f5f5f5',
                    border: '1px solid rgba(26, 26, 62, 0.8)'
                  }}
                >
                  {tier.cta}
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
                <p className="mt-4 text-xs text-center" style={{ color: '#a0a0b0' }}>
                  {tier.ideal}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div 
          className="mt-12 text-center text-sm max-w-2xl mx-auto p-4 rounded-lg"
          style={{ 
            color: '#a0a0b0',
            border: '1px solid rgba(26, 26, 62, 0.8)',
            background: 'rgba(15, 15, 48, 0.3)'
          }}
        >
          <p>
            All plans include a 30-day satisfaction guarantee. Cancel anytime before renewal. 
            Your subscription automatically renews yearly at the same rate.
          </p>
        </div>
      </div>
    </section>
  )
}
