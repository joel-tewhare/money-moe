import express from 'express'
import { getAllTypes } from '../db/connection'

const router = express.Router()

router.get('/', async (req, res) => {
  const types = await getAllTypes()

  if (!types) {
    return res.sendStatus(404)
  }
  res.json(types)
})

export default router
