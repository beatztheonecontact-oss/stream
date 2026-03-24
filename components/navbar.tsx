"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowUpRight } from "lucide-react"

const navLinks = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "For Agencies", href: "#agencies" },
  { label: "FAQ", href: "#faq" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-neon-cyan/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/images/logo.png"
              alt="Streamologia"
              width={180}
              height={48}
              className="transition-all duration-300 group-hover:drop-shadow-[0_0_15px_var(--neon-cyan-glow)]"
              style={{ width: 'auto', height: '40px' }}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-neon-cyan transition-all duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-neon-cyan group-hover:w-full transition-all duration-300 shadow-[0_0_10px_var(--neon-cyan)]" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/5 transition-all"
            >
              Contact
            </Button>
            <Button 
              size="sm" 
              className="bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90 rounded-full px-4 font-medium transition-all duration-300 hover:shadow-[0_0_20px_var(--neon-cyan-glow)]"
            >
              Get Your Website
              <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-foreground hover:text-neon-cyan transition-colors"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-16 left-0 right-0 glass border-b border-neon-cyan/10">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-foreground hover:text-neon-cyan transition-colors animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3 border-t border-border">
                <Button variant="ghost" className="justify-start hover:text-neon-cyan">
                  Contact
                </Button>
                <Button className="bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90">
                  Get Your Website
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
