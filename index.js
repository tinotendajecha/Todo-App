const express = require('express');

const app = express();

app.use(express.json());

// Temporary in-memory storage for tasks
const tasks = []

// Define a POST route to create a new task
app.post('/task', (req, res) => {
    // Capture data frrom frontend
    const { title, status } = req.body;

    // Create a new task object
    const newTask = {
        id: tasks.length + 1,
        title,
        status: status || 'pending',
        created_at: new Date()
    }

    // Store the new task in the in-memory array
    tasks.push(newTask)

    console.log(tasks)

    // Send a response back to the frontend
    res.json({
        status: 'success',
        statusCode: 201,
        message: 'Task created successfully',
        data: newTask
    })
})

// Define a get Request for getting all tasks
app.get('/get-all-tasks', (req, res) => {
    res.json({
        status: 'success',
        statusCode: 200,
        message: 'Tasks retrieved successfully!',
        data: tasks
    })
})

// define a put request for updating a task by id
app.put('/update-task-by-id/:id', (req, res) => {
    // Access the task id from the URL parameters
    const taskId = parseInt(req.params.id);

    // Find the task in the in-memory array
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    console.log(taskIndex)

    // If task is not found, return a 404 error
    if (taskIndex === -1) {
        return res.status(404).json({
            status: 'error',
            statusCode: 404,
            message: 'Task not found'
        })
    }

    // Capture the updated data from the request body
    if (taskIndex !== -1) {
        const {title, status} = req.body;

        // Update the task with the new data
        tasks[taskIndex] = {
            ...tasks[taskIndex],
            title: title || tasks[taskIndex].title,
            status: status || tasks[taskIndex].status
        }

        // Send a response back to the frontend
        res.json({
            status: 'success',
            statusCode: 200,
            message: 'Task updated successfully!',
            data: tasks[taskIndex]
        })
    }
})

// Define a delete request for deleting a task by id
app.delete('/delete-task-by-id/:id', (req, res) => {
    // Access the task id from the URL parameters
    const taskId = parseInt(req.params.id);

    // Find the task in the in-memory array
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    // If task is not found, return a 404 error
    if (taskIndex === -1) {
        return res.status(404).json({
            status: 'error',
            statusCode: 404,
            message: 'Task not found'
        })
    }

    // Remove the task from the in-memory array
    const deletedTask = tasks.splice(taskIndex, 1);

    // Send a response back to the frontend
    res.json({
        status: 'success',
        statusCode: 200,
        message: 'Task deleted successfully!',
        data: deletedTask[0]
    })
})





app.listen(3000, () => {
    console.log('Server is running on port 3000');
})


