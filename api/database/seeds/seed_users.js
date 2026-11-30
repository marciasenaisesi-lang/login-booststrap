
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('users').del()
  await knex('users').insert([
    {
      id: 1, 
      name: 'Administrador',
      email: 'admin@admin.com',
      password:process.env.ADMIN_PASSWORD,
    },
  
      
  ]);
};
