const { Book } = require('../models');

const bookController = {
  // GET: Lihat semua buku (Public)
  getAll: async (req, res) => {
    const books = await Book.findAll();
    res.json(books);
  },

create: async (req, res) => {
  try {
    const { title, author, stock } = req.body;

    // Validasi Manual Sederhana
    if (!title || !author) {
      return res.status(400).json({ 
        message: "Gagal: Judul dan Penulis wajib diisi!" 
      });
    }

    if (stock < 0) {
       return res.status(400).json({ message: "Gagal: Stok tidak boleh kurang dari 0" });
    }

    const newBook = await Book.create({ title, author, stock });
    res.status(201).json({ message: "Buku berhasil ditambah", data: newBook });

  } catch (err) {
    // Menangkap error dari validasi model
    res.status(400).json({ 
      message: "Validasi Gagal", 
      errors: err.errors ? err.errors.map(e => e.message) : err.message 
    });
  }
},

  // POST: Tambah buku (Admin)
  create: async (req, res) => {
    try {
      const { title, author, stock } = req.body;
      const newBook = await Book.create({ title, author, stock });
      res.status(201).json({ message: "Buku berhasil ditambah", data: newBook });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // PUT: Update buku (Admin)
  update: async (req, res) => {
    try {
      const book = await Book.findByPk(req.params.id);
      if (!book) return res.status(404).json({ message: "Buku tidak ditemukan" });
      await book.update(req.body);
      res.json({ message: "Buku berhasil diupdate", data: book });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // DELETE: Hapus buku (Admin)
  delete: async (req, res) => {
    try {
      const deleted = await Book.destroy({ where: { id: req.params.id } });
      if (!deleted) return res.status(404).json({ message: "Buku tidak ditemukan" });
      res.json({ message: "Buku berhasil dihapus" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = bookController;