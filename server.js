const express = require('express');
const app = express();
const PORT = 3000;

// Middleware: converts incoming JSON request bodies into a JavaScript object (req.body)
app.use(express.json());

// In-memory data store (resets whenever the server restarts)
let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', read: false },
  { id: 2, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', read: true }
];
let nextId = 3;

// 1. READ: Get all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// 2. CREATE: Add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'Both title and author are required.' });
  }

  const newBook = {
    id: nextId++,
    title,
    author,
    read: false
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// 3. UPDATE: Mark a book as read or unread using its :id
app.patch('/books/:id', (req, res) => {
  const bookId = Number(req.params.id);
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return res.status(404).json({ error: 'Book not found.' });
  }

  if (typeof req.body.read === 'boolean') {
    book.read = req.body.read;
  }

  res.status(200).json(book);
});

// 4. DELETE: Remove a book by its :id
app.delete('/books/:id', (req, res) => {
  const bookId = Number(req.params.id);
  const index = books.findIndex((b) => b.id === bookId);

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found.' });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.status(200).json({ deleted: deletedBook });
});

// Start listening for incoming requests on port 3000
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});