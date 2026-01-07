export interface Meal {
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

export interface Chef {
  id: number
  name: string
  specialty: string
  rating: number
  deliveryTime: string
  image: string
  verified: boolean
  totalMeals: number
}

// In the SubscriptionPlan interface, add popular property
export interface SubscriptionPlan {
  id: number
  name: string
  description: string
  price: number
  duration: 'daily' | 'weekly' | 'monthly'
  mealsPerDay: number
  features: string[]
  popular?: boolean  // Make this optional with ?
}

// Then in your subscriptionPlans array, add popular: true to the professional plan:
export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 1,
    name: 'Student Budget',
    description: 'Perfect for students on a budget',
    price: 2999,
    duration: 'monthly',
    mealsPerDay: 2,
    features: ['Lunch + Dinner', '20% discount', 'Free delivery', 'Flexible schedule']
  },
  {
    id: 2,
    name: 'Professional',
    description: 'For working professionals',
    price: 4999,
    duration: 'monthly',
    mealsPerDay: 2,
    features: ['Lunch + Dinner', 'Priority delivery', 'Customizable menu', 'Nutrition tracking'],
    popular: true  // Add this line
  },
  {
    id: 3,
    name: 'Family Pack',
    description: 'Feed the whole family',
    price: 8999,
    duration: 'monthly',
    mealsPerDay: 3,
    features: ['3 meals per day', 'Family portions', 'Weekly menu planning', 'Special discounts']
  },
  {
    id: 4,
    name: 'Lunch Only',
    description: 'Perfect for office lunch',
    price: 1999,
    duration: 'monthly',
    mealsPerDay: 1,
    features: ['Lunch only', 'Fresh daily', 'Office delivery', '10% discount']
  }
]

export const mealCategories = [
  'All',
  'Vegetarian',
  'Non-Veg',
  'Low Calorie',
  'High Protein',
  'Spicy',
  'Budget',
  'Chef Special'
]



export const chefRequirements = [
  'Valid CNIC',
  'Kitchen photos',
  'Food handling certificate',
  'Bank account details',
  'Menu with prices',
  'Hygiene standards compliance'
]