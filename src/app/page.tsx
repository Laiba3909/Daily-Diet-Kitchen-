'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChefHat, Utensils } from 'lucide-react'

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-white flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Logo & Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-4xl">M</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-primary">Daily Diet Kitchen</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover authentic home-cooked meals or share your culinary talents with food lovers
          </p>
        </motion.div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Customer Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/welcome">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 h-full">
                <div className="p-8 text-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Utensils className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    I&apos;m a Customer
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Order delicious, healthy meals from verified home chefs in Karachi
                  </p>
                  <ul className="text-left text-gray-600 mb-8 space-y-2">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      Browse diverse meal options
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      Customize dietary preferences
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      Track delivery in real-time
                    </li>
                  </ul>
                 <div className="btn-primary w-full">Continue as Customer</div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Chef Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/chef/signup">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 h-full">
                <div className="p-8 text-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ChefHat className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    I&apos;m a Home Chef
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Share your culinary skills and earn from your kitchen
                  </p>
                  <ul className="text-left text-gray-600 mb-8 space-y-2">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      Reach food lovers in Karachi
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      Flexible cooking schedule
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      Weekly payments & support
                    </li>
                  </ul>
                  <div className="btn-primary w-full">Become a Chef</div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Login Prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Login here
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}