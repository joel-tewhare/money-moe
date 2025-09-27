export async function up(knex) {
  return knex.schema.createTable('theme', (table) => {
    table.integer('id').primary()
    table.integer('user_id').references('user.id')
    table.string('hex')
    table.string('description')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('theme')
}
