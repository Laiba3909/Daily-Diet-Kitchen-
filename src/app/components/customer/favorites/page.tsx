'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Heart, 
  ChefHat, 
  Star, 
  Flame, 
  Clock, 
  ShoppingCart,
  Filter,
  Trash2,
  Plus,
  Users,
  MapPin,
  CheckCircle
} from 'lucide-react'

const favoriteMeals = [
  {
    id: 1,
    title: 'Chicken Biryani',
    description: 'Traditional Pakistani biryani with aromatic rice and tender chicken',
    price: 450,
    calories: 650,
    rating: 4.8,
    chef: 'Chef Aisha Khan',
    tags: ['Spicy', 'Non-Veg', 'Popular'],
    image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600',
    addedDate: '2024-01-10'
  },
  {
    id: 2,
    title: 'Vegetable Pulao',
    description: 'Mixed vegetable rice with aromatic spices',
    price: 350,
    calories: 450,
    rating: 4.5,
    chef: 'Chef Fatima Ahmed',
    tags: ['Vegetarian', 'Healthy'],
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    addedDate: '2024-01-12'
  },
  {
    id: 3,
    title: 'Beef Karahi',
    description: 'Spicy beef curry cooked in traditional karahi',
    price: 550,
    calories: 720,
    rating: 4.9,
    chef: 'Chef Ali Raza',
    tags: ['Spicy', 'Non-Veg', 'Chef Special'],
    image: 'https://images.pexels.com/photos/65175/pexels-photo-65175.jpeg?auto=compress&cs=tinysrgb&w=600',
    addedDate: '2024-01-08'
  },
  {
    id: 4,
    title: 'Chicken Tikka',
    description: 'Grilled chicken pieces marinated in spices',
    price: 480,
    calories: 420,
    rating: 4.7,
    chef: 'Chef Bilal Ahmed',
    tags: ['Grilled', 'Non-Veg'],
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600',
    addedDate: '2024-01-05'
  }
]

const favoriteChefs = [
  {
    id: 1,
    name: 'Chef Aisha Khan',
    specialty: 'Traditional Pakistani',
    rating: 4.8,
    distance: '1.2 km',
    deliveryTime: '25-35 min',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 24,
    favoriteCount: 156
  },
  {
    id: 2,
    name: 'Chef Fatima Ahmed',
    specialty: 'Healthy & Diet Meals',
    rating: 4.6,
    distance: '2.1 km',
    deliveryTime: '30-40 min',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 18,
    favoriteCount: 89
  }
]

export default function FavoritesPage() {
  const [activeTab, setActiveTab] = useState('meals')
  const [selectedMeals, setSelectedMeals] = useState<number[]>([])
  const [sortBy, setSortBy] = useState('recent')

  const removeFromFavorites = (id: number) => {
    alert(`Removed item ${id} from favorites`)
  }

  const removeSelected = () => {
    if (selectedMeals.length > 0) {
      alert(`Removed ${selectedMeals.length} items from favorites`)
      setSelectedMeals([])
    }
  }

  const addAllToCart = () => {
    alert('Added all favorite meals to cart!')
  }

  const toggleSelectMeal = (id: number) => {
    setSelectedMeals(prev => 
      prev.includes(id) 
        ? prev.filter(mealId => mealId !== id)
        : [...prev, id]
    )
  }

  const selectAll = () => {
    if (selectedMeals.length === favoriteMeals.length) {
      setSelectedMeals([])
    } else {
      setSelectedMeals(favoriteMeals.map(meal => meal.id))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">My Favorites</h1>
                <p className="text-gray-600">Your saved meals and chefs</p>
              </div>
              <div className="flex gap-3">
                {selectedMeals.length > 0 && (
                  <>
                    <button
                      onClick={removeSelected}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove ({selectedMeals.length})
                    </button>
                    <button
                      onClick={addAllToCart}
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors flex items-center"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl shadow p-4">
                <p className="text-sm text-gray-500">Favorite Meals</p>
                <p className="text-2xl font-bold text-gray-900">{favoriteMeals.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow p-4">
                <p className="text-sm text-gray-500">Favorite Chefs</p>
                <p className="text-2xl font-bold text-gray-900">{favoriteChefs.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow p-4">
                <p className="text-sm text-gray-500">Total Calories</p>
                <p className="text-2xl font-bold text-gray-900">
                  {favoriteMeals.reduce((sum, meal) => sum + meal.calories, 0)}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow p-4">
                <p className="text-sm text-gray-500">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">
                  Rs. {favoriteMeals.reduce((sum, meal) => sum + meal.price, 0)}
                </p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-lg mb-6">
            <div className="border-b">
              <nav className="flex">
                {['meals', 'chefs', 'recipes'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 text-center font-medium text-sm border-b-2 transition-colors ${
                      activeTab === tab
                        ? 'border-primary text-primary'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {activeTab === 'meals' && (
            <div>
              {/* Action Bar */}
              <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={selectAll}
                      className="flex items-center text-gray-600 hover:text-gray-900"
                    >
                      <div className={`w-5 h-5 border rounded mr-2 flex items-center justify-center ${
                        selectedMeals.length === favoriteMeals.length
                          ? 'bg-primary border-primary'
                          : 'border-gray-300'
                      }`}>
                        {selectedMeals.length === favoriteMeals.length && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </div>
                      Select All
                    </button>
                    
                    <span className="text-gray-600">
                      {selectedMeals.length} of {favoriteMeals.length} selected
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-600 focus:outline-none focus:border-primary"
                    >
                      <option value="recent">Recently Added</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="calories">Calories</option>
                      <option value="rating">Rating</option>
                    </select>
                    
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Filter className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Meals Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteMeals.map((meal, index) => (
                  <motion.div
                    key={meal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow"
                  >
                    {/* Selection Checkbox */}
                    <div className="absolute top-3 left-3 z-10">
                      <button
                        onClick={() => toggleSelectMeal(meal.id)}
                        className={`w-6 h-6 border rounded flex items-center justify-center ${
                          selectedMeals.includes(meal.id)
                            ? 'bg-primary border-primary'
                            : 'bg-white/90 border-gray-300'
                        }`}
                      >
                        {selectedMeals.includes(meal.id) && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </button>
                    </div>

                    {/* Meal Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={meal.image}
                        alt={meal.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3 flex gap-2">
                        <button
                          onClick={() => removeFromFavorites(meal.id)}
                          className="bg-white/90 hover:bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-md"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                        <button className="bg-white/90 hover:bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                          <ShoppingCart className="w-4 h-4 text-primary" />
                        </button>
                      </div>
                    </div>

                    {/* Meal Details */}
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{meal.title}</h3>
                          <p className="text-sm text-gray-600">{meal.chef}</p>
                        </div>
                        <div className="flex items-center bg-primary/10 px-3 py-1 rounded-full">
                          <Flame className="w-4 h-4 text-red-500 mr-1" />
                          <span className="text-sm font-semibold">{meal.calories} cal</span>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{meal.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="ml-1 font-semibold">{meal.rating}</span>
                          </div>
                          <div className="text-xs text-gray-500">
                            Added {meal.addedDate}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">Rs. {meal.price}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {meal.tags.slice(0, 2).map((tag, index) => (
                          <span
                            key={index}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-3 mt-4">
                        <button className="py-2 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors">
                          View Details
                        </button>
                        <button className="py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                          Order Now
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Empty State */}
              {favoriteMeals.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No favorite meals yet</h3>
                  <p className="text-gray-600 mb-6">Start saving your favorite meals to see them here</p>
                  <Link href="/customer/meals">
                    <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                      Browse Meals
                    </button>
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'chefs' && (
            <div>
              {/* Chefs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteChefs.map((chef, index) => (
                  <motion.div
                    key={chef.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow"
                  >
                    {/* Chef Header */}
                    <div className="relative">
                      <div className="h-32 bg-gradient-to-r from-primary to-primary-dark"></div>
                      
                      {/* Chef Avatar */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                          <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden shadow-lg">
                            <img
                              src={chef.image}
                              alt={chef.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {chef.verified && (
                            <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md">
                              <CheckCircle className="w-5 h-5 text-primary" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Chef Info */}
                    <div className="pt-12 pb-6 px-6 text-center">
                      <div className="mb-3">
                        <h3 className="text-lg font-bold text-gray-900">{chef.name}</h3>
                        <p className="text-sm text-gray-600">{chef.specialty}</p>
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
                            <Users className="w-4 h-4 text-primary mr-1" />
                            <span className="font-bold text-gray-900">{chef.favoriteCount}</span>
                          </div>
                          <span className="text-xs text-gray-500">Favorites</span>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-center text-gray-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span className="text-sm">{chef.distance} away</span>
                        </div>
                        <div className="flex items-center justify-center text-gray-600">
                          <Clock className="w-4 h-4 mr-2" />
                          <span className="text-sm">{chef.deliveryTime} delivery</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-2 gap-3 mt-4">
                        <button
                          onClick={() => removeFromFavorites(chef.id)}
                          className="py-2 border border-red-500 text-red-500 rounded-lg font-medium hover:bg-red-50 transition-colors flex items-center justify-center"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
                        </button>
                        <Link href={`/chef/${chef.id}`}>
                          <button className="py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                            View Menu
                          </button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Empty State */}
              {favoriteChefs.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ChefHat className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No favorite chefs yet</h3>
                  <p className="text-gray-600 mb-6">Start following your favorite chefs to see them here</p>
                  <Link href="/customer/chefs">
                    <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                      Browse Chefs
                    </button>
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'recipes' && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Plus className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Save Your Favorite Recipes</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Save recipes from your favorite chefs to recreate them at home. Coming soon!
              </p>
              <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                Get Notified
              </button>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">Want to Discover More?</h3>
              <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                Explore our full menu and find new favorites to add to your collection
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/customer/meals">
                  <button className="px-6 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Browse All Meals
                  </button>
                </Link>
                <Link href="/customer/chefs">
                  <button className="px-6 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-primary transition-colors">
                    Discover Chefs
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}