CREATE TABLE todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- CREATE TABLE todos (
--     id INT IDENTITY(1,1) PRIMARY KEY,
--     title NVARCHAR(255) NOT NULL,
--     status NVARCHAR(50) DEFAULT 'pending',
--     created_at DATETIME DEFAULT GETDATE()
-- );