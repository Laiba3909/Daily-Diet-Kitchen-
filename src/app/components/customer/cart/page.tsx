'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowLeft,
  Tag,
  Shield,
  Truck,
  CreditCard,
  MessageSquare
} from 'lucide-react'
import { cartItems } from '../../../lib/datas'

export default function CartPage() {
  const [items, setItems] = useState(cartItems)
  const [promoCode, setPromoCode] = useState('')
  const [specialInstructions, setSpecialInstructions] = useState('')

  const updateQuantity = (id: number, change: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + change)
        return { ...item, quantity: newQuantity }
      }
      return item
    }))
  }

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + (item.meal.price * item.quantity), 0)
  const deliveryFee = items.length > 0 ? 100 : 0
  const tax = subtotal * 0.13
  const total = subtotal + deliveryFee + tax

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'MEALMATE10') {
      alert('Promo code applied! 10% discount added.')
    } else {
      alert('Invalid promo code')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-600">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link href="components/customer/Dashboard" className="inline-flex items-center text-gray-600 hover:text-primary mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>
            <p className="text-gray-600">Review your items before checkout</p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-6">Add some delicious meals to get started</p>
              <Link href="/components/customer/meals">
                <button className="px-6 py-3 bg-primary text-gray-600 rounded-lg font-medium hover:bg-primary-dark transition-colors">
                  Browse Meals
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Cart Items */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Cart Items ({items.length})</h2>
                  
                  <div className="space-y-6">
                    {items.map(item => (
                      <div key={item.id} className="flex flex-col sm:flex-row gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <img
                          src={item.meal.image}
                          alt={item.meal.title}
                          className="w-24 h-24 rounded-lg object-cover"
                        />
                        
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold text-gray-900">{item.meal.title}</h4>
                              <p className="text-sm text-gray-600">{item.meal.chef}</p>
                              <div className="flex items-center mt-2">
                                <span className="text-sm text-gray-500">{item.meal.calories} cal</span>
                                <span className="mx-2 text-gray-300">•</span>
                                <span className="text-sm text-gray-500">{item.meal.preparationTime}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-primary">Rs. {item.meal.price}</p>
                              <p className="text-xs text-gray-500">per serving</p>
                            </div>
                          </div>
                          
                          {item.specialInstructions && (
                            <div className="mt-3 p-3 bg-yellow-50 rounded-lg">
                              <p className="text-sm text-gray-700">
                                <span className="font-medium">Note:</span> {item.specialInstructions}
                              </p>
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                              >
                                <Minus className="w-4 h-4 text-gray-600" />
                              </button>
                              <span className="font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                              >
                                <Plus className="w-4 h-4 text-gray-600" />
                              </button>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => {
                                  const instructions = prompt('Add special instructions:', item.specialInstructions)
                                  if (instructions !== null) {
                                    setItems(items.map(i => 
                                      i.id === item.id ? { ...i, specialInstructions: instructions } : i
                                    ))
                                  }
                                }}
                                className="text-sm text-primary hover:underline"
                              >
                                Add Note
                              </button>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Special Instructions */}
                  <div className="mt-8">
                    <h4 className="font-medium text-gray-900 mb-3">Special Instructions</h4>
                    <textarea
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      placeholder="Add any special requests or dietary requirements..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-600"
                      rows={3}
                    />
                  </div>

                  {/* Promo Code */}
                  <div className="mt-8">
                    <h4 className="font-medium text-gray-900 mb-3">Promo Code</h4>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter promo code"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-600"
                      />
                      <button
                        onClick={applyPromoCode}
                        className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors flex items-center"
                      >
                        <Tag className="w-5 h-5 mr-2" />
                        Apply
                      </button>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Try: MEALMATE10 for 10% off
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-6"
                >
                  {/* Order Summary */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium">Rs. {subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Delivery Fee</span>
                        <span className="font-medium">Rs. {deliveryFee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tax (13%)</span>
                        <span className="font-medium">Rs. {tax.toFixed(2)}</span>
                      </div>
                      <div className="border-t pt-4">
                        <div className="flex justify-between text-lg font-bold">
                          <span className="text-gray-900">Total</span>
                          <span className="text-primary">Rs. {total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 space-y-3">
                      <button className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors flex items-center justify-center">
                        <CreditCard className="w-5 h-5 mr-2" />
                        Proceed to Checkout
                      </button>
                      
                      <Link href="/components/customer/meals">
                        <button className="w-full py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors">
                          Continue Shopping
                        </button>
                      </Link>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Why Order With Us?</h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <Shield className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-900">Hygiene Guaranteed</p>
                          <p className="text-sm text-gray-600">All chefs maintain highest hygiene standards</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Truck className="w-5 h-5 text-blue-500 mr-3 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-900">Fast Delivery</p>
                          <p className="text-sm text-gray-600">Average delivery time: 30-45 minutes</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <MessageSquare className="w-5 h-5 text-purple-500 mr-3 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-900">Live Support</p>
                          <p className="text-sm text-gray-600">24/7 customer support available</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}