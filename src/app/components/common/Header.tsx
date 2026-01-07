'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu, X, User, ShoppingCart, Bell } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [userRole, setUserRole] = useState<'customer' | 'chef' | null>(null)

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Meals', href: '/components/customer/meals' },
    { name: 'Subscription', href: '/components/customer/subscription' },
    { name: 'Chefs', href: '/components/customer/chef' },
    { name: 'Support', href: '/components/customer/support' },
  ]

  return (
    <header className="bg-green-900 shadow-md sticky top-0 z-50">
      <div className="container-custom section-padding">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl"></span>
            </div>
            <span className="text-2xl font-bold text-primary">
              <span className="text-grayDark">Daily Diet Kitchen</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-grayDark hover:text-primary transition-colors duration-300 font-medium"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {userRole ? (
              <>
                <button className="relative p-2 hover:bg-grayLight rounded-full">
                  <Bell className="w-5 h-5 text-grayDark" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
                </button>
                <button className="relative p-2 hover:bg-grayLight rounded-full">
                  <ShoppingCart className="w-5 h-5 text-grayDark" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                    3
                  </span>
                </button>
                <Link href="/profile">
                  <button className="flex items-center space-x-2 btn-primary">
                    <User className="w-4 h-4" />
                    <span>Profile</span>
                  </button>
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login">
                  <button className="btn-secondary">Login</button>
                </Link>
                <Link href="/signup">
                  <button className="btn-primary">Sign Up</button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 pb-4 border-t pt-4"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-grayDark hover:text-primary py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t">
                {userRole ? (
                  <Link href="/profile" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full btn-primary">Profile</button>
                  </Link>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                      <button className="w-full btn-secondary">Login</button>
                    </Link>
                    <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                      <button className="w-full btn-primary">Sign Up</button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  )
}