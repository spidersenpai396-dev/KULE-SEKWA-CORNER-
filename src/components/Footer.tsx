import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Story', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
    ],
    dining: [
      { label: 'Menu', href: '/menu' },
      { label: 'Sekuwa Specials', href: '/menu/sekuwa' },
      { label: 'Continental', href: '/menu/continental' },
      { label: 'Bar & Beverages', href: '/menu/bar' },
    ],
    stays: [
      { label: 'Rooms', href: '/rooms' },
      { label: 'Standard', href: '/rooms' },
      { label: 'Deluxe', href: '/rooms' },
      { label: 'Suites', href: '/rooms' },
    ],
    support: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Reservations', href: '/reserve' },
      { label: 'Gallery', href: '/gallery' },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ]

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-2xl font-heading">K</span>
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold">Kule Sekuwa</h3>
                <p className="text-sm text-white/80">Corner</p>
              </div>
            </Link>
            <p className="text-white/70 mb-6 max-w-sm">
              Experience the authentic taste of open-fire culinary traditions in a sophisticated, 
              minimalist setting. Where rustic charm meets contemporary elegance.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-white/80">Thamel, Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="tel:+97712345678" className="text-white/80 hover:text-secondary transition-colors">
                  +977 1 234 5678
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:info@kulesekuwacorner.com" className="text-white/80 hover:text-secondary transition-colors">
                  info@kulesekuwacorner.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="text-white/80">
                  <p>Lunch: 11:00 AM - 2:30 PM</p>
                  <p>Dinner: 6:00 PM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/70 hover:text-secondary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dining Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Dining</h4>
            <ul className="space-y-3">
              {footerLinks.dining.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/70 hover:text-secondary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stays Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Stays</h4>
            <ul className="space-y-3">
              {footerLinks.stays.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/70 hover:text-secondary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/70 hover:text-secondary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-white/10">
        <div className="section-container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-xl font-heading font-semibold mb-2">Stay Updated</h4>
              <p className="text-white/70">Subscribe to our newsletter for special offers and updates</p>
            </div>
            <div className="flex w-full md:w-auto gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-secondary w-full md:w-80"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              {currentYear} Kule Sekuwa Corner. All rights reserved.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center space-x-6">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-secondary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="text-white/60 hover:text-secondary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-white/60 hover:text-secondary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}