import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from './api';

export default function AboutPage() {
    const [info, setInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('about/')
            .then(res => {
                setInfo(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Ошибка загрузки данных страницы О нас", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center py-20 text-gray-500">Загрузка информации...</div>;

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto"
        >
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Hero Section */}
                <div className="bg-indigo-600 px-8 py-16 text-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center"></div>
                    <div className="relative z-10">
                        <div className="inline-block bg-indigo-500/50 backdrop-blur-md px-4 py-1.5 rounded-full text-indigo-100 text-sm font-bold uppercase tracking-wider mb-4 border border-indigo-400/50">
                            Booking для коворкингов
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">{info?.title || "О проекте"}</h1>
                        <p className="text-xl text-indigo-100 max-w-2xl mx-auto opacity-90">
                            Ваш надежный компаньон в мире гибких рабочих пространств.
                        </p>
                    </div>
                </div>

                <div className="p-8 md:p-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Наша миссия</h2>
                            <div className="prose prose-indigo prose-lg text-gray-600 leading-relaxed whitespace-pre-wrap">
                                {info?.mission_statement || "Мы стремимся сделать поиск и бронирование коворкингов максимально простым и удобным процессом для каждого специалиста."}
                            </div>
                            
                            <div className="mt-10 grid grid-cols-2 gap-6">
                                <div className="bg-indigo-50 p-5 rounded-2xl">
                                    <div className="text-3xl font-black text-indigo-600 mb-1">50+</div>
                                    <div className="text-sm font-medium text-gray-700">Пространств в системе</div>
                                </div>
                                <div className="bg-green-50 p-5 rounded-2xl">
                                    <div className="text-3xl font-black text-green-600 mb-1">100%</div>
                                    <div className="text-sm font-medium text-gray-700">Фокус на Екатеринбург</div>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-xl"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" 
                                alt="Coworking Team" 
                                className="relative rounded-3xl shadow-lg border-4 border-white"
                            />
                        </div>
                    </div>

                    <hr className="my-12 border-gray-100" />

                    <div className="text-center max-w-3xl mx-auto">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">👨‍💻</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Разработчики</h2>
                        <div className="bg-gray-50 border border-gray-100 p-8 rounded-3xl text-gray-700 text-lg whitespace-pre-wrap">
                            {info?.developer_info || "Разработано в рамках дипломного проекта."}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
