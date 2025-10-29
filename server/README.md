# Simple CRUD Backend Server

## Setup Instructions

### 1. Install Dependencies
```bash
cd Task Management/server
npm install
```

### 2. Setup Database
- Create MySQL database named `crud_app`
- Run the SQL commands from `database.sql`

### 3. Environment Variables
Create `.env` file:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=crud_app
JWT_SECRET=your-secret-key
PORT=5000
```

### 4. Start Server
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Items (Protected)
- `GET /api/items` - Get all items
- `POST /api/items` - Create item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

## Features
- Simple Express server
- MySQL2 database connection
- JWT authentication
- Password hashing with bcryptjs
- CORS enabled
- Error handling
