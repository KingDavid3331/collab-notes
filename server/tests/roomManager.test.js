import { describe, it, expect, beforeEach } from '@jest/globals';
import { createRoom, getRoom, joinRoom, leaveRoom, updateContent } from '../roomManager.js';

describe('RoomManager', () => {
  it('createRoom returns a room with empty content and users', () => {
    const room = createRoom('room-abc');
    expect(room.content).toBe('');
    expect(room.title).toBe('Untitled Note');
    expect(room.users).toEqual([]);
  });

  it('joinRoom adds a user to the room', () => {
    createRoom('room-join');
    joinRoom('room-join', 'socket-1', 'Alice');
    const room = getRoom('room-join');
    expect(room.users).toHaveLength(1);
    expect(room.users[0].name).toBe('Alice');
  });

  it('leaveRoom removes a user from the room', () => {
    createRoom('room-leave');
    joinRoom('room-leave', 'socket-1', 'Bob');
    leaveRoom('socket-1');
    const room = getRoom('room-leave');
    expect(room.users).toHaveLength(0);
  });

  it('updateContent sets room content', () => {
    createRoom('room-update');
    updateContent('room-update', 'Hello World');
    expect(getRoom('room-update').content).toBe('Hello World');
  });

  it('getRoom returns null for unknown rooms', () => {
    expect(getRoom('nonexistent')).toBeNull();
  });
});
