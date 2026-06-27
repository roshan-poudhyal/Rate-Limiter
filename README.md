# 🚀 Rate Limiter

A standalone **Token Bucket Rate Limiter** built from scratch using **Node.js** and **Express.js**.

The goal of this project is to understand how production-grade rate limiting systems work internally instead of relying on existing libraries. Every component—from request handling to the token bucket algorithm—is implemented manually to learn backend architecture, state management, and concurrency concepts.

---

# 📖 Project Overview

This service acts as a centralized rate-limiting API.

Instead of embedding rate limiting inside another application, clients send requests to this service to determine whether an API request should be allowed.

Current implementation uses an **in-memory Token Bucket** algorithm.

---

# 🎯 Current Features

- ✅ Node.js + Express REST API
- ✅ Token Bucket rate limiting algorithm
- ✅ In-memory state management using `Map`
- ✅ Automatic token refill based on elapsed time
- ✅ Per-client buckets
- ✅ Returns `ALLOW` or `DENY`
- ✅ Returns remaining tokens using HTTP headers
- ✅ Clean layered architecture

---

# 🛠 Tech Stack

- Node.js
- Express.js
- JavaScript (CommonJS)

---

# 📂 Project Structure

```text
Rate-Limiter/
│
├── src/
│   ├── app.js
│   ├── server.js
│   │
│   ├── controllers/
│   │   └── rateLimit.controller.js
│   │
│   ├── routes/
│   │   └── rateLimit.routes.js
│   │
│   ├── services/
│   │   └── tokenBucket.service.js
│   │
│   ├── db/
│   │   └── memoryStore.js
│   │
│   └── utils/
│
├── package.json
├── package-lock.json
└── README.md
```

---

# 🏗 Architecture

```
                 HTTP Request
                       │
                       ▼
                Express Server
                       │
                       ▼
                  Route Layer
                       │
                       ▼
                Controller Layer
                       │
                       ▼
            Token Bucket Service
                       │
                       ▼
             Memory Store (Map)
                       │
                       ▼
              HTTP Response
```

---

# 📌 Token Bucket Algorithm

Each client has its own bucket containing:

- Maximum capacity
- Current number of tokens
- Token refill rate
- Last refill timestamp

For every request:

1. Calculate elapsed time.
2. Refill tokens.
3. Never exceed bucket capacity.
4. Consume one token if available.
5. Return **ALLOW** or **DENY**.

---

# 🌐 API

## Check Rate Limit

### Request

```http
POST /rate-limit/check
```

### Body

```json
{
    "clientId": "user1"
}
```

### Success Response

```json
{
    "status": "ALLOW"
}
```

### Rate Limit Header

```
X-RateLimit-Remaining: 9
```

### Denied Response

```json
{
    "status": "DENY"
}
```

---

# ▶️ Getting Started

## Clone Repository

```bash
git clone <repository-url>
```

## Install Dependencies

```bash
npm install
```

## Start Server

```bash
node src/server.js
```

Server starts on:

```
http://localhost:3000
```

---

# 🧪 Test Using cURL

```bash
curl -X POST http://localhost:3000/rate-limit/check \
-H "Content-Type: application/json" \
-d '{"clientId":"user1"}'
```

Example Response:

```json
{
    "status":"ALLOW"
}
```

---

# 📚 Concepts Learned

- REST API design
- Express routing
- Controllers and services
- Layered backend architecture
- Token Bucket algorithm
- State management
- Time-based algorithms
- HTTP headers
- JSON request handling

---

# 🚧 Roadmap

## Phase 1 ✅

- Project setup
- Express server
- Folder structure
- In-memory Token Bucket

## Phase 2

- Configurable client limits
- Admin API
- Better response payloads

## Phase 3

- PostgreSQL persistence
- Bucket recovery after restart

## Phase 4

- Sliding Window algorithm
- Per-client algorithm selection

## Phase 5

- Concurrency protection
- Atomic operations
- Race condition handling

## Phase 6

- Redis integration
- Distributed rate limiting

## Phase 7

- Load testing
- Performance benchmarking

---

# 🎯 Purpose

This project is being built as a learning project to understand how real backend infrastructure components are designed and implemented from scratch, progressing from a simple in-memory implementation to a production-ready distributed rate limiter.