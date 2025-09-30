export async function up(knex) {
  return knex.schema.createTable('stores', (table) => {
    table.increments('id')
    table.string('name')
    table.integer('product_option_id').reference('product_option.id')
    table.integer('theme_id').reference('theme.id')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('stores')
}
