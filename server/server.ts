import express from 'express'
import * as Path from 'node:path'

import types from './routes/types.ts'
import stock from './routes/stock.ts'
import themes from './routes/themes.ts'
import stores from './routes/stores.ts'
import pos from './routes/pos.ts'
import sales from './routes/sales.ts'

const server = express()

server.use(express.json())

server.use('/api/v1/types', types)
server.use('/api/v1/stock', stock)
server.use('/api/v1/themes', themes)
server.use('/api/v1/stores', stores)
server.use('/api/v1/pos', pos)
server.use('/api/v1/sales', sales)

//reminder: .use is an express function that says 'hey, for any request that matches this path, hand it over to this function or router'. It's a middle man between the api client and the selected route.

if (process.env.NODE_ENV === 'production') {
  server.use(express.static(Path.resolve('public')))
  server.use('/assets', express.static(Path.resolve('./dist/assets')))
  server.get('*', (req, res) => {
    res.sendFile(Path.resolve('./dist/index.html'))
  })
}

export default server
