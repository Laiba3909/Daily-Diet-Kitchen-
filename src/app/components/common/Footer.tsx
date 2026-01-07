import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                
              </div>
              <span className="text-xl font-bold">Daily Diet Kitchen</span>
            </div>
            <p className="text-gray-400">
              Connecting home chefs with health-conscious customers in Karachi. Fresh, healthy meals delivered to your door.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/components/customer/meals" className="text-gray-400 hover:text-primary transition-colors">Browse Meals</Link></li>
              <li><Link href="/components/customer/subscription" className="text-gray-400 hover:text-primary transition-colors">Subscription Plans</Link></li>
              <li><Link href="/components/customer/chef" className="text-gray-400 hover:text-primary transition-colors">Our Chefs</Link></li>
              <li><Link href="/components/customer/support" className="text-gray-400 hover:text-primary transition-colors">Support</Link></li>
            </ul>
          </div>

          {/* For Chefs */}
          <div>
            <h3 className="text-lg font-semibold mb-4">For Home Chefs</h3>
            <ul className="space-y-2">
              <li><Link href="/chef/signup" className="text-gray-400 hover:text-primary transition-colors">Become a Chef</Link></li>
              <li><Link href="/chef/dashboard" className="text-gray-400 hover:text-primary transition-colors">Chef Dashboard</Link></li>
              <li><Link href="/chef/support" className="text-gray-400 hover:text-primary transition-colors">Chef Support</Link></li>
              <li><Link href="/chef/earnings" className="text-gray-400 hover:text-primary transition-colors">Earnings</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-gray-400">Karachi, Pakistan</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-gray-400">+92 300 1234567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-gray-400">support@meal-mate.pk</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Daily Diet Kitchen. All rights reserved.</p>
          <div className="mt-2">
            <Link href="/privacy" className="hover:text-primary mx-2">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary mx-2">Terms of Service</Link>
            <Link href="/refund" className="hover:text-primary mx-2">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}