'use client';
import { useEffect, useRef, useState } from 'react';
import { getSocket } from '@/lib/socket';
import UsersList from './UsersList';

export default function Editor({ roomId }) {
  const [title, setTitle] = useState('Untitled Note');
  const [content, setContent] = useState('');
  const [users, setUsers] = useState([]);
  const [copied, setCopied] = useState(false);
  const socket = getSocket();
  const isRemoteUpdate = useRef(false);

  useEffect(() => {
    const name = sessionStorage.getItem('username') || 'Anonymous';

    socket.connect();
    socket.emit('room:join', { roomId, name });

    socket.on('note:init', ({ content, title }) => {
      setContent(content);
      setTitle(title);
    });

    socket.on('note:update', ({ content }) => {
      isRemoteUpdate.current = true;
      setContent(content);
    });

    socket.on('title:update', ({ title }) => {
      setTitle(title);
    });

    socket.on('users:update', (names) => {
      setUsers(names);
    });

    return () => {
      socket.disconnect();
    };
  }, [roomId]);

  function handleContentChange(e) {
    const val = e.target.value;
    setContent(val);
    socket.emit('note:update', { content: val });
  }

  function handleTitleChange(e) {
    setTitle(e.target.value);
    socket.emit('title:update', { title: e.target.value });
  }

  function copyLink() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <UsersList users={users} />
          <button
            onClick={copyLink}
            className="text-xs text-blue-600 border border-blue-300 px-3 py-1 rounded hover:bg-blue-50 transition"
          >
            {copied ? 'Copied!' : 'Copy Room Link'}
          </button>
        </div>

        <input
          value={title}
          onChange={handleTitleChange}
          className="w-full text-2xl font-bold bg-transparent border-none outline-none text-gray-900 mb-2 placeholder-gray-300"
          placeholder="Untitled Note"
        />

        <textarea
          value={content}
          onChange={handleContentChange}
          className="w-full h-[70vh] bg-white rounded-lg shadow p-4 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-blue-300"
          placeholder="Start typing... changes sync in real time."
        />
      </div>
    </div>
  );
}
