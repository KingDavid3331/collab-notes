export default function UsersList({ users }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-gray-400">Online:</span>
      {users.map((name) => (
        <span
          key={name}
          className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full"
        >
          {name}
        </span>
      ))}
    </div>
  );
}
