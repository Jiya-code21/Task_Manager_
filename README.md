🗂️ Task Manager Backend (Node.js + Express + MongoDB)

This repository contains the backend part of a Task Manager application 🛠️
It is built using Node.js, Express.js, and MongoDB and provides APIs for authentication, users, and tasks.

⚠️ Frontend is not built yet — this project currently focuses only on backend development.

🔍 What This Backend Does

👤 Handles user signup & login

🔐 Secures APIs using JWT authentication

🧑‍💼 Supports Admin and User roles

✅ Manages tasks and users

🗄️ Stores data in MongoDB

🚀 Features Implemented (Backend)
🔐 Authentication

📝 User Signup API

🔑 User Login API

🛡️ JWT-based authentication

🚧 Protected routes

👤 User APIs

📄 Get logged-in user profile

✏️ Update user profile

👥 Get all users (Admin)

🆔 Get user by ID

✅ Task APIs

➕ Create task

📥 Get all tasks

🔍 Get task by ID

✏️ Update task

🗑️ Delete task

👤 Assign tasks to users

🔄 Update task status

☑️ Update task checklist

⚙️ Other Backend Work

🖼️ Image upload API

📊 Dashboard data APIs (Admin & User)

❗ Centralized error handling

🌐 CORS middleware

🧩 Tech Stack (Backend)

🟢 Node.js

⚡ Express.js

🍃 MongoDB

📦 Mongoose

🔑 JWT

🔒 bcrypt

📁 Multer

📁 Folder Structure
server/
├── controllers   🧠
├── models        🗃️
├── routes        🛣️
├── middleware    ⚙️
├── config        🔧
├── uploads       📂
├── app.js
└── server.js

🔑 Environment Variables

Create a .env file inside the server folder 🧪

PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key

▶️ How to Run Backend

1️⃣ Clone the repo

git clone https://github.com/your-username/task-manager-backend.git


2️⃣ Go to server folder

cd task-manager-backend/server


3️⃣ Install dependencies

npm install


4️⃣ Start server

npm run dev


🚀 Server will run on:

http://localhost:5000

🔗 API Overview
🔐 Auth

POST /api/auth/signup

POST /api/auth/login

👤 Users

GET /api/users/profile

PUT /api/users/profile

GET /api/users

GET /api/users/:id

✅ Tasks

POST /api/tasks

GET /api/tasks

GET /api/tasks/:id

PUT /api/tasks/:id

DELETE /api/tasks/:id

PUT /api/tasks/status

PUT /api/tasks/checklist

🚧 Future Plans

🎨 Frontend development

🔗 API integration

✨ More task-related features

👩‍💻 Author
Jiya Agrawal
