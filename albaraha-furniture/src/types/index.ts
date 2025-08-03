// User related types
export interface UserProfile {
  id: string
  email: string
  full_name?: string
  phone?: string
  created_at: string
}

// Product related types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image_url: string
  created_at: string
}

// Order related types
export interface OrderItem {
  id: string
  product_id: string
  product_name: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  user_id: string
  status: 'pending' | 'processing' | 'delivered' | 'cancelled'
  total: number
  items: OrderItem[]
  created_at: string
}

// Gallery related types
export interface GalleryItem {
  id: string
  title: string
  description: string
  category: string
  image_url: string
}

// Contact form types
export interface ContactFormData {
  name: string
  email: string
  message: string
}