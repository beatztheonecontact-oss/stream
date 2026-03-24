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
    <section id="pricing" className="relative bg-surface py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-neon-lime/5 rounded-full blur-[100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-sm font-medium text-neon-cyan tracking-wide uppercase px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5">
            Pricing
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Simple, <span className="text-neon-cyan neon-text-cyan">transparent</span> pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One yearly subscription. Everything included. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-background/50 backdrop-blur-sm border rounded-xl p-8 transition-all duration-500 group overflow-hidden ${
                tier.popular 
                  ? "border-neon-cyan neon-glow-cyan" 
                  : "border-border hover:border-neon-cyan/30"
              }`}
            >
              {/* Animated background on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-lime/5" />
              </div>
              
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-neon-cyan blur-md opacity-50" />
                    <span className="relative bg-neon-cyan text-primary-foreground text-xs font-semibold px-4 py-1.5 rounded-b-lg">
                      Most Popular
                    </span>
                  </div>
                </div>
              )}

              {/* Tier Header */}
              <div className="relative text-center pb-6 border-b border-border">
                <h3 className="text-xl font-semibold text-foreground">{tier.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tier.tagline}</p>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className={`text-5xl font-bold ${tier.popular ? 'text-neon-cyan neon-text-cyan' : 'text-foreground'}`}>
                    {tier.price}
                  </span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="relative mt-6 space-y-4">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3 group/item">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 ${
                      tier.popular 
                        ? 'bg-neon-cyan/20 group-hover/item:bg-neon-cyan/30 group-hover/item:shadow-[0_0_10px_var(--neon-cyan-glow)]' 
                        : 'bg-neon-cyan/10 group-hover/item:bg-neon-cyan/20'
                    }`}>
                      <Check className="h-3 w-3 text-neon-cyan" />
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="relative mt-8">
                <Button 
                  className={`w-full rounded-full font-medium transition-all duration-300 ${
                    tier.popular 
                      ? "bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90 hover:shadow-[0_0_30px_var(--neon-cyan-glow)]" 
                      : "bg-surface-elevated text-foreground hover:bg-neon-cyan/10 hover:text-neon-cyan border border-border hover:border-neon-cyan/50"
                  }`}
                >
                  {tier.cta}
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
                <p className="mt-4 text-xs text-center text-muted-foreground">
                  {tier.ideal}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 text-center text-sm text-muted-foreground max-w-2xl mx-auto p-4 rounded-lg border border-border bg-surface-elevated/30">
          <p>
            All plans include a 30-day satisfaction guarantee. Cancel anytime before renewal. 
            Your subscription automatically renews yearly at the same rate.
          </p>
        </div>
      </div>
    </section>
  )
}
