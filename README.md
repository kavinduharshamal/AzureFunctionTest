# Azure Function Test - User Management API

A serverless REST API built with Azure Functions, TypeScript, Prisma ORM, and SQLite for managing users.

## Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Project Setup](#project-setup)
- [Running the Project](#running-the-project)
- [API Endpoints](#api-endpoints)
- [Testing with VS Code Thunder Client](#testing-with-vs-code-thunder-client)
- [Architecture](#architecture)
- [Why Prisma ORM](#why-prisma-orm)
- [Layered Architecture](#layered-architecture)
- [Project Structure](#project-structure)

---

## Overview

This project demonstrates a modern serverless application with:

- **Azure Functions** for serverless computation
- **Prisma ORM** for type-safe database access
- **SQLite** for local development database
- **TypeScript** for type safety
- **Layered Architecture** for separation of concerns

---

## Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **Azure Functions Core Tools** (v4.x)
- **Visual Studio Code** (optional but recommended)

### Install Azure Functions Core Tools

Windows:

```powershell
npm install -g azure-functions-core-tools@4
```

---

## Project Setup

### 1. Clone/Navigate to the Project

```bash
cd d:\AzureFunctionTest
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Generate Prisma Client

```bash
npx prisma generate
```

### 4. Run Database Migrations

```bash
$env:DATABASE_URL = "file:./dev.db"
npx prisma migrate deploy
```

---

## Running the Project

### 1. Clean and Build

```bash
npm run clean
npm run build
```

### 2. Start the Development Server

```bash
func start
```

The server will start on **http://localhost:7071** and display:

```
Functions:
    UsersFunction: [GET,POST] http://localhost:7071/api/users/{id?}
```

### Available npm Scripts

```json
{
  "build": "tsc", // Compile TypeScript to JavaScript
  "watch": "tsc -w", // Watch mode - auto-compile on file changes
  "clean": "rimraf dist", // Remove build artifacts
  "prestart": "npm run clean && npm run build",
  "start": "npm run build && func start",
  "test": "echo \"No tests yet...\""
}
```

---

## API Endpoints

### Base URL

```
http://localhost:7071/api/users
```

### 1. List All Users

**Endpoint:** `GET /api/users`

**Response:** Returns an array of all users

```json
[
  {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe"
  },
  {
    "id": 2,
    "email": "jane@example.com",
    "name": "Jane Smith"
  }
]
```

---

### 2. Get User by ID

**Endpoint:** `GET /api/users/{id}`

**Parameters:**

- `id` (path parameter): User ID

**Example:** `GET /api/users/1`

**Response:**

```json
{
  "id": 1,
  "email": "john@example.com",
  "name": "John Doe"
}
```

**Error Response (404):**

```json
null
```

---

### 3. Create New User

**Endpoint:** `POST /api/users`

**Request Body:**

```json
{
  "email": "newuser@example.com",
  "name": "New User"
}
```

**Requirements:**

- `email` (required): Must be unique
- `name` (optional): User's display name

**Response (201):**

```json
{
  "id": 3,
  "email": "newuser@example.com",
  "name": "New User"
}
```

**Error Response (Duplicate Email):**

```json
{
  "error": "Unique constraint failed on the fields: (`email`)"
}
```

---

## Testing with VS Code Thunder Client

Thunder Client is a lightweight REST client extension for VS Code that makes testing APIs simple and fast.

### Install Thunder Client

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "Thunder Client"
4. Click Install (by Rangav)

### Create Test Requests

#### 1. List All Users

1. Click **Thunder Client** icon in the sidebar
2. Click **New Request**
3. Set method to **GET**
4. Enter URL: `http://localhost:7071/api/users`
5. Click **Send**

**Expected Response:**

```
Status: 200 OK
Body: []  (or array of users)
```

#### 2. Get Specific User

1. Click **New Request**
2. Set method to **GET**
3. Enter URL: `http://localhost:7071/api/users/1`
4. Click **Send**

**Expected Response:**

```
Status: 200 OK
Body: { "id": 1, "email": "...", "name": "..." }
```

#### 3. Create New User

1. Click **New Request**
2. Set method to **POST**
3. Enter URL: `http://localhost:7071/api/users`
4. Click **Body** tab
5. Select **JSON** from the dropdown
6. Paste the following JSON:

```json
{
  "email": "john@example.com",
  "name": "John Doe"
}
```

7. Click **Send**

**Expected Response:**

```
Status: 200 OK
Body: { "id": 1, "email": "john@example.com", "name": "John Doe" }
```

#### 4. Create Another User

```json
{
  "email": "jane@example.com",
  "name": "Jane Smith"
}
```

#### 5. Create More Users

```json
{
  "email": "bob@example.com",
  "name": "Bob Johnson"
}
```

### Save Requests for Reuse

Thunder Client automatically saves requests. You can:

- Organize requests in collections
- Create variables for base URLs
- Add environment variables for different deployments
- Share request collections with team members

---

## Architecture

### Why Prisma ORM?

Prisma is a modern ORM (Object-Relational Mapping) tool that provides several key advantages:

#### 1. **Type Safety**

- Prisma generates TypeScript types automatically from your schema
- Catch errors at compile time, not runtime
- Full IDE autocomplete support

```typescript
// Type-safe query
const user = await prisma.user.findUnique({ where: { id: 1 } });
// TypeScript knows user has: id, email, name properties
```

#### 2. **Schema as Single Source of Truth**

- Define your database schema in `prisma/schema.prisma`
- Prisma generates migrations automatically
- No need to write SQL or maintain schema separately

#### 3. **Automatic Migrations**

```bash
npx prisma migrate dev --name add_user_table
```

- Creates SQL migration files
- Applies to development database
- Tracks migration history

#### 4. **Query Builder**

- Clean, intuitive API
- No raw SQL needed (unless desired)
- Less code, fewer bugs

```typescript
// Find all users with a specific email
const users = await prisma.user.findMany({
  where: { email: "john@example.com" },
});

// Create with validation
const newUser = await prisma.user.create({
  data: { email: "new@example.com", name: "New User" },
});
```

#### 5. **Better Error Messages**

- Clear error messages for constraint violations
- Validation errors with helpful context
- Easy debugging

#### 6. **Multi-Database Support**

- Same code works with PostgreSQL, MySQL, SQLite, SQL Server, etc.
- Just change `datasource db` in schema.prisma
- Perfect for development→production migration

---

## Layered Architecture

This project uses a **3-layer architecture** for clean code organization and maintainability:

```
Azure Function Request
        ↓
    ┌───────────┐
    │ Functions │  (User.ts)       - Entry point, request/response handling
    └─────┬─────┘
          ↓
    ┌───────────────┐
    │  Controllers  │  (user.controller.ts) - Business logic, validation
    └─────┬─────────┘
          ↓
    ┌───────────────┐
    │   Services    │  (user.service.ts)    - Data transformation, complex operations
    └─────┬─────────┘
          ↓
    ┌───────────────┐
    │ Repositories  │  (user.repository.ts) - Database operations
    └─────┬─────────┘
          ↓
       Database
```

### Layer 1: Function Layer (Entry Point)

**File:** `src/functions/User.ts`

**Responsibilities:**

- Handle HTTP requests from Azure Functions
- Parse route parameters and request body
- Call appropriate controller methods
- Return HTTP responses
- Error handling and logging

```typescript
export async function handler(req: HttpRequest): Promise<HttpResponseInit> {
  if (req.method === "GET" && req.params.id) {
    return { jsonBody: await controller.get(req) };
  }
  if (req.method === "GET") {
    return { jsonBody: await controller.list(req) };
  }
  if (req.method === "POST") {
    const body = await req.json();
    return { jsonBody: await controller.create(body) };
  }
  return { status: 400, body: "Bad request" };
}
```

**Why separate?**

- Keeps Azure Functions framework details isolated
- Easy to swap Azure Functions for Express, Fastify, etc.
- Clean routing logic

---

### Layer 2: Controller Layer (Business Logic)

**File:** `src/controllers/user.controller.ts`

**Responsibilities:**

- Validate request data
- Handle business logic
- Call service methods
- Prepare response data

```typescript
export class UserController {
  private service = new UserService();

  async create(data: any) {
    if (!data.email) {
      throw new Error("Email is required");
    }
    return await this.service.createUser(data);
  }
}
```

**Why separate?**

- Validation logic separate from routes
- Easy to unit test business logic
- Reusable from multiple endpoints

---

### Layer 3: Service Layer (Data & Operations)

**File:** `src/services/user.service.ts`

**Responsibilities:**

- Complex data transformations
- Orchestrate multiple repository calls
- Business rule enforcement
- Caching logic (if needed)

```typescript
export class UserService {
  private repo = new UserRepository();

  async createUser(data: any) {
    return this.repo.create(data);
  }
}
```

**Why separate?**

- Can compose multiple repositories
- Easy to add business logic later
- Testable independently

---

### Layer 4: Repository Layer (Data Access)

**File:** `src/repositories/user.repository.ts`

**Responsibilities:**

- Database queries via Prisma
- No business logic here
- Simple CRUD operations
- Consistent interface

```typescript
export class UserRepository {
  async getAll() {
    return prisma.user.findMany();
  }

  async create(data: any) {
    return prisma.user.create({ data });
  }
}
```

**Why separate?**

- Database logic completely isolated
- Easy to swap database/ORM
- Single responsibility principle
- Testable with mocks

---

## Benefits of Layered Architecture

| Benefit                    | Explanation                                         |
| -------------------------- | --------------------------------------------------- |
| **Testability**            | Each layer can be tested independently with mocks   |
| **Maintainability**        | Clear responsibility for each layer                 |
| **Reusability**            | Services can be used by multiple controllers        |
| **Flexibility**            | Easy to swap implementations (e.g., different DB)   |
| **Scalability**            | Easy to add features without affecting other layers |
| **Separation of Concerns** | HTTP, business logic, and data access are separate  |

---

## Project Structure

```
d:\AzureFunctionTest/
├── src/
│   ├── functions/
│   │   └── User.ts              # Azure Function entry point
│   ├── controllers/
│   │   └── user.controller.ts   # Business logic & validation
│   ├── services/
│   │   └── user.service.ts      # Data operations
│   ├── repositories/
│   │   └── user.repository.ts   # Database access
│   └── lib/
│       └── prisma.ts            # Prisma client initialization
├── prisma/
│   ├── schema.prisma            # Database schema definition
│   └── migrations/              # Database migration files
├── generated/
│   └── prisma/                  # Auto-generated Prisma types
├── dist/                        # Compiled JavaScript (generated)
├── host.json                    # Azure Functions configuration
├── local.settings.json          # Local environment variables
├── package.json                 # npm dependencies
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This file
```

---

## Database Schema

The current schema defines a **User** model:

```prisma
model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String?
}
```

**Fields:**

- `id`: Auto-incrementing primary key
- `email`: Unique identifier, required
- `name`: Optional display name

---

## Environment Variables

### local.settings.json

```json
{
  "IsEncrypted": false,
  "Values": {
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    "DATABASE_URL": "file:./dev.db"
  }
}
```

**Variables:**

- `DATABASE_URL`: SQLite database path (change for production)
- `FUNCTIONS_WORKER_RUNTIME`: Node.js runtime
- `AzureWebJobsStorage`: Azure Storage (required by Functions)

---

## Common Commands

```bash
# Build the project
npm run build

# Watch for changes and rebuild
npm run watch

# Start the development server
func start

# Generate Prisma types
npx prisma generate

# Create a new migration
npx prisma migrate dev --name migration_name

# View database in Prisma Studio
npx prisma studio

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

---

## Troubleshooting

### Port 7071 Already in Use

```bash
# Find process using port 7071
netstat -ano | findstr :7071

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or use a different port
func start --port 7072
```

### Database Locked Error

```bash
# Ensure DATABASE_URL is set correctly
$env:DATABASE_URL = "file:./dev.db"

# Reset the database if corrupted
npx prisma migrate reset
```

### Prisma Client Not Found

```bash
# Regenerate Prisma client
npx prisma generate

# Reinstall dependencies
npm install
```

---

## Deployment

To deploy to Azure:

1. Create an Azure Function App
2. Set up Azure Storage Account
3. Configure environment variables in Azure
4. Deploy using Azure Functions extension or CLI

```bash
func azure functionapp publish <app-name>
```

---

## License

MIT

---

## Support

For issues or questions:

1. Check the troubleshooting section
2. Review Azure Functions documentation
3. Check Prisma documentation at https://www.prisma.io/docs/
