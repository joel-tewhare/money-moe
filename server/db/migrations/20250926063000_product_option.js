export async function up(knex) {
  return knex.schema.createTable('product_option', (table) => {
    table.integer('id').primary()
    table.integer('user_id').references('user.id')
    table.string('type')
    table.string('description')
    table.decimal('budget', 6, 2)
  })
}

export async function down(knex) {
  return knex.schema.dropTable('product_option')
}
