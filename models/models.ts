export interface Type {
  id: number
  type: string
  description: string
}
export interface FoodDrink {
  id: number
  budget: number
  stock: Stock[]
}

export interface Stock {
  id: string
  name: string
  price: number
}
