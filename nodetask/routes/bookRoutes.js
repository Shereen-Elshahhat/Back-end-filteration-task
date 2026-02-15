const express = require("express");
const router = express.Router();
const Book = require("../models/Book");


// GET all books
router.get("/", async (req, res) => {
  const books = await Book.find().populate("category");
  res.json(books);
});

// GET book by id
router.get("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id).populate("category");
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

// POST create book
router.post("/", async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update book
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE book
router.delete("/:id", async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json({ message: "Book deleted successfully" });
});

module.exports = router;