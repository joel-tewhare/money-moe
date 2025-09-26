export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('user').del()

  // Inserts seed entries
  await knex('user').insert([
    { id: 1, name: 'Joel' },
    { id: 2, name: 'Dev' },
    { id: 3, name: 'Kat' },
  ])
}
