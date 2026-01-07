'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  CheckCircle, 
  Star, 
  Shield, 
  Truck, 
  Calendar, 
  Clock,
  Users,
  CreditCard,
  ChevronRight,
  Package,
  
} from 'lucide-react'
import { subscriptionPlans } from '../../../lib/data'

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(2)
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly')

  const calculatePrice = (basePrice: number) => {
    switch(billingCycle) {
      case 'monthly': return basePrice
      case 'quarterly': return basePrice * 3 * 0.9 // 10% off
      case 'yearly': return basePrice * 12 * 0.8 // 20% off
    }
  }

  const features = [
    'Fresh meals daily',
    'Customizable menu',
    'Free delivery',
    'Priority support',
    'Nutrition tracking',
    'Flexible scheduling'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Subscription Plan</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enjoy healthy, home-cooked meals delivered daily. Cancel anytime.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white rounded-lg shadow p-1">
              {(['monthly', 'quarterly', 'yearly'] as const).map(cycle => (
                <button
                  key={cycle}
                  onClick={() => setBillingCycle(cycle)}
                  className={`px-6 py-3 rounded-md font-medium transition-colors ${
                    billingCycle === cycle
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {cycle.charAt(0).toUpperCase() + cycle.slice(1)}
                  {cycle !== 'monthly' && (
                    <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {cycle === 'quarterly' ? 'Save 10%' : 'Save 20%'}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {subscriptionPlans.map(plan => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: plan.id * 0.1 }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all duration-300 border-2 ${
                  selectedPlan === plan.id
                    ? 'border-primary shadow-xl scale-105'
                    : 'border-transparent hover:shadow-xl hover:-translate-y-1'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">
                      Rs. {calculatePrice(plan.price)}
                    </span>
                    <span className="text-gray-600">/{billingCycle}</span>
                  </div>
                  
                  <div className="flex items-center justify-center text-gray-600 mb-4">
                    <Package className="w-4 h-4 mr-2" />
                    <span>{plan.mealsPerDay} meals per day</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  selectedPlan === plan.id
                    ? 'bg-primary text-white hover:bg-primary-dark'
                    : 'border border-primary text-primary hover:bg-primary/10'
                }`}>
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Features Section */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Why Subscribe to Daily Diet Kitchen?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Free Daily Delivery</h3>
                <p className="text-gray-600">Fresh meals delivered to your doorstep every day</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Flexible Scheduling</h3>
                <p className="text-gray-600">Pause, skip, or modify your deliveries anytime</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Quality Guaranteed</h3>
                <p className="text-gray-600">100% satisfaction or your money back</p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <div className="border-b pb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Can I change or cancel my subscription?</h3>
                <p className="text-gray-600">Yes, you can modify or cancel your subscription at any time through your account dashboard.</p>
              </div>
              
              <div className="border-b pb-6">
                <h3 className="font-semibold text-gray-900 mb-2">What if I&apos;m not satisfied with a meal?</h3>
                <p className="text-gray-600">We offer a 100% satisfaction guarantee. If you&apos;re not happy with a meal, we&apos;ll credit your account.</p>
              </div>
              
              <div className="border-b pb-6">
                <h3 className="font-semibold text-gray-900 mb-2">How does delivery work?</h3>
                <p className="text-gray-600">Meals are delivered fresh daily between your chosen time slots by our dedicated delivery partners.</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Can I customize meals based on dietary needs?</h3>
                <p className="text-gray-600">Absolutely! You can specify dietary restrictions and preferences during signup and update them anytime.</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start Your Healthy Journey?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied customers enjoying healthy, home-cooked meals daily.
            </p>
            <button className="px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors inline-flex items-center">
              Subscribe Now
              <ChevronRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}