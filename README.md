# Password Security Analyzer

A MERN-stack cybersecurity project that analyzes password strength locally in the browser, generates secure passwords with Web Crypto, and lets authenticated users save only analysis metadata.

## Security design

The password being analyzed is never stored in MongoDB, never logged, never returned by an API, and never sent to the server for scoring. The browser performs the analysis and sends only non-sensitive metadata when the user chooses **Save Analysis**.

The account password used for registration/login is different: it is hashed with bcrypt and only the hash is stored.

## Features

- Modern responsive cybersecurity UI
- Real-time password strength analysis
- 0–100 score and five strength levels
- Length, character-type and pattern checks
- Common-password demo list
- Sequential/repeated/keyboard pattern detection
- Secure password generator using `window.crypto.getRandomValues()`
- Register/login/logout
- JWT-protected routes
- Dashboard statistics
- Analysis history
- Delete one analysis / clear history
- Profile page
- Helmet, CORS, rate limiting and validation
- MongoDB persistence for safe metadata only

## Requirements

- Node.js 18+
- MongoDB running locally or a MongoDB connection string

## Setup

### 1. Install dependencies

From the project root:

```bash
npm install
npm install --prefix client
npm install --prefix server
```

### 2. Configure server environment

Copy:

```text
server/.env.example -> server/.env
```

Set your MongoDB URI and a long JWT secret.

### 3. Run

From the root:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

You can also run them separately:

```bash
npm run client
npm run server
```

## API

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`

### Analysis
- POST `/api/analysis`
- GET `/api/analysis`
- GET `/api/analysis/:id`
- DELETE `/api/analysis/:id`
- DELETE `/api/analysis`

### User
- GET `/api/users/profile`

## Important

Never enter a real password into a development/demo application. This project is for learning and demonstrates safe local analysis architecture; it is not a replacement for a password manager or professional password auditing service.
