const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'alerts_db',
  password: 'Stratus20046126',
  port: 5432,
});

module.exports = pool;