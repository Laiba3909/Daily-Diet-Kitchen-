'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ArrowLeft,
  CheckCircle,
  XCircle,
  Calendar,
  Clock,
  Users,
  ChefHat,
  Bell,
  Settings,
  Shield,
  CreditCard,
  RefreshCw,
  Save,
  Trash2,
  AlertCircle,
  ChevronRight,
  Package,
  Truck,
  Star
} from 'lucide-react'

// Define proper TypeScript interfaces
interface Plan {
  id: number;
  name: string;
  price: number;
  duration: string;
  mealsPerDay: number;
  startDate?: string;
  nextBilling?: string;
  status?: string;
  description: string;
  features: string[];
  popular?: boolean;
}

interface DeliverySlot {
  id: number;
  time: string;
  available: boolean;
}

interface DietaryPreference {
  id: number;
  name: string;
  selected: boolean;
}

interface SpiceLevel {
  level: string;
  description: string;
}

interface PortionSize {
  size: string;
  description: string;
}

const currentPlan: Plan = {
  id: 2,
  name: 'Professional Plan',
  price: 4999,
  duration: 'monthly',
  mealsPerDay: 2,
  startDate: '2024-01-01',
  nextBilling: '2024-02-01',
  status: 'active',
  description: 'For working professionals',
  features: [
    'Lunch + Dinner',
    'Priority delivery',
    'Customizable menu',
    'Nutrition tracking',
    'Free delivery',
    'Chef recommendations'
  ]
}

const planOptions: Plan[] = [
  {
    id: 1,
    name: 'Student Budget',
    price: 2999,
    duration: 'monthly',
    mealsPerDay: 2,
    description: 'Perfect for students on a budget',
    features: ['Lunch + Dinner', '20% discount', 'Free delivery', 'Flexible schedule']
  },
  {
    id: 2,
    name: 'Professional',
    price: 4999,
    duration: 'monthly',
    mealsPerDay: 2,
    description: 'For working professionals',
    features: ['Lunch + Dinner', 'Priority delivery', 'Customizable menu', 'Nutrition tracking'],
    popular: true
  },
  {
    id: 3,
    name: 'Family Pack',
    price: 8999,
    duration: 'monthly',
    mealsPerDay: 3,
    description: 'Feed the whole family',
    features: ['3 meals per day', 'Family portions', 'Weekly menu planning', 'Special discounts']
  },
  {
    id: 4,
    name: 'Lunch Only',
    price: 1999,
    duration: 'monthly',
    mealsPerDay: 1,
    description: 'Perfect for office lunch',
    features: ['Lunch only', 'Fresh daily', 'Office delivery', '10% discount']
  }
]

const deliverySlots: DeliverySlot[] = [
  { id: 1, time: '11:00 AM - 12:00 PM', available: true },
  { id: 2, time: '12:00 PM - 1:00 PM', available: true },
  { id: 3, time: '1:00 PM - 2:00 PM', available: false },
  { id: 4, time: '7:00 PM - 8:00 PM', available: true },
  { id: 5, time: '8:00 PM - 9:00 PM', available: true }
]

const dietaryPreferences: DietaryPreference[] = [
  { id: 1, name: 'Vegetarian', selected: true },
  { id: 2, name: 'Non-Vegetarian', selected: false },
  { id: 3, name: 'Vegan', selected: false },
  { id: 4, name: 'Gluten-Free', selected: true },
  { id: 5, name: 'Dairy-Free', selected: false },
  { id: 6, name: 'Nut-Free', selected: true }
]

const spiceLevels: SpiceLevel[] = [
  { level: 'Mild', description: 'Little to no spice' },
  { level: 'Medium', description: 'Moderate spice level' },
  { level: 'Spicy', description: 'Authentic Pakistani spice' },
  { level: 'Extra Spicy', description: 'Very hot and spicy' }
]

const portionSizes: PortionSize[] = [
  { size: 'Small', description: 'For light eaters' },
  { size: 'Regular', description: 'Standard portion' },
  { size: 'Large', description: 'For big appetites' },
  { size: 'Extra Large', description: 'Family style' }
]

export default function EditPlanPage() {
  const [selectedPlan, setSelectedPlan] = useState<Plan>(currentPlan)
  const [lunchSlot, setLunchSlot] = useState<DeliverySlot>(deliverySlots[1])
  const [dinnerSlot, setDinnerSlot] = useState<DeliverySlot>(deliverySlots[4])
  const [selectedPreferences, setSelectedPreferences] = useState<DietaryPreference[]>(dietaryPreferences)
  const [spiceLevel, setSpiceLevel] = useState<string>('Medium')
  const [portionSize, setPortionSize] = useState<string>('Regular')
  const [specialInstructions, setSpecialInstructions] = useState<string>('No onions in any meal please')
  const [pausePlan, setPausePlan] = useState<boolean>(false)
  const [pauseStartDate, setPauseStartDate] = useState<string>('')
  const [pauseEndDate, setPauseEndDate] = useState<string>('')
  const [showCancelConfirm, setShowCancelConfirm] = useState<boolean>(false)
  const [isSaving, setIsSaving] = useState<boolean>(false)

  const handlePreferenceToggle = (id: number) => {
    setSelectedPreferences(prev =>
      prev.map(pref =>
        pref.id === id ? { ...pref, selected: !pref.selected } : pref
      )
    )
  }

  const handleSaveChanges = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert('Plan updated successfully!')
    setIsSaving(false)
  }

  const handleCancelPlan = () => {
    // In a real app, this would call an API
    alert('Plan cancellation requested. It will be effective at the end of your billing cycle.')
    setShowCancelConfirm(false)
  }

  const calculateNewPrice = () => {
    // In a real app, calculate based on selections
    return selectedPlan.price
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link href="/customer/subscription" className="inline-flex items-center text-gray-600 hover:text-primary mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Subscription
            </Link>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Edit Your Plan</h1>
                <p className="text-gray-600">Customize your subscription settings</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleSaveChanges}
                  disabled={isSaving}
                  className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center"
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Current Plan & Actions */}
            <div className="lg:col-span-2">
              {/* Plan Selection */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg p-6 mb-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Select Plan</h2>
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span className="font-medium">Current: {currentPlan.name}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {planOptions.map(plan => (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPlan(plan)}
                      className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                        selectedPlan.id === plan.id
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                          <p className="text-sm text-gray-600">{plan.description}</p>
                        </div>
                        {plan.popular && (
                          <span className="px-3 py-1 bg-primary text-white rounded-full text-xs font-semibold">
                            Popular
                          </span>
                        )}
                      </div>
                      
                      <div className="mb-4">
                        <span className="text-2xl font-bold text-gray-900">Rs. {plan.price}</span>
                        <span className="text-gray-600">/{plan.duration}</span>
                      </div>
                      
                      <div className="space-y-2">
                        {plan.features.map((feature, index) => (
                          <div key={index} className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Delivery Schedule */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 mb-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Delivery Schedule</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Lunch Slot */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-4 flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-blue-500" />
                      Lunch Delivery
                    </h3>
                    <div className="space-y-2">
                      {deliverySlots.map(slot => (
                        <button
                          key={slot.id}
                          onClick={() => setLunchSlot(slot)}
                          disabled={!slot.available}
                          className={`w-full text-left p-3 rounded-lg border transition-colors ${
                            lunchSlot.id === slot.id
                              ? 'border-primary bg-primary/10'
                              : 'border-gray-200 hover:border-gray-300'
                          } ${!slot.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{slot.time}</span>
                            {!slot.available && (
                              <span className="text-xs text-red-500">Full</span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dinner Slot */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-4 flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-purple-500" />
                      Dinner Delivery
                    </h3>
                    <div className="space-y-2">
                      {deliverySlots.map(slot => (
                        <button
                          key={slot.id}
                          onClick={() => setDinnerSlot(slot)}
                          disabled={!slot.available}
                          className={`w-full text-left p-3 rounded-lg border transition-colors ${
                            dinnerSlot.id === slot.id
                              ? 'border-primary bg-primary/10'
                              : 'border-gray-200 hover:border-gray-300'
                          } ${!slot.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{slot.time}</span>
                            {!slot.available && (
                              <span className="text-xs text-red-500">Full</span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start">
                    <AlertCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-blue-700">
                        Delivery slots may change based on chef availability. We&apos;ll notify you of any changes.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Dietary Preferences */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-lg p-6 mb-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Dietary Preferences</h2>
                
                <div className="mb-6">
                  <h3 className="font-medium text-gray-900 mb-4">Dietary Restrictions</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {selectedPreferences.map(pref => (
                      <button
                        key={pref.id}
                        onClick={() => handlePreferenceToggle(pref.id)}
                        className={`p-3 rounded-lg border transition-colors flex items-center justify-center ${
                          pref.selected
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <span className="font-medium">{pref.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Spice Level */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Spice Level</h3>
                    <div className="space-y-3">
                      {spiceLevels.map(level => (
                        <button
                          key={level.level}
                          onClick={() => setSpiceLevel(level.level)}
                          className={`w-full text-left p-3 rounded-lg border transition-colors ${
                            spiceLevel === level.level
                              ? 'border-primary bg-primary/10'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="font-medium">{level.level}</div>
                          <div className="text-sm text-gray-600">{level.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Portion Size */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Portion Size</h3>
                    <div className="space-y-3">
                      {portionSizes.map(size => (
                        <button
                          key={size.size}
                          onClick={() => setPortionSize(size.size)}
                          className={`w-full text-left p-3 rounded-lg border transition-colors ${
                            portionSize === size.size
                              ? 'border-primary bg-primary/10'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="font-medium">{size.size}</div>
                          <div className="text-sm text-gray-600">{size.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Special Instructions */}
                <div className="mt-6">
                  <h3 className="font-medium text-gray-900 mb-4">Special Instructions</h3>
                  <textarea
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="Add any special requests, allergies, or preparation instructions..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-600"
                    rows={3}
                  />
                </div>
              </motion.div>
            </div>

            {/* Right Column - Summary & Actions */}
            <div className="space-y-6">
              {/* Plan Summary */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Plan Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Selected Plan</span>
                    <span className="font-medium">{selectedPlan.name}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Meals per Day</span>
                    <span className="font-medium">{selectedPlan.mealsPerDay}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lunch Delivery</span>
                    <span className="font-medium">{lunchSlot.time}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dinner Delivery</span>
                    <span className="font-medium">{dinnerSlot.time}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Spice Level</span>
                    <span className="font-medium">{spiceLevel}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Portion Size</span>
                    <span className="font-medium">{portionSize}</span>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-gray-900">Monthly Cost</span>
                      <span className="text-primary">Rs. {calculateNewPrice()}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Next billing: {currentPlan.nextBilling}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleSaveChanges}
                  disabled={isSaving}
                  className="w-full mt-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center justify-center"
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                      Updating Plan...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Update Plan
                    </>
                  )}
                </button>
              </motion.div>

              {/* Plan Actions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Plan Actions</h2>
                
                <div className="space-y-4">
                  {/* Pause Plan */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 text-orange-500 mr-3" />
                        <div>
                          <h3 className="font-medium text-gray-900">Pause Plan</h3>
                          <p className="text-sm text-gray-600">Temporarily stop deliveries</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setPausePlan(!pausePlan)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                          pausePlan ? 'bg-primary' : 'bg-gray-200'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                          pausePlan ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                    
                    {pausePlan && (
                      <div className="space-y-3 mt-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Pause Start Date
                          </label>
                          <input
                            type="date"
                            value={pauseStartDate}
                            onChange={(e) => setPauseStartDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Resume Date
                          </label>
                          <input
                            type="date"
                            value={pauseEndDate}
                            onChange={(e) => setPauseEndDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-600"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Change Billing */}
                  <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center">
                      <CreditCard className="w-5 h-5 text-blue-500 mr-3" />
                      <div>
                        <h3 className="font-medium text-gray-900">Update Payment</h3>
                        <p className="text-sm text-gray-600">Change payment method</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </button>

                  {/* Cancel Plan */}
                  <button
                    onClick={() => setShowCancelConfirm(true)}
                    className="w-full flex items-center justify-between p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors text-red-600"
                  >
                    <div className="flex items-center">
                      <XCircle className="w-5 h-5 mr-3" />
                      <div>
                        <h3 className="font-medium">Cancel Plan</h3>
                        <p className="text-sm">End your subscription</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>

              {/* Help & Support */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="font-semibold text-gray-900 mb-4">Need Help?</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <Shield className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-gray-700">FAQ & Support</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                  
                  <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <Bell className="w-5 h-5 text-purple-500 mr-3" />
                      <span className="text-gray-700">Notification Settings</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                  
                  <Link href="/customer/support">
                    <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <Settings className="w-5 h-5 text-gray-600 mr-3" />
                        <span className="text-gray-700">Contact Support</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </Link>
                </div>
              </motion.div>

              {/* Important Notes */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-yellow-50 border border-yellow-200 rounded-xl p-6"
              >
                <div className="flex items-start">
                  <AlertCircle className="w-6 h-6 text-yellow-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-900 mb-2">Important Notes</h4>
                    <ul className="space-y-2 text-sm text-yellow-700">
                      <li>• Changes take effect from next delivery</li>
                      <li>• Plan downgrades apply from next billing cycle</li>
                      <li>• Paused plans can be resumed anytime</li>
                      <li>• 24-hour notice required for cancellations</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Plan Confirmation Modal */}
      {showCancelConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-2xl max-w-md w-full"
          >
            <div className="p-6">
              <div className="flex items-center mb-4">
                <XCircle className="w-8 h-8 text-red-500 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">Cancel Subscription?</h3>
              </div>
              
              <p className="text-gray-600 mb-6">
                Are you sure you want to cancel your subscription? Your plan will remain active until {currentPlan.nextBilling}.
              </p>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-red-700">
                  <span className="font-semibold">Note:</span> You will lose access to:
                </p>
                <ul className="text-sm text-red-600 mt-2 space-y-1">
                  <li>• Priority delivery benefits</li>
                  <li>• Subscription discounts</li>
                  <li>• Free delivery on all orders</li>
                  <li>• Customizable meal plans</li>
                </ul>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCancelConfirm(false)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Keep Plan
                </button>
                <button
                  onClick={handleCancelPlan}
                  className="flex-1 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
                >
                  Cancel Plan
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}