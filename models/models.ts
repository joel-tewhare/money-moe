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
  image: string
}

export interface Theme {
  id: number
  hex: string
  description: string
}

export interface StoreStock {
  id: number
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

export interface StorePos {
  storeId: number
  storeName: string
  productOption: string
  themeHex: string
  stock: PosProduct[]
}

export interface PosProduct {
  productId: number
  productName: string
  productImage: string
  retailPrice: number
  quantity: number
}

export interface Checkout {
  storeId: number
  cart: PosProduct[]
}

export interface SaleConfirm {
  storeId: number
  saleId: number
}
