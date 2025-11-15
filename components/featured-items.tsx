'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

const items = [
  {
    id: 1,
    name: 'Avocado Toast',
    description: 'Artisanal sourdough with creamy avocado, poached egg, and microgreens',
    price: '$14',
    image: '/avocado-toast-on-artisanal-bread-brunch.jpg',
    rating: 4.9,
  },
  {
    id: 2,
    name: 'Berry Parfait Bowl',
    description: 'Greek yogurt, granola, fresh seasonal berries, and honey drizzle',
    price: '$12',
    image: '/colorful-berry-parfait-yogurt-bowl.jpg',
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Specialty Latte',
    description: 'Ethically sourced espresso with steamed oat milk and latte art',
    price: '$6',
    image: '/beautiful-latte-art-coffee-cup.jpg',
    rating: 4.9,
  },
]

export function FeaturedItems() {
  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="text-center mb-20 relative z-10 animate-fade-in-up">
        <div className="inline-block mb-4">
          <span className="text-primary/60 text-sm font-semibold tracking-widest uppercase">Featured</span>
        </div>
        <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
          <span className="gradient-text">Customer Favorites</span>
        </h2>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
          Crafted with love and the finest ingredients
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 lg:gap-10 relative z-10">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-card border border-border/50 hover:border-primary/30 hover:-translate-y-2"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Image with overlay effect */}
            <div className="relative h-72 overflow-hidden bg-muted">
              <div
                className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                style={{
                  backgroundImage: `url('${item.image}')`,
                }}
              />
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Rating badge */}
              <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                <Star size={14} className="fill-primary text-primary" />
                <span className="text-sm font-bold text-foreground">{item.rating}</span>
              </div>

              {/* Shimmer effect on hover */}
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100" />
            </div>

            {/* Content */}
            <div className="p-8 bg-card">
              <div className="mb-3">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <p className="font-serif text-2xl font-bold gradient-text">{item.price}</p>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <span className="text-primary text-lg">→</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
