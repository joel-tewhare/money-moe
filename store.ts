// import * as fs from 'node:fs/promises'
// import type { StockOption, Theme, Type } from './models/models'

// export async function getAllTypes(): Promise<Type[]> {
//   try {
//     const json = await fs.readFile('./client/data/types.json', 'utf-8')
//     const data = JSON.parse(json)
//     return data
//   } catch (error: unknown) {
//     if (error instanceof Error) {
//       console.error(error.message)
//     } else {
//       console.log('getting types failed')
//     }
//     return []
//     //returning empty array satisfies the promise of Type[] but hides if there is an actual error returning data - could safety here be improved?
//   }
// }

// export async function getAllStock(): Promise<StockOption[]> {
//   try {
//     const json = await fs.readFile('./client/data/stock.json', 'utf-8')
//     const data = JSON.parse(json)
//     return data
//   } catch (error: unknown) {
//     if (error instanceof Error) {
//       console.error(error.message)
//     } else {
//       console.log('getting stock failed')
//     }
//     return []
//   }
// }

// export async function getStockById(id: number): Promise<StockOption | null> {
//   const allStock = await getAllStock()
//   const selectedStock = allStock.find((option) => option.id === id)

//   return selectedStock ?? null
// }

//new learning: ?? - a tidy way to say, give me what's on the left. If there isn't anything, give me null
//returning null instead of an error means when the data is passed back to the route, it can catch an error if it receives a null object

// export async function getAllThemes(): Promise<Theme[]> {
//   try {
//     const json = await fs.readFile('./client/data/themes.json', 'utf-8')
//     const data = JSON.parse(json)
//     return data
//   } catch (error: unknown) {
//     if (error instanceof Error) {
//       console.error(error.message)
//     } else {
//       console.log('getting themes failed')
//     }
//     return []
//   }
// }
