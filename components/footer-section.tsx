"use client"

import Image from "next/image"
import Link from "next/link"
import { Twitter, Linkedin, Instagram } from "lucide-react"

const footerLinks = {
  navigation: [
    { label: "Home", href: "#" },
    { label: "How it Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Portfolio", href: "#" },
    { label: "For Agencies", href: "#agencies" },
    { label: "Contact", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
}

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
]

export function FooterSection() {
  return (
    <footer 
      className="relative overflow-hidden"
      style={{ background: 'rgb(3, 0, 20)', borderTop: '1px solid rgba(0, 240, 255, 0.1)' }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-20" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full neon-orb" style={{ background: 'rgba(0, 240, 255, 0.05)' }} />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block group">
              <Image
                src="/images/logo.png"
                alt="Streamologia"
                width={180}
                height={48}
                className="transition-all duration-300 group-hover:drop-shadow-[0_0_20px_rgba(0,240,255,0.5)]"
                style={{ width: 'auto', height: 'auto', maxHeight: '48px' }}
              />
            </Link>
            <p className="mt-4 text-sm max-w-xs leading-relaxed" style={{ color: '#a0a0b0' }}>
              Professional websites for small businesses, delivered in 48 hours.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{ 
                    background: 'rgba(15, 15, 48, 0.8)',
                    border: '1px solid rgba(26, 26, 62, 0.8)',
                    color: '#a0a0b0'
                  }}
                  aria-label={social.label}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#00f0ff'
                    e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.5)'
                    e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#a0a0b0'
                    e.currentTarget.style.borderColor = 'rgba(26, 26, 62, 0.8)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: '#f5f5f5' }}>Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-sm transition-all duration-300 relative group"
                    style={{ color: '#a0a0b0' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#00f0ff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b0'}
                  >
                    {link.label}
                    <span 
                      className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                      style={{ background: '#00f0ff' }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: '#f5f5f5' }}>Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-sm transition-all duration-300 relative group"
                    style={{ color: '#a0a0b0' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#00f0ff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b0'}
                  >
                    {link.label}
                    <span 
                      className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                      style={{ background: '#00f0ff' }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(26, 26, 62, 0.8)' }}
        >
          <p className="text-sm" style={{ color: '#a0a0b0' }}>
            {new Date().getFullYear()} Streamologia. All rights reserved.
          </p>
          <p className="text-sm" style={{ color: '#a0a0b0' }}>
            Your website, your success. <span style={{ color: '#00f0ff' }}>We just make it happen.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
