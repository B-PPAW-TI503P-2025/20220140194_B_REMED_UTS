const { Book } = require('../models');

const bookController = {
  // --- FUNGSI 1: Lihat semua buku (Public/Murid/Admin) ---
  getAll: async (req, res) => {
    try {
      const books = await Book.findAll({
        order: [['createdAt', 'DESC']] // Buku terbaru muncul di atas
      });
      res.json(books);
    } catch (err) {
      res.status(500).json({ message: "Gagal mengambil data buku", error: err.message });
    }
  },

  // --- FUNGSI 2: Lihat detail satu buku (Murid/Admin) ---
  // Ini fungsi yang dipanggil saat murid klik tombol "Detail"
  getDetail: async (req, res) => {
    try {
      const { id } = req.params;
      const book = await Book.findByPk(id);
      
      if (!book) {
        return res.status(404).json({ message: "Buku tidak ditemukan!" });
      }
      
      res.json(book);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // --- FUNGSI 3: Tambah buku baru (Admin) ---
  create: async (req, res) => {
    try {
      const { title, author, stock } = req.body;

      // Validasi Manual
      if (!title || !author) {
        return res.status(400).json({ message: "Judul dan Penulis wajib diisi!" });
      }

      const newBook = await Book.create({ 
        title, 
        author, 
        stock: stock || 0 
      });

      res.status(201).json({ 
        message: "Buku berhasil ditambahkan ke perpustakaan", 
        data: newBook 
      });
    } catch (err) {
      res.status(400).json({ 
        message: "Gagal menambah buku", 
        error: err.message 
      });
    }
  },

  // --- FUNGSI 4: Update data buku (Admin) ---
  update: async (req, res) => {
    try {
      const { id } = req.params;
      const book = await Book.findByPk(id);

      if (!book) return res.status(404).json({ message: "Buku tidak ditemukan" });

      await book.update(req.body);
      res.json({ message: "Data buku berhasil diperbarui", data: book });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // --- FUNGSI 5: Hapus buku (Admin) ---
  delete: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await Book.destroy({ where: { id } });

      if (!deleted) return res.status(404).json({ message: "Buku tidak ditemukan" });

      res.json({ message: "Buku telah dihapus dari sistem" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = bookController;