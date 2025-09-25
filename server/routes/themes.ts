import express from 'express'
import { getAllThemes } from '../../store'

const router = express.Router()

router.get('/', async (req, res) => {
  const themes = await getAllThemes()

  if (!themes) {
    return res.sendStatus(404)
  }
  res.json(themes)
})

export default router
