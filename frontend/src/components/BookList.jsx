import API from "../api";

const BOOK_EMOJIS = ["📖", "📗", "📘", "📙", "📕", "📚", "🔖", "📜"];

function BookList({ books, fetchBooks, setEditBook, editBook, showToast }) {
  const handleDelete = async (id) => {
    try {
      await API.delete(`/${id}`);
      showToast("Book deleted");
      fetchBooks();
    } catch {
      showToast("Failed to delete", "error");
    }
  };

  if (books.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">🗂️</span>
        <p>No books yet. Add your first one above!</p>
      </div>
    );
  }

  return (
    <div className="books-section">
      <div className="section-header">
        <span className="section-title">📚 Your Collection</span>
      </div>
      <div className="books-grid">
        {books.map((book, i) => (
          <div
            key={book._id}
            className={`book-card ${editBook?._id === book._id ? "editing" : ""}`}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <span className="book-emoji">{BOOK_EMOJIS[i % BOOK_EMOJIS.length]}</span>
            <div className="book-title">{book.title}</div>
            <div className="book-author">✍️ {book.author}</div>
            <div className="book-price">${parseFloat(book.price).toFixed(2)}</div>
            <div className="book-actions">
              <button className="btn btn-edit" onClick={() => setEditBook(book)}>
                ✏️ Edit
              </button>
              <button className="btn btn-delete" onClick={() => handleDelete(book._id)}>
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookList;
