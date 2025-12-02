const { Pool } = require('pg');

require('dotenv').config()
//console.log(process.env);


// Datos de conexión
const pool = new Pool({ 
    user: process.env.PG_USER, 
    host: process.env.PG_HOST, 
    database: process.env.PG_DATABASE, 
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT
})


module.exports = pool;

/*
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
  ssl: { rejectUnauthorized: false }
});

pool.query('SELECT NOW()')
  .then(res => console.log('Conexión OK, hora:', res.rows[0]))
  .catch(err => console.error('Error:', err))
  .finally(() => pool.end());

*/