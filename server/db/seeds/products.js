export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('products').del()

  // Inserts seed entries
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
      user_id: 2,
      product_option_id: 1,
      product: 'Fries',
      cost_price: 3.0,
      quantity: 3,
      retail_price: 5.5,
    },
    {
      id: 5,
      user_id: 3,
      product_option_id: 1,
      product: 'Juice',
      cost_price: 3.0,
      quantity: 8,
      retail_price: 5.0,
    },
  ])
}
