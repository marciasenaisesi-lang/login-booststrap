
export function seed(knex) {
    return knex.schema.createTable('users', function (table) {
        table.increments();
        table.string('name');
        table.string('password');
        table.string('email').unique();
        table.timestamps();
    })
};
  


export function down(knex) {
   return knex.schema.dropTable('users');

};
