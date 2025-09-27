import knex from 'knex'
import config from './knexfile.js'
import { StockOption, Theme, Type } from '../../models/models.js'

type Environment = 'development' | 'production' | 'test'
const env = (process.env.NODE_ENV as Environment) || 'development'

const connection = knex(config[env])

export async function getAllTypes(): Promise<Type[]> {
  const types = await connection('product_option').select(
    'id',
    'type',
    'description',
  )

  return types
}

export async function getStockById(id: number): Promise<StockOption | null> {
  //single out product type
  const selectedStock = await connection('product_option')
    .where({ id })
    .select()
    .first()

  //check to control errors
  if (!selectedStock) {
    return null
  }

  //single out products based on type
  const selectedProducts = await connection('products').where({
    product_option_id: id,
  })

  //object to mirror StockOption type
  const result: StockOption = {
    id: selectedStock.id,
    type: selectedStock.type,
    description: selectedStock.description,
    budget: selectedStock.budget,
    stock: selectedProducts,
  }

  return result
}

export async function getAllThemes(): Promise<Theme[]> {
  const themes = await connection('theme').select()
  return themes
}

export default connection
