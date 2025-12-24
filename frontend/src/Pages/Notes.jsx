import "../styles/Notes.css";
import { useState, useEffect } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Notes() {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (err) {
      alert("Session expired. Login again.");
      localStorage.clear();
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    if (!title || !content) return alert("Enter both Title & Content");

    await api.post("/notes", { title, content });

    setTitle("");
    setContent("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await api.delete(`/notes/${id}`);
    fetchNotes();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="notes-container">
      <button onClick={logout}>Logout</button>

      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />

      <textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />

      <button onClick={addNote}>Add</button>

      {notes.map((note) => (
        <div key={note._id} className="note-card">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => deleteNote(note._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
