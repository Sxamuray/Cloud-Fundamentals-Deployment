import { useEffect, useState } from "react";

const API_URL = "/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("Loading notes...");
  const [error, setError] = useState("");

  async function loadNotes() {
    try {
      setError("");
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load notes");
      }

      setNotes(data);
      setStatus(`Connected. ${data.length} note(s) loaded.`);
    } catch (err) {
      setError(err.message);
      setStatus("Unable to reach the API.");
    }
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setError("");
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create note");
      }

      setNotes((current) => [data, ...current]);
      setTitle("");
      setContent("");
      setStatus("Note created successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      setError("");
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete note");
      }

      setNotes((current) => current.filter((note) => note._id !== id));
      setStatus("Note deleted.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Notes App</h1>
        <p>MERN stack deployed on Microsoft Azure with MongoDB Atlas</p>
      </header>

      <div className={`status${error ? " error" : ""}`}>
        {error || status}
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
          <textarea
            placeholder="Write your note..."
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
          />
          <button type="submit">Add Note</button>
        </form>

        <div className="notes">
          {notes.length === 0 ? (
            <p className="empty">No notes yet. Create your first one above.</p>
          ) : (
            notes.map((note) => (
              <article className="note card" key={note._id}>
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <div className="note-meta">
                  {new Date(note.createdAt).toLocaleString()}
                </div>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => handleDelete(note._id)}
                >
                  Delete
                </button>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
