# 📘 Guide 1: SQL Server (SSMS) + Node.js (mssql)

## 🧱 Step 1 — Create Database in SSMS

1. Open SQL Server Management Studio (SSMS)
2. Connect using your server credentials
3. Right-click **Databases** → New Database
4. Name it:

```
TodoAppDB
```

---

## 🧱 Step 2 — Create Todos Table

```sql
CREATE TABLE todos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    title NVARCHAR(255) NOT NULL,
    status NVARCHAR(50) DEFAULT 'pending',
    created_at DATETIME DEFAULT GETDATE()
);
```

---

## 🔐 Step 3 — Connection Credentials

From SSMS connection screen:

* Server name
* Authentication type
* Username
* Password

---

## 📦 Step 4 — Install Node Driver

```bash
npm install mssql dotenv
```

---

## 🔑 Step 5 — Create .env File

```
DB_USER=your_username
DB_PASSWORD=your_password
DB_SERVER=localhost
DB_NAME=TodoAppDB
DB_PORT=1433
```

---

## ⚙️ Step 6 — Database Connection Setup

```javascript
require('dotenv').config();
const sql = require('mssql');

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT),
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

async function connectDB() {
    try {
        await sql.connect(config);
        console.log("Connected to SQL Server");
    } catch (err) {
        console.error("DB connection error:", err);
    }
}

module.exports = { sql, connectDB };
```

---

## 🧠 Step 7 — Sample SQL Queries

### ➕ Insert Task

```sql
INSERT INTO todos (title, status)
VALUES ('Learn Node.js', 'pending');
```

### 📥 Get All Tasks

```sql
SELECT * FROM todos;
```

### 🔄 Update Task

```sql
UPDATE todos
SET status = 'completed'
WHERE id = 1;
```

### ❌ Delete Task

```sql
DELETE FROM todos
WHERE id = 1;
```

---

## 🔗 Step 8 — Using Queries in Node.js

Example (Insert):

```javascript
await sql.query`
    INSERT INTO todos (title, status)
    VALUES (${title}, ${status})
`;
```

---

# 📘 Guide 2: PostgreSQL + Node.js (pg)

## 🧱 Step 1 — Create Database

Using pgAdmin or terminal:

```sql
CREATE DATABASE todo_app_db;
```

---

## 🧱 Step 2 — Create Table

```sql
CREATE TABLE todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔐 Step 3 — Credentials

From PostgreSQL setup:

* Host (localhost)
* User (postgres)
* Password
* Port (5432)

---

## 📦 Step 4 — Install Packages

```bash
npm install pg dotenv
```

---

## 🔑 Step 5 — .env File

```
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_NAME=todo_app_db
DB_PORT=5432
```

---

## ⚙️ Step 6 — Connection Setup

```javascript
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

pool.connect()
    .then(() => console.log("Connected to PostgreSQL"))
    .catch(err => console.error("Connection error", err));

module.exports = pool;
```

---

## 🧠 Step 7 — SQL Queries

### ➕ Insert Task

```sql
INSERT INTO todos (title, status)
VALUES ('Learn Node.js', 'pending');
```

### 📥 Get All Tasks

```sql
SELECT * FROM todos;
```

### 🔄 Update Task

```sql
UPDATE todos
SET status = 'completed'
WHERE id = 1;
```

### ❌ Delete Task

```sql
DELETE FROM todos
WHERE id = 1;
```

---

## 🔗 Step 8 — Using Queries in Node.js

```javascript
await pool.query(
    "INSERT INTO todos (title, status) VALUES ($1, $2)",
    [title, status]
);
```

---

# 🚀 What You Do Next

1. Connect DB to your Express app
2. Replace in-memory array with SQL queries
3. Test each endpoint again

---

# 🧠 Final Thought

You now have:

* Database design
* Connection setup
* Query execution

Next step is wiring everything into your routes.
