// src/lib/data.ts - CLEAN AND ORGANIZED VERSION

// ==================== INTERFACES ====================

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
  preparationTime?: string
  cuisine?: string
}

export interface Chef {
  id: number
  name: string
  specialty: string
  rating: number
  distance: string
  deliveryTime: string
  image: string
  verified: boolean
  totalMeals: number
  location: string
  experience: string
}

export interface CustomerStats {
  mealsOrdered: number
  caloriesConsumed: number
  moneySaved: number
  favoriteChefs: number
}

export interface DashboardStats {
  activeOrders: number
  subscriptionDays: number
  walletBalance: string
  rewardPoints: number
}

export interface UpcomingOrder {
  id: number
  meal: string
  chef: string
  date: string
  status: 'preparing' | 'scheduled' | 'delivered' | 'cancelled'
  price: number
  image: string
}

export interface CartItem {
  id: number
  meal: Meal
  quantity: number
  specialInstructions?: string
}

export interface SubscriptionPlan {
  id: number
  name: string
  description: string
  price: number
  duration: 'daily' | 'weekly' | 'monthly'
  mealsPerDay: number
  features: string[]
  popular?: boolean
}

export interface QuickAction {
  label: string
  icon: string
  href: string
}

export interface DashboardTab {
  id: string
  label: string
  icon: string
}

export interface MealCategory {
  id: string
  name: string
}

export interface CustomerAddress {
  id: number
  name: string
  address: string
  isDefault: boolean
}

export interface PaymentMethod {
  id: number
  type: string
  lastFour?: string
  expiry?: string
  number?: string
  isDefault: boolean
}

export interface OrderHistoryItem {
  id: number
  orderNumber: string
  date: string
  items: string[]
  total: number
  status: string
}

// ==================== DATA EXPORTS ====================

// 1. CUSTOMER STATS
export const customerStats: CustomerStats = {
  mealsOrdered: 42,
  caloriesConsumed: 24500,
  moneySaved: 8500,
  favoriteChefs: 3
}

// 2. DASHBOARD STATS
export const dashboardStats: DashboardStats = {
  activeOrders: 2,
  subscriptionDays: 28,
  walletBalance: 'Rs. 1,250',
  rewardPoints: 1420
}

// 3. UPCOMING ORDERS
export const upcomingOrders: UpcomingOrder[] = [
  {
    id: 1,
    meal: 'Salad',
    chef: 'Chef Aisha Khan',
    date: 'Today, 7:00 PM',
    status: 'preparing',
    price: 450,
    image: 'https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg'
  },
  {
    id: 2,
    meal: 'Vegetable Pulao',
    chef: 'Chef Fatima Ahmed',
    date: 'Tomorrow, 1:00 PM',
    status: 'scheduled',
    price: 350,
    image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 3,
    meal: 'Beef Karahi',
    chef: 'Chef Ali Raza',
    date: 'Tomorrow, 8:00 PM',
    status: 'scheduled',
    price: 550,
    image: 'https://images.pexels.com/photos/35463935/pexels-photo-35463935.jpeg'
  }
]

// 4. MEALS DATA
export const featuredMeals: Meal[] = [
  {
    id: 1,
    title: 'Chicken Biryani',
    description: 'Traditional Pakistani biryani with aromatic rice and tender chicken',
    price: 450,
    calories: 650,
    rating: 4.8,
    image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Aisha',
    tags: ['Spicy', 'Non-Veg', 'Popular'],
    preparationTime: '40 mins',
    cuisine: 'Pakistani'
  },
  {
    id: 2,
    title: 'Vegetable Pulao',
    description: 'Mixed vegetable rice with aromatic spices',
    price: 350,
    calories: 450,
    rating: 4.5,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Fatima',
    tags: ['Vegetarian', 'Healthy'],
    preparationTime: '30 mins',
    cuisine: 'Pakistani'
  },
  {
    id: 3,
    title: 'Beef Karahi',
    description: 'Spicy beef curry cooked in traditional karahi',
    price: 550,
    calories: 720,
    rating: 4.9,
    image: 'https://images.pexels.com/photos/65175/pexels-photo-65175.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Ali',
    tags: ['Spicy', 'Non-Veg', 'Chef Special'],
    preparationTime: '45 mins',
    cuisine: 'Pakistani'
  },
  {
    id: 4,
    title: 'Chicken Tikka',
    description: 'Grilled chicken pieces marinated in spices',
    price: 480,
    calories: 420,
    rating: 4.7,
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Bilal',
    tags: ['Grilled', 'Non-Veg'],
    preparationTime: '35 mins',
    cuisine: 'Pakistani'
  },
  {
    id: 5,
    title: 'Daal Makhani',
    description: 'Creamy black lentils cooked with butter',
    price: 320,
    calories: 380,
    rating: 4.6,
    image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Sara',
    tags: ['Vegetarian', 'Creamy'],
    preparationTime: '50 mins',
    cuisine: 'Indian'
  },
  {
    id: 6,
    title: 'Seekh Kabab',
    description: 'Minced meat kababs with traditional spices',
    price: 520,
    calories: 580,
    rating: 4.8,
    image: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Raza',
    tags: ['BBQ', 'Non-Veg'],
    preparationTime: '25 mins',
    cuisine: 'Pakistani'
  }
]

export const allMeals: Meal[] = [
  ...featuredMeals,
  {
    id: 7,
    title: 'Chicken Handi',
    description: 'Chicken cooked in clay pot with creamy sauce',
    price: 580,
    calories: 680,
    rating: 4.9,
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Ahmed',
    tags: ['Creamy', 'Non-Veg', 'Special'],
    preparationTime: '40 mins',
    cuisine: 'Pakistani'
  },
  {
    id: 8,
    title: 'Palak Paneer',
    description: 'Spinach curry with Indian cottage cheese',
    price: 380,
    calories: 420,
    rating: 4.5,
    image: 'https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg?auto=compress&cs=tinysrgb&w=600',
    chef: 'Chef Naveed',
    tags: ['Vegetarian', 'Healthy'],
    preparationTime: '35 mins',
    cuisine: 'Indian'
  }
]

// 5. CHEFS DATA
export const chefs: Chef[] = [
  {
    id: 1,
    name: 'Chef Aisha Khan',
    specialty: 'Traditional Pakistani',
    rating: 4.8,
    distance: '1.2 km',
    deliveryTime: '25-35 min',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 24,
    location: 'North Karachi',
    experience: '8 years'
  },
  {
    id: 2,
    name: 'Chef Fatima Ahmed',
    specialty: 'Healthy & Diet Meals',
    rating: 4.6,
    distance: '2.1 km',
    deliveryTime: '30-40 min',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 18,
    location: 'DHA Phase 5',
    experience: '6 years'
  },
  {
    id: 3,
    name: 'Chef Ali Raza',
    specialty: 'BBQ & Grills',
    rating: 4.9,
    distance: '3.5 km',
    deliveryTime: '35-45 min',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 32,
    location: 'Gulshan',
    experience: '10 years'
  },
  {
    id: 4,
    name: 'Chef Sara Khan',
    specialty: 'Vegetarian & Vegan',
    rating: 4.7,
    distance: '2.8 km',
    deliveryTime: '25-35 min',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 22,
    location: 'Clifton',
    experience: '5 years'
  },
  {
    id: 5,
    name: 'Chef Bilal Ahmed',
    specialty: 'Seafood Specialties',
    rating: 4.8,
    distance: '4.2 km',
    deliveryTime: '40-50 min',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 28,
    location: 'Korangi',
    experience: '7 years'
  },
  {
    id: 6,
    name: 'Chef Salar',
    specialty: 'Traditional Mughlai',
    rating: 4.9,
    distance: '3.1 km',
    deliveryTime: '35-45 min',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=600',
    verified: true,
    totalMeals: 35,
    location: 'Bahadurabad',
    experience: '12 years'
  }
]

// Featured Chefs (shorter list for homepage)
export const featuredChefs: Chef[] = chefs.slice(0, 3)

// Nearby Chefs (same as featured for now)
export const nearbyChefs: Chef[] = featuredChefs

// 6. CATEGORIES & FILTERS
export const mealCategories: MealCategory[] = [
  { id: 'all', name: 'All' },
  { id: 'vegetarian', name: 'Vegetarian' },
  { id: 'non-veg', name: 'Non-Veg' },
  { id: 'low-calorie', name: 'Low Calorie' },
  { id: 'high-protein', name: 'High Protein' },
  { id: 'spicy', name: 'Spicy' },
  { id: 'budget', name: 'Budget' },
  { id: 'chef-special', name: 'Chef Special' }
]

export const cuisineTypes: string[] = [
  'Pakistani', 'Indian', 'Chinese', 'Italian', 'BBQ', 'Fast Food', 'Healthy'
]

// 7. SUBSCRIPTION PLANS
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
    popular: true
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

// 8. CART ITEMS
export const cartItems: CartItem[] = [
  {
    id: 1,
    meal: featuredMeals[0],
    quantity: 2,
    specialInstructions: 'Extra spicy please'
  },
  {
    id: 2,
    meal: featuredMeals[1],
    quantity: 1,
    specialInstructions: 'Less oil'
  }
]

// 9. ORDER HISTORY
export const orderHistory: OrderHistoryItem[] = [
  {
    id: 1,
    orderNumber: 'ORD-001',
    date: '2024-01-15',
    items: ['Chicken Biryani', 'Raita'],
    total: 950,
    status: 'delivered'
  },
  {
    id: 2,
    orderNumber: 'ORD-002',
    date: '2024-01-14',
    items: ['Beef Karahi', 'Naan'],
    total: 750,
    status: 'delivered'
  },
  {
    id: 3,
    orderNumber: 'ORD-003',
    date: '2024-01-13',
    items: ['Vegetable Pulao'],
    total: 350,
    status: 'cancelled'
  }
]

// 10. CUSTOMER ADDRESSES
export const customerAddresses: CustomerAddress[] = [
  {
    id: 1,
    name: 'Home',
    address: 'House 123, Street 45, DHA Phase 6, Karachi',
    isDefault: true
  },
  {
    id: 2,
    name: 'Office',
    address: 'Office 456, Business Center, Clifton, Karachi',
    isDefault: false
  }
]

// 11. PAYMENT METHODS
export const paymentMethods: PaymentMethod[] = [
  {
    id: 1,
    type: 'credit_card',
    lastFour: '4242',
    expiry: '12/25',
    isDefault: true
  },
  {
    id: 2,
    type: 'easypaisa',
    number: '0300-1234567',
    isDefault: false
  }
]

// 12. WEEKLY MEAL PLAN
export const weeklyMealPlan = [
  { day: 'Monday', lunch: 'Chicken Biryani', dinner: 'Vegetable Pulao', calories: 1100, status: 'Confirmed' },
  { day: 'Tuesday', lunch: 'Beef Karahi', dinner: 'Daal Chawal', calories: 1250, status: 'Confirmed' },
  { day: 'Wednesday', lunch: 'Fish Fry', dinner: 'Chicken Korma', calories: 1000, status: 'Pending' },
  { day: 'Thursday', lunch: 'Vegetable Pulao', dinner: 'Beef Nihari', calories: 1350, status: 'Confirmed' },
  { day: 'Friday', lunch: 'Chicken Korma', dinner: 'BBQ Platter', calories: 1500, status: 'Pending' }
]

// 13. QUICK ACTIONS
export const quickActions: QuickAction[] = [
  { label: 'Meal Planner', icon: 'Calendar', href: '/customer/meal-planner' },
  { label: 'My Subscription', icon: 'Package', href: '/customer/subscription' },
  { label: 'Order History', icon: 'ShoppingBag', href: '/customer/orders' },
  { label: 'Favorites', icon: 'Heart', href: '/customer/favorites' }
]

// 14. DASHBOARD TABS
export const dashboardTabs: DashboardTab[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'meals', label: 'Meals', icon: '🍽️' },
  { id: 'planner', label: 'Planner', icon: '📅' },
  { id: 'subscription', label: 'Subscription', icon: '🔄' },
  { id: 'profile', label: 'Profile', icon: '👤' }
]

// 15. RECOMMENDED MEALS (For dashboard)
export const recommendedMeals: Meal[] = [
  {
    id: 101,
    title: 'Chicken Korma',
    description: 'Mild creamy curry with tender chicken',
    price: 480,
    calories: 520,
    rating: 4.7,
    image: 'https://images.pexels.com/photos/34217292/pexels-photo-34217292.jpeg',
    chef: 'Chef Sara',
    tags: ['Mild', 'Creamy', 'Non-Veg'],
    preparationTime: '35 mins',
    cuisine: 'Pakistani'
  },
  {
    id: 102,
    title: 'Daal Chawal',
    description: 'Traditional lentil curry with rice',
    price: 300,
    calories: 420,
    rating: 4.5,
    image: 'https://images.pexels.com/photos/12737914/pexels-photo-12737914.jpeg',
    chef: 'Chef Naveed',
    tags: ['Vegetarian', 'Comfort Food'],
    preparationTime: '30 mins',
    cuisine: 'Pakistani'
  },
  {
    id: 103,
    title: 'Fish Fry',
    description: 'Crispy fried fish with spices',
    price: 520,
    calories: 480,
    rating: 4.8,
    image: 'https://images.pexels.com/photos/14831530/pexels-photo-14831530.jpeg',
    chef: 'Chef Bilal',
    tags: ['Seafood', 'Spicy'],
    preparationTime: '25 mins',
    cuisine: 'Pakistani'
  }
]

// ==================== HELPER FUNCTIONS ====================

// Calculate cart total
export const calculateCartTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + (item.meal.price * item.quantity), 0)
}

// Filter meals by category
export const filterMealsByCategory = (meals: Meal[], categoryId: string): Meal[] => {
  if (categoryId === 'all') return meals
  
  return meals.filter(meal => {
    switch(categoryId) {
      case 'vegetarian': return meal.tags.includes('Vegetarian')
      case 'non-veg': return meal.tags.includes('Non-Veg')
      case 'low-calorie': return meal.calories < 500
      case 'high-protein': return meal.calories > 600
      case 'spicy': return meal.tags.includes('Spicy')
      case 'budget': return meal.price < 400
      case 'chef-special': return meal.tags.includes('Chef Special')
      default: return true
    }
  })
}

// Sort meals by criteria
export const sortMeals = (meals: Meal[], sortBy: string): Meal[] => {
  const sorted = [...meals]
  switch(sortBy) {
    case 'price-low': return sorted.sort((a, b) => a.price - b.price)
    case 'price-high': return sorted.sort((a, b) => b.price - a.price)
    case 'rating': return sorted.sort((a, b) => b.rating - a.rating)
    case 'calories-low': return sorted.sort((a, b) => a.calories - b.calories)
    case 'calories-high': return sorted.sort((a, b) => b.calories - a.calories)
    case 'popular': return sorted.sort((a, b) => b.rating - a.rating)
    default: return sorted
  }
}
