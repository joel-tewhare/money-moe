import express from 'express'
import * as Path from 'node:path'

import fruitRoutes from './routes/fruits.ts'
import types from './routes/types.ts'
import stock from './routes/stock.ts'
import themes from './routes/themes.ts'

const server = express()

server.use(express.json())

server.use('/api/v1/fruits', fruitRoutes)
server.use('/api/v1/types', types)
server.use('/api/v1/stock', stock)
server.use('/api/v1/themes', themes)

//reminder: .use is an express function that says 'hey, for any request that matches this path, hand it over to this function or router'. It's a middle man between the api client and the selected route.

if (process.env.NODE_ENV === 'production') {
  server.use(express.static(Path.resolve('public')))
  server.use('/assets', express.static(Path.resolve('./dist/assets')))
  server.get('*', (req, res) => {
    res.sendFile(Path.resolve('./dist/index.html'))
  })
}

export default server
