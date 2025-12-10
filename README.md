# NestJS Backend API
A simple backend built with NestJS, PostgreSQL, TypeORM, and JWT authentication.

## Getting Started
Install dependencies:  
`npm install`

Run the server (development):  
`npm run start:dev`


The API will be available at:  
`http://localhost:3000`

## Environment Variables

Create a .env file:
```.env
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=nest_backend

JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=1h
```
## API Routes
- ## Auth
  - **POST** /auth/signup
  - **POST** /auth/login
- ## Tasks (requires JWT)
  - **POST** /tasks
  - **GET** /tasks
  - **GET** /tasks/:id
  - **PATCH** /tasks/:id
  - **DELETE** /tasks/:id

Testing  
`npm test`
