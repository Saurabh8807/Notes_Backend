# 📌 Quick Notes API

A simple backend API built using Node.js and Express to demonstrate authentication, input validation, ownership-based authorization, and per-user rate limiting.

---

## 🚀 Tech Stack

- Node.js  
- Express.js  
- MongoDB  
- JWT Authentication  

---

## 📂 Project Setup Instructions

### 1️⃣ Clone or Extract ZIP

Download and extract the project folder.

---

### 2️⃣ Install Dependencies

Run the following command in the project root directory:

```bash
npm install
```

---

### 3️⃣ Create Environment File

Create a `.env` file in the root directory and add the following:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=7d
```

---

### 4️⃣ Start the Server

Run the following command:

```bash
npm run dev
```

Server will start at:

```
http://localhost:8000
```

---

## 🧪 API Endpoints

### 🔐 Signup User

**POST** `/api/auth/signup`

**Request Body:**
```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "123456"
}
```

---

### 📝 Create Note

**POST** `/api/notes`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Shopping List",
  "body": "Milk, Eggs"
}
```

---

### 📄 Get My Notes

**GET** `/api/notes`

**Headers:**
```
Authorization: Bearer <token>
```

---

### ✏️ Update Note

**PATCH** `/api/notes/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "body": "Updated Content"
}
```

---

### ❌ Delete Note

**DELETE** `/api/notes/:id`

**Headers:**
```
Authorization: Bearer <token>
```

---

### ❤️ Health Check Endpoint

**GET** `/health`

**Response:**
```json
{
  "status": "ok"
}
```

---

## 🔒 Authorization Rules

| Scenario | Response Code |
|----------|---------------|
| Missing or Invalid Token | 401 |
| Accessing Another User's Note | 403 |
| Note Not Found | 404 |
| Rate Limit Exceeded (10/min) | 429 |

Ownership middleware ensures that users can only update or delete notes they have created by comparing:

```javascript
note.userId === req.user._id
```

---

## ⭐ Extra Feature Implemented

**Per-user rate limiting on POST `/api/notes`**

- Maximum 10 requests per minute per user