import request from 'superagent'
import { Type } from '../../models/models'
const rootURL = new URL(`/api/v1`, document.baseURI)

export async function getTypes() {
  const res = await request.get(`${rootURL}/types`)
  return res.body as Type[]
}
