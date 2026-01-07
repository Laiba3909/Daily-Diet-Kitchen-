'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  ChefHat, 
  Upload, 
  Camera, 
  Shield, 
  Banknote,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { chefRequirements } from '../../lib/data'

export default function ChefSignupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    
    // Step 2: Kitchen Info
    kitchenName: '',
    address: '',
    cnic: '',
    experience: '',
    specialty: '',
    
    // Step 3: Bank Details
    bankName: '',
    accountTitle: '',
    accountNumber: '',
    iban: '',
  })
  const [kitchenPhotos, setKitchenPhotos] = useState<File[]>([])
  const [cnicPhotos, setCnicPhotos] = useState<File[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'kitchen' | 'cnic') => {
    const files = e.target.files
    if (files) {
      const fileArray = Array.from(files)
      if (type === 'kitchen') {
        setKitchenPhotos(prev => [...prev, ...fileArray])
      } else {
        setCnicPhotos(prev => [...prev, ...fileArray])
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      // Submit form
      console.log('Form submitted:', formData)
      router.push('/chef/onboarding/pending')
    }
  }

  const steps = [
    { number: 1, title: 'Personal Info', icon: <ChefHat className="w-5 h-5" /> },
    { number: 2, title: 'Kitchen Details', icon: <Shield className="w-5 h-5" /> },
    { number: 3, title: 'Bank Info', icon: <Banknote className="w-5 h-5" /> },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-background py-12">
      <div className="container-custom max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {steps.map((s) => (
              <div key={s.number} className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2
                  ${step >= s.number ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'}`}>
                  {s.icon}
                </div>
                <span className={`text-sm font-medium ${step >= s.number ? 'text-primary' : 'text-gray-400'}`}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: '0%' }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Become a Home Chef
            </h1>
            <p className="text-gray-600">
              Share your culinary talents and earn from your kitchen
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password *
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password *
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Years of Cooking Experience *
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="">Select experience</option>
                      <option value="1-2">1-2 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5+">5+ years</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Kitchen & Verification</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Kitchen Name *
                      </label>
                      <input
                        type="text"
                        name="kitchenName"
                        value={formData.kitchenName}
                        onChange={handleChange}
                        className="input-field"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CNIC Number *
                      </label>
                      <input
                        type="text"
                        name="cnic"
                        value={formData.cnic}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="XXXXX-XXXXXXX-X"
                        required
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Complete Address *
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="input-field h-32"
                        required
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cooking Specialty *
                      </label>
                      <input
                        type="text"
                        name="specialty"
                        value={formData.specialty}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="e.g., Traditional Pakistani, BBQ, Healthy Meals"
                        required
                      />
                    </div>
                  </div>

                  {/* CNIC Photos */}
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                      CNIC Photos (Front & Back) *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                        <input
                          type="file"
                          id="cnic-front"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => handlePhotoUpload(e, 'cnic')}
                        />
                        <label htmlFor="cnic-front" className="cursor-pointer">
                          <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                          <p className="text-gray-600">Upload CNIC Front</p>
                          <p className="text-sm text-gray-500 mt-1">JPG, PNG up to 5MB</p>
                        </label>
                      </div>
                      
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                        <input
                          type="file"
                          id="cnic-back"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => handlePhotoUpload(e, 'cnic')}
                        />
                        <label htmlFor="cnic-back" className="cursor-pointer">
                          <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                          <p className="text-gray-600">Upload CNIC Back</p>
                          <p className="text-sm text-gray-500 mt-1">JPG, PNG up to 5MB</p>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Kitchen Photos */}
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                      Kitchen Photos (Minimum 3) *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[1, 2, 3].map((num) => (
                        <div key={num} className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                          <input
                            type="file"
                            id={`kitchen-${num}`}
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => handlePhotoUpload(e, 'kitchen')}
                          />
                          <label htmlFor={`kitchen-${num}`} className="cursor-pointer">
                            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                            <p className="text-gray-600">Kitchen Photo {num}</p>
                            <p className="text-sm text-gray-500 mt-1">Show cooking area</p>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Verification Requirements</h3>
                    <ul className="space-y-3">
                      {chefRequirements.map((req, index) => (
                        <li key={index} className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-primary mr-3" />
                          <span className="text-gray-600">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Bank Account Details</h2>
                
                <div className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                    <div className="flex items-start">
                      <AlertCircle className="w-6 h-6 text-blue-600 mr-3 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-2">Secure Information</h4>
                        <p className="text-blue-700 text-sm">
                          Your bank details are encrypted and securely stored. This information is only used for processing your payments.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bank Name *
                      </label>
                      <select
                        name="bankName"
                        value={formData.bankName}
                        onChange={handleChange}
                        className="input-field"
                        required
                      >
                        <option value="">Select Bank</option>
                        <option value="HBL">HBL</option>
                        <option value="UBL">UBL</option>
                        <option value="MCB">MCB</option>
                        <option value="Allied">Allied Bank</option>
                        <option value="Standard">Standard Chartered</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Account Title *
                      </label>
                      <input
                        type="text"
                        name="accountTitle"
                        value={formData.accountTitle}
                        onChange={handleChange}
                        className="input-field"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Account Number *
                      </label>
                      <input
                        type="text"
                        name="accountNumber"
                        value={formData.accountNumber}
                        onChange={handleChange}
                        className="input-field"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        IBAN *
                      </label>
                      <input
                        type="text"
                        name="iban"
                        value={formData.iban}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="PKXX XXXX XXXX XXXX XXXX XXXX"
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Payment Information</h3>
                    <ul className="space-y-3">
                      <li className="flex justify-between">
                        <span className="text-gray-600">Payment Schedule</span>
                        <span className="font-semibold">Weekly (Every Monday)</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Processing Fee</span>
                        <span className="font-semibold">2.5% per transaction</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Minimum Withdrawal</span>
                        <span className="font-semibold">Rs. 1,000</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Payment Method</span>
                        <span className="font-semibold">Direct Bank Transfer</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-12 pt-8 border-t">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn-secondary"
                >
                  Back
                </button>
              ) : (
                <div></div>
              )}
              
              <button
                type="submit"
                className="btn-primary"
              >
                {step === 3 ? 'Submit Application' : 'Continue'}
              </button>
            </div>
          </form>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-gray-50 rounded-xl p-6">
          <div className="flex items-start">
            <Shield className="w-6 h-6 text-primary mr-4 mt-1" />
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Why Verification is Required</h4>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                  Ensures food safety and hygiene standards
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                  Builds trust with customers
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                  Required for secure payment processing
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                  Typically takes 24-48 hours for approval
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}