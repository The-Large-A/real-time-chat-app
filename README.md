# Real-Time Chat Application

A full-stack real-time chat application built with modern web technologies.
This project supports user authentication, private messaging, group chats, and persistent message storage.

---

## Features

* User Authentication (JWT-based login & registration)
* Real-time messaging using Socket.IO
* Private (1–1) and Group Chats (rooms)
* Persistent chat history using MongoDB
* Instant message updates (no refresh needed)
* Full-stack architecture (React + Node.js)

---

## Tech Stack

### Frontend

* React.js
* Axios
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO
* JWT Authentication

### Database

* MongoDB (via Mongoose)

---

## Project Structure

```
chat-app/
│
├── client/        # React frontend
│   ├── src/
│   ├── package.json
│
├── server/        # Node backend
│   ├── models/
│   ├── routes/
│   ├── index.js
│   ├── package.json
│
├── .env.example
├── .gitignore
├── README.md
```

---

## Setup Instructions

### 1. Clone the Repository

```
git clone https://github.com/YOUR_USERNAME/real-time-chat-app.git
cd real-time-chat-app
```

---

### 2. Setup Backend

```
cd server
npm install
```

Create a `.env` file inside `/server`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend server:

```
node index.js
```

Expected output:

```
DB Connected
Server running on port 3001
```

---

### 3. Setup Frontend

Open a new terminal:

```
cd client
npm install
npm start
```

App runs on:

```
http://localhost:3000
```

---

## API Endpoints

### Auth Routes

| Method | Endpoint       | Description         |
| ------ | -------------- | ------------------- |
| POST   | /auth/register | Register a new user |
| POST   | /auth/login    | Login user          |

---

### Message Routes

| Method | Endpoint        | Description                 |
| ------ | --------------- | --------------------------- |
| GET    | /messages/:room | Get chat history for a room |

---

## How It Works

1. User registers and logs in
2. JWT token is generated and stored
3. User joins a chat room
4. Messages are:

   * Sent via Socket.IO (real-time)
   * Stored in MongoDB (persistence)
5. Old messages are loaded when rejoining rooms

---

## Environment Variables

Create a `.env` file in `/server`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never commit `.env` to GitHub.

---

## Testing the App

* Open two browser tabs
* Join the same room (e.g., `user1_user2`)
* Send messages
* Verify real-time updates
* Refresh and confirm messages persist

---

## Common Issues

| Issue                     | Cause                                 |
| ------------------------- | ------------------------------------- |
| Cannot GET /auth/register | Using GET instead of POST             |
| DB not connecting         | Wrong MONGO_URI or IP not whitelisted |
| Messages not showing      | Socket not connected                  |
| Old messages missing      | /messages API not added               |

---

## Future Improvements

* Online/offline user status
* Typing indicators
* File/image sharing
* Notifications
* Deployment (Vercel + Render)

---

## License

This project is for educational purposes.

---

## Author

Developed by Aarav Suriyanarayanan

