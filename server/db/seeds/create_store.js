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
    {
      id: 1,
      user_id: 1,
      type: 'food-drink',
      description: 'Food & Drink',
      budget: 100.0,
    },
    {
      id: 2,
      user_id: 2,
      type: 'clothes',
      description: 'Clothes',
      budget: 200.0,
    },
    {
      id: 3,
      user_id: 3,
      type: 'tools-electronics',
      description: 'Tools & Electronics',
      budget: 250.0,
    },
  ])

  await knex('theme').insert([
    { id: 1, user_id: 1, hex: '#FADADD', description: 'light pink' },
    { id: 2, user_id: 1, hex: '#FFF9C4', description: 'pale yellow' },
    { id: 3, user_id: 2, hex: '#C8E6C9', description: 'mint green' },
    { id: 4, user_id: 2, hex: '#B2EBF2', description: 'soft aqua' },
    { id: 5, user_id: 3, hex: '#FFE0B2', description: 'pastel peach' },
    { id: 6, user_id: 3, hex: '#E1BEE7', description: 'lavender' },
  ])

  await knex('products').insert([
    {
      id: 1,
      user_id: 1,
      product_option_id: 1,
      product_name: 'Donut',
      cost_price: 2.5,
      quantity: 5,
      retail_price: 5.5,
      image: 'donut',
    },
    {
      id: 2,
      user_id: 1,
      product_option_id: 1,
      product_name: 'Burger',
      cost_price: 4.5,
      quantity: 5,
      retail_price: 10.5,
      image: 'burger',
    },
    {
      id: 3,
      user_id: 2,
      product_option_id: 1,
      product_name: 'Fries',
      cost_price: 3.0,
      quantity: 5,
      retail_price: 5.5,
      image: 'fries',
    },
    {
      id: 4,
      user_id: 2,
      product_option_id: 1,
      product_name: 'Soup',
      cost_price: 2.0,
      quantity: 5,
      retail_price: 5.0,
      image: 'soup',
    },
    {
      id: 5,
      user_id: 3,
      product_option_id: 1,
      product_name: 'Juice',
      cost_price: 3.0,
      quantity: 8,
      retail_price: 5.0,
      image: 'soup',
    },
    {
      id: 6,
      user_id: 3,
      product_option_id: 1,
      product_name: 'Coffee',
      cost_price: 2.5,
      quantity: 8,
      retail_price: 6.0,
      image: 'coffee',
    },
  ])
}

//new learning: order matters for deleting and inserting data. On DELETE, you need to delete children first ie. products table before users table
//On INSERT, you need to insert parents first ie. users table before products
//By combining all seed functions into one file, we can order the deleting process in the way we need, then list the seed functions to run in the order we need
