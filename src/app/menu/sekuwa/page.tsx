import { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { Utensils, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sekuwa Specials - Kule Sekuwa Corner',
  description: 'Authentic open-fire grilled meats marinated in traditional Nepali spices',
}

const menuItems = [
  {
    name: 'Chicken Sekuwa',
    description: 'Tender chicken pieces marinated in ginger-garlic paste and char-grilled over open fire',
    price: 450,
    image: '🍗',
    tags: ['Best Seller', 'Spicy']
  },
  {
    name: 'Pork Sekuwa',
    description: 'Succulent pork chunks with traditional Nepali spices and herbs',
    price: 500,
    image: '🥩',
    tags: ['Popular']
  },
  {
    name: 'Buff Sekuwa',
    description: 'Traditional water buffalo meat, slow-cooked to perfection over embers',
    price: 550,
    image: '🥓',
    tags: ['Local Favorite']
  },
  {
    name: 'Mixed Sekuwa Platter',
    description: 'Assorted grilled meats - chicken, pork, and buff with accompaniments',
    price: 1200,
    image: '🍖',
    tags: ['For Sharing']
  },
  {
    name: 'Mutton Sekuwa',
    description: 'Premium mutton pieces marinated in aromatic spices',
    price: 650,
    image: '🥩',
    tags: ['Premium']
  },
  {
    name: 'Veg Sekuwa',
    description: 'Seasonal vegetables marinated and grilled to smoky perfection',
    price: 350,
    image: '🥦',
    tags: ['Vegetarian']
  },
]

export default function SekuwaMenuPage() {
  return (
    <>
      <Navbar />

      <section className="pt-32 pb-16 bg-neutral">
        <div className="section-container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary/10 rounded-full mb-6">
              <Utensils className="w-10 h-10 text-secondary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary mb-4">
              Sekuwa Specials
            </h1>
            <p className="text-xl text-primary/70 max-w-2xl mx-auto">
              Authentic open-fire grilled meats marinated in traditional Nepali spices and cooked over live embers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {menuItems.map((item, index) => (
              <div key={index} className="card overflow-hidden group">
                <div className="h-48 bg-gradient-to-br from-secondary/20 to-accent/10 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-500">
                  {item.image}
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-3 py-1 bg-secondary/10 text-secondary rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-heading font-semibold mb-2">{item.name}</h3>
                  <p className="text-primary/70 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-secondary">Rs. {item.price}</span>
                    <button className="text-secondary hover:text-secondary/80 font-medium inline-flex items-center">
                      Add to Order <ArrowRight className="ml-1 w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/reserve" className="btn-primary text-lg">
              Reserve a Table to Enjoy
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}