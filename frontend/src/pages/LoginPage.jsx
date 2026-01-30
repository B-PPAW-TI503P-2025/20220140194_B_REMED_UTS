import React, { useState } from 'react';
import axios from 'axios';

const LoginPage = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleAction = async (e) => {
    e.preventDefault();
    const endpoint = isRegister ? '/api/register' : '/api/login';
    try {
      const res = await axios.post(`http://localhost:3000${endpoint}`, formData);
      if (!isRegister) {
        // Jika login, kirim data role ke App.jsx
        onLoginSuccess(res.data.role, res.data.userId);
      } else {
        alert("Pendaftaran Murid Berhasil!");
        setIsRegister(false);
      }
    } catch (err) {
      alert("Terjadi kesalahan. Cek kembali akun Anda.");
    }
  };

  return (
    <div className="min-h-screen w-screen bg-[url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570')] bg-cover bg-center flex items-center justify-center p-0 md:p-6 relative">
      <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-sm"></div>
      <div className="relative bg-white/95 p-10 rounded-none md:rounded-3xl shadow-2xl w-full h-full md:h-auto md:max-w-md flex flex-col justify-center z-10 mx-auto text-center">
      <h1 className="text-4xl font-black text-indigo-900 mb-2">Perpustakaan</h1>
        <h1 className="text-4xl font-black text-indigo-900 mb-2">LOKA GHANA</h1>
        <p className="text-indigo-600 mb-8 font-bold text-xs uppercase tracking-widest">
          {isRegister ? 'Pendaftaran Murid' : 'Silahkan Login'}
        </p>
        <form onSubmit={handleAction} className="space-y-4 text-left">
          <input type="text" placeholder="Username" className="w-full p-4 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" onChange={(e) => setFormData({...formData, username: e.target.value})} required />
          <input type="password" placeholder="Password" className="w-full p-4 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
          <button type="submit" className="w-full bg-indigo-600 text-white font-black py-4 rounded-xl shadow-lg transition-transform active:scale-95 uppercase">
            {isRegister ? 'Daftar Akun Murid' : 'Masuk'}
          </button>
        </form>
        <button onClick={() => setIsRegister(!isRegister)} className="mt-6 text-sm font-bold text-indigo-600 hover:underline">
          {isRegister ? 'Sudah punya akun? Login' : 'Belum punya akun murid? Daftar'}
        </button>
      </div>
    </div>
  );
};

export default LoginPage;