'use client'

import Link from 'next/link'
import { MapPin, Phone, Clock, Instagram, Facebook, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-secondary via-secondary/95 to-secondary text-secondary-foreground py-20 px-4 md:px-8 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-3xl font-bold mb-4 bg-gradient-to-r from-secondary-foreground to-primary/80 bg-clip-text text-transparent">
              Mi Cafecito
            </h3>
            <p className="opacity-80 text-sm leading-relaxed">
              Where every sip feels like home. A cozy brunch café and bistro dedicated to warmth, quality, and community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-accent transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Clock size={18} />
              Hours
            </h4>
            <ul className="space-y-1 text-sm opacity-80">
              <li>Mon - Fri: 7am - 6pm</li>
              <li>Sat - Sun: 8am - 7pm</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Phone size={18} />
              Contact
            </h4>
            <p className="text-sm opacity-80 mb-2">(555) 123-4567</p>
            <p className="text-sm opacity-80">hello@micafecito.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-secondary-foreground/20 pt-8 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm opacity-80">
            © 2025 Mi Cafecito Brunch & Bistro. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a 
              href="#" 
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 hover:bg-secondary-foreground/20 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:text-accent"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 hover:bg-secondary-foreground/20 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:text-accent"
            >
              <Facebook size={20} />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 hover:bg-secondary-foreground/20 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:text-accent"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
