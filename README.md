# Simplified Chat Application – Backend

A lightweight RESTful API backend for a ChatGPT-style chat app built with **Node.js + Express**, using **mock JSON data** (no database required).

## 🚀 Live Demo

**API Base URL:** [https://simplified-chat-application-backend.onrender.com](https://simplified-chat-application-backend.onrender.com)

## ✨ Features

* Create & manage chat sessions
* Retrieve conversation history
* Structured table responses
* Mock data (no DB required)
* CORS enabled
* Clean RESTful endpoints

## 🛠 Tech Stack

* Node.js
* Express.js
* CORS
* Render (deployment)

## 📁 Project Structure

```
backend/
├── server.js
├── mockData.js
├── package.json
└── README.md
```

## 🚀 Quick Start

```bash
npm install
npm start
```

Runs on: `http://localhost:5000`

## 📚 API Endpoints

### GET `/api/sessions`

Returns all chat sessions.

### GET `/api/new-chat`

Creates a new chat session.

### GET `/api/session/:id`

Get messages of a specific session.

### POST `/api/chat/:id`

Send user message → returns AI response (with optional table data).

**POST Body:**

```json
{ "message": "Show me project milestones" }
```

## 📊 Structured Response Example

```json
{
  "type": "table",
  "headers": ["Milestone", "Due Date", "Owner", "Status"],
  "rows": [["Project Kickoff", "Jan 15, 2024", "Sarah Chen", "Completed"]]
}
```

## 🌐 Deployment (Render)

* Build: `npm install`
* Start: `node server.js`

## 🤝 Frontend Integration

```javascript
fetch(`${API_BASE_URL}/api/sessions`).then(res => res.json());
```
