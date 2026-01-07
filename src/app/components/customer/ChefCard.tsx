'use client'

import { motion } from 'framer-motion'
import { Star, Clock, CheckCircle, MapPin, ChefHat, Users } from 'lucide-react'
import Link from 'next/link'
import { Chef } from '../../lib/data'

interface ChefCardProps {
  chef: Chef
  showDetails?: boolean
}

export default function ChefCard({ chef, showDetails = true }: ChefCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 card-hover"
    >
      {/* Chef Header */}
      <div className="relative">
        {/* Background Banner */}
        <div className="h-24 bg-gradient-to-r from-primary to-primaryDark"></div>
        
        {/* Chef Avatar */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-lg">
              <img
                src={chef.image}
                alt={chef.name}
                className="w-full h-full object-cover"
              />
            </div>
            {chef.verified && (
              <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md">
                <CheckCircle className="w-6 h-6 text-primary" fill="#2ECC71" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chef Info */}
      <div className="pt-14 pb-6 px-6 text-center">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-900">{chef.name}</h3>
          {chef.verified && (
            <span className="inline-flex items-center text-xs text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full mt-1">
              <CheckCircle className="w-3 h-3 mr-1" />
              Verified Chef
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-center text-gray-600 mb-3">
          <ChefHat className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">{chef.specialty}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center space-x-6 mb-4">
          <div className="text-center">
            <div className="flex items-center justify-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
              <span className="font-bold text-gray-900">{chef.rating}</span>
            </div>
            <span className="text-xs text-gray-500">Rating</span>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary mr-1" />
              <span className="font-bold text-gray-900">{chef.deliveryTime}</span>
            </div>
            <span className="text-xs text-gray-500">Delivery</span>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center">
              <Users className="w-4 h-4 text-primary mr-1" />
              <span className="font-bold text-gray-900">150+</span>
            </div>
            <span className="text-xs text-gray-500">Orders</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center justify-center text-gray-500 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">North Karachi</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {['Home-Cooked', 'Hygiene 5★', 'Fresh Ingredients', 'Halal'].map((tag, index) => (
            <span
              key={index}
              className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* View Profile Button */}
        <Link href={`/chef/${chef.id}`}>
          <button className="btn-primary w-full">
            View Profile
          </button>
        </Link>

        {/* Quick Stats (Only in detailed view) */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">95%</p>
                <p className="text-xs text-gray-500">Satisfaction</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">4.8</p>
                <p className="text-xs text-gray-500">Avg Rating</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">24</p>
                <p className="text-xs text-gray-500">Meals</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}