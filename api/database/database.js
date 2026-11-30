import knex from 'knex';
import config from '../knexfikle.js';

const db = knex(config);
export default db;