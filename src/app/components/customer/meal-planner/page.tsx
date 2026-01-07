'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Calendar, 
  Plus, 
  Trash2, 
  RefreshCw, 
  Settings,
  ChefHat,
  Clock,
  Flame,
  Star,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2
} from 'lucide-react'

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack']

const sampleMeals = [
  { id: 1, name: 'Chicken Biryani', calories: 650, chef: 'Chef Aisha', rating: 4.8 },
  { id: 2, name: 'Vegetable Pulao', calories: 450, chef: 'Chef Fatima', rating: 4.5 },
  { id: 3, name: 'Beef Karahi', calories: 720, chef: 'Chef Ali', rating: 4.9 },
  { id: 4, name: 'Chicken Tikka', calories: 420, chef: 'Chef Bilal', rating: 4.7 },
  { id: 5, name: 'Daal Chawal', calories: 380, chef: 'Chef Sara', rating: 4.6 },
]

const initialMealPlan = {
  Monday: { Breakfast: null, Lunch: sampleMeals[0], Dinner: sampleMeals[1], Snack: null },
  Tuesday: { Breakfast: null, Lunch: sampleMeals[2], Dinner: sampleMeals[3], Snack: null },
  Wednesday: { Breakfast: null, Lunch: sampleMeals[4], Dinner: sampleMeals[0], Snack: null },
  Thursday: { Breakfast: null, Lunch: sampleMeals[1], Dinner: sampleMeals[2], Snack: null },
  Friday: { Breakfast: null, Lunch: sampleMeals[3], Dinner: sampleMeals[4], Snack: null },
  Saturday: { Breakfast: null, Lunch: null, Dinner: null, Snack: null },
  Sunday: { Breakfast: null, Lunch: null, Dinner: null, Snack: null },
}

export default function MealPlannerPage() {
  const [mealPlan, setMealPlan] = useState(initialMealPlan)
  const [selectedDay, setSelectedDay] = useState('Monday')
  const [selectedMealType, setSelectedMealType] = useState('Lunch')
  const [weeklyCalories, setWeeklyCalories] = useState(2500)
  const [showMealSelector, setShowMealSelector] = useState(false)

  const calculateDailyCalories = (day: string) => {
    const meals = mealPlan[day as keyof typeof mealPlan]
    return Object.values(meals).reduce((total, meal) => {
      return total + (meal?.calories || 0)
    }, 0)
  }

  const calculateWeeklyTotal = () => {
    return daysOfWeek.reduce((total, day) => total + calculateDailyCalories(day), 0)
  }

  const addMealToPlan = (meal: typeof sampleMeals[0]) => {
    setMealPlan(prev => ({
      ...prev,
      [selectedDay]: {
        ...prev[selectedDay as keyof typeof mealPlan],
        [selectedMealType]: meal
      }
    }))
    setShowMealSelector(false)
  }

  const removeMealFromPlan = (day: string, mealType: string) => {
    setMealPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day as keyof typeof mealPlan],
        [mealType]: null
      }
    }))
  }

  const regeneratePlan = () => {
    // In a real app, this would call an API to generate a new plan
    alert('New meal plan generated based on your preferences!')
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-600">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Weekly Meal Planner</h1>
                <p className="text-gray-600">Plan your healthy meals for the week</p>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </button>
                <button
                  onClick={regeneratePlan}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors flex items-center"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regenerate
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl shadow p-4">
                <p className="text-sm text-gray-500">Weekly Calories</p>
                <p className="text-2xl font-bold text-gray-900">{calculateWeeklyTotal()} cal</p>
              </div>
              <div className="bg-white rounded-xl shadow p-4">
                <p className="text-sm text-gray-500">Meals Planned</p>
                <p className="text-2xl font-bold text-gray-900">
                  {daysOfWeek.reduce((count, day) => {
                    const meals = mealPlan[day as keyof typeof mealPlan]
                    return count + Object.values(meals).filter(Boolean).length
                  }, 0)}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow p-4">
                <p className="text-sm text-gray-500">Days Planned</p>
                <p className="text-2xl font-bold text-gray-900">
                  {daysOfWeek.filter(day => {
                    const meals = mealPlan[day as keyof typeof mealPlan]
                    return Object.values(meals).some(Boolean)
                  }).length}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow p-4">
                <p className="text-sm text-gray-500">Daily Target</p>
                <p className="text-2xl font-bold text-gray-900">{weeklyCalories / 7} cal</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Calendar */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">This Week&apos;s Plan</h2>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <span className="font-medium text-gray-900">Jan 15-21, 2024</span>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Days Navigation */}
                <div className="grid grid-cols-7 gap-2 mb-6">
                  {daysOfWeek.map(day => (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`py-3 rounded-lg font-medium transition-colors ${
                        selectedDay === day
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  ))}
                </div>

                {/* Selected Day Details */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{selectedDay}&apos;s Meals</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mealTypes.map(mealType => {
                      const meal = mealPlan[selectedDay as keyof typeof mealPlan][mealType as keyof typeof mealPlan.Monday]
                      return (
                        <div
                          key={mealType}
                          className={`border rounded-xl p-4 ${
                            meal ? 'border-primary/30 bg-primary/5' : 'border-gray-200 bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-gray-900">{mealType}</h4>
                            {meal ? (
                              <button
                                onClick={() => removeMealFromPlan(selectedDay, mealType)}
                                className="p-1 text-red-500 hover:bg-red-50 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  setSelectedMealType(mealType)
                                  setShowMealSelector(true)
                                }}
                                className="p-1 text-primary hover:bg-primary/10 rounded"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                          
                          {meal ? (
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="font-semibold text-gray-900">{meal.name}</h5>
                                <div className="flex items-center">
                                  <Flame className="w-4 h-4 text-red-500 mr-1" />
                                  <span className="text-sm font-medium">{meal.calories} cal</span>
                                </div>
                              </div>
                              <div className="flex items-center text-sm text-gray-600 mb-3">
                                <ChefHat className="w-4 h-4 mr-2" />
                                {meal.chef}
                              </div>
                              <div className="flex items-center">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                                <span className="text-sm">{meal.rating}</span>
                                <span className="mx-2 text-gray-300">•</span>
                                <Clock className="w-4 h-4 text-gray-400 mr-1" />
                                <span className="text-sm">30-40 min</span>
                              </div>
                            </div>
                          ) : (
                            <div className="text-center py-6">
                              <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                              <p className="text-gray-500">Add a meal</p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {/* Daily Summary */}
                  <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">Total Calories Today</p>
                        <p className="text-2xl font-bold text-gray-900">{calculateDailyCalories(selectedDay)} cal</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Daily Target</p>
                        <p className="text-2xl font-bold text-primary">{weeklyCalories / 7} cal</p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-500"
                          style={{ width: `${Math.min(100, (calculateDailyCalories(selectedDay) / (weeklyCalories / 7)) * 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>0 cal</span>
                        <span>{weeklyCalories / 7} cal</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Weekly Overview */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Overview</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 text-gray-500 font-medium">Day</th>
                          {mealTypes.map(type => (
                            <th key={type} className="text-left py-3 text-gray-500 font-medium">{type}</th>
                          ))}
                          <th className="text-left py-3 text-gray-500 font-medium">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {daysOfWeek.map(day => (
                          <tr key={day} className="border-b hover:bg-gray-50">
                            <td className="py-4 font-medium">{day}</td>
                            {mealTypes.map(type => {
                              const meal = mealPlan[day as keyof typeof mealPlan][type as keyof typeof mealPlan.Monday]
                              return (
                                <td key={type} className="py-4">
                                  {meal ? (
                                    <div className="flex items-center">
                                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                                      <span className="text-sm">{meal.calories} cal</span>
                                    </div>
                                  ) : (
                                    <span className="text-gray-400 text-sm">-</span>
                                  )}
                                </td>
                              )
                            })}
                            <td className="py-4 font-semibold">{calculateDailyCalories(day)} cal</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Controls */}
            <div className="space-y-6">
              {/* Meal Selector */}
              {showMealSelector && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Select a Meal</h3>
                    <button
                      onClick={() => setShowMealSelector(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {sampleMeals.map(meal => (
                      <button
                        key={meal.id}
                        onClick={() => addMealToPlan(meal)}
                        className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{meal.name}</h4>
                          <div className="flex items-center">
                            <Flame className="w-4 h-4 text-red-500 mr-1" />
                            <span className="text-sm font-medium">{meal.calories} cal</span>
                          </div>
                        </div>
                        <div className="flex items-center text-sm text-gray-600 mb-2">
                          <ChefHat className="w-4 h-4 mr-2" />
                          {meal.chef}
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="text-sm">{meal.rating}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  
                  <Link href="/customer/meals">
                    <button className="w-full mt-4 py-2 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors">
                      Browse All Meals
                    </button>
                  </Link>
                </motion.div>
              )}

              {/* Settings */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <Settings className="w-5 h-5 text-gray-600 mr-3" />
                  <h3 className="font-semibold text-gray-900">Plan Settings</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Weekly Calorie Target
                    </label>
                    <div className="flex items-center space-x-4">
                      <input
                        type="range"
                        min="1500"
                        max="4000"
                        step="100"
                        value={weeklyCalories}
                        onChange={(e) => setWeeklyCalories(parseInt(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="font-medium">{weeklyCalories} cal</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>Light (1500)</span>
                      <span>Moderate (2500)</span>
                      <span>Active (4000)</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Meal Preferences
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-600">
                      <option>Vegetarian</option>
                      <option>Non-Vegetarian</option>
                      <option>Mixed</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Spice Level
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-600">
                      <option>Mild</option>
                      <option>Medium</option>
                      <option>Spicy</option>
                      <option>Custom</option>
                    </select>
                  </div>
                  
                  <button className="w-full py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                    Save Preferences
                  </button>
                </div>
              </div>

              {/* Tips */}
              <div className="bg-gradient-to-r from-primary to-primary-dark text-gray-600 rounded-xl shadow-lg p-6">
                <h3 className="font-semibold text-xl mb-4">Planning Tips</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>Plan meals 2-3 days in advance</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>Include variety for balanced nutrition</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>Consider your daily activity level</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>Leave 1-2 days flexible for changes</span>
                  </li>
                </ul>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={regeneratePlan}
                    className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="flex items-center">
                      <RefreshCw className="w-5 h-5 text-primary mr-3" />
                      <span>Regenerate Entire Plan</span>
                    </div>
                  </button>
                  
                  <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-primary mr-3" />
                      <span>Set Reminders</span>
                    </div>
                  </button>
                  
                  <Link href="/customer/subscription">
                    <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-primary mr-3" />
                        <span>Subscribe to Plan</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}