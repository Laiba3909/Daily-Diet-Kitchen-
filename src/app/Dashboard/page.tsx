'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Search, 
  Bell, 
  Calendar, 
  Heart, 
  MapPin, 
  Clock, 
  Star, 
  TrendingUp,
  ShoppingBag,
  ChevronRight,
  Filter,
  Flame,
  Shield,
  Truck,
  Clock3,
  ShoppingCart,
  Package,
  CheckCircle,
  TrendingDown,
  Plus,
  Minus
} from 'lucide-react'

// Import components
import StatsCard from '../components/customer/StatsCard'
import OrderCard from '../components/customer/OrderCard'

// Import data from lib
import { 
  customerStats, 
  dashboardStats, 
  upcomingOrders, 
  recommendedMeals, 
  nearbyChefs,
  weeklyMealPlan,
  dashboardTabs
} from '../lib/datas'

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState('home')
  const [timeOfDay, setTimeOfDay] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setTimeOfDay('Morning')
    else if (hour < 17) setTimeOfDay('Afternoon')
    else setTimeOfDay('Evening')
  }, [])

  const tabs = dashboardTabs

  // Stats cards data
  const mainStats = [
    { 
      label: 'Active Orders', 
      value: dashboardStats.activeOrders.toString(), 
      icon: Package,
      color: 'bg-blue-500',
      trend: 'up' as const,
      trendValue: '12%'
    },
    { 
      label: 'Subscription Days', 
      value: dashboardStats.subscriptionDays.toString(), 
      icon: Calendar,
      color: 'bg-green-500',
      trend: 'up' as const,
      trendValue: '5%'
    },
    { 
      label: 'Wallet Balance', 
      value: dashboardStats.walletBalance, 
      icon: ShoppingBag,
      color: 'bg-purple-500',
      trend: 'up' as const,
      trendValue: '8%'
    },
    { 
      label: 'Reward Points', 
      value: dashboardStats.rewardPoints.toString(), 
      icon: Star,
      color: 'bg-orange-500',
      trend: 'up' as const,
      trendValue: '15%'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 text-gray-600">
      {/* Top Navigation Bar */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              
              <span className="text-xl font-bold text-primary">
                <span className="text-gray-600">Daily Diet Kitchen</span>
              </span>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search meals, chefs, or cuisines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Filter className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              <Link href={"/components/customer/cart"}><button className="relative p-2 hover:bg-gray-100 rounded-full">
                <ShoppingCart className="w-6 h-6 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button></Link>
              <button className="relative p-2 hover:bg-gray-100 rounded-full">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center space-x-3">
                <img
                  src="https://images.pexels.com/photos/774095/pexels-photo-774095.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-sm">Ashraf Khatoon</p>
                  <p className="text-xs text-gray-500">Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Welcome Card */}
              <div className="bg-gradient-to-r from-primary to-primary-dark text-gray-600 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold">Good {timeOfDay},</h2>
                    <h1 className="text-2xl font-bold">Ashraf Khatoon! 👋</h1>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl">😊</span>
                  </div>
                </div>
                <p className="text-white/90 mb-4">Ready for your next healthy meal?</p>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>Delivery to: DHA Phase 6</span>
                </div>
              </div>

              {/* Stats Overview */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Your Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <ShoppingBag className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Meals Ordered</p>
                        <p className="text-xl font-bold text-gray-900">{customerStats.mealsOrdered}</p>
                      </div>
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                        <Flame className="w-5 h-5 text-red-500" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Calories</p>
                        <p className="text-xl font-bold text-gray-900">{customerStats.caloriesConsumed.toLocaleString()}</p>
                      </div>
                    </div>
                    <TrendingDown className="w-5 h-5 text-orange-500" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Money Saved</p>
                        <p className="text-xl font-bold text-gray-900">Rs. {customerStats.moneySaved}</p>
                      </div>
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link href="/components/customer/meal-planner">
                    <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 text-primary mr-3" />
                        <span>Meal Planner</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </Link>
                  <Link href="/components/customer/subscription">
                    <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <Package className="w-5 h-5 text-primary mr-3" />
                        <span>My Subscription</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </Link>
                  <Link href="/components/customer/profile">
                    <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <ShoppingBag className="w-5 h-5 text-primary mr-3" />
                        <span>Order History</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </Link>
                  <Link href="/components/customer/favorites">
                    <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <Heart className="w-5 h-5 text-primary mr-3" />
                        <span>Favorites</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {/* Mobile Tabs */}
              <div className="lg:hidden bg-white rounded-xl shadow-sm p-2">
                <div className="flex space-x-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 py-3 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <span className="text-lg mb-1">{tab.icon}</span>
                        {tab.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats Cards - USING StatsCard COMPONENT */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {mainStats.map((stat, index) => (
                  <StatsCard
                    key={index}
                    title={stat.label}
                    value={stat.value}
                    icon={stat.icon}
                    color={stat.color}
                    trend={stat.trend}
                    trendValue={stat.trendValue}
                  />
                ))}
              </div>

              {/* Upcoming Orders - USING OrderCard COMPONENT */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Upcoming Orders</h2>
                    <p className="text-gray-600">Your next meals are being prepared</p>
                  </div>
                  <Link href="/components/customer/profile">
                    <button className="text-primary hover:underline font-medium">
                      View All
                    </button>
                  </Link>
                </div>

                <div className="space-y-4">
                  {upcomingOrders.map((order) => (
                    <OrderCard 
                      key={order.id} 
                      order={order} 
                    />
                  ))}
                </div>
              </motion.div>

              {/* Recommended For You */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Recommended For You</h2>
                    <p className="text-gray-600">Based on your preferences</p>
                  </div>
                  <Link href="/components/customer/meals">
                    <button className="btn-secondary">Browse All</button>
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recommendedMeals.map((meal) => (
                    <div key={meal.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative h-40">
                        <img
                          src={meal.image}
                          alt={meal.title}
                          className="w-full h-full object-cover"
                        />
                        <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center">
                          <Heart className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-gray-900">{meal.title}</h4>
                          <div className="flex items-center bg-primary/10 px-2 py-1 rounded">
                            <Flame className="w-3 h-3 text-red-500 mr-1" />
                            <span className="text-xs font-semibold">{meal.calories} cal</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{meal.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="ml-1 text-sm font-medium">{meal.rating}</span>
                            <span className="text-xs text-gray-500 ml-2">{meal.chef}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-primary">Rs. {meal.price}</p>
                          </div>
                        </div>
                        <button className="btn-primary w-full mt-4">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Nearby Chefs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Nearby Chefs</h2>
                    <p className="text-gray-600">Delivering to your area</p>
                  </div>
                  <Link href="/components/customer/chef">
                    <button className="btn-secondary">View All Chefs</button>
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {nearbyChefs.map((chef) => (
                    <Link key={chef.id} href={`/chef/${chef.id}`}>
                      <div className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer">
                        <div className="flex items-center mb-4">
                          <img
                            src={chef.image}
                            alt={chef.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                          <div className="ml-4">
                            <h4 className="font-semibold text-gray-900">{chef.name}</h4>
                            <p className="text-sm text-gray-600">{chef.specialty}</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">Rating</span>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="ml-1 font-medium">{chef.rating}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">Distance</span>
                            <span className="font-medium">{chef.distance}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">Delivery Time</span>
                            <span className="font-medium">{chef.deliveryTime}</span>
                          </div>
                        </div>
                        <button className="btn-secondary w-full mt-4">
                          View Menu
                        </button>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Weekly Meal Plan Preview */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">This Week&apos;s Plan</h2>
                    <p className="text-gray-600">Your scheduled meals for the week</p>
                  </div>
                  <Link href="/components/customer/edit-plan">
                    <button className="btn-primary">Edit Plan</button>
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 text-gray-500 font-medium">Day</th>
                        <th className="text-left py-3 text-gray-500 font-medium">Lunch</th>
                        <th className="text-left py-3 text-gray-500 font-medium">Dinner</th>
                        <th className="text-left py-3 text-gray-500 font-medium">Calories</th>
                        <th className="text-left py-3 text-gray-500 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {weeklyMealPlan.map((day, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-4 font-medium">{day.day}</td>
                          <td className="py-4">{day.lunch}</td>
                          <td className="py-4">{day.dinner}</td>
                          <td className="py-4">{day.calories} cal</td>
                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              day.status === 'Confirmed' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {day.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation (Mobile Only) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="flex justify-around py-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center p-2 ${
                activeTab === tab.id ? 'text-primary' : 'text-gray-500'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-xs mt-1">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}