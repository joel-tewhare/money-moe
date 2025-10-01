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

interface StoreStock {
  productId: number
  quantity: number
  retailPrice: number
}

export interface StoreProfile {
  name: string
  productOptionId: number
  themeId: number
  stock: StoreStock[]
}

export interface StoreConfirm {
  storeId: number
}
