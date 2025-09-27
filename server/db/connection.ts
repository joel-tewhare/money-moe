import knex from 'knex'
import config from './knexfile.js'
import { Theme } from '../../models/models.js'

type Environment = 'development' | 'production' | 'test'
const env = (process.env.NODE_ENV as Environment) || 'development'

const connection = knex(config[env])

export async function getAllThemes(): Promise<Theme[]> {
  const themes = await connection('theme').select()
  return themes
}

export default connection
