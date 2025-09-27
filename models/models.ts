export interface Type {
  id: number
  type: string
  description: string
}
export interface StockOption {
  id: number
  type: string
  description: string
  budget: number
  stock: Stock[]
}

export interface Stock {
  id: number
  productName: string
  costPrice: number
  quantity: number
  retailPrice: number
  image: string
}

export interface Theme {
  id: number
  hex: string
  description: string
}

export interface Product {
  id: number
  productName: string
  costPrice: number
  quantity: number
  retailPrice: number
  image: string
}

//draft types for upcoming finaliseButton component
export interface StoreProfile {
  name: string
  theme: string
  productOptionId: number
  products: Product[]
}
