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
    <header 
      className="fixed top-0 left-0 right-0 z-50 glass"
      style={{ borderBottom: '1px solid rgba(0, 240, 255, 0.1)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/images/logo.png"
              alt="Streamologia"
              width={180}
              height={48}
              className="transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]"
              style={{ width: 'auto', height: 'auto', maxHeight: '40px' }}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm transition-all duration-300 relative group"
                style={{ color: '#a0a0b0' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#00f0ff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b0'}
              >
                {link.label}
                <span 
                  className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ background: '#00f0ff', boxShadow: '0 0 10px #00f0ff' }}
                />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="transition-all hover:bg-transparent"
              style={{ color: '#a0a0b0' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#00f0ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b0'}
            >
              Contact
            </Button>
            <Button 
              size="sm" 
              className="neon-btn rounded-full px-4 font-medium"
            >
              Get Your Website
              <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 transition-colors"
            style={{ color: '#f5f5f5' }}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div 
            className="lg:hidden absolute top-16 left-0 right-0 glass"
            style={{ borderBottom: '1px solid rgba(0, 240, 255, 0.1)' }}
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block transition-colors animate-fade-in-up"
                  style={{ color: '#f5f5f5', animationDelay: `${index * 0.05}s` }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3" style={{ borderTop: '1px solid rgba(26, 26, 62, 0.8)' }}>
                <Button variant="ghost" className="justify-start" style={{ color: '#a0a0b0' }}>
                  Contact
                </Button>
                <Button className="neon-btn">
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
