import { useState } from 'react'

function App() {
  // Kullanıcı listemiz
  const [kullanicilar, setKullanicilar] = useState([]);
  
  // Formdaki 4 farklı kutuyu tutacak olan state'imiz
  const [form, setForm] = useState({ ad: '', email: '', telefon: '', sirket: '' });

  // Kutulara yazı yazıldıkça çalışan fonksiyon
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 1. EKLE (Create)
  const ekle = () => {
    if (form.ad.trim() === '') return; // Ad boşsa ekleme yapma
    setKullanicilar([...kullanicilar, { id: Date.now(), ...form }]);
    setForm({ ad: '', email: '', telefon: '', sirket: '' }); // Formu temizle
  };

  // 2. SİL (Delete)
  const sil = (id) => {
    setKullanicilar(kullanicilar.filter(k => k.id !== id));
  };

  // 3. GÜNCELLE (Update)
  const guncelle = (id) => {
    const yeniAd = prompt("Kullanıcının yeni adını girin:");
    if (yeniAd) {
      setKullanicilar(kullanicilar.map(k => k.id === id ? { ...k, ad: yeniAd } : k));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans text-gray-700">
      <div className="max-w-3xl mx-auto space-y-6">

        {/* 1. BAŞLIK KISMI (Mor-Mavi Geçişli) */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-8 rounded-xl shadow-md text-center">
          <h1 className="text-3xl font-bold mb-2 flex justify-center items-center gap-2">
            🚀 Remix CRUD Uygulaması
          </h1>
          <p className="text-sm text-indigo-100">API'den veri çekme, LocalStorage yönetimi ve CRUD işlemleri</p>
        </div>

        {/* 2. İSTATİSTİK KARTLARI (Yan Yana 3 Kutu) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-4xl font-bold text-blue-500 mb-2">{kullanicilar.length}</div>
            <div className="text-gray-400 text-sm font-medium">Toplam Kullanıcı</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-4xl font-bold text-blue-500 mb-2">10</div>
            <div className="text-gray-400 text-sm font-medium">API'den Gelen</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-4xl font-bold text-blue-500 mb-2">{kullanicilar.length}</div>
            <div className="text-gray-400 text-sm font-medium">Lokal Eklenen</div>
          </div>
        </div>

        {/* API YENİLE BUTONU */}
        <div className="text-center">
          <button className="bg-slate-400 text-white px-6 py-2 rounded shadow-sm text-sm hover:bg-slate-500 transition">
            🔄 API'den Yenile (LocalStorage Sıfırla)
          </button>
        </div>

        {/* 3. YENİ KULLANICI EKLEME FORMU */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-indigo-500 mb-6 flex items-center gap-2">
            <span className="text-2xl font-normal">+</span> Yeni Kullanıcı Ekle
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Ad Soyad *</label>
              <input name="ad" value={form.ad} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400" placeholder="Örn: Ahmet Yılmaz" />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Email *</label>
              <input name="email" value={form.email} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400" placeholder="Örn: ahmet@email.com" />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Telefon</label>
              <input name="telefon" value={form.telefon} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400" placeholder="Örn: 0532 123 4567" />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Şirket</label>
              <input name="sirket" value={form.sirket} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400" placeholder="Örn: ABC Teknoloji" />
            </div>

            <button onClick={ekle} className="bg-indigo-500 text-white px-6 py-2.5 rounded-md mt-4 shadow-sm hover:bg-indigo-600 transition font-medium">
              Kullanıcı Ekle
            </button>
          </div>
        </div>

        {/* 4. KULLANICI LİSTESİ (READ) */}
        {kullanicilar.length > 0 && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mt-6">
            <h2 className="text-xl font-bold text-gray-700 mb-4">Eklenen Kullanıcılar</h2>
            <ul>
              {kullanicilar.map(k => (
                <li key={k.id} className="flex justify-between items-center border-b py-4">
                  <div>
                    <p className="font-bold text-gray-800">{k.ad}</p>
                    <p className="text-sm text-gray-500">{k.email} {k.sirket && `- ${k.sirket}`}</p>
                  </div>
                  <div className="space-x-3">
                    <button onClick={() => guncelle(k.id)} className="text-blue-500 text-sm font-medium hover:underline">Düzenle</button>
                    <button onClick={() => sil(k.id)} className="text-red-500 text-sm font-medium hover:underline">Sil</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  )
}

export default App