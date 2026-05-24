import CreateRoomForm from '@/components/CreateRoomForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Collab Notes</h1>
        <p className="text-gray-500 text-sm mb-6">
          Create a note and share the link to collaborate in real time.
        </p>
        <CreateRoomForm />
      </div>
    </main>
  );
}
