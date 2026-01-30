import React, { useState } from 'react';
import axios from 'axios';

const AdminBookManager = ({ books, fetchData }) => {
  const [bookForm, setBookForm] = useState({ title: '', author: '', stock: 0 });
  const [editingId, setEditingId] = useState(null);

  const handleSubmitBook = async (e) => {
    e.preventDefault();
    try {
      // LOGIKA DINAMIS: Cek apakah sedang mode Edit (PUT) atau Tambah (POST)
      if (editingId) {
        // Mode Update
        await axios.put(`http://localhost:3000/api/books/${editingId}`, bookForm, {
          headers: { 'x-user-role': 'admin' }
        });
        alert("Buku berhasil diperbarui!");
      } else {
        // Mode Tambah Baru
        await axios.post('http://localhost:3000/api/books', bookForm, {
          headers: { 'x-user-role': 'admin' }
        });
        alert("Buku baru berhasil ditambahkan!");
      }

      // Reset Form & State
      setBookForm({ title: '', author: '', stock: 0 });
      setEditingId(null);
      
      // Refresh data di dashboard
      if (typeof fetchData === 'function') {
        fetchData();
      }
    } catch (err) {
      console.error(err);
      alert("Gagal memproses data buku. Pastikan role admin sesuai.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus buku ini?")) {
      try {
        await axios.delete(`http://localhost:3000/api/books/${id}`, {
          headers: { 'x-user-role': 'admin' }
        });
        fetchData();
      } catch (err) {
        alert("Gagal menghapus buku.");
      }
    }
  };

  return (
    <div className="mt-10 space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-indigo-900 mb-4">
          {editingId ? '📝 Edit Buku' : '➕ Tambah Buku Baru'}
        </h3>
        <form onSubmit={handleSubmitBook} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input 
            type="text" placeholder="Judul" 
            className="p-3 bg-slate-50 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" 
            value={bookForm.title} 
            onChange={(e) => setBookForm({...bookForm, title: e.target.value})} 
            required 
          />
          <input 
            type="text" placeholder="Penulis" 
            className="p-3 bg-slate-50 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" 
            value={bookForm.author} 
            onChange={(e) => setBookForm({...bookForm, author: e.target.value})} 
            required 
          />
          <div className="flex gap-2">
            <input 
              type="number" placeholder="Stok" 
              className="w-20 p-3 bg-slate-50 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" 
              value={bookForm.stock} 
              onChange={(e) => setBookForm({...bookForm, stock: e.target.value})} 
              required 
            />
            <button type="submit" className="flex-grow bg-indigo-600 text-white rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-indigo-700 transition-colors">
              {editingId ? 'Update' : 'Simpan'}
            </button>
            {/* Tombol Batal Edit */}
            {editingId && (
              <button 
                type="button" 
                onClick={() => {setEditingId(null); setBookForm({title:'', author:'', stock:0});}}
                className="bg-slate-200 text-slate-600 px-3 rounded-xl font-bold text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400">
            <tr>
              <th className="p-4">Buku</th>
              <th className="p-4 text-center">Stok</th>
              <th className="p-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {books && books.length > 0 ? (
              books.map(book => (
                <tr key={book.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-sm text-slate-800">{book.title}</p>
                    <p className="text-xs text-slate-400 font-medium">{book.author}</p>
                  </td>
                  <td className="p-4 text-center font-bold text-indigo-600">{book.stock}</td>
                  <td className="p-4 text-right space-x-2">
                    <button 
                      onClick={() => {
                        setEditingId(book.id); 
                        setBookForm({title: book.title, author: book.author, stock: book.stock});
                      }} 
                      className="text-blue-500 text-xs font-black uppercase hover:underline"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(book.id)} 
                      className="text-red-500 text-xs font-black uppercase hover:underline"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="p-10 text-center text-slate-400 italic text-sm">
                  Belum ada data buku tersedia.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBookManager;