'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  HelpCircle, 
  FileText, 
  Shield,
  Clock,
  CheckCircle,
  ChevronRight,
  Search,
  Send,
  AlertCircle
} from 'lucide-react'

const faqs = [
  {
    id: 1,
    question: 'How do I place an order?',
    answer: 'Simply browse meals, add to cart, and checkout. You can also subscribe for daily meals.',
    category: 'Ordering'
  },
  {
    id: 2,
    question: 'What are the delivery hours?',
    answer: 'We deliver from 11 AM to 11 PM daily. You can choose your preferred delivery slot during checkout.',
    category: 'Delivery'
  },
  {
    id: 3,
    question: 'Can I modify or cancel my order?',
    answer: 'You can modify orders up to 2 hours before delivery. Cancellations are accepted up to 1 hour before delivery.',
    category: 'Orders'
  },
  {
    id: 4,
    question: 'How do I change my subscription?',
    answer: 'Go to your subscription page, click on "Manage Subscription", and make the desired changes.',
    category: 'Subscription'
  },
  {
    id: 5,
    question: 'What if I have food allergies?',
    answer: 'You can specify allergies in your profile. Our chefs will avoid those ingredients in your meals.',
    category: 'Dietary'
  },
  {
    id: 6,
    question: 'How do I become a home chef?',
    answer: 'Click on "Become a Chef" in the header and fill out the application form. We\'ll contact you within 48 hours.',
    category: 'Chef'
  }
]

const supportChannels = [
  {
    icon: Phone,
    title: 'Phone Support',
    description: 'Call us for immediate assistance',
    contact: '+92 300 1234567',
    hours: '24/7 Available',
    color: 'bg-blue-500'
  },
  {
    icon: MessageSquare,
    title: 'Live Chat',
    description: 'Chat with our support team',
    contact: 'Start Chat Now',
    hours: '9 AM - 11 PM',
    color: 'bg-green-500'
  },
  {
    icon: Mail,
    title: 'Email Support',
    description: 'Send us an email',
    contact: 'support@meal-mate.pk',
    hours: 'Response within 2 hours',
    color: 'bg-purple-500'
  }
]

export default function SupportPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const categories = ['all', 'Ordering', 'Delivery', 'Orders', 'Subscription', 'Dietary', 'Chef', 'Payment']

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert('Your message has been sent! We\'ll respond within 2 hours.')
    setMessage('')
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">How can we help you?</h1>
            <p className="text-xl text-white/90 mb-8">
              Get quick answers to your questions or contact our support team
            </p>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for help articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Quick Support Channels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {supportChannels.map((channel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className={`${channel.color} text-white p-3 rounded-lg mr-4`}>
                    <channel.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{channel.title}</h3>
                    <p className="text-sm text-gray-600">{channel.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-gray-700">
                    <span className="font-medium mr-2">Contact:</span>
                    {channel.contact}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    {channel.hours}
                  </div>
                </div>
                <button className="w-full mt-4 py-2 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-colors">
                  {channel.icon === MessageSquare ? 'Start Chat' : 'Contact Now'}
                </button>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
                <p className="text-gray-600">Quick answers to common questions</p>
              </div>
              <div className="flex items-center text-green-600">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span>24/7 Support Available</span>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium mr-3">
                            {faq.category}
                          </span>
                          <h3 className="font-semibold text-gray-900">{faq.question}</h3>
                        </div>
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                      <HelpCircle className="w-5 h-5 text-gray-400 ml-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-600">
                    <option>Select an issue</option>
                    <option>Order Issue</option>
                    <option>Delivery Problem</option>
                    <option>Subscription Query</option>
                    <option>Payment Issue</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your issue in detail..."
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-600"
                    required
                  />
                </div>

                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5" />
                  <p className="text-sm text-gray-600">
                    Our team typically responds within 2 hours during business hours.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Right Column - Resources */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Help Resources */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Help Resources</h3>
                <div className="space-y-3">
                  <Link href="/support/refund-policy">
                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-gray-400 mr-3" />
                        <span className="text-gray-700">Refund Policy</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </Link>
                  
                  <Link href="/support/privacy-policy">
                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <Shield className="w-5 h-5 text-gray-400 mr-3" />
                        <span className="text-gray-700">Privacy Policy</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </Link>
                  
                  <Link href="/support/terms">
                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-gray-400 mr-3" />
                        <span className="text-gray-700">Terms of Service</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </Link>
                </div>
              </div>

              {/* Quick Tips */}
              <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold text-xl mb-4">Quick Tips</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>Check your order status in "My Orders"</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>Update dietary preferences in your profile</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>Use promo code MEALMATE10 for 10% off</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>Subscribe for free delivery on all orders</span>
                  </li>
                </ul>
              </div>

              {/* Emergency Contact */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <div className="flex items-start">
                  <AlertCircle className="w-6 h-6 text-red-500 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-red-900 mb-2">Emergency Contact</h4>
                    <p className="text-red-700 text-sm mb-2">
                      For urgent food safety or delivery emergencies
                    </p>
                    <p className="font-bold text-red-900">+92 300 7654321</p>
                    <p className="text-xs text-red-600 mt-1">24/7 Emergency Line</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Business Info */}
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">MealMate Karachi</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We&apos;re committed to providing the best food delivery experience in Karachi. 
              Your satisfaction is our top priority.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="font-semibold text-gray-900">Office Address</p>
                <p className="text-gray-600">DHA Phase 6, Karachi, Pakistan</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Business Hours</p>
                <p className="text-gray-600">Monday - Sunday: 9 AM - 11 PM</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Email</p>
                <p className="text-gray-600">contact@meal-mate.pk</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}