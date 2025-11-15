'use client'

import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { FeaturedItems } from '@/components/featured-items'
import { DailySpecials } from '@/components/daily-specials'
import { Gallery } from '@/components/gallery'
import { Reviews } from '@/components/reviews'
import { Newsletter } from '@/components/newsletter'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <FeaturedItems />
      <DailySpecials />
      <Gallery />
      <Reviews />
      <Newsletter />
      <Footer />
    </>
  )
}
