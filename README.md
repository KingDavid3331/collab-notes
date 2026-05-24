# Collab Notes

Real-time collaborative note editor. Create a note, share the URL, edit together live.

## Features

- Real-time sync with Socket.io
- Shared room via URL
- Auto-saves to MongoDB every 3 seconds
- Live online users list

## Tech Stack

- **Frontend:** Next.js 16, Tailwind CSS, Socket.io client
- **Backend:** Node.js, Express, Socket.io, Mongoose, MongoDB

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally (`brew services start mongodb-community`)

### Server

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### Client

```bash
cd client
npm install
npm run dev
```

Open http://localhost:3000

## How to Test Real-Time Collaboration

1. Open http://localhost:3000, enter your name, click **Create New Note**
2. Copy the room URL from the address bar
3. Open it in a second browser tab with a different name
4. Type in one tab — text appears live in the other tab
5. Both users appear in the **Online** list
