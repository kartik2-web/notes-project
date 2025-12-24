export default function NoteCard({ note, onDelete }) {
  return (
    <div className="note-card">
      <h4>{note.title}</h4>
      <p>{note.content}</p>
      <button onClick={() => onDelete(note.id)}>Delete</button>
    </div>
  );
}
