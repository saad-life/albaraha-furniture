import { supabase } from './supabase'
import type { Product, GalleryItem, UserProfile, Order } from '../types'

// Products API
export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching products:', error)
      return []
    }

    return data || []
  },

  getByCategory: async (category: string): Promise<Product[]> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false })

    if (error) {
      console.error(`Error fetching products in category ${category}:`, error)
      return []
    }

    return data || []
  },

  getById: async (id: string): Promise<Product | null> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error(`Error fetching product with id ${id}:`, error)
      return null
    }

    return data
  },
}

// Gallery API
export const galleryApi = {
  getAll: async (): Promise<GalleryItem[]> => {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching gallery items:', error)
      return []
    }

    return data || []
  },

  getByCategory: async (category: string): Promise<GalleryItem[]> => {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false })

    if (error) {
      console.error(`Error fetching gallery items in category ${category}:`, error)
      return []
    }

    return data || []
  },
}

// User Profile API
export const profileApi = {
  get: async (userId: string): Promise<UserProfile | null> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      console.error(`Error fetching profile for user ${userId}:`, error)
      return null
    }

    return data
  },

  update: async (userId: string, updates: Partial<UserProfile>): Promise<UserProfile | null> => {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()

    if (error) {
      console.error(`Error updating profile for user ${userId}:`, error)
      return null
    }

    return data
  },
}

// Orders API
export const ordersApi = {
  getByUser: async (userId: string): Promise<Order[]> => {
    const { data, error } = await supabase
      .from('orders')
      .select('*, items:order_items(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error(`Error fetching orders for user ${userId}:`, error)
      return []
    }

    return data || []
  },

  getById: async (orderId: string): Promise<Order | null> => {
    const { data, error } = await supabase
      .from('orders')
      .select('*, items:order_items(*)')
      .eq('id', orderId)
      .single()

    if (error) {
      console.error(`Error fetching order ${orderId}:`, error)
      return null
    }

    return data
  },
}