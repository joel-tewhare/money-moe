export async function up(knex) {
  return knex.schema.createTable('store_stock', (table) => {
    table.increments('id')
    table.integer('store_id').references('stores.id').notNullable()
    table.integer('product_id').references('products.id').notNullable
    table.integer('quantity').notNullable
    table.decimal('retail_price', 6, 2).notNullable()
  })
}

export async function down(knex) {
  return knex.schema.dropTable('store_stock')
}

//new learning: notNullable() makes it neccessary that a value fills a column and can't default to null
//provides good check for bugs getting through since all columns should have values (state being sent from the user setup in app)
//these values are all needed for route /pos as well
