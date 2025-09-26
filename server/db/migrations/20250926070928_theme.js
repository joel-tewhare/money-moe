export async function up(knex) {
  return knex.schema.createTable('theme', (table) => {
    table.increments('id')
    table.integer('user_id').references('user.id')
    table.string('theme')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('product_option')
}
