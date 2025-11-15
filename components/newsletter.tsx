'use client'

import { useState } from 'react'
import { Mail, CheckCircle, Sparkles } from 'lucide-react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-24 px-4 md:px-8 relative overflow-hidden">
      {/* Beautiful gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10 animate-fade-in-up">
        <div className="inline-block mb-4">
          <Sparkles className="w-6 h-6 text-primary-foreground/80 mx-auto" />
        </div>
        <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-primary-foreground">
          Stay Updated
        </h2>
        <p className="text-lg md:text-xl mb-12 opacity-95 text-primary-foreground leading-relaxed">
          Get exclusive specials, new menu items, and café updates delivered to your inbox
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative group">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-foreground/60 group-focus-within:text-primary-foreground transition-colors z-10" size={20} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-14 pr-5 py-4 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/30 placeholder-primary-foreground/60 text-primary-foreground focus:outline-none focus:border-white/60 focus:bg-white/30 transition-all duration-300 shadow-lg"
            />
          </div>
          <button
            type="submit"
            className="group relative bg-white hover:bg-white/90 text-primary px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-white/30 hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10">Subscribe</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white via-primary/10 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </form>

        {submitted && (
          <div className="mt-6 flex items-center justify-center gap-2 text-primary-foreground animate-fade-in-up bg-white/20 backdrop-blur-md px-6 py-3 rounded-full inline-flex">
            <CheckCircle size={20} className="text-green-300" />
            <span className="font-medium">Thanks for subscribing!</span>
          </div>
        )}
      </div>
    </section>
  )
}
