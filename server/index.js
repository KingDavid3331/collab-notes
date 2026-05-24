import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import mongoose from 'mongoose';
import { nanoid } from 'nanoid';
import {
  createRoom,
  getRoom,
  joinRoom,
  leaveRoom,
  updateContent,
  updateTitle,
  getRoomIdForSocket,
  getAllRooms,
} from './roomManager.js';
import { Note } from './noteModel.js';

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: 'http://localhost:3000', methods: ['GET', 'POST'] },
});

// REST: create a new room
app.post('/rooms', async (req, res) => {
  const roomId = nanoid(8);
  createRoom(roomId);
  const note = await Note.create({ roomId });
  res.json({ roomId, title: note.title });
});

// REST: get existing room content
app.get('/rooms/:roomId', async (req, res) => {
  const note = await Note.findOne({ roomId: req.params.roomId });
  if (!note) return res.status(404).json({ error: 'Room not found' });
  res.json({ roomId: note.roomId, title: note.title, content: note.content });
});

// Auto-save every 3s
setInterval(async () => {
  for (const [roomId, room] of getAllRooms()) {
    await Note.findOneAndUpdate(
      { roomId },
      { content: room.content, title: room.title },
      { upsert: true }
    );
  }
}, 3000);

io.on('connection', (socket) => {
  socket.on('room:join', async ({ roomId, name }) => {
    socket.join(roomId);
    // Seed in-memory room from DB if first joiner after server restart
    if (!getRoom(roomId)) {
      const note = await Note.findOne({ roomId });
      const room = createRoom(roomId);
      if (note) {
        room.content = note.content;
        room.title = note.title;
      }
    }
    const room = joinRoom(roomId, socket.id, name);
    socket.emit('note:init', { content: room.content, title: room.title });
    io.to(roomId).emit('users:update', room.users.map((u) => u.name));
  });

  socket.on('note:update', ({ content }) => {
    const roomId = getRoomIdForSocket(socket.id);
    if (!roomId) return;
    updateContent(roomId, content);
    socket.to(roomId).emit('note:update', { content });
  });

  socket.on('title:update', ({ title }) => {
    const roomId = getRoomIdForSocket(socket.id);
    if (!roomId) return;
    updateTitle(roomId, title);
    socket.to(roomId).emit('title:update', { title });
  });

  socket.on('disconnect', () => {
    const roomId = getRoomIdForSocket(socket.id);
    leaveRoom(socket.id);
    if (roomId) {
      const room = getRoom(roomId);
      const names = room ? room.users.map((u) => u.name) : [];
      io.to(roomId).emit('users:update', names);
    }
  });
});

mongoose.connect(process.env.MONGODB_URI).then(() => {
  httpServer.listen(process.env.PORT || 3001, () => {
    console.log(`Server running on port ${process.env.PORT || 3001}`);
  });
});
