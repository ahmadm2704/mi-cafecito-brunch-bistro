'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="h-96 bg-cover bg-center relative mb-16 rounded-2xl overflow-hidden shadow-2xl" style={{
          backgroundImage: 'url(/cozy-caf--interior-aesthetic.jpg)',
          backgroundPosition: 'center',
        }}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white text-shadow-lg z-10">
              Our Story
            </h1>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Story Section */}
          <section className="mb-20 animate-fade-in-up">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-foreground mb-6 leading-relaxed">
                  Mi Cafecito was born from a simple dream: to create a space where everyone feels at home. Founded in 2019, our bistro started as a passion project to serve the most delicious, ethically sourced brunch and coffee in the heart of the community.
                </p>
                <p className="text-lg text-foreground mb-6 leading-relaxed">
                  Every cup of coffee, every pastry, and every plate is crafted with intention and love. We believe in the power of a warm welcome, authentic connections, and exceptional food.
                </p>
              </div>
              <div className="h-96 rounded-xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500">
                <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{
                  backgroundImage: 'url(/beautiful-latte-art-coffee-cup.jpg)',
                }} />
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="mb-20 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-12 border border-primary/10 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center relative z-10">
              <span className="gradient-text">Our Values</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {[
                { title: 'Quality', description: 'We source only the finest, ethically produced ingredients. From our specialty coffee beans to our organic pastries, quality is non-negotiable.' },
                { title: 'Community', description: "We're more than a café—we're a gathering place. We celebrate local artists, host community events, and build meaningful connections." },
                { title: 'Sustainability', description: "We're committed to environmental responsibility through sustainable practices and supporting local, organic producers." },
              ].map((value, idx) => (
                <div 
                  key={idx}
                  className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
                >
                  <h3 className="font-serif text-2xl font-bold gradient-text mb-4">
                    {value.title}
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Team Section */}
          <section className="mb-20">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center">
              <span className="gradient-text">Meet Our Team</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Ana', role: 'Head Barista & Owner', description: 'Ana is passionate about specialty coffee and creating welcoming spaces.' },
                { name: 'Carlos', role: 'Chef & Kitchen Manager', description: 'Carlos brings culinary expertise and creativity to every dish.' },
                { name: 'Sofia', role: 'Hospitality Manager', description: 'Sofia ensures every guest feels valued and cared for.' },
              ].map((member, idx) => (
                <div 
                  key={idx} 
                  className="text-center group"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="h-64 mb-6 rounded-xl overflow-hidden shadow-lg bg-muted group-hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                    <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{
                      backgroundImage: `url(/placeholder-user.jpg)`,
                    }} />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
