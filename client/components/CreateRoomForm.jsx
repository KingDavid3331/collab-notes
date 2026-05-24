'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateRoomForm() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    const res = await fetch('http://localhost:3001/rooms', { method: 'POST' });
    const { roomId } = await res.json();
    sessionStorage.setItem('username', name.trim());
    router.push(`/room/${roomId}`);
  }

  async function handleJoin(e) {
    e.preventDefault();
    const roomId = prompt('Enter room ID:');
    if (!roomId || !name.trim()) return;
    sessionStorage.setItem('username', name.trim());
    router.push(`/room/${roomId}`);
  }

  return (
    <div className="flex flex-col gap-4">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your display name"
        className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={handleCreate}
        disabled={loading || !name.trim()}
        className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700 transition disabled:opacity-50"
      >
        {loading ? 'Creating...' : 'Create New Note'}
      </button>
      <button
        onClick={handleJoin}
        disabled={!name.trim()}
        className="border border-blue-600 text-blue-600 py-2 px-6 rounded hover:bg-blue-50 transition disabled:opacity-50"
      >
        Join Existing Room
      </button>
    </div>
  );
}
