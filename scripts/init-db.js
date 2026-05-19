const { pool } = require('../database');

const createTodosTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS todos (
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            status VARCHAR(50) DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `);
};

createTodosTable()
    .then(async () => {
        console.log('Todos table is ready');
        await pool.end();
    })
    .catch(async (error) => {
        console.error(error.message);
        await pool.end();
        process.exit(1);
    });
