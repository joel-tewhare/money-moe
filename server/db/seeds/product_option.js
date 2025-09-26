export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('product_option').del()

  // Inserts seed entries
  await knex('product_option').insert([
    { id: 1, user_id: 1, description: 'Food & Drink' },
    { id: 2, user_id: 2, description: 'Clothes' },
    { id: 3, user_id: 3, description: 'Tools & Electronics' },
  ])
}
