export async function up(knex) {
  return knex.schema.createTable('stores', (table) => {
    table.increments('id')
    table.string('name').notNullable()
    table
      .integer('product_option_id')
      .references('product_option.id')
      .notNullable()
    table.integer('theme_id').references('theme.id').notNullable()
  })
}

export async function down(knex) {
  return knex.schema.dropTable('stores')
}
