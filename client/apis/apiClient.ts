import request from 'superagent'
import { StockOption, Theme, Type } from '../../models/models'
const rootURL = new URL(`/api/v1`, document.baseURI)

export async function getTypes() {
  const res = await request.get(`${rootURL}/types`)
  return res.body as Type[]
}

export async function getStock(id: number) {
  const res = await request.get(`${rootURL}/stock/${id}`)
  return res.body as StockOption
}

export async function getThemes() {
  const res = await request.get(`${rootURL}/themes`)
  return res.body as Theme[]
}
