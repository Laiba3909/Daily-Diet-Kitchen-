'use client'

import { Clock, ChefHat } from 'lucide-react'
import { motion } from 'framer-motion'

interface OrderCardProps {
  order: {
    id: number
    meal: string
    chef: string
    date: string
    status: 'preparing' | 'scheduled' | 'delivered' | 'cancelled'
    price: number
    image: string
  }
}

export default function OrderCard({ order }: OrderCardProps) {
  const statusColors = {
    preparing: 'bg-yellow-100 text-yellow-800',
    scheduled: 'bg-blue-100 text-blue-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  }

  const statusText = {
    preparing: 'Preparing',
    scheduled: 'Scheduled',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
  }

  const getStatusTime = () => {
    switch(order.status) {
      case 'preparing': return 'Ready in 30 mins'
      case 'scheduled': return 'Will prepare tomorrow'
      case 'delivered': return 'Delivered yesterday'
      case 'cancelled': return 'Cancelled'
      default: return ''
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-start">
        <img
          src={order.image}
          alt={order.meal}
          className="w-20 h-20 rounded-lg object-cover"
        />
        <div className="ml-4 flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-semibold text-gray-900">{order.meal}</h4>
              <div className="flex items-center mt-1 text-sm text-gray-600">
                <ChefHat className="w-4 h-4 mr-1" />
                {order.chef}
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-primary text-lg">Rs. {order.price}</p>
              <p className="text-xs text-gray-500">{order.date}</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4 gap-3">
            <div className="flex items-center flex-wrap gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                {statusText[order.status]}
              </span>
              <div className="flex items-center text-gray-500">
                <Clock className="w-4 h-4 mr-1" />
                <span className="text-sm">{getStatusTime()}</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              {order.status === 'preparing' && (
                <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
                  Track Order
                </button>
              )}
              {order.status === 'scheduled' && (
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  Modify
                </button>
              )}
              {order.status === 'delivered' && (
                <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
                  Reorder
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}