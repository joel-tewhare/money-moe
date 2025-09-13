import * as fs from 'node:fs/promises'
import type { StockOption, Type } from './models/models'

export async function getAllTypes(): Promise<Type[]> {
  try {
    const json = await fs.readFile('./client/data/types.json', 'utf-8')
    const data = JSON.parse(json)
    return data
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.log('getting types failed')
    }
    return []
    //returning empty array satisfies the promise of Type[] but hides if there is an actual error returning data - could safety here be improved?
  }
}

export async function getAllStock(): Promise<StockOption[]> {
  try {
    const json = await fs.readFile('./client/data/stock.json', 'utf-8')
    const data = JSON.parse(json)
    return data
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.log('getting stock failed')
    }
    return []
  }
}
