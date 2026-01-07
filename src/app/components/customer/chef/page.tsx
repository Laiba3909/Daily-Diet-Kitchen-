'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Users,
  Award,
  ChefHat
} from 'lucide-react'
import { chefs } from '../../../lib/datas'
import ChefCard from '../../customer/ChefCard'

export default function ChefsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null)
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState('rating')

  const specialties = Array.from(new Set(chefs.map(chef => chef.specialty)))

  const filteredChefs = chefs.filter(chef => {
    const matchesSearch = chef.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         chef.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         chef.location.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesSpecialty = !selectedSpecialty || chef.specialty === selectedSpecialty
    const matchesRating = chef.rating >= minRating
    
    return matchesSearch && matchesSpecialty && matchesRating
  })

  const sortedChefs = [...filteredChefs].sort((a, b) => {
    switch(sortBy) {
      case 'rating': return b.rating - a.rating
      case 'distance': return parseFloat(a.distance) - parseFloat(b.distance)
      case 'experience': return parseInt(b.experience) - parseInt(a.experience)
      case 'meals': return b.totalMeals - a.totalMeals
      default: return 0
    }
  })

  return (
    <div className="min-h-screen bg-gray-50 text-gray-600">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl text-gray-600 font-bold mb-4">Meet Our Talented Chefs</h1>
            <p className="text-xl text-gray-600 mb-8">
              Discover Karachi&apos;s finest home chefs, each bringing their unique culinary expertise to your table
            </p>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for chefs, specialties, or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-gray-600 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Filters</h2>

              {/* Rating Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Minimum Rating</h3>
                <div className="space-y-2">
                  {[4.5, 4.0, 3.5, 3.0].map(rating => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center ${
                        minRating === rating
                          ? 'bg-primary text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Star className={`w-4 h-4 mr-2 ${minRating === rating ? 'fill-white' : 'fill-yellow-400 text-yellow-400'}`} />
                      {rating}+ Stars
                    </button>
                  ))}
                </div>
              </div>

              {/* Specialty Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Specialty</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedSpecialty(null)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      !selectedSpecialty
                        ? 'bg-primary text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    All Specialties
                  </button>
                  {specialties.map(specialty => (
                    <button
                      key={specialty}
                      onClick={() => setSelectedSpecialty(selectedSpecialty === specialty ? null : specialty)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedSpecialty === specialty
                          ? 'bg-primary text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {specialty}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verification Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Verification</h3>
                <div className="space-y-2">
                  <button
                    className="w-full text-left px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors flex items-center"
                  >
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Verified Chefs Only
                  </button>
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setSelectedSpecialty(null)
                  setMinRating(0)
                }}
                className="w-full py-2 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Stats & Sort */}
            <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="text-gray-600">
                  <span className="font-semibold">{sortedChefs.length}</span> chefs found
                </div>

                <div className="flex items-center gap-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-600 focus:outline-none focus:border-primary"
                  >
                    <option value="rating">Highest Rated</option>
                    <option value="distance">Nearest First</option>
                    <option value="experience">Most Experienced</option>
                    <option value="meals">Most Meals</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Chefs Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-xl shadow p-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <ChefHat className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Chefs</p>
                    <p className="text-xl font-bold text-gray-900">{chefs.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow p-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <Star className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Avg Rating</p>
                    <p className="text-xl font-bold text-gray-900">
                      {(chefs.reduce((acc, chef) => acc + chef.rating, 0) / chefs.length).toFixed(1)}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow p-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <Award className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Verified</p>
                    <p className="text-xl font-bold text-gray-900">
                      {chefs.filter(c => c.verified).length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chefs Grid */}
            {sortedChefs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedChefs.map((chef, index) => (
                  <motion.div
                    key={chef.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ChefCard chef={chef} showDetails={true} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No chefs found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
                <button
                  onClick={() => {
                    setSelectedSpecialty(null)
                    setMinRating(0)
                    setSearchQuery('')
                  }}
                  className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}