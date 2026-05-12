import React, { useEffect, useState, useContext, Component } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import api from './api';
import FloorPlan from './FloorPlan';

class FloorPlanErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <div className="text-gray-400 text-center py-4 text-sm">Не удалось загрузить схему зала</div>;
    return this.props.children;
  }
}

export default function CoworkingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, profile, toggleFavorite } = useContext(AuthContext);
  const [coworking, setCoworking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTariff, setSelectedTariff] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState('seat');
  const [paymentStatus, setPaymentStatus] = useState('idle');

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
      .then(res => { setCoworking(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [id]);

  const handleBook = () => {
    setSelectedTariff(null);
    setSelectedSeat(null);
    setSelectedType(null);
    setBookingStep('seat');
    setPaymentStatus('idle');
    setIsPaymentModalOpen(true);
  };

  const processPayment = () => {
    if (!user) {
      alert("Пожалуйста, войдите в систему!");
      setIsPaymentModalOpen(false);
      navigate('/login');
      return;
    }
    setPaymentStatus('processing');
    const now = new Date();
    let end = new Date(now);
    if (selectedTariff) {
      const p = selectedTariff.period;
      if (p === 'HOURLY') end.setHours(end.getHours() + 1);
      else if (p === 'DAILY') end.setDate(end.getDate() + 1);
      else if (p === 'WEEKLY') end.setDate(end.getDate() + 7);
      else if (p === 'MONTHLY') end.setMonth(end.getMonth() + 1);
      else end.setDate(end.getDate() + 1);
    }
    setTimeout(async () => {
      try {
        await api.post('bookings/', {
            coworking: coworking.id,
            tariff: selectedTariff.id,
            start_time: now.toISOString(),
            end_time: end.toISOString()
        });
        setPaymentStatus('success');
      } catch (e) {
        console.error('Booking error:', e?.response?.data || e);
        alert("Ошибка бронирования! " + (e?.response?.data ? JSON.stringify(e.response.data) : "Вы авторизованы?"));
        setPaymentStatus('idle');
      }
    }, 2000);
  };

  if (loading) return <div className="text-center py-20">Загрузка коворкинга...</div>;
  if (!coworking) return <div className="text-center py-20 text-red-500">Коворкинг не найден</div>;

  return (
    <>
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100"
    >
      {/* Header */}
      <div className="w-full relative bg-gray-900 overflow-hidden rounded-t-2xl">
        <div className={`grid gap-1 ${coworking.image_url_2 ? 'grid-cols-2 md:grid-cols-3 md:grid-rows-2 h-[400px] md:h-[500px]' : 'grid-cols-1 h-64 md:h-96'}`}>
          {coworking.image_url && (
            <div className={`relative ${coworking.image_url_2 ? 'col-span-2 row-span-2' : ''}`}>
               <img src={coworking.image_url} alt={coworking.name} className="w-full h-full object-cover opacity-80" />
            </div>
          )}
          {coworking.image_url_2 && (
            <div className="relative hidden md:block">
               <img src={coworking.image_url_2} alt={`${coworking.name} 2`} className="w-full h-full object-cover opacity-80" />
            </div>
          )}
          {coworking.image_url_3 && (
            <div className="relative hidden md:block">
               <img src={coworking.image_url_3} alt={`${coworking.name} 3`} className="w-full h-full object-cover opacity-80" />
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end">
          <div className="p-8 text-white w-full">
            <div className="mb-2 uppercase text-sm font-bold tracking-wider text-brand-400">Екатеринбург</div>
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-2 drop-shadow-md">{coworking.name}</h1>
                    <p className="text-lg text-gray-200 flex items-center drop-shadow-md">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    {coworking.address}
                    </p>
                </div>
                <button 
                    onClick={handleFavoriteClick}
                    className="p-4 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full transition cursor-pointer z-10"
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
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">О пространстве</h2>
          <p className="text-gray-600 leading-relaxed mb-8">{coworking.description}</p>

          {/* Floor Plan */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
              Схема зала
            </h2>
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <FloorPlanErrorBoundary>
                <FloorPlan coworkingId={parseInt(id)} />
              </FloorPlanErrorBoundary>
            </div>
          </div>

          {/* Tariffs */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">Доступные тарифы</h2>
          <div className="space-y-4">
            {coworking.tariffs.map(tariff => (
              <div key={tariff.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border border-gray-100 rounded-xl hover:shadow-md transition bg-gray-50/50">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{tariff.name}</h3>
                  <p className="text-sm text-gray-500">{tariff.space_type_display} • {tariff.period_display}</p>
                </div>
                <div className="mt-4 sm:mt-0">
                  <span className="text-2xl font-black text-brand-600">{tariff.price}₽</span>
                </div>
              </div>
            ))}
            {coworking.tariffs.length === 0 && <p className="text-gray-500">Нет доступных тарифов.</p>}
          </div>

          {/* BOOKING BUTTON */}
          <button 
            type="button"
            id="booking-btn"
            onClick={handleBook}
            className="w-full mt-6 px-6 py-4 bg-brand-600 text-white rounded-xl border-2 border-brand-600 hover:bg-white hover:text-brand-600 transition font-bold text-lg cursor-pointer"
          >
            Забронировать место
          </button>
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-brand-50 p-6 rounded-xl">
            <h3 className="font-bold text-gray-900 mb-4">Удобства коворкинга</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-center"><span className="text-brand-500 mr-2">✓</span> Быстрый Wi-Fi (от 100 Мбит/с)</li>
              <li className="flex items-center"><span className="text-brand-500 mr-2">✓</span> Круглосуточный доступ 24/7</li>
              <li className="flex items-center"><span className="text-brand-500 mr-2">✓</span> Зона кухни и free coffee</li>
              <li className="flex items-center"><span className="text-brand-500 mr-2">✓</span> Принтер и сканер</li>
              <li className="flex items-center"><span className="text-brand-500 mr-2">✓</span> Удобные эргономичные кресла</li>
              <li className="flex items-center"><span className="text-brand-500 mr-2">✓</span> Оборудованные переговорки</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>

    {/* MODAL — outside motion.div, no overflow-hidden issues */}
    <AnimatePresence>
      {isPaymentModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl w-full max-w-xl shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Step indicator */}
            <div className="bg-gray-100 px-6 py-4 border-b sticky top-0 z-10">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-gray-900">Бронирование</h3>
                <button type="button" onClick={() => setIsPaymentModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
              </div>
              {paymentStatus !== 'success' && (
                <div className="flex items-center gap-1 text-xs">
                  <span className={`px-2 py-0.5 rounded-full ${bookingStep === 'seat' ? 'bg-brand-600 text-white' : 'bg-brand-100 text-brand-700'}`}>1. Место</span>
                  <span className="text-gray-300">→</span>
                  <span className={`px-2 py-0.5 rounded-full ${bookingStep === 'tariff' ? 'bg-brand-600 text-white' : bookingStep === 'payment' ? 'bg-brand-100 text-brand-700' : 'bg-gray-200 text-gray-400'}`}>2. Тариф</span>
                  <span className="text-gray-300">→</span>
                  <span className={`px-2 py-0.5 rounded-full ${bookingStep === 'payment' ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-400'}`}>3. Оплата</span>
                </div>
              )}
            </div>

            {/* SUCCESS */}
            {paymentStatus === 'success' ? (
              <div className="p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Оплата прошла успешно!</h2>
                <p className="text-gray-500 mb-2">{selectedType === 'meeting_room' ? 'Переговорная' : `Место ${selectedSeat}`} забронировано.</p>
                <p className="text-gray-500 mb-6">Тариф: {selectedTariff?.name}.</p>
                <button type="button" onClick={() => setIsPaymentModalOpen(false)} className="w-full py-3 bg-gray-900 text-white rounded-xl font-medium">Закрыть</button>
              </div>

            /* STEP 1: SEAT */
            ) : bookingStep === 'seat' ? (
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-3">Выберите рабочее место или переговорную:</p>
                <div className="border border-gray-200 rounded-xl p-3 bg-gray-50">
                  <FloorPlanErrorBoundary>
                    <FloorPlan 
                      coworkingId={parseInt(id)} 
                      interactive={true} 
                      selectedSeat={selectedSeat}
                      selectedType={selectedType}
                      onSelectSeat={(seatId, type) => { setSelectedSeat(seatId); setSelectedType(type); }}
                      compact={true}
                    />
                  </FloorPlanErrorBoundary>
                </div>

                {selectedSeat && (
                  <div className="mt-4 p-3 bg-brand-50 rounded-xl flex items-center justify-between">
                    <span className="text-sm text-gray-700">
                      {selectedType === 'meeting_room' ? 'Переговорная' : `Место ${selectedSeat}`}
                      <span className="text-gray-400 ml-1">({selectedType === 'meeting_room' ? '🗣️' : '💻'})</span>
                    </span>
                    <button type="button" onClick={() => { setSelectedSeat(null); setSelectedType(null); }} className="text-xs text-gray-400 hover:text-red-500">✕</button>
                  </div>
                )}

                <button 
                  type="button"
                  onClick={() => setBookingStep('tariff')}
                  disabled={!selectedSeat}
                  className={`w-full mt-5 py-4 rounded-xl font-bold transition ${selectedSeat ? 'bg-brand-600 text-white hover:bg-brand-700 cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                >
                  {selectedSeat ? 'Далее → Выбрать тариф' : 'Выберите место на схеме'}
                </button>
              </div>

            /* STEP 2: TARIFF */
            ) : bookingStep === 'tariff' ? (
              <div className="p-6">
                <button type="button" onClick={() => setBookingStep('seat')} className="text-sm text-brand-600 hover:underline mb-4 inline-block">← Изменить место</button>

                <div className="mb-4 p-3 bg-brand-50 rounded-xl border border-brand-100">
                  <span className="text-sm text-gray-700 font-medium">
                    {selectedType === 'meeting_room' ? '🗣️ Переговорная' : `💻 Место ${selectedSeat}`}
                  </span>
                </div>

                <p className="text-sm text-gray-500 mb-3">Выберите тариф:</p>
                <div className="space-y-2">
                  {coworking.tariffs
                    .filter(t => {
                      if (selectedType === 'meeting_room') return t.space_type === 'MEETING_ROOM';
                      return t.space_type === 'DESK' || t.space_type === 'OFFICE';
                    })
                    .map(tariff => (
                      <button
                        key={tariff.id}
                        type="button"
                        onClick={() => { setSelectedTariff(tariff); setBookingStep('payment'); }}
                        className="w-full text-left p-4 rounded-xl border-2 transition hover:shadow-md border-gray-200 bg-white hover:border-brand-400"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-bold text-gray-900">{tariff.name}</p>
                            <p className="text-xs text-gray-500">{tariff.period_display}</p>
                          </div>
                          <span className="text-xl font-black text-brand-600">{tariff.price}₽</span>
                        </div>
                      </button>
                    ))}
                  {coworking.tariffs.filter(t => selectedType === 'meeting_room' ? t.space_type === 'MEETING_ROOM' : (t.space_type === 'DESK' || t.space_type === 'OFFICE')).length === 0 && (
                    <p className="text-gray-400 text-sm text-center py-4">Нет тарифов для этого типа места</p>
                  )}
                </div>
              </div>

            /* STEP 3: PAYMENT */
            ) : (
              <div className="p-6">
                <div className="mb-6 bg-brand-50 p-4 rounded-xl border border-brand-100">
                  <p className="text-sm text-gray-500 mb-1">Коворкинг</p>
                  <p className="font-semibold text-gray-900 mb-3">{coworking.name}</p>
                  <div className="flex justify-between items-center border-t border-brand-200 pt-3">
                    <div>
                      <span className="text-gray-700">{selectedTariff?.name}</span>
                      <span className="text-gray-400 text-sm ml-2">• {selectedType === 'meeting_room' ? 'Переговорная' : `Место ${selectedSeat}`}</span>
                    </div>
                    <span className="font-bold text-brand-700">{selectedTariff?.price}₽</span>
                  </div>
                </div>

                <button type="button" onClick={() => setBookingStep('tariff')} className="text-sm text-brand-600 hover:underline mb-4 inline-block">← Изменить тариф</button>

                <form onSubmit={(e) => { e.preventDefault(); processPayment(); }}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Номер карты</label>
                      <input type="text" placeholder="0000 0000 0000 0000" className="w-full border-gray-300 border px-4 py-2 rounded-lg font-mono" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Срок (ММ/ГГ)</label>
                        <input type="text" placeholder="12/25" className="w-full border-gray-300 border px-4 py-2 rounded-lg font-mono" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVC/CVV</label>
                        <input type="password" placeholder="•••" maxLength="3" className="w-full border-gray-300 border px-4 py-2 rounded-lg font-mono" required />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={paymentStatus === 'processing'}
                    className={`w-full mt-6 py-4 rounded-xl font-bold text-white transition flex items-center justify-center ${paymentStatus === 'processing' ? 'bg-brand-400' : 'bg-brand-600 hover:bg-brand-700'}`}
                  >
                    {paymentStatus === 'processing' ? (
                      <>
                         <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                         Обработка платежа...
                      </>
                    ) : (
                      `Оплатить ${selectedTariff?.price}₽`
                    )}
                  </button>
                </form>
                <p className="text-center text-xs text-gray-400 mt-4">Безопасная обработка платежа</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </>
  );
}
