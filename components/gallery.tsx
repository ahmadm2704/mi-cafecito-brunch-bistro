'use client'

import { Heart } from 'lucide-react'

export function Gallery() {
  const images = [
    '/cozy-caf--interior-aesthetic.jpg',
    '/latte-art-coffee-cup-top-view.jpg',
    '/colorful-brunch-plate-food-styling.jpg',
    '/pastry-croissant-baked-goods.jpg',
    '/caf--table-setting-aesthetic.jpg',
    '/smoothie-bowl-breakfast.jpg',
  ]

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="text-center mb-20 relative z-10 animate-fade-in-up">
        <div className="inline-block mb-4">
          <span className="text-primary/60 text-sm font-semibold tracking-widest uppercase">Gallery</span>
        </div>
        <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
          <span className="gradient-text">Instagram Moments</span>
        </h2>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
          Capture the beauty of every moment
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 relative z-10">
        {images.map((image, idx) => (
          <div
            key={idx}
            className="group relative h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer hover:-translate-y-2"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div
              className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
              style={{
                backgroundImage: `url('${image}')`,
              }}
            />
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Instagram-like heart icon on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-500">
                <Heart className="w-6 h-6 text-primary fill-primary" />
              </div>
            </div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </section>
  )
}
