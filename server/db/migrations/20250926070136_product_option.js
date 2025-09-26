export async function up(knex) {
  return knex.schema.createTable('product_option', (table) => {
    table.increments('id')
    table.integer('user_id')
    table.string('description')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('product_option')
}
