# Basic Login System - LAB

A simple, secure Express API for user registration and login using MongoDB Atlas, bcrypt for password hashing, and JWT for authentication tokens.  
This lab implements the core authentication endpoints for the "Innovate Inc." user portal.


## Learning Objectives
- Connect Express to MongoDB Atlas using Mongoose
- Implement secure user registration with automatic password hashing
- Build a login endpoint that verifies credentials and issues JWT
- Use environment variables for secrets (database URI, JWT secret)
- Return proper HTTP status codes and meaningful error messages

## Tech Stack
- Node.js + Express
- Mongoose (MongoDB object modeling)
- bcrypt (password hashing)
- jsonwebtoken (JWT creation & signing)
- dotenv (environment variable management)

## Features

- POST /api/users/register → Creates new user with hashed password
- POST /api/users/login → Validates credentials and returns JWT
- Passwords are never stored in plain text (bcrypt hashing)
- JWT contains user ID & username (expires in 1 hour)
Generic error messages for security ("Incorrect email or password")

## Acceptance Criteria
- Your Express server runs without errors.
- The POST /api/users/register endpoint successfully creates a new user with a hashed password and returns the user’s data.
- The POST /api/users/login endpoint successfully validates a user’s credentials and returns a signed JWT.
- The login endpoint correctly rejects incorrect passwords or non-existent users.