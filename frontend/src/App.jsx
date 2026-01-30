import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [userId, setUserId] = useState(null); // Tambahkan state userId
  const [books, setBooks] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (isLoggedIn) fetchData();
  }, [isLoggedIn]);

  const fetchData = async () => {
    try {
      const resBooks = await axios.get('http://localhost:3000/api/books');
      const resLogs = await axios.get('http://localhost:3000/api/admin/summary', {
        headers: { 'x-user-role': 'admin' }
      });
      setBooks(resBooks.data || []);
      setLogs(resLogs.data.data || []);
    } catch (err) { 
      console.error("Gagal fetch data:", err); 
    }
  };

  // Tambahkan fungsi onBorrow untuk Murid
  const onBorrow = async (bookId) => {
    if (!navigator.geolocation) {
      return alert("GPS tidak didukung oleh browser ini.");
    }

    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        const res = await axios.post('http://localhost:3000/api/borrow', 
          { bookId, latitude, longitude },
          { headers: { 'x-user-id': userId, 'x-user-role': 'user' } }
        );

        // Notifikasi Konfirmasi Berhasil
        alert("Peminjaman Berhasil! " + res.data.message);
        
        // Update data stok secara real-time
        fetchData(); 
      } catch (err) {
        const msg = err.response?.data?.message || "Gagal meminjam buku.";
        alert(msg);
      }
    });
  };

  const onLoginSuccess = (role, id) => {
    setUserRole(role);
    setUserId(id); // Simpan ID user untuk keperluan pinjam
    setIsLoggedIn(true);
  };

  const onLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setUserId(null);
  };


  
  if (!isLoggedIn) return <LoginPage onLoginSuccess={onLoginSuccess} />;
  
  return userRole === 'admin' ? (
    <AdminDashboard 
      logs={logs} 
      books={books} 
      fetchData={fetchData} 
      onLogout={onLogout} 
    />
  ) : (
    <StudentDashboard 
      books={books} 
      onBorrow={onBorrow} // <--- Kirim fungsi pinjam ke murid
      onLogout={onLogout} 
    />
  );
};

export default App;