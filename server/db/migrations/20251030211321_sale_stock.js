export async function up(knex) {
  return knex.schema.createTable('sale_stock', (table) => {
    table.increments('id')
    table.integer('sale_id').references('sales.id').notNullable()
    table.integer('product_id').references('products.id').notNullable
    table.integer('quantity').notNullable()
    table.decimal('retail_price', 6, 2).notNullable()
  })
}

export async function down(knex) {
  return knex.schema.dropTable('sale_stock')
}
