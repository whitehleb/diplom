import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import api from './api';
import { motion } from 'framer-motion';

const STATUS_MAP = {
    'PENDING': { label: 'Ожидает оплаты', bg: 'bg-yellow-100', text: 'text-yellow-700' },
    'CONFIRMED': { label: 'Подтверждено', bg: 'bg-green-100', text: 'text-green-700' },
    'CANCELLED': { label: 'Отменено', bg: 'bg-red-100', text: 'text-red-700' },
};

export default function CabinetPage() {
    const { user, profile, logoutUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('bookings');
    
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Controlled settings form state
    const [settingsForm, setSettingsForm] = useState({
        first_name: '',
        last_name: '',
        phone_number: '',
    });
    const [settingsMsg, setSettingsMsg] = useState({ type: '', text: '' });
    const [settingsSaving, setSettingsSaving] = useState(false);

    // Initialize form when profile loads
    useEffect(() => {
        if (profile) {
            setSettingsForm({
                first_name: profile.first_name || '',
                last_name: profile.last_name || '',
                phone_number: profile.phone_number || '',
            });
        }
    }, [profile]);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        
        const fetchData = async () => {
            try {
                const bookRes = await api.get('bookings/');
                setBookings(bookRes.data);
            } catch (err) {
                console.error("Ошибка загрузки данных кабинета", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user, navigate]);

    const handleSettingsChange = (e) => {
        setSettingsForm({ ...settingsForm, [e.target.name]: e.target.value });
    };

    const handleSettingsSave = async () => {
        setSettingsSaving(true);
        setSettingsMsg({ type: '', text: '' });
        try {
            await api.patch('users/me/', settingsForm);
            setSettingsMsg({ type: 'success', text: 'Настройки успешно сохранены!' });
        } catch (err) {
            const detail = err.response?.data;
            const msg = detail ? Object.values(detail).flat().join(', ') : 'Ошибка сохранения';
            setSettingsMsg({ type: 'error', text: msg });
        } finally {
            setSettingsSaving(false);
        }
    };

    if (!user) return null;

    if (loading) return <div className="text-center mt-20 text-gray-500">Загрузка кабинета...</div>;

    const favoriteCoworkings = profile?.favorites_detail || [];

    return (
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-1/4">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
                    <div className="flex flex-col items-center mb-6">
                        <div className="w-24 h-24 bg-gradient-to-tr from-brand-500 to-purple-500 rounded-full flex items-center justify-center text-3xl text-white font-bold mb-4 shadow-md">
                            {profile?.first_name ? profile.first_name[0] : (user?.username?.[0]?.toUpperCase() || 'U')}
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">{profile?.first_name} {profile?.last_name}</h2>
                        <p className="text-gray-500 text-sm">@{profile?.username}</p>
                    </div>

                    {/* Дополнительная фишка: Программа лояльности */}
                    <div className="bg-brand-50 p-4 rounded-2xl mb-6">
                        <div className="text-xs text-brand-600 font-bold uppercase tracking-wider mb-1">Статус резидента</div>
                        <div className="flex items-center justify-between">
                            <span className="font-bold text-gray-900">
                                {bookings.length < 3 ? 'Bronze 🥉' : (bookings.length < 6 ? 'Silver 🥈' : (bookings.length < 10 ? 'Gold 🥇' : 'Platinum 💎'))}
                            </span>
                            <span className="text-sm font-medium text-brand-600">{bookings.length * 100} баллов</span>
                        </div>
                        <div className="text-[10px] text-gray-400 mt-1 mb-2">
                           {bookings.length < 3 ? 'Ещё ' + (3 - bookings.length) + ' брони для Silver' : (bookings.length < 6 ? 'Ещё ' + (6 - bookings.length) + ' брони для Gold' : (bookings.length < 10 ? 'Ещё ' + (10 - bookings.length) + ' брони для Platinum' : 'Максимальный статус!'))}
                        </div>
                        <div className="w-full bg-brand-200 h-2 rounded-full overflow-hidden">
                            <div className="bg-brand-600 h-full transition-all duration-1000" style={{ width: `${Math.min((bookings.length / (bookings.length < 3 ? 3 : (bookings.length < 6 ? 6 : 10))) * 100, 100)}%` }}></div>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        <button onClick={() => setActiveTab('bookings')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'bookings' ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'}`}>💼 Мои бронирования</button>
                        <button onClick={() => setActiveTab('favorites')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'favorites' ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'}`}>❤️ Избранное</button>
                        <button onClick={() => setActiveTab('payments')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'payments' ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'}`}>💳 Способы оплаты</button>
                        <button onClick={() => setActiveTab('settings')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'settings' ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'}`}>⚙️ Настройки</button>
                        <button onClick={logoutUser} className="w-full text-left px-4 py-3 rounded-xl font-medium text-red-500 hover:bg-red-50 transition mt-4">Выйти из аккаунта</button>
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="w-full md:w-3/4">
                <motion.div 
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {activeTab === 'bookings' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">История бронирований</h2>
                            {bookings.length === 0 ? (
                                <div className="bg-white p-10 rounded-3xl shadow-sm text-center border border-gray-100">
                                    <div className="text-5xl mb-4">🪑</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">У вас пока нет бронирований</h3>
                                    <p className="text-gray-500 mb-6">Самое время найти идеальное место для работы.</p>
                                    <button onClick={() => navigate('/')} className="bg-brand-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-brand-700 transition">Перейти в каталог</button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {bookings.map(book => (
                                        <div key={book.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                                            <div className="flex items-center gap-6">
                                                <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm">
                                                    <img src={book.coworking_detail?.image_url} alt="Coworking" className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-lg text-gray-900">{book.coworking_detail?.name}</h3>
                                                    <p className="text-gray-500 text-sm">{book.coworking_detail?.address}</p>
                                                    <div className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                                                        {book.tariff_detail?.name}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${(STATUS_MAP[book.status] || STATUS_MAP['PENDING']).bg} ${(STATUS_MAP[book.status] || STATUS_MAP['PENDING']).text}`}>
                                                    {(STATUS_MAP[book.status] || STATUS_MAP['PENDING']).label}
                                                </span>
                                                <p className="font-bold text-xl text-gray-900">{book.total_price} ₽</p>
                                                <p className="text-xs text-gray-400 mt-2">{new Date(book.created_at).toLocaleDateString('ru-RU')}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'favorites' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Избранные коворкинги</h2>
                            {favoriteCoworkings.length === 0 ? (
                                <div className="bg-white p-10 rounded-3xl shadow-sm text-center border border-gray-100">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Список пуст</h3>
                                    <p className="text-gray-500">Добавляйте коворкинги в избранное, чтобы не потерять.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {favoriteCoworkings.map(cw => (
                                        <div key={cw.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition" onClick={() => navigate(`/coworking/${cw.id}`)}>
                                            <div className="h-40 bg-gray-200">
                                                <img src={cw.image_url} className="w-full h-full object-cover" alt="co" />
                                            </div>
                                            <div className="p-5">
                                                <h3 className="font-bold text-lg">{cw.name}</h3>
                                                <p className="text-gray-500 text-sm mt-1 truncate">{cw.address}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'payments' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Способы оплаты</h2>
                            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 text-white w-full max-w-md shadow-xl relative overflow-hidden mb-8">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
                                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full -ml-8 -mb-8"></div>
                                
                                <div className="flex justify-between items-center mb-10 relative z-10">
                                    <svg className="w-16 h-8" viewBox="0 0 32 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="10" cy="5" r="5" fill="#EB001B" fillOpacity="0.8"/>
                                        <circle cx="22" cy="5" r="5" fill="#F79E1B" fillOpacity="0.8"/>
                                    </svg>
                                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm shadow-sm">Основная</span>
                                </div>
                                
                                <div className="mb-6 z-10 relative">
                                    <p className="text-gray-400 text-sm mb-1">Номер карты</p>
                                    <p className="text-xl font-mono tracking-widest text-[#f8f9fa]">**** **** **** 4242</p>
                                </div>
                                
                                <div className="flex justify-between z-10 relative">
                                    <div>
                                        <p className="text-gray-400 text-xs mb-1">Держатель</p>
                                        <p className="font-semibold uppercase tracking-wider text-sm">{profile?.first_name ? `${profile.first_name} ${profile.last_name || ''}` : 'VISA CARD'}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs mb-1">Действует до</p>
                                        <p className="font-semibold tracking-wider text-sm">12/28</p>
                                    </div>
                                </div>
                            </div>
                            
                            <button className="flex items-center justify-center w-full max-w-md py-4 border-2 border-dashed border-gray-300 rounded-3xl text-gray-500 font-medium hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50 transition group cursor-pointer">
                                <svg className="w-5 h-5 mr-2 text-gray-400 group-hover:text-brand-500 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Привязать новую карту
                            </button>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Настройки профиля</h2>
                            {settingsMsg.text && (
                                <div className={`p-4 rounded-xl mb-6 text-sm font-medium ${settingsMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-500'}`}>
                                    {settingsMsg.text}
                                </div>
                            )}
                            <form className="space-y-4 max-w-lg" onSubmit={(e) => { e.preventDefault(); handleSettingsSave(); }}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" disabled value={profile?.email || ''} className="w-full border px-4 py-3 rounded-xl bg-gray-50 text-gray-500" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
                                        <input type="text" name="first_name" value={settingsForm.first_name} onChange={handleSettingsChange} className="w-full border px-4 py-3 rounded-xl focus:ring-brand-500 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Фамилия</label>
                                        <input type="text" name="last_name" value={settingsForm.last_name} onChange={handleSettingsChange} className="w-full border px-4 py-3 rounded-xl focus:ring-brand-500 focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Номер телефона</label>
                                    <input type="text" name="phone_number" value={settingsForm.phone_number} onChange={handleSettingsChange} className="w-full border px-4 py-3 rounded-xl focus:ring-brand-500 focus:outline-none" />
                                </div>
                                <button 
                                    type="submit" 
                                    disabled={settingsSaving}
                                    className={`font-bold px-6 py-3 rounded-xl transition mt-4 ${settingsSaving ? 'bg-brand-400 text-white cursor-not-allowed' : 'bg-brand-600 text-white hover:bg-brand-700'}`}
                                >
                                    {settingsSaving ? 'Сохранение...' : 'Сохранить изменения'}
                                </button>
                            </form>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
