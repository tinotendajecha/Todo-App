const express = require('express');
const { pool } = require('./database');
const path = require('path');

const app = express();

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'views')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'todo-page.html'));
});

// Define a POST route to create a new task
app.post('/task', async (req, res) => {
    try {
        const { title, status } = req.body;

        const result = await pool.query(
            'INSERT INTO todos (title, status) VALUES ($1, $2) RETURNING *',
            [title, status || 'pending']
        );

        res.status(201).json({
            status: 'success',
            message: 'Task created successfully',
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// Define a get Request for getting all tasks
app.get('/get-all-tasks', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM todos ORDER BY id ASC');
        
        res.json({
            status: 'success',
            statusCode: 200,
            message: 'Tasks retrieved successfully!',
            data: result.rows
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// define a put request for updating a task by id
app.put('/update-task-by-id/:id', async (req, res) => {
    try {
        // Access the task id from the URL parameters
        const taskId = parseInt(req.params.id);

        // Update the data in the database
        const result = await pool.query(
            'UPDATE todos SET title = $1, status = $2 WHERE id = $3 RETURNING *',
            [req.body.title, req.body.status, taskId]
        );

        // If task is not found, return a 404 error
        if (result.rowCount === 0) {
            return res.status(404).json({
                status: 'error',
                statusCode: 404,
                message: 'Task not found'
            })
        }

        // Capture the updated data from the request body
        res.json({
            status: 'success',
            message: 'Task updated successfully',
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
})

// Define a delete request for deleting a task by id
app.delete('/delete-task-by-id/:id', async (req, res) => {
    try {
        // Access the task id from the URL parameters
        const taskId = parseInt(req.params.id);

        const result = await pool.query('DELETE FROM todos WHERE id = $1 RETURNING *', [taskId]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                status: 'error',
                statusCode: 404,
                message: 'Task not found'
            });
        }

        const deletedTask = result.rows;

        // Send a response back to the frontend
        res.json({
            status: 'success',
            statusCode: 200,
            message: 'Task deleted successfully!',
            data: deletedTask[0]
        })
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
})



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})


