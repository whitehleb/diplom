import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import api from './api';

export default function CoworkingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, profile, toggleFavorite } = useContext(AuthContext);
  const [coworking, setCoworking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTariff, setSelectedTariff] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle, processing, success

  const isFavorite = profile?.favorites?.includes(parseInt(id)) || profile?.favorites?.includes(id);

  const handleFavoriteClick = async () => {
    if (!user) {
        alert("Для добавления в избранное необходимо войти в систему.");
        navigate('/login');
        return;
    }
    await toggleFavorite(coworking.id);
  };

  useEffect(() => {
    api.get(`coworkings/${id}/`)
      .then(res => {
        setCoworking(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleBook = (tariff) => {
    if (!user) {
        alert("Пожалуйста, войдите в систему, чтобы забронировать место!");
        navigate('/login');
        return;
    }
    setSelectedTariff(tariff);
    setIsPaymentModalOpen(true);
  };

  const processPayment = () => {
    setPaymentStatus('processing');
    setTimeout(async () => {
      try {
        await api.post('bookings/', {
            coworking: coworking.id,
            tariff: selectedTariff.id,
            start_time: new Date().toISOString(),
            end_time: new Date(new Date().getTime() + 24*60*60*1000).toISOString()
        });
        setPaymentStatus('success');
      } catch (e) {
        alert("Ошибка бронирования! Вы авторизованы?");
        setPaymentStatus('idle');
      }
    }, 2000);
  };

  if (loading) return <div className="text-center py-20">Загрузка коворкинга...</div>;
  if (!coworking) return <div className="text-center py-20 text-red-500">Коворкинг не найден</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      {/* Coworking Header with Image */}
      <div className="h-64 md:h-96 w-full relative bg-gray-200">
        {coworking.image_url && <img src={coworking.image_url} alt={coworking.name} className="w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
          <div className="p-8 text-white w-full">
            <div className="mb-2 uppercase text-sm font-bold tracking-wider text-indigo-400">Екатеринбург</div>
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">{coworking.name}</h1>
                    <p className="text-lg text-gray-200 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    {coworking.address}
                    </p>
                </div>
                <button 
                    onClick={handleFavoriteClick}
                    className="p-4 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full transition cursor-pointer"
                >
                    <svg className={`w-8 h-8 ${isFavorite ? 'text-red-500 fill-current' : 'text-white'}`} fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main info */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">О пространстве</h2>
          <p className="text-gray-600 leading-relaxed mb-8">{coworking.description}</p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">Доступные тарифы</h2>
          <div className="space-y-4">
            {coworking.tariffs.map(tariff => (
              <div key={tariff.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border border-gray-100 rounded-xl hover:shadow-md transition bg-gray-50/50">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{tariff.name}</h3>
                  <p className="text-sm text-gray-500">{tariff.space_type_display} • {tariff.period_display}</p>
                </div>
                <div className="mt-4 sm:mt-0 flex items-center space-x-6">
                  <div className="text-right">
                    <span className="text-2xl font-black text-indigo-600">{tariff.price}₽</span>
                  </div>
                  <button 
                    onClick={() => handleBook(tariff)}
                    className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-indigo-600 transition font-medium"
                  >
                    Забронировать
                  </button>
                </div>
              </div>
            ))}
            {coworking.tariffs.length === 0 && <p className="text-gray-500">Нет доступных тарифов.</p>}
          </div>
        </div>

        {/* Sidebar Info (Amenities mock) */}
        <div>
          <div className="bg-indigo-50 p-6 rounded-xl">
            <h3 className="font-bold text-gray-900 mb-4">Удобства коворкинга</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-center"><span className="text-indigo-500 mr-2">✓</span> Быстрый Wi-Fi (от 100 Мбит/с)</li>
              <li className="flex items-center"><span className="text-indigo-500 mr-2">✓</span> Круглосуточный доступ 24/7</li>
              <li className="flex items-center"><span className="text-indigo-500 mr-2">✓</span> Зона кухни и free coffee</li>
              <li className="flex items-center"><span className="text-indigo-500 mr-2">✓</span> Принтер и сканер</li>
              <li className="flex items-center"><span className="text-indigo-500 mr-2">✓</span> Удобные эргономичные кресла</li>
              <li className="flex items-center"><span className="text-indigo-500 mr-2">✓</span> Оборудованные переговорки</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {isPaymentModalOpen && selectedTariff && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
            >
              <div className="bg-gray-100 px-6 py-4 border-b flex justify-between items-center">
                <h3 className="font-bold text-gray-900">Бронирование места</h3>
                <button onClick={() => setIsPaymentModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>

              {paymentStatus === 'success' ? (
                <div className="p-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Оплата прошла успешно!</h2>
                  <p className="text-gray-500 mb-6">Ваше место ({selectedTariff.name}) забронировано. Детали отправлены на email.</p>
                  <button onClick={() => setIsPaymentModalOpen(false)} className="w-full py-3 bg-gray-900 text-white rounded-xl font-medium">Закрыть</button>
                </div>
              ) : (
                <div className="p-6">
                  <div className="mb-6 bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                    <p className="text-sm text-gray-500 mb-1">Коворкинг</p>
                    <p className="font-semibold text-gray-900 mb-3">{coworking.name}</p>
                    <div className="flex justify-between items-center border-t border-indigo-200 pt-3">
                      <span className="text-gray-700">{selectedTariff.name}</span>
                      <span className="font-bold text-indigo-700">{selectedTariff.price}₽</span>
                    </div>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); processPayment(); }}>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Номер карты</label>
                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full border-gray-300 border px-4 py-2 rounded-lg font-mono focus:ring-indigo-500 focus:border-indigo-500" required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Срок (ММ/ГГ)</label>
                          <input type="text" placeholder="12/25" className="w-full border-gray-300 border px-4 py-2 rounded-lg font-mono focus:ring-indigo-500 focus:border-indigo-500" required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">CVC/CVV</label>
                          <input type="password" placeholder="•••" maxLength="3" className="w-full border-gray-300 border px-4 py-2 rounded-lg font-mono focus:ring-indigo-500 focus:border-indigo-500" required />
                        </div>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={paymentStatus === 'processing'}
                      className={`w-full mt-6 py-4 rounded-xl font-bold text-white transition flex items-center justify-center ${paymentStatus === 'processing' ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                    >
                      {paymentStatus === 'processing' ? (
                        <>
                           <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                           Обработка платежа...
                        </>
                      ) : (
                        `Оплатить ${selectedTariff.price}₽`
                      )}
                    </button>
                  </form>
                  <p className="text-center text-xs text-gray-400 mt-4">Safe and secure payment mock processing</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
