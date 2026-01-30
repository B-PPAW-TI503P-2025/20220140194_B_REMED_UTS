const express = require('express');
const router = express.Router();
const checkRole = require('../middleware/auth');
const bookController = require('../controllers/bookController');
const borrowController = require('../controllers/borrowController');

// GABUNGKAN DEKLARASI DI SINI (Cukup satu kali)
const { User } = require('../models');

router.get('/books/:id', bookController.getDetail);

// --- PUBLIC ROUTES ---
router.get('/books', bookController.getAll);

// --- AUTH ROUTES (LOGIN & REGISTER) ---
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username, password } });

    if (user) {
      res.json({
        message: "Login Berhasil",
        role: user.role, 
        userId: user.id
      });
    } else {
      res.status(401).json({ message: "Username atau Password salah" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.create({ username, password, role: 'user' });
    res.status(201).json({ message: "Akun berhasil dibuat!", data: user });
  } catch (err) {
    res.status(500).json({ error: "Gagal mendaftar" });
  }
});

// --- ADMIN ROUTES ---
router.get('/admin/summary', checkRole('admin'), borrowController.getSummary);
router.post('/books', checkRole('admin'), bookController.create);
router.put('/books/:id', checkRole('admin'), bookController.update);
router.delete('/books/:id', checkRole('admin'), bookController.delete);

// --- USER ROUTES ---
router.post('/borrow', checkRole('user'), borrowController.borrow);

module.exports = router;