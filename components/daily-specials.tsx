'use client'

import { Sparkles } from 'lucide-react'

export function DailySpecials() {
  const specials = [
    {
      day: 'Monday',
      special: 'Buy one coffee, get one 50% off',
      time: 'All day',
      icon: '☕',
    },
    {
      day: 'Wednesday',
      special: 'Free pastry with any brunch order',
      time: 'Brunch hours: 9am - 3pm',
      icon: '🥐',
    },
    {
      day: 'Friday',
      special: 'Happy hour: 25% off all drinks',
      time: '5pm - 7pm',
      icon: '🍹',
    },
  ]

  return (
    <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-muted via-background to-muted relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-block mb-4">
            <span className="text-primary/60 text-sm font-semibold tracking-widest uppercase">Specials</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Daily Specials</span>
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
            Don't miss out on our weekly deals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {specials.map((special, index) => (
            <div
              key={special.day}
              className="group relative bg-card rounded-2xl p-8 text-center border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Decorative background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon */}
              <div className="relative z-10 mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 text-4xl">
                  {special.icon}
                </div>
              </div>

              <h3 className="font-serif text-2xl font-bold gradient-text mb-4 relative z-10">
                {special.day}
              </h3>
              <p className="text-foreground font-semibold mb-3 text-lg relative z-10">
                {special.special}
              </p>
              <p className="text-muted-foreground text-sm relative z-10 flex items-center justify-center gap-2">
                <Sparkles size={14} className="text-primary/60" />
                {special.time}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
