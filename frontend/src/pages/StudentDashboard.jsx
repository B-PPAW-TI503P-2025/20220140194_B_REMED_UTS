import React, { useState } from 'react';

const StudentDashboard = ({ books, onBorrow, onLogout }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState(null); // Untuk Modal Pinjam
  const [detailBook, setDetailBook] = useState(null);     // Untuk Modal Detail

  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen w-screen bg-slate-50 flex flex-col m-0 p-0 overflow-x-hidden relative">
      <nav className="w-full bg-indigo-900 text-white p-4 px-12 flex justify-between items-center sticky top-0 z-40 shadow-md">
        <h1 className="text-xl font-black uppercase tracking-tighter">LOKA GHANA • MURID</h1>
        <button onClick={onLogout} className="bg-red-500/20 px-4 py-2 rounded-lg text-xs font-bold hover:bg-red-500 transition-all">KELUAR</button>
      </nav>

      <main className="flex-grow w-full px-6 md:px-12 py-8">
        <h2 className="text-2xl font-black text-indigo-900 uppercase tracking-tighter mb-8">📚 Koleksi Buku</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredBooks.map(book => (
            <div key={book.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 hover:shadow-xl transition-all flex flex-col group">
              {/* Klik Gambar/Icon untuk Lihat Detail */}
              <div 
                onClick={() => setDetailBook(book)}
                className="h-40 bg-slate-50 rounded-2xl mb-4 flex items-center justify-center text-5xl cursor-pointer hover:bg-indigo-50 transition-colors"
              >
                📘
              </div>
              
              <h4 className="font-bold text-slate-800 uppercase truncate cursor-pointer" onClick={() => setDetailBook(book)}>
                {book.title}
              </h4>
              <p className="text-slate-400 text-[10px] font-black mb-4 uppercase">{book.author}</p>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => setDetailBook(book)}
                  className="flex-1 bg-slate-100 text-slate-600 text-[10px] font-black py-3 rounded-xl uppercase hover:bg-slate-200 transition-all"
                >
                  Detail
                </button>
                <button 
                  onClick={() => setSelectedBook(book)}
                  disabled={book.stock <= 0}
                  className={`flex-[2] text-[10px] font-black py-3 rounded-xl uppercase tracking-widest transition-all ${book.stock > 0 ? 'bg-indigo-600 text-white shadow-lg hover:bg-indigo-700' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                >
                  {book.stock > 0 ? 'Pinjam' : 'Habis'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- MODAL DETAIL BUKU --- */}
      {detailBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-md" onClick={() => setDetailBook(null)}></div>
          
          <div className="relative bg-white w-full max-w-lg p-8 rounded-[3rem] shadow-2xl animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setDetailBook(null)}
              className="absolute top-6 right-6 text-slate-300 hover:text-slate-600 transition-colors text-2xl"
            >
              ✕
            </button>

            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/2 h-64 bg-slate-50 rounded-[2rem] flex items-center justify-center text-7xl shadow-inner italic text-indigo-200">
                Book
              </div>
              
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <span className="bg-indigo-100 text-indigo-600 text-[9px] font-black px-3 py-1 rounded-full uppercase w-fit mb-3">
                  Informasi Buku
                </span>
                <h3 className="text-2xl font-black text-indigo-900 leading-tight mb-2 uppercase">{detailBook.title}</h3>
                <p className="text-slate-500 font-bold text-xs uppercase mb-6 tracking-widest">Karya: {detailBook.author}</p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-green-50 text-green-600 rounded-lg text-xs font-bold">✓</span>
                    <p className="text-xs text-slate-600 font-medium">Tersedia <span className="font-black">{detailBook.stock}</span> Eksemplar</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">ℹ</span>
                    <p className="text-xs text-slate-600 font-medium italic">Kategori: Edukasi & Referensi</p>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setDetailBook(null);
                    setSelectedBook(detailBook);
                  }}
                  disabled={detailBook.stock <= 0}
                  className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-indigo-700 transition-all uppercase text-xs tracking-widest"
                >
                  Lanjut Pinjam
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL KONFIRMASI PINJAM (Tetap Ada) --- */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-indigo-900/40 backdrop-blur-sm" onClick={() => setSelectedBook(null)}></div>
          <div className="relative bg-white w-full max-w-sm p-8 rounded-[2.5rem] shadow-2xl text-center">
             <h3 className="text-xl font-black text-indigo-900 mb-6 uppercase">Konfirmasi</h3>
             <p className="text-sm text-slate-500 mb-8">Pinjam buku <b>{selectedBook.title}</b>?</p>
             <button onClick={() => { onBorrow(selectedBook.id); setSelectedBook(null); }} className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl mb-3">YA, PINJAM</button>
             <button onClick={() => setSelectedBook(null)} className="w-full font-bold text-slate-400">BATAL</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;