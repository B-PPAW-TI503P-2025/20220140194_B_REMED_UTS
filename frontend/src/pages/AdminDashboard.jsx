import React from 'react';
import AdminBookManager from '../components/AdminBookManager';

const AdminDashboard = ({ books, logs, fetchData, onLogout }) => {
  
  // Memformat waktu agar lebih rapi (WIB)
  const formatTime = (dateString) => {
    if (!dateString) return "--:--";
    return new Date(dateString).toLocaleTimeString('id-ID', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen w-screen bg-slate-50 flex flex-col m-0 p-0 overflow-x-hidden">
      {/* --- HEADER / NAVBAR --- */}
      <nav className="w-full bg-indigo-900 text-white p-4 px-12 flex justify-between items-center sticky top-0 z-50 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl text-xl shadow-inner">📚</div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-tighter leading-none">Loka Ghana</h1>
            <p className="text-[10px] font-bold text-indigo-300 tracking-[0.2em] uppercase">Control Center</p>
          </div>
        </div>
        <button 
          onClick={onLogout} 
          className="bg-red-500/10 hover:bg-red-500 border border-red-500/50 px-5 py-2 rounded-xl text-xs font-black transition-all uppercase tracking-widest active:scale-95 shadow-lg"
        >
          Keluar
        </button>
      </nav>

      <main className="flex-grow w-full px-6 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-4 gap-10">
        
        {/* --- KOLOM UTAMA: MANAJEMEN BUKU --- */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-black text-indigo-900 uppercase tracking-tighter">Inventaris</h2>
              <div className="h-1.5 w-20 bg-indigo-600 rounded-full mt-1"></div>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Koleksi Aktif</span>
              <span className="bg-white border border-slate-200 text-indigo-600 text-sm font-black px-5 py-2 rounded-2xl shadow-sm">
                {books.length} Judul Buku
              </span>
            </div>
          </div>
          
          <AdminBookManager books={books} fetchData={fetchData} />
        </div>

        {/* --- SIDEBAR: LIVE ACTIVITY --- */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[3rem] shadow-xl shadow-indigo-900/5 border border-slate-100 h-fit sticky top-28">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-black text-indigo-900 flex items-center gap-3 uppercase tracking-tight">
                <span className="flex h-10 w-10 bg-red-50 text-red-500 rounded-2xl items-center justify-center shadow-sm">📍</span>
                Aktivitas
              </h3>
              <div className="flex flex-col items-end">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-[8px] font-black text-green-500 uppercase mt-1">Live</span>
              </div>
            </div>

            <div className="space-y-5 max-h-[55vh] overflow-y-auto pr-3 custom-scrollbar">
              {logs && logs.length > 0 ? (
                logs.slice(0, 10).map((log, i) => (
                  <div key={i} className="group p-5 bg-slate-50 rounded-[2rem] border border-transparent hover:border-indigo-200 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md">
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        {/* MENAMPILKAN NAMA: BUDI/USER LAINNYA */}
                        <p className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.1em] flex items-center gap-1.5">
                           <span className="opacity-50">👤</span> {log.User?.username || `Siswa #${log.userId}`}
                        </p>
                        <span className="text-[9px] font-black text-slate-300 bg-white px-2 py-1 rounded-lg shadow-sm">
                          {formatTime(log.createdAt)}
                        </span>
                      </div>
                      
                      <p className="text-sm font-bold text-slate-700 leading-tight">
                        Meminjam <span className="text-indigo-900 font-black italic">"{log.Book?.title || 'Buku'}"</span>
                      </p>
                      
                      {/* Tombol Cek Lokasi via Google Maps */}
                      <a 
                        href={`https://www.google.com/maps?q=${log.latitude},${log.longitude}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="mt-2 flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors w-fit group-hover:underline decoration-2"
                      >
                        <span className="text-xs">🗺️</span>
                        <span className="text-[10px] font-bold tracking-tight">Lihat di Peta</span>
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-16">
                  <div className="text-4xl mb-4 opacity-20 grayscale">📭</div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-relaxed">Belum ada<br/>aktivitas hari ini</p>
                </div>
              )}
            </div>

            <button 
              onClick={fetchData} 
              className="w-full mt-10 py-4 text-[11px] font-black text-white bg-indigo-600 rounded-[1.5rem] uppercase tracking-[0.2em] hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-200"
            >
              Segarkan Data
            </button>
          </div>
        </div>

      </main>

      <footer className="w-full bg-white border-t border-slate-100 p-8 text-center mt-auto">
        <p className="text-[9px] text-slate-400 font-black tracking-[0.4em] uppercase">Loka Ghana Perpustakaan Digital © 2026</p>
      </footer>
    </div>
  );
};

export default AdminDashboard;