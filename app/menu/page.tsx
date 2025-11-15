'use client'

import { useState } from 'react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Filter } from 'lucide-react'

const menuItems = {
  brunch: [
    {
      name: 'Avocado Toast',
      description: 'Artisanal sourdough with creamy avocado, poached egg, microgreens, and everything bagel seasoning',
      price: '$14',
    },
    {
      name: 'Eggs Benedict',
      description: 'English muffin, Canadian bacon, poached eggs, and hollandaise sauce',
      price: '$15',
    },
    {
      name: 'Pancake Stack',
      description: 'Fluffy buttermilk pancakes with seasonal berries, whipped cream, and maple syrup',
      price: '$13',
    },
    {
      name: 'Shakshuka',
      description: 'Poached eggs in spiced tomato and pepper sauce, served with warm pita bread',
      price: '$14',
    },
  ],
  coffee: [
    {
      name: 'Espresso',
      description: 'Single or double shot of our signature medium roast',
      price: '$3.50 / $4.50',
    },
    {
      name: 'Americano',
      description: 'Espresso shots topped with hot water and a shot of cream',
      price: '$4 / $5',
    },
    {
      name: 'Latte',
      description: 'Espresso with steamed milk and micro foam',
      price: '$5 / $6',
    },
    {
      name: 'Cappuccino',
      description: 'Equal parts espresso, steamed milk, and foam',
      price: '$5 / $6',
    },
  ],
  drinks: [
    {
      name: 'Iced Latte',
      description: 'Cold brew espresso with ice, milk, and whipped cream',
      price: '$6',
    },
    {
      name: 'Smoothie Bowl',
      description: 'Açai, mango, and berry smoothie base with granola and coconut',
      price: '$9',
    },
    {
      name: 'Fresh Orange Juice',
      description: 'Freshly squeezed daily',
      price: '$5',
    },
    {
      name: 'Iced Chai Latte',
      description: 'Spiced chai concentrate with steamed milk and ice',
      price: '$5.50',
    },
  ],
  bakery: [
    {
      name: 'Croissant',
      description: 'Butter croissant, flaky and golden',
      price: '$5',
    },
    {
      name: 'Chocolate Croissant',
      description: 'Croissant filled with dark chocolate',
      price: '$5.50',
    },
    {
      name: 'Blueberry Muffin',
      description: 'Fresh blueberry muffin with streusel topping',
      price: '$4.50',
    },
    {
      name: 'Sourdough Bread',
      description: 'Artisanal sourdough loaf',
      price: '$6',
    },
  ],
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<keyof typeof menuItems>('brunch')

  return (
    <>
      <Navigation />
      <main className="pt-24 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="text-primary/60 text-sm font-semibold tracking-widest uppercase">Menu</span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">Our Menu</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Crafted with love using the finest, freshest ingredients
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {Object.keys(menuItems).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category as keyof typeof menuItems)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 capitalize ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30 scale-105'
                    : 'bg-card border border-border text-foreground hover:bg-primary/10 hover:border-primary/30 hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {menuItems[activeCategory].map((item, idx) => (
              <div 
                key={idx} 
                className="group bg-card border border-border/50 rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Decorative gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="font-serif text-lg font-bold gradient-text ml-4 whitespace-nowrap">
                      {item.price}
                    </p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
