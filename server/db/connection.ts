import knex from 'knex'
import config from './knexfile.js'
import {
  PosProduct,
  SaleConfirm,
  Stock,
  StockOption,
  StoreConfirm,
  StorePos,
  StoreStock,
  Theme,
  Type,
} from '../../models/models.js'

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

export async function getAllStock(): Promise<Stock[]> {
  const products = await connection('products').select(
    'id',
    'product_name as productName',
    'cost_price as costPrice',
    'image',
  )

  return products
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
  const selectedProducts = await connection('products')
    .where({
      product_option_id: id,
    })
    .select(
      'id',
      'product_name as productName',
      'cost_price as costPrice',
      'image',
    )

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

export async function addNewProfile(
  name: string,
  productOptionId: number,
  themeId: number,
  stock: StoreStock[],
): Promise<StoreConfirm> {
  const [storeId] = await connection('stores').insert({
    name,
    product_option_id: productOptionId,
    theme_id: themeId,
  })
  //new learning: Promise<void> is like saying "this function is async but we don't need any particular type back"

  //map stock to make object (table row) for each product
  const storeStock = stock.map((product) => {
    return {
      store_id: storeId,
      product_id: product.id,
      quantity: product.quantity,
      retail_price: product.retailPrice,
    }
  })

  await connection('store_stock').insert(storeStock)

  const storeConfirm = { storeId }

  return storeConfirm
}

export async function getStoreById(storeId: number): Promise<StorePos | null> {
  //single out product type
  const storePos = await connection('stores')
    .join('theme', 'theme.id', 'theme_id')
    .join('product_option', 'product_option.id', 'product_option_id')
    .where({ 'stores.id': storeId })
    .select(
      'stores.id as storeId',
      'stores.name as storeName',
      'product_option.description as productOption',
      'theme.hex as themeHex',
    )
    .first()

  //check to control errors
  if (!storePos) {
    return null
  }

  const posProducts = await connection('store_stock')
    .join('products', 'products.id', 'product_id')
    .where({ 'store_stock.store_id': storeId })
    .select(
      'products.id as productId',
      'products.product_name as productName',
      'products.image as productImage',
      'store_stock.retail_price as retailPrice',
      'store_stock.quantity as quantity',
    )

  const finalPos: StorePos = {
    storeId: storePos.storeId,
    storeName: storePos.storeName,
    productOption: storePos.productOption,
    themeHex: storePos.themeHex,
    stock: posProducts,
  }

  return finalPos
}

export async function addNewSale(
  storeId: number,
  cart: PosProduct[],
): Promise<SaleConfirm> {
  const [saleId] = await connection('sales').insert({
    store_id: storeId,
  })

  const saleStock = cart.map((product) => {
    return {
      sale_id: saleId,
      product_id: product.productId,
      quantity: product.quantity,
      retail_price: product.retailPrice,
    }
  })

  await connection('sale_stock').insert(saleStock)

  const saleConfirm = { status: 'sale completed', storeId, saleId }

  return saleConfirm
}

export default connection
