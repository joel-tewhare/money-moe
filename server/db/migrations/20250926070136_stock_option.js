export async function up(knex) {
  return knex.schema.createTable('stock_option', (table) => {
    table.integer('id')
    table.integer('user_id').references('user.id')
    table.string('type')
    table.string('description')
    table.decimal('budget', 6, 2)
  })
}

export async function down(knex) {
  return knex.schema.dropTable('stock_option')
}
