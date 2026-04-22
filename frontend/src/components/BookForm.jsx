import { useState, useEffect } from "react";
import API from "../api";

function BookForm({ fetchBooks, editBook, setEditBook, showToast }) {
  const [form, setForm] = useState({ title: "", author: "", price: "" });

  useEffect(() => {
    if (editBook) setForm(editBook);
  }, [editBook]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editBook) {
        await API.put(`/${editBook._id}`, form);
        showToast("Book updated successfully");
        setEditBook(null);
      } else {
        await API.post("/", form);
        showToast("Book added successfully");
      }
      setForm({ title: "", author: "", price: "" });
      fetchBooks();
    } catch {
      showToast("Something went wrong", "error");
    }
  };

  const handleCancel = () => {
    setEditBook(null);
    setForm({ title: "", author: "", price: "" });
  };

  return (
    <div className="form-card">
      <div className="form-title">
        <span>{editBook ? "✏️" : "➕"}</span>
        {editBook ? "Edit Book" : "Add New Book"}
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="input-group">
            <label>Title</label>
            <input
              name="title"
              value={form.title}
              placeholder="e.g. The Great Gatsby"
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Author</label>
            <input
              name="author"
              value={form.author}
              placeholder="e.g. F. Scott Fitzgerald"
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Price ($)</label>
            <input
              name="price"
              value={form.price}
              placeholder="e.g. 12.99"
              onChange={handleChange}
              type="number"
              min="0"
              step="0.01"
              required
            />
          </div>
        </div>
        <div className="form-actions">
          {editBook && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {editBook ? "💾 Update Book" : "✨ Add Book"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookForm;
