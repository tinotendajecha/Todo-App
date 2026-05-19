const apiBaseUrl = window.location.port === '5500' ? 'http://localhost:3001' : '';

let todos = [];
let activeFilter = 'all';

const getAllTasks = async () => {
    try {
        const response = await fetch(apiBaseUrl + '/get-all-tasks');
        const tasks = await response.json();
        return tasks;
    } catch (error) {
        console.log(error);
    }
}

//Define a post request for creating a new task
const createNewTask = async (title, status) => {
    try {
       const response = await fetch(apiBaseUrl + '/task', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, status })
        });
        const result = await response.json();
        return result;
    } catch (error) {
        console.log(error);
    }
}

const statusLabels = {
    pending: 'Pending',
    in_progress: 'In Progress',
    completed: 'Completed'
};

const getVisibleTodos = () => {
    const searchValue = document.getElementById('todo-search').value.trim().toLowerCase();

    return todos.filter((todo) => {
        const matchesFilter = activeFilter === 'all' || todo.status === activeFilter;
        const matchesSearch = todo.title.toLowerCase().includes(searchValue);

        return matchesFilter && matchesSearch;
    });
};

const escapeHtml = (value) => {
    const element = document.createElement('div');
    element.textContent = value;
    return element.innerHTML;
};

const formatDate = (value) => {
    if (!value) {
        return '';
    }

    return new Date(value).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

const getBadgeClass = (status) => {
    if (status === 'in_progress') {
        return 'progress';
    }

    return status;
};

const renderStats = () => {
    document.getElementById('total-count').textContent = todos.length;
    document.getElementById('progress-count').textContent = todos.filter((todo) => todo.status !== 'completed').length;
    document.getElementById('done-count').textContent = todos.filter((todo) => todo.status === 'completed').length;
};

const renderTodos = () => {
    const todoList = document.getElementById('todo-list');
    const emptyState = document.getElementById('empty-state');
    const taskListSummary = document.getElementById('task-list-summary');
    const visibleTodos = getVisibleTodos();

    todoList.innerHTML = visibleTodos.map((todo) => `
        <li class="task-item" data-id="${todo.id}">
            <input class="task-check" type="checkbox" ${todo.status === 'completed' ? 'checked' : ''} aria-label="Mark ${escapeHtml(todo.title)} as complete">
            <div class="task-content">
                <div class="task-title-row">
                    <h3 class="task-title">${escapeHtml(todo.title)}</h3>
                    <span class="badge ${getBadgeClass(todo.status)}">${statusLabels[todo.status] || todo.status}</span>
                </div>
                <div class="task-meta">
                    <span class="task-date">Created ${formatDate(todo.created_at)}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="icon-button" type="button" data-action="start">Start</button>
                <button class="icon-button danger" type="button" data-action="delete">Delete</button>
            </div>
        </li>
    `).join('');

    emptyState.style.display = visibleTodos.length === 0 ? 'grid' : 'none';
    taskListSummary.textContent = `${visibleTodos.length} of ${todos.length} tasks shown`;
    renderStats();
};

const loadTodos = async () => {
    const result = await getAllTasks();
    todos = result?.data || [];
    renderTodos();
};

const handleCreateTodo = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const titleInput = form.elements.title;
    const statusInput = form.elements.status;
    const title = titleInput.value.trim();
    const status = statusInput.value;

    if (!title) {
        titleInput.focus();
        return;
    }

    await createNewTask(title, status);
    form.reset();
    await loadTodos();
};

const handleTodoClick = async (event) => {
    const todoItem = event.target.closest('.task-item');

    if (!todoItem) {
        return;
    }

    const id = todoItem.dataset.id;
    const todo = todos.find((item) => String(item.id) === id);

    if (!todo) {
        return;
    }

    if (event.target.matches('.task-check')) {
        const status = event.target.checked ? 'completed' : 'pending';
        await updateTaskById(id, todo.title, status);
        await loadTodos();
        return;
    }

    if (event.target.dataset.action === 'start') {
        const status = todo.status === 'in_progress' ? 'pending' : 'in_progress';
        await updateTaskById(id, todo.title, status);
        await loadTodos();
        return;
    }

    if (event.target.dataset.action === 'delete') {
        await deleteTaskById(id);
        await loadTodos();
    }
};

const handleFilterClick = (event) => {
    const filterButton = event.target.closest('[data-filter]');

    if (!filterButton) {
        return;
    }

    activeFilter = filterButton.dataset.filter;

    document.querySelectorAll('[data-filter]').forEach((button) => {
        button.classList.toggle('active', button === filterButton);
    });

    renderTodos();
};

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('todo-form').addEventListener('submit', handleCreateTodo);
    document.getElementById('todo-list').addEventListener('click', handleTodoClick);
    document.querySelector('.filters').addEventListener('click', handleFilterClick);
    document.getElementById('todo-search').addEventListener('input', renderTodos);
    document.querySelector('[data-action="refresh-todos"]').addEventListener('click', loadTodos);
    document.querySelector('[data-action="new-todo"]').addEventListener('click', () => {
        document.getElementById('todo-title').focus();
    });

    loadTodos();
});

// Define a put request for updating a task by id
const updateTaskById = async (id, title, status) => {
    try {
        const response = await fetch(apiBaseUrl + '/update-task-by-id/' + id, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, status })
        });
        const result = await response.json();
        return result;
    } catch (error) {
        console.log(error);
    }
}


// Define a delete request for deleting a task by id
const deleteTaskById = async (id) => {
    try {
        const response = await fetch(apiBaseUrl + '/delete-task-by-id/' + id, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const result = await response.json();
        return result;
    } catch (error) {
        console.log(error);
    }
}
