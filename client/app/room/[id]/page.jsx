import Editor from '@/components/Editor';

export default function RoomPage({ params }) {
  return <Editor roomId={params.id} />;
}
