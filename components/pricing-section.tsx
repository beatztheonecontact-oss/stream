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
    <section id="pricing" className="relative bg-secondary/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">
            Pricing
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One yearly subscription. Everything included. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-background border rounded-lg p-8 ${
                tier.popular ? "border-primary ring-1 ring-primary" : "border-border"
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier Header */}
              <div className="text-center pb-6 border-b border-border">
                <h3 className="text-xl font-semibold text-foreground">{tier.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tier.tagline}</p>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="mt-6 space-y-4">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8">
                <Button 
                  className={`w-full rounded-full ${
                    tier.popular 
                      ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                      : "bg-secondary text-foreground hover:bg-secondary/80"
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
        <div className="mt-12 text-center text-sm text-muted-foreground max-w-2xl mx-auto">
          <p>
            All plans include a 30-day satisfaction guarantee. Cancel anytime before renewal. 
            Your subscription automatically renews yearly at the same rate.
          </p>
        </div>
      </div>
    </section>
  )
}
