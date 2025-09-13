import express from 'express'
import { getAllStock } from '../../store'

const router = express.Router()

router.get('/:id', async (req, res) => {
  const stockItems = await getAllStock()

  if (!stockItems) {
    return res.sendStatus(404)
  }
  res.json(stockItems)
})

export default router
