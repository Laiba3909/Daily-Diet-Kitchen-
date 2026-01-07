import { motion } from 'framer-motion'
import { Star, Clock, Flame, ShoppingCart } from 'lucide-react'

interface Meal {
  id: number
  title: string
  description: string
  price: number
  calories: number
  rating: number
  image: string
  chef: string
  tags: string[]
}

interface MealCardProps {
  meal: Meal
}

export default function MealCard({ meal }: MealCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      {/* Meal Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={meal.image}
          alt={meal.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
            {meal.tags[0]}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <button className="bg-white/90 hover:bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-md">
            <ShoppingCart className="w-5 h-5 text-primary" />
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
            <Flame className="w-4 h-4 text-accent mr-1" />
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
            <div className="flex items-center text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              <span className="text-sm">30-40 min</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">Rs. {meal.price}</p>
            <p className="text-xs text-gray-500">per serving</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {meal.tags.slice(1).map((tag, index) => (
            <span
              key={index}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <button className="bg-primary hover:bg-primaryDark text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 w-full mt-4 hover:shadow-lg">
          Add to Cart
        </button>
      </div>
    </motion.div>
  )
}