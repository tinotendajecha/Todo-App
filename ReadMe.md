# 📝 Todo App with Status (Backend + SQL + MVC)

## 🎯 Problem We Are Solving

In real life, people need to track tasks. These tasks are not just “done” or “not done” — they move through different stages.

For example:
- A task starts as **Pending**
- Then becomes **In Progress**
- Finally becomes **Completed**

We want to build a system where:
- Users can create tasks
- Each task has a **status**
- Users can update the status over time

---

## 🧠 What You Will Learn

This project connects everything you’ve been learning:

- Database Design (tables + relationships)
- SQL (CRUD operations)
- Backend Development (Node.js + Express)
- API Design
- MVC Structure (later)
- Using AI + Documentation effectively

---

## 🏗️ System Overview

We are building:

### Database
A PostgreSQL database with:
- `tasks` table

Each task will have:
- id
- title
- description
- status
- created_at

---

### Backend API

Endpoints:

| Method | Endpoint         | Description              |
|--------|----------------|--------------------------|
| GET    | /tasks          | Get all tasks            |
| POST   | /tasks          | Create a new task        |
| PUT    | /tasks/:id      | Update task status       |
| DELETE | /tasks/:id      | Delete a task            |

---

## 🔄 Status Values

We will use:
- `pending`
- `in_progress`
- `completed`

---

## ⚡ Vibe Coding Rule (IMPORTANT)

You are allowed to use AI, BUT:

> ❗ You must understand every line of code you use.

If you cannot explain it:
👉 You cannot submit it.

---

## 📚 Documentation You Should Use

- Express docs
- PostgreSQL docs
- Node.js docs

👉 Do not rely only on AI.

---

## 🚀 Goal

By the end, you should understand:

- How a frontend would talk to your backend
- How your backend talks to the database
- How to structure real-world applications