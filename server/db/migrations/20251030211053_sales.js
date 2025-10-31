export async function up(knex) {
  return knex.schema.createTable('sales', (table) => {
    table.increments('id')
    table.integer('store_id').references('stores.id').notNullable()
  })
}

export async function down(knex) {
  return knex.schema.dropTable('sales')
}
