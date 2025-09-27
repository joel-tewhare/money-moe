export async function up(knex) {
  return knex.schema.createTable('products', (table) => {
    table.integer('id').primary()
    table.integer('user_id').references('user.id')
    table.integer('product_option_id').references('product_option.id')
    table.string('product_name')
    table.decimal('cost_price', 6, 2)
    table.integer('quantity')
    table.decimal('retail_price', 6, 2)
    table.string('image')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('products')
}

//new learning: .decimal is a fixed point number. The first number that follows the string lets you specify the max total digits there can be. The second number notes the max amount of numbers after the decimal. Good for money/prices

//this migration doesn't need an incrementing id as we want them to match our ids in our hardcoded json data. This applies to all migrations except 'user' (we want a new id generated with every new user)

//new learning: .primary() - we previously auto-incremented id (like users table) but since we want hardcoded ids for our other tables, .primary() is used to identify id as the primary key manually
