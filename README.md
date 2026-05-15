# Authentication and User Management API

A beginner-friendly REST API built with Node.js, Express, MongoDB, Mongoose, and JWT.

## What This Project Does

- Creates user accounts with hashed passwords
- Logs users in with email and password
- Returns JWT tokens after signup/login
- Protects private routes with authentication middleware
- Supports role-based access for `user` and `admin`
- Lets admins list users, view a user, update roles, and delete users

## Tech Stack

- Node.js: runs JavaScript on the backend
- Express: creates API routes like `/api/auth/login`
- MongoDB: stores users as documents
- Mongoose: helps Node.js talk to MongoDB using models
- bcryptjs: hashes passwords before saving them
- jsonwebtoken: creates and verifies JWT auth tokens
- Zod: validates request bodies

## Folder Structure

```txt
src/
  config/
    db.js                  # MongoDB connection
  controllers/
    authController.js      # Signup and login logic
    userController.js      # User management logic
  middleware/
    asyncHandler.js        # Sends async errors to Express
    authMiddleware.js      # Protects routes and checks roles
    errorMiddleware.js     # Handles 404 and server errors
    validate.js            # Validates request bodies with Zod
  models/
    User.js                # User schema and password hashing
  routes/
    authRoutes.js          # /api/auth routes
    userRoutes.js          # /api/users routes
  utils/
    generateToken.js       # Creates JWT tokens
  server.js                # Main app entry point
```

## Setup

Install dependencies:

```bash
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

On Windows PowerShell, you can copy it manually or run:

```powershell
Copy-Item .env.example .env
```

Fill in `.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
FIRST_ADMIN_EMAIL=admin@example.com
```

Start the server:

```bash
npm run dev
```

Health check:

```txt
GET http://localhost:5000/api/health
```

## API Routes

### Auth

`POST /api/auth/signup`

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "password123"
}
```

If the email matches `FIRST_ADMIN_EMAIL`, the new user becomes an admin.

`POST /api/auth/login`

```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

Both routes return a `token`. Use it as:

```txt
Authorization: Bearer your_token_here
```

### Protected User Routes

`GET /api/users/me`

Returns the currently logged-in user. Requires any valid logged-in user.

`GET /api/users`

Returns all users. Requires admin role.

`GET /api/users/:id`

Returns one user by ID. Requires admin role.

`PATCH /api/users/:id/role`

Updates a user's role. Requires admin role.

```json
{
  "role": "admin"
}
```

`DELETE /api/users/:id`

Deletes a user. Requires admin role.

## Beginner Concept Map

### Route

A route is a URL plus an HTTP method. Example:

```txt
POST /api/auth/login
```

It means, "when someone sends login data here, run the login code."

### Controller

A controller contains the actual route logic. For example, `login` checks the email, checks the password, and returns a token.

### Model

A model describes how data should look in MongoDB. `User.js` defines a user with name, email, password, and role.

### Middleware

Middleware runs between the request and the final controller. In this project, middleware validates input, checks JWT tokens, checks admin roles, and handles errors.

### JWT

A JWT is a signed token. After login, the API gives the user a token. For protected routes, the user sends that token back to prove they are logged in.

## Resume Bullet

Built a secure authentication and user management REST API using Node.js, Express, MongoDB, and JWT, with password hashing, request validation, protected routes, and role-based access control.
