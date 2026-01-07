'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChefHat, Utensils, Star, Clock, Shield, Truck } from 'lucide-react'
import MealCard from '../../components/customer/MealCard'
import ChefCard from '../../components/customer/ChefCard'

// Mock data - Replace with actual images from Pixabay/Pexels
const featuredMeals = [
  {
    id: 1,
    title: 'Chicken Biryani',
    description: 'Traditional Pakistani biryani with aromatic rice and tender chicken',
    price: 450,
    calories: 650,
    rating: 4.8,
    image: 'https://www.foodandwine.com/thmb/diHkCnS1YaVYCdr6S0G8TSduNIA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/salmon-nicoise-salad-FT-RECIPE0221-984254ccb3734468836570330b4ff897.jpg',
    chef: 'Chef Aisha',
    tags: ['Spicy', 'Non-Veg', 'Popular']
  },
  {
    id: 2,
    title: 'Vegetable Pulao',
    description: 'Mixed vegetable rice with aromatic spices',
    price: 350,
    calories: 450,
    rating: 4.5,
    image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Fatima',
    tags: ['Vegetarian', 'Healthy']
  },
  {
    id: 3,
    title: 'Beef Karahi',
    description: 'Spicy beef curry cooked in traditional karahi',
    price: 550,
    calories: 720,
    rating: 4.9,
    image: 'https://rookiewithacookie.com/wp-content/uploads/2020/03/IMG_2108-1.jpg',
    chef: 'Chef Ali',
    tags: ['Spicy', 'Non-Veg', 'Chef Special']
  }
]

const featuredChefs = [
  {
    id: 1,
    name: 'Chef Aisha Khan',
    specialty: 'Traditional Pakistani',
    rating: 4.8,
    deliveryTime: '30-40 mins',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 24
  },
  {
    id: 2,
    name: 'Chef Fatima Ahmed',
    specialty: 'Healthy & Diet',
    rating: 4.6,
    deliveryTime: '25-35 mins',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 18
  },
  {
    id: 3,
    name: 'Chef Ali Raza',
    specialty: 'BBQ & Grills',
    rating: 4.9,
    deliveryTime: '35-45 mins',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 32
  }
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-primaryDark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
             
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Healthy Meals,
                <span className="block">Delivered Fresh</span>
              </h1>
              <p className="text-xl opacity-90">
                Experience authentic home-cooked meals from talented chefs in Karachi.
                Eat healthy, support local chefs, and enjoy delicious food delivered to your door.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup">
                  <button className="bg-green-900 cursor-pointer hover:bg-black text-primary font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
                    Order Now
                  </button>
                </Link>
                <Link href="/chef/signup">
                  <button className="bg-transparent border-2 cursor-pointer border-white hover:bg-green-900 text-white hover:text-primary font-medium py-3 px-6 rounded-lg transition-all duration-300">
                    Become a Chef
                  </button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://www.foodandwine.com/thmb/diHkCnS1YaVYCdr6S0G8TSduNIA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/salmon-nicoise-salad-FT-RECIPE0221-984254ccb3734468836570330b4ff897.jpg"
                  alt="Delicious Meal"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">Chef&apos;s Special</h3>
                      <p className="text-gray-200">Salad</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">Rs. 450</p>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="ml-1">4.8</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Daily Diet Kitchen?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine traditional home cooking with modern convenience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-600">
            {[
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Verified Chefs',
                description: 'All chefs are verified and maintain high hygiene standards'
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: 'Fast Delivery',
                description: 'Fresh meals delivered within 30-45 minutes'
              },
              {
                icon: <Utensils className="w-8 h-8" />,
                title: 'Custom Meals',
                description: 'Customize meals based on your dietary preferences'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-primary group transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4 group-hover:bg-primary/10">
                  <div className="text-primary group-hover:text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-200">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Meals */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Meals</h2>
              <p className="text-gray-600">Most loved dishes this week</p>
            </div>
            <Link href="/meals">
              <button className="bg-white hover:bg-gray-100 text-primary border border-primary font-medium py-3 px-6 rounded-lg transition-all duration-300">
                View All
              </button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMeals.map((meal, index) => (
              <motion.div
                key={meal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <MealCard meal={meal} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Chefs */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Talented Chefs
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the home chefs bringing authentic flavors to your table
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredChefs.map((chef, index) => (
              <motion.div
                key={chef.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <ChefCard chef={chef} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-primary to-primaryDark text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Enjoy Healthy Meals?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of satisfied customers in Karachi
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <button className="bg-green-900 hover:bg-gray-100 text-primary font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
                  Start Ordering
                </button>
              </Link>
              <Link href="/chef/signup">
                <button className="bg-transparent border-2 border-white hover:bg-white text-white hover:text-primary font-medium py-3 px-6 rounded-lg transition-all duration-300">
                  Start Cooking
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}



