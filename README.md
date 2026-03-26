# 🚀 Product Management API

A RESTful API for managing products with full CRUD functionality, built using Node.js, Express, MySQL, and Sequelize. This project follows a clean and scalable architecture and includes authentication, image upload, and advanced querying features.

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- Cloudinary (Image Upload)
- JWT (Authentication & Authorization)

---

## ✨ Features

- CRUD operations for products
- Pagination & filtering
- Search functionality
- Image upload support (Cloudinary)
- Authentication & Authorization (JWT)
- Protected routes for create, update, delete
- Clean architecture (Controller → Service → Model)
- Centralized error handling

---

## 📂 Folder Structure

```
src/
├── controllers/
├── services/
├── models/
├── routes/
├── middleware/
├── config/
.env
app.js
```

---

## ⚙️ Setup Instructions

1. Clone the repository

```bash
git clone https://github.com/prathmeshkholgade/Product-Management.git

Install dependencies

npm install

Setup environment variables (.env)

Run migrations

npx sequelize-cli db:migrate

Start the server

npm start

🔑 Environment Variables

PORT=
NODE_ENV=
JWT_SECRET_KEY=
DB_USERNAME=
DB_PASSWORD=
DB_NAME=
DB_HOST=
DB_DIALECT=
CLOUD_NAME=
CLOUD_API_KEY=
CLOUD_API_SECRET=
```
```
📡 API Endpoints
🔓 Authentication Routes
POST /auth/signup → Register user
POST /auth/login → Login user

🔒 Routes
POST /product → Create product
GET /product → Get all products (pagination, filter, search)
PUT /product/:id → Update product
DELETE /product/:id → Delete product
```