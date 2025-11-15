'use client'

import Link from 'next/link'
import { ChevronDown, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Background Image with Parallax Effect */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(/cozy-caf--interior-aesthetic.jpg)',
          backgroundPosition: 'center',
        }}
      >
        {/* Multi-layer gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-3xl animate-fade-in-up">
        {/* Decorative sparkle */}
        <div className="flex justify-center mb-6">
          <Sparkles className="w-8 h-8 text-primary/60 animate-pulse" />
        </div>

        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-balance leading-tight">
          <span className="bg-gradient-to-r from-white via-primary/90 to-white bg-clip-text text-transparent drop-shadow-2xl">
            Mi Cafecito
          </span>
        </h1>
        
        <p className="text-2xl md:text-3xl lg:text-4xl mb-6 font-light tracking-wide">
          <span className="bg-gradient-to-r from-white to-primary/80 bg-clip-text text-transparent">
            Where Every Sip Feels Like Home
          </span>
        </p>
        
        <p className="text-lg md:text-xl lg:text-2xl mb-12 font-light opacity-95 text-balance max-w-2xl mx-auto leading-relaxed">
          Cozy brunch café and bistro with warm vibes, specialty coffee, and Instagrammable moments
        </p>

        {/* CTA Buttons with enhanced styling */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
          <Link
            href="/menu"
            className="group relative bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Menu
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
          
          <Link
            href="/reservation"
            className="group relative bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-full font-semibold text-lg backdrop-blur-md transition-all duration-300 border-2 border-white/30 hover:border-white/50 hover:shadow-2xl hover:shadow-white/20 hover:scale-105"
          >
            Reserve a Table
          </Link>
        </div>

        {/* Scroll Indicator with enhanced animation */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <ChevronDown size={32} className="text-white/80 drop-shadow-lg" />
            <div className="w-px h-8 bg-gradient-to-b from-white/60 to-transparent" />
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </div>
  )
}
