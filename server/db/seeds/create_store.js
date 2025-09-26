export async function seed(knex) {
  // Delete entries
  await knex('products').del()
  await knex('product_option').del()
  await knex('theme').del()
  await knex('user').del()

  // Seed entries
  await knex('user').insert([
    { id: 1, name: 'Joel' },
    { id: 2, name: 'Dev' },
    { id: 3, name: 'Kat' },
  ])

  await knex('product_option').insert([
    { id: 1, user_id: 1, description: 'Food & Drink' },
    { id: 2, user_id: 2, description: 'Clothes' },
    { id: 3, user_id: 3, description: 'Tools & Electronics' },
  ])

  await knex('theme').insert([
    { id: 2, user_id: 1, theme: '#FFF9C4' },
    { id: 4, user_id: 2, theme: '#B2EBF2' },
    { id: 3, user_id: 3, theme: '#C8E6C9' },
  ])

  await knex('products').insert([
    {
      id: 1,
      user_id: 1,
      product_option_id: 1,
      product: 'Donut',
      cost_price: 2.5,
      quantity: 5,
      retail_price: 5.5,
    },
    {
      id: 3,
      user_id: 1,
      product_option_id: 1,
      product: 'Fries',
      cost_price: 3.0,
      quantity: 3,
      retail_price: 5.5,
    },
    {
      id: 5,
      user_id: 1,
      product_option_id: 1,
      product: 'Juice',
      cost_price: 3.0,
      quantity: 8,
      retail_price: 5.0,
    },
  ])
}

//new learning: order matters for deleting and inserting data. On DELETE, you need to delete children first ie. products table before users table
//On INSERT, you need to insert parents first ie. users table before products
//By combining all seed functions into one file, we can order the deleting process in the way we need, then list the seed functions to run in the order we need
