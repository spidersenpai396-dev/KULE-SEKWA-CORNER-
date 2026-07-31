import Navbar from '@/components/Navbar'
import { Calendar, Users, Utensils, Star, ArrowRight, Phone, Mail, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const features = [
    {
      icon: <Utensils className="w-8 h-8" />,
      title: 'Authentic Sekuwa',
      description: 'Open-fire grilled meats marinated in traditional Nepali spices',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Boutique Hospitality',
      description: 'Intimate dining experience with personalized service',
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Premium Experience',
      description: 'Luxury meets rustic charm in every detail',
    },
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3')] bg-cover bg-center opacity-40" />
        
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6">
            Welcome to <span className="text-accent">Kule Sekuwa</span> Corner
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Experience the authentic taste of open-fire culinary traditions in a sophisticated, minimalist setting
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reserve" className="btn-primary text-lg">
              Reserve Table <ArrowRight className="inline w-5 h-5 ml-2" />
            </Link>
            <Link href="/menu" className="btn-secondary text-lg border-white text-white hover:bg-white hover:text-primary">
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-neutral">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              The Kule Sekuwa Experience
            </h2>
            <p className="text-lg text-primary/70 max-w-2xl mx-auto">
              Where rustic authenticity meets contemporary elegance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-8 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-secondary">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-heading font-semibold mb-4">{feature.title}</h3>
                <p className="text-primary/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
                A Story of Fire & Flavor
              </h2>
              <p className="text-lg text-primary/80 mb-6">
                Born from a passion for authentic Nepali sekuwa, Kule Sekuwa Corner brings the age-old tradition of open-fire cooking to the modern palate. Our chefs masterfully grill premium cuts over live embers, creating dishes that tell a story of heritage and innovation.
              </p>
              <p className="text-lg text-primary/80 mb-8">
                Every meal is an experience, every visit a memory. Step into our world where the warm glow of the ember meets the elegance of contemporary design.
              </p>
              <Link href="/about" className="btn-primary inline-flex items-center">
                Our Story <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3"
                  alt="Sekuwa grilling on open fire"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="py-24 bg-neutral">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              Our Signature Offerings
            </h2>
            <p className="text-lg text-primary/70">Savor the taste of tradition</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                <Utensils className="w-24 h-24 text-secondary" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold mb-2">Sekuwa Specials</h3>
                <p className="text-primary/70 mb-4">Open-fire grilled meats with traditional marinades</p>
                <Link href="/menu/sekuwa" className="text-secondary hover:text-secondary/80 font-medium inline-flex items-center">
                  View Menu <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-accent/20 to-neutral flex items-center justify-center">
                <Utensils className="w-24 h-24 text-accent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold mb-2">Continental</h3>
                <p className="text-primary/70 mb-4">International cuisine with local influences</p>
                <Link href="/menu/continental" className="text-secondary hover:text-secondary/80 font-medium inline-flex items-center">
                  View Menu <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center">
                <Utensils className="w-24 h-24 text-primary" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold mb-2">Bar & Beverages</h3>
                <p className="text-primary/70 mb-4">Curated drinks and fine spirits</p>
                <Link href="/menu/bar" className="text-secondary hover:text-secondary/80 font-medium inline-flex items-center">
                  View Menu <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="section-container text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Ready to Experience Kule Sekuwa Corner?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Reserve your table today and let us take you on a culinary journey
          </p>
          <Link href="/reserve" className="btn-primary text-lg inline-flex items-center">
            Reserve Now <Calendar className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Contact Info Bar */}
      <section className="py-12 bg-secondary">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <div className="flex items-center justify-center space-x-3">
              <Phone className="w-6 h-6" />
              <span className="text-lg">+977 1 234 5678</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Mail className="w-6 h-6" />
              <span className="text-lg">info@kulesekuwacorner.com</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <MapPin className="w-6 h-6" />
              <span className="text-lg">Kathmandu, Nepal</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}