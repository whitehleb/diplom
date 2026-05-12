import React, { useEffect, useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import api from './api';
import CoworkingPage from './CoworkingPage';
import MapPage from './MapPage';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import CabinetPage from './CabinetPage';
import AboutPage from './AboutPage';
import { AuthProvider, AuthContext } from './AuthContext';
import { motion } from 'framer-motion';

const getMinPrice = (cw) => {
  if (!cw.tariffs) return null;
  const daily = cw.tariffs.filter(t => t.period === 'DAILY');
  if (daily.length > 0) return Math.min(...daily.map(t => parseFloat(t.price)));
  if (cw.tariffs.length > 0) return parseFloat(cw.tariffs[0].price);
  return null;
};

function CardCarousel({ coworking, isFavorite, handleFavoriteClick }) {
  const [idx, setIdx] = useState(0);
  const images = [coworking.image_url, coworking.image_url_2, coworking.image_url_3].filter(Boolean);

  const next = (e) => { e.preventDefault(); e.stopPropagation(); setIdx(i => (i + 1) % images.length); };
  const prev = (e) => { e.preventDefault(); e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length); };

  return (
    <div className="h-48 bg-gray-200 relative group">
      {images.length > 0 ? (
        <img src={images[idx]} alt={coworking.name} className="w-full h-full object-cover transition-opacity duration-300" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-400">Нет фото</div>
      )}
      {images.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 opacity-0 group-hover:opacity-100 transition shadow-sm z-10 hover:bg-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={next} className="absolute right-12 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 opacity-0 group-hover:opacity-100 transition shadow-sm z-10 hover:bg-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, i) => (
              <span key={i} className={`w-1.5 h-1.5 rounded-full transition ${i === idx ? 'bg-white scale-125' : 'bg-white/50'}`} />
            ))}
          </div>
        </>
      )}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-800 shadow-sm">
        Екатеринбург
      </div>
      <button 
        onClick={handleFavoriteClick}
        className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition shadow-sm z-10"
      >
        <svg className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : ''}`} fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
      </button>
    </div>
  );
}

function CoworkingCard({ coworking }) {
  const { user, profile, toggleFavorite } = useContext(AuthContext);
  const minPriceVal = getMinPrice(coworking);
  const minPrice = minPriceVal !== null ? minPriceVal : 'По запросу';
    
  const isFavorite = profile?.favorites?.includes(coworking.id);

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
        alert("Для добавления в избранное необходимо войти в систему.");
        return;
    }
    await toggleFavorite(coworking.id);
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border-2 border-brand-600/30 overflow-hidden flex flex-col"
    >
      <CardCarousel coworking={coworking} isFavorite={isFavorite} handleFavoriteClick={handleFavoriteClick} />
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{coworking.name}</h3>
        <p className="text-sm text-gray-500 mb-4 flex items-center">
          <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          {coworking.address}
        </p>
        
        <p className="text-gray-600 text-sm mb-6 line-clamp-2">
          {coworking.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold">Цена от</p>
            <p className="text-lg font-bold text-brand-600">{minPrice}{minPrice !== 'По запросу' ? '₽ / день' : ''}</p>
          </div>
          <Link to={`/coworking/${coworking.id}`} className="px-4 py-2 bg-brand-50 text-brand-600 font-medium rounded-lg hover:bg-brand-100 transition">
            Подробнее
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function Home() {
  const [coworkings, setCoworkings] = useState([]);
  const [loading, setLoading] = useState(true);

  // States for search, sort and filter
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [sortOrder, setSortOrder] = useState(null); // null -> 'asc' -> 'desc'
  const [filterActive, setFilterActive] = useState(false); // <= 1000 rub filter

  useEffect(() => {
    api.get('coworkings/')
      .then(res => {
        setCoworkings(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка загрузки", err);
        setLoading(false);
      });
  }, []);

  // 1. Search logic
  const searchResults = coworkings.filter(cw => 
    cw.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    cw.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 2. Filter logic
  let displayedCoworkings = [...searchResults];
  if (filterActive) {
    displayedCoworkings = displayedCoworkings.filter(cw => {
      const price = getMinPrice(cw);
      return price !== null && price <= 1000;
    });
  }

  // 3. Sort logic
  if (sortOrder === 'asc') {
    displayedCoworkings.sort((a, b) => (getMinPrice(a) || 999999) - (getMinPrice(b) || 999999));
  } else if (sortOrder === 'desc') {
    displayedCoworkings.sort((a, b) => (getMinPrice(b) || 0) - (getMinPrice(a) || 0));
  }

  const handleSortToggle = () => {
    if (sortOrder === null) setSortOrder('asc');
    else if (sortOrder === 'asc') setSortOrder('desc');
    else setSortOrder(null);
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-brand-600 rounded-3xl p-10 mb-12 text-center text-white shadow-lg relative overflow-visible z-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80')] opacity-20 bg-cover bg-center rounded-3xl"></div>
        <div className="relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Аренда коворкинга в Екатеринбурге
          </motion.h1>
          <p className="text-lg md:text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
            Найди идеальное рабочее место, переговорку или мини-офис без комиссии от собственников.
          </p>
          
          <div className="max-w-2xl mx-auto relative">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowSearchDropdown(e.target.value.length > 0);
                  }}
                  onFocus={() => setShowSearchDropdown(searchTerm.length > 0)}
                  onBlur={() => setTimeout(() => setShowSearchDropdown(false), 200)}
                  placeholder="Поиск по названию или улице..." 
                  className="w-full px-5 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-400 shadow-sm"
                />
                
                {/* Search Dropdown */}
                {showSearchDropdown && (
                  <div className="absolute top-16 left-0 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden text-left z-50 max-h-80 overflow-y-auto">
                    {searchResults.length > 0 ? (
                      <ul>
                        {searchResults.map(cw => (
                          <li key={cw.id}>
                            <Link 
                              to={`/coworking/${cw.id}`} 
                              className="block px-5 py-3 hover:bg-gray-50 border-b border-gray-50 transition"
                            >
                              <div className="font-bold text-gray-900">{cw.name}</div>
                              <div className="text-sm text-gray-500">{cw.address}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="px-5 py-6 text-gray-500 text-center">Ничего не найдено</div>
                    )}
                  </div>
                )}
              </div>
              <button 
                onClick={() => {
                  const catalogSection = document.getElementById('catalog');
                  if(catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-white text-brand-600 rounded-xl font-bold hover:bg-brand-50 transition shadow-md"
              >
                Найти
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog */}
      <div id="catalog" className="relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {searchTerm ? `Результаты поиска` : `Все коворкинги`} <span className="text-gray-400 text-lg ml-2">({displayedCoworkings.length})</span>
          </h2>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setFilterActive(!filterActive)} 
              className={`px-4 py-2 border rounded-lg text-sm font-medium transition ${filterActive ? 'bg-brand-600 border-brand-600 text-white shadow-sm' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              До 1000₽ / день
            </button>
            <button 
              onClick={handleSortToggle} 
              className={`px-4 py-2 border rounded-lg text-sm font-medium transition flex items-center min-w-[140px] justify-center ${sortOrder ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
              {sortOrder === 'asc' ? 'Цена: Дешевле' : (sortOrder === 'desc' ? 'Цена: Дороже' : 'По цене (По ум.)')}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">Загрузка коворкингов...</div>
        ) : (
          displayedCoworkings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedCoworkings.map(c => (
                <CoworkingCard key={c.id} coworking={c} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">По вашему запросу ничего не найдено</h3>
              <p className="text-gray-500">Попробуйте изменить поисковый запрос или сбросить фильтры.</p>
              <div className="mt-6 space-x-4">
                <button onClick={() => setSearchTerm('')} className="text-brand-600 font-medium hover:underline">Очистить поиск</button>
                {filterActive && <button onClick={() => setFilterActive(false)} className="text-brand-600 font-medium hover:underline">Сбросить фильтр цены</button>}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function Layout({ children }) {
  const { user, logoutUser } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-brand-600 tracking-tight flex items-center">
            <svg className="w-8 h-8 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 9h-2V7h-2v5H6v2h2v5h2v-5h2v-2z"></path></svg>
            Коворкинги<span className="text-gray-900">.Екб</span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-600 hover:text-brand-600 font-medium transition">Коворкинги</Link>
            <Link to="/map" className="text-gray-600 hover:text-brand-600 font-medium transition">На карте</Link>
            <Link to="/about" className="text-gray-600 hover:text-brand-600 font-medium transition">О нас</Link>
          </nav>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/cabinet" className="text-brand-600 font-medium transition flex items-center"><svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg> {user.username}</Link>
                <button onClick={logoutUser} className="text-gray-500 hover:text-red-500 font-medium text-sm transition">Выйти</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-brand-600 font-medium transition">Войти</Link>
                <Link to="/register" className="hidden sm:inline-flex px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition font-medium text-sm">
                  Регистрация
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-gray-100 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
          <p>© 2026 Коворкинги.Екб. Дипломная работа.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/coworking/:id" element={<CoworkingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/cabinet" element={<CabinetPage />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
