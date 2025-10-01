import express from 'express'
import { getStockById } from '../db/connection'

const router = express.Router()

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)
  const stockItems = await getStockById(id)

  if (!stockItems) {
    return res.sendStatus(404)
  }
  res.json(stockItems)
})

export default router
