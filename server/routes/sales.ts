import express from 'express'
import * as db from '../db/connection'

const router = express.Router()

router.post('/', async (req, res, next) => {
  try {
    const { storeId, cart } = req.body

    const newSale = await db.addNewSale(storeId, cart)

    if (!newSale) {
      return res.sendStatus(404)
    }

    res.status(201).json({ storeId })
  } catch (e) {
    next(e)
  }
})

export default router
