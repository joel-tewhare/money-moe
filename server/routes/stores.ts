import express from 'express'
import * as db from '../db/connection'

const router = express.Router()

router.post('/', async (req, res, next) => {
  try {
    const { name, productOptionId, themeId, stock } = req.body

    const StoreProfile = await db.addNewProfile(
      name,
      productOptionId,
      themeId,
      stock,
    )

    if (!StoreProfile) {
      return res.sendStatus(404)
    }

    const id = StoreProfile.storeId

    const url = `/api/v1/stores/${id}`
    res.setHeader('Location', url)
    res.status(201).json({ location: url })
  } catch (e) {
    next(e)
  }
})

export default router
