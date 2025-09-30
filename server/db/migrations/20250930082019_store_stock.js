export async function up(knex) {
  return knex.schema.createTable('store_stock', (table) => {
    table.increments('id')
    table.integer('store_id').references('stores.id')
    table.integer('product_id').references('products.id')
    table.integer('quantity')
    table.decimal('retail_price', 6, 2)
  })
}

export async function down(knex) {
  return knex.schema.dropTable('store_stock')
}
