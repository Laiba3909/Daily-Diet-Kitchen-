'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  Star, 
  Clock, 
  CheckCircle, 
  MapPin, 
  ChefHat, 
  Phone, 
  Mail, 
  Calendar,
  Shield,
  Award,
  Clock3,
  Truck
} from 'lucide-react'
import MealCard from '../../components/customer/MealCard'

// Define types
type TabType = 'meals' | 'reviews' | 'info'

interface TabItem {
  id: TabType;
  label: string;
  icon: React.ReactNode;
}

// Mock data for chef profile
const chefData = {
  id: 1,
  name: 'Chef Aisha Khan',
  specialty: 'Traditional Pakistani & Mughlai Cuisine',
  rating: 4.8,
  deliveryTime: '30-40 mins',
  image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
  verified: true,
  experience: '8 years',
  totalOrders: 1250,
  responseRate: '98%',
  location: 'North Karachi, Block L',
  bio: 'Passionate home chef specializing in traditional Pakistani cuisine. Trained by grandmothers secret recipes. Focus on healthy, hygienic, and delicious meals.',
  specialties: ['Biryani', 'Karahi', 'Korma', 'Haleem', 'Nihari'],
  certifications: ['Food Safety Certified', 'HACCP Trained'],
  kitchenFacilities: ['Separate cooking area', 'Commercial fridge', 'UV water filter', 'Monthly pest control'],
  chefMeals: [
    {
      id: 101,
      title: 'Special Chicken Biryani',
      description: 'Traditional Karachi-style biryani with aromatic basmati rice and tender chicken',
      price: 550,
      calories: 680,
      rating: 4.9,
      image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600',
      chef: 'Chef Aisha',
      tags: ['Signature', 'Spicy', 'Non-Veg']
    },
    {
      id: 102,
      title: 'Beef Nihari',
      description: 'Slow-cooked beef stew with traditional spices, served with naan',
      price: 650,
      calories: 720,
      rating: 4.8,
      image: 'https://images.pexels.com/photos/35546718/pexels-photo-35546718.jpeg',
      chef: 'Chef Aisha',
      tags: ['Special', 'Spicy', 'Non-Veg']
    },
    {
      id: 103,
      title: 'Vegetable Pulao',
      description: 'Mixed vegetable rice with saffron and aromatic spices',
      price: 380,
      calories: 420,
      rating: 4.6,
      image: 'https://images.pexels.com/photos/35509707/pexels-photo-35509707.jpeg',
      chef: 'Chef Aisha',
      tags: ['Vegetarian', 'Healthy']
    },
    {
      id: 104,
      title: 'Chicken Karahi',
      description: 'Spicy chicken curry cooked in traditional karahi with tomatoes',
      price: 520,
      calories: 580,
      rating: 4.7,
      image: 'https://images.pexels.com/photos/35532821/pexels-photo-35532821.jpeg',
      chef: 'Chef Aisha',
      tags: ['Popular', 'Spicy', 'Non-Veg']
    }
  ],
  reviews: [
    {
      id: 1,
      customer: 'Ahmed R.',
      rating: 5,
      comment: 'Best biryani in Karachi! Just like homemade.',
      date: '2 days ago'
    },
    {
      id: 2,
      customer: 'Fatima S.',
      rating: 4,
      comment: 'Very hygienic packaging and delicious food.',
      date: '1 week ago'
    }
  ]
}

export default function ChefProfilePage() {
  const params = useParams()
  const [activeTab, setActiveTab] = useState<TabType>('meals')
  const [chef] = useState(chefData)

  // In real app, fetch chef data based on ID
  useEffect(() => {
    // Fetch chef data based on params.id
    console.log('Fetching chef data for ID:', params.id)
  }, [params.id])

  const tabs: TabItem[] = [
    { id: 'meals', label: 'Available Meals', icon: <ChefHat className="w-4 h-4 mr-2" /> },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4 mr-2" /> },
    { id: 'info', label: 'Chef Info', icon: <Shield className="w-4 h-4 mr-2" /> }
  ]

  return (
    <div className="min-h-screen bg-gray-50 text-gray-600">
      {/* Chef Hero Section */}
      <div className="relative bg-gradient-to-r from-primary to-primary-dark text-gray-600">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Chef Avatar & Basic Info */}
            <div className="flex flex-col items-center lg:items-start">
              <div className="relative mb-4">
                <div className="w-40 h-40 rounded-full border-6 border-white overflow-hidden shadow-2xl">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {chef.verified && (
                  <div className="absolute bottom-4 right-4 bg-white rounded-full p-2 shadow-lg">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                )}
              </div>
              
              <div className="text-center lg:text-left">
                <h1 className="text-3xl font-bold mb-2">{chef.name}</h1>
                <div className="flex items-center justify-center lg:justify-start space-x-4">
                  <div className="flex items-center">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="font-bold">{chef.rating}</span>
                    <span className="text-white/80 ml-1">(125 reviews)</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-1" />
                    <span>{chef.deliveryTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Chef Stats */}
            <div className="lg:col-span-2">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h2 className="text-2xl font-bold mb-4">Chef Statistics</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <p className="text-3xl font-bold">{chef.experience}</p>
                    <p className="text-sm text-white/80">Experience</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <p className="text-3xl font-bold">{chef.totalOrders}+</p>
                    <p className="text-sm text-white/80">Orders Delivered</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <p className="text-3xl font-bold">{chef.responseRate}</p>
                    <p className="text-sm text-white/80">Response Rate</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <p className="text-3xl font-bold">24</p>
                    <p className="text-sm text-white/80">Active Meals</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {chef.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-white/20 px-4 py-2 rounded-full text-sm"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-2 font-medium text-sm border-b-2 transition-colors flex items-center ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'meals' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Available Meals</h3>
                    <p className="text-gray-600">Order from {chef.name}&apos;s special menu</p>
                  </div>
                  <div className="flex space-x-3">
                    <select className="w-full md:w-48 px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary focus:outline-none transition-all duration-300 text-gray-600">
                      <option>Sort by: Popular</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                      <option>Rating</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {chef.chefMeals.map((meal) => (
                    <MealCard key={meal.id} meal={meal} />
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Customer Reviews</h3>
                    <p className="text-gray-600">What customers say about {chef.name}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-4xl font-bold text-gray-900">{chef.rating}</div>
                    <div>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(chef.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-500">Based on 125 reviews</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {chef.reviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{review.customer}</h4>
                          <div className="flex items-center mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'info' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Bio */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">About the Chef</h3>
                  <p className="text-gray-600 leading-relaxed">{chef.bio}</p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Contact Info */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact & Location</h4>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <MapPin className="w-5 h-5 text-primary mr-3" />
                        <span className="text-gray-600">{chef.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-5 h-5 text-primary mr-3" />
                        <span className="text-gray-600">Available after order confirmation</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="w-5 h-5 text-primary mr-3" />
                        <span className="text-gray-600">chef.aisha@meal-mate.pk</span>
                      </div>
                    </div>
                  </div>

                  {/* Kitchen Info */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Kitchen & Facilities</h4>
                    <ul className="space-y-2">
                      {chef.kitchenFacilities.map((facility, index) => (
                        <li key={index} className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-primary mr-2" />
                          <span className="text-gray-600">{facility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Certifications */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Certifications</h4>
                    <div className="space-y-3">
                      {chef.certifications.map((cert, index) => (
                        <div key={index} className="flex items-center">
                          <Award className="w-5 h-5 text-primary mr-3" />
                          <span className="text-gray-600">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Service Info */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Service Details</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Clock3 className="w-5 h-5 text-primary mr-3" />
                          <span className="text-gray-600">Preparation Time</span>
                        </div>
                        <span className="font-semibold">30-40 minutes</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Truck className="w-5 h-5 text-primary mr-3" />
                          <span className="text-gray-600">Delivery Radius</span>
                        </div>
                        <span className="font-semibold">10 km</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Calendar className="w-5 h-5 text-primary mr-3" />
                          <span className="text-gray-600">Operating Days</span>
                        </div>
                        <span className="font-semibold">Mon-Sat</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-gray-600 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Order from {chef.name}?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Experience authentic home-cooked meals delivered fresh to your door. 
            Browse the menu and place your first order today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white hover:bg-gray-100 text-primary font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
              Browse Full Menu
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white text-gray-600 hover:text-primary font-medium py-3 px-6 rounded-lg transition-all duration-300">
              Contact Chef
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}