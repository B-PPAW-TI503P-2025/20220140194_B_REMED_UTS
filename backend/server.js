const express = require('express');
const app = express();
const apiRoutes = require('./routes/api'); // Ambil rute dari folder routes
const cors = require('cors');

app.use(cors()); // Instal dulu dengan 'npm install cors'
app.use(express.json()); // Wajib untuk membaca body JSON

// Gunakan prefix /api untuk semua rute
app.use('/api', apiRoutes);

app.listen(3000, () => console.log('🚀 Server ON!'));