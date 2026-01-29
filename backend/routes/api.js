// routes/api.js
const express = require('express');
const router = express.Router();
const checkRole = require('../middleware/auth');
const bookController = require('../controllers/bookController');
const borrowController = require('../controllers/borrowController');


router.get('/admin/summary', checkRole('admin'), borrowController.getSummary);

// Public
router.get('/books', bookController.getAll);

// Admin Mode
router.post('/books', checkRole('admin'), bookController.create);
router.put('/books/:id', checkRole('admin'), bookController.update);
router.delete('/books/:id', checkRole('admin'), bookController.delete);

// User Mode
router.post('/borrow', checkRole('user'), borrowController.borrow);

module.exports = router;