'use client'

import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Sarah M.',
    rating: 5,
    text: 'Best brunch spot in the city! The ambiance is perfect and the food is incredible. Will definitely be coming back!',
  },
  {
    name: 'James L.',
    rating: 5,
    text: 'Love this place. Great coffee, amazing pastries, and the staff is so friendly. Highly recommended!',
  },
  {
    name: 'Emma R.',
    rating: 5,
    text: 'The avocado toast is to die for. Every detail is thought out perfectly. This is my new favorite café!',
  },
]

export function Reviews() {
  return (
    <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-block mb-4">
            <span className="text-primary/60 text-sm font-semibold tracking-widest uppercase">Testimonials</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">What Our Guests Say</span>
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
            Real experiences from our wonderful community
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {reviews.map((review, idx) => (
            <div 
              key={idx} 
              className="group relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-border/50 hover:border-primary/30 overflow-hidden"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Decorative quote icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote className="w-16 h-16 text-primary" />
              </div>

              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-primary text-primary drop-shadow-sm"
                    />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic text-lg leading-relaxed relative">
                  <span className="absolute -top-2 -left-2 text-primary/20 text-4xl font-serif">"</span>
                  <span className="relative z-10">{review.text}</span>
                </p>
                <div className="pt-4 border-t border-border/50">
                  <p className="font-semibold text-foreground text-lg">— {review.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
