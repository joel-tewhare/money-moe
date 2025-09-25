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
  name: string
  price: number
  image: string
}

export interface Theme {
  id: number
  hex: string
  description: string
}
