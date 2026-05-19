const { Pool } = require('pg');
require('dotenv').config()


const pool = new Pool({
    connectionString: process.env.Conn_String
})

module.exports = { pool }