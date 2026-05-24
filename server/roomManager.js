// In-memory store: roomId -> { title, content, users: [{socketId, name}] }
const rooms = new Map();
// socketId -> roomId (for cleanup on disconnect)
const socketToRoom = new Map();

export function createRoom(roomId) {
  const room = { title: 'Untitled Note', content: '', users: [] };
  rooms.set(roomId, room);
  return room;
}

export function getRoom(roomId) {
  return rooms.get(roomId) ?? null;
}

export function joinRoom(roomId, socketId, name) {
  const room = rooms.get(roomId);
  if (!room) return null;
  room.users.push({ socketId, name });
  socketToRoom.set(socketId, roomId);
  return room;
}

export function leaveRoom(socketId) {
  const roomId = socketToRoom.get(socketId);
  if (!roomId) return;
  const room = rooms.get(roomId);
  if (room) {
    room.users = room.users.filter((u) => u.socketId !== socketId);
  }
  socketToRoom.delete(socketId);
}

export function updateContent(roomId, content) {
  const room = rooms.get(roomId);
  if (room) room.content = content;
}

export function updateTitle(roomId, title) {
  const room = rooms.get(roomId);
  if (room) room.title = title;
}

export function getRoomIdForSocket(socketId) {
  return socketToRoom.get(socketId) ?? null;
}

export function getAllRooms() {
  return rooms;
}
