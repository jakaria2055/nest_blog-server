# 📝 Advanced Blog API

A production-ready RESTful Blog API built with NestJS, PostgreSQL, and Prisma ORM. Features JWT authentication, role-based authorization, and complete CRUD operations for blogs and comments.

## 🚀 Features

### Core Features
- **User Authentication** - Register, login with JWT tokens
- **Blog Management** - Create, read, update, delete blog posts
- **Comment System** - Users can comment on any blog post
- **Authorization** - Users can only modify their own content
- **Public Access** - Anyone can read blogs and comments

### Technical Features
- ✅ NestJS framework with modular architecture
- ✅ PostgreSQL database with Prisma ORM
- ✅ JWT authentication with Passport.js
- ✅ Swagger/OpenAPI documentation
- ✅ Input validation and DTOs
- ✅ Error handling and exception filters
- ✅ Database relationships and cascading deletes
- ✅ Environment configuration
- ✅ CORS enabled
- ✅ TypeScript for type safety

## 📋 Prerequisites

- Node.js
- PostgreSQL
- npm or yarn package manager
- Postman (for API testing)

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT, Passport.js
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Language**: TypeScript

## 📁 Project Structure

```
src/
├── prisma/           # Database configuration
├── auth/             # Authentication module
│   ├── dto/          # Data transfer objects
│   ├── guards/       # Authentication guards
│   ├── strategies/   # Passport strategies
│   ├── auth.service.ts
│   └── auth.controller.ts
├── users/            # User module
├── blogs/            # Blog module
│   ├── dto/
│   ├── entities/
│   ├── blogs.service.ts
│   └── blogs.controller.ts
├── comments/         # Comment module
│   ├── dto/
│   ├── entities/
│   ├── comments.service.ts
│   └── comments.controller.ts
├── common/           # Shared resources
│   ├── decorators/
│   └── guards/
├── app.module.ts     # Main app module
└── main.ts          # Entry point
```

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/advanced-blog-api.git
cd advanced-blog-api
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:
```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/advanced_blog?schema=public"

# App
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this"
JWT_EXPIRATION="7d"
```

### 4. Database Setup

Create PostgreSQL database:
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE advanced_blog;

# Exit
\q
```

Run Prisma migrations:
```bash
# Run migration
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate

# (Optional) Seed database with sample data
npx prisma db seed
```

### 5. Start the Application
```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The server will start at `http://localhost:3000`

## 📚 API Documentation

### Swagger UI
Access interactive API documentation:
```
http://localhost:3000/api/docs
```

### Postman Collection
Import the Postman collection from `postman/collection.json`

## 🔑 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | Public |
| POST | `/auth/login` | Login user | Public |

### Blogs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/blogs` | Get all blogs | Public |
| GET | `/blogs/:id` | Get blog by ID | Public |
| POST | `/blogs` | Create new blog | JWT Required |
| PATCH | `/blogs/:id` | Update blog | Owner Only |
| DELETE | `/blogs/:id` | Delete blog | Owner Only |

### Comments
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/blogs/:blogId/comments` | Get blog comments | Public |
| POST | `/blogs/:blogId/comments` | Add comment | JWT Required |
| PATCH | `/blogs/:blogId/comments/:commentId` | Update comment | Owner Only |
| DELETE | `/blogs/:blogId/comments/:commentId` | Delete comment | Owner Only |

## 📝 Request/Response Examples

### Register User
**Request:**
```json
POST /auth/register
{
    "email": "john@example.com",
    "username": "john_doe",
    "password": "Password123"
}
```

**Response:**
```json
{
    "user": {
        "id": 1,
        "email": "john@example.com",
        "username": "john_doe",
        "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Create Blog
**Request:**
```json
POST /blogs
Authorization: Bearer <token>
{
    "title": "My First Blog Post",
    "content": "This is the content of my blog post..."
}
```

**Response:**
```json
{
    "id": 1,
    "title": "My First Blog Post",
    "content": "This is the content of my blog post...",
    "authorId": 1,
    "author": {
        "id": 1,
        "username": "john_doe"
    },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Add Comment
**Request:**
```json
POST /blogs/1/comments
Authorization: Bearer <token>
{
    "content": "Great post! Thanks for sharing."
}
```

## 🧪 Testing with Postman

1. **Register a user** - POST `/auth/register`
2. **Login** - POST `/auth/login` (save the token)
3. **Create blog** - POST `/blogs` (add token in Authorization header)
4. **View blogs** - GET `/blogs` (public, no token needed)
5. **Add comment** - POST `/blogs/1/comments` (with token)
6. **Try updating someone else's blog** - Should get 403 Forbidden

## 🗄️ Database Schema

```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  username  String   @unique
  password  String
  blogs     Blog[]
  comments  Comment[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Blog {
  id        Int      @id @default(autoincrement())
  title     String
  content   String
  authorId  Int
  author    User     @relation(fields: [authorId], references: [id])
  comments  Comment[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Comment {
  id        Int      @id @default(autoincrement())
  content   String
  blogId    Int
  blog      Blog     @relation(fields: [blogId], references: [id])
  authorId  Int
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## 🚦 Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (not owner)
- `404` - Not Found
- `409` - Conflict (user already exists)
- `500` - Internal Server Error

## 📦 Available Scripts

```bash
# development
npm run start:dev

# build for production
npm run build

# production mode
npm run start:prod

# run Prisma migrations
npx prisma migrate dev

# open Prisma Studio (GUI)
npx prisma studio

# seed database
npm run prisma:seed

# format code
npm run format
```

## 👨‍💻 Author

Your Name
- GitHub: [@jakaria2055](https://github.com/jakaria2055)

## 🙏 Acknowledgments

- NestJS Documentation
- Prisma Documentation
- JWT Authentication Guide


**Made using NestJS and PostgreSQL**
