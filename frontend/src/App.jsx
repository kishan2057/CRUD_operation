import { useState, useEffect, useCallback } from "react";
import API from "./api";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./index.css";

function App() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const fetchBooks = useCallback(async () => {
    try {
      const res = await API.get("/");
      setBooks(res.data);
    } catch {
      showToast("Failed to load books", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  return (
    <div className="app">
      <header className="header">
        <span className="header-icon">📚</span>
        <h1>BookShelf</h1>
        <p>Manage your personal book collection</p>
        <span className="book-count">{books.length} {books.length === 1 ? "book" : "books"}</span>
      </header>

      <BookForm
        fetchBooks={fetchBooks}
        editBook={editBook}
        setEditBook={setEditBook}
        showToast={showToast}
      />

      {loading ? (
        <div className="loading"><div className="spinner" /></div>
      ) : (
        <BookList
          books={books}
          fetchBooks={fetchBooks}
          setEditBook={setEditBook}
          editBook={editBook}
          showToast={showToast}
        />
      )}

      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.type === "success" ? "✓" : "✕"} {toast.msg}
        </div>
      )}
    </div>
  );
}

export default App;
