import express from 'express'
import { getStoreById } from '../db/connection'

const router = express.Router()

router.get('/:id', async (req, res) => {
  const storeId = Number(req.params.id)
  const storeData = await getStoreById(storeId)

  if (!storeData) {
    return res.sendStatus(404)
  }
  res.json(storeData)
})

export default router
