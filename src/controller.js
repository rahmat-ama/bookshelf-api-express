import { nanoid } from "nanoid";
import { books } from "./book.js";

export const createBook = (req, res) => {
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = req.body;

  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal menambahkan buku. Mohon isi nama buku",
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: "fail",
      message:
        "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
    });
  }

  const id = nanoid(16);
  const insertedAt = new Date().toISOString();
  const updatedAt = new Date().toISOString();

  const finished = pageCount === readPage ? true : false;

  const createData = {
    id: id,
    name: name,
    year: year,
    author: author,
    summary: summary,
    publisher: publisher,
    pageCount: pageCount,
    readPage: readPage,
    finished: finished,
    reading: reading,
    insertedAt: insertedAt,
    updatedAt: updatedAt,
  };

  books.push(createData);

  const isSuccess = books.filter((book) => book.id === id).length > 0;

  if (isSuccess) {
    return res.status(201).json({
      status: "success",
      message: "Buku berhasil ditambahkan",
      data: {
        bookId: id,
      },
    });
  } else {
    return res.status(500).json({
      status: "fail",
      message: "Buku gagal ditambahkan",
      data: books,
    });
  }
};

export const getAllBooks = (req, res) => {
  const { name, reading, finished } = req.query;

  let booksQuery = books;

  if (name) {
    booksQuery = booksQuery.filter((book) =>
      book.name.toLowerCase().includes(name.toLowerCase()),
    );
  }

  if (reading === "1") {
    booksQuery = booksQuery.filter((book) => book.reading === true);
  } else if (reading === "0") {
    booksQuery = booksQuery.filter((book) => book.reading === false);
  }

  if (finished === "1") {
    booksQuery = booksQuery.filter((book) => book.finished === true);
  } else if (finished === "0") {
    booksQuery = booksQuery.filter((book) => book.finished === false);
  }

  const filteredBooks = booksQuery.map((book) => {
    const filteredBook = {
      id: book.id,
      name: book.name,
      publisher: book.publisher,
    };

    return filteredBook;
  });

  res.status(200).json({
    status: "success",
    data: {
      books: filteredBooks,
    },
  });
};

export const getBookById = (req, res) => {
  const { id } = req.params;

  const bookData = books.find((book) => book.id === id);

  if (!bookData) {
    return res.status(404).json({
      status: "fail",
      message: "Buku tidak ditemukan",
    });
  }

  return res.status(200).json({
    status: "success",
    data: {
      book: bookData,
    },
  });
};

export const updateBook = (req, res) => {
  const { id } = req.params;
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = req.body;

  const bookId = books.findIndex((book) => book.id === id);

  if (bookId < 0) {
    return res.status(404).json({
      status: "fail",
      message: "Gagal memperbarui buku. Id tidak ditemukan",
    });
  }

  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal memperbarui buku. Mohon isi nama buku",
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: "fail",
      message:
        "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
    });
  }

  books[bookId] = {
    ...books[bookId],
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  };

  return res.status(200).json({
    status: "success",
    message: "Buku berhasil diperbarui",
  });
};

export const deleteBook = (req, res) => {
  const { id } = req.params;

  const book = books.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "Buku gagal dihapus. Id tidak ditemukan",
    });
  }

  books.splice(id, 1);

  const isDeleted = books.find((book) => book.id === id);

  if (!isDeleted) {
    return res.status(200).json({
      status: "success",
      message: "Buku berhasil dihapus",
    });
  }

  return res.status(500).json({
    status: "fail",
    message: "Buku gagal dihapus. Server error",
  });
};
