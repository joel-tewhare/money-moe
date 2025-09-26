export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('theme').del()

  // Inserts seed entries
  await knex('theme').insert([
    { id: 2, user_id: 1, theme: '#FFF9C4' },
    { id: 4, user_id: 2, theme: '#B2EBF2' },
    { id: 3, user_id: 3, theme: '#C8E6C9' },
  ])
}
