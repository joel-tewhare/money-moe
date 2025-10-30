export async function up(knex) {
  return knex.schema.createTable('sales', (table) => {
    table.increments('id')
    table.string('name').notNullable()
  })
}

export async function down(knex) {
  return knex.schema.dropTable('sales')
}
