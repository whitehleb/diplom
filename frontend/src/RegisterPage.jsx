import React, { useContext, useState } from 'react';
import { AuthContext } from './AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function RegisterPage() {
    const { registerUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        password_confirm: '',
        first_name: '',
        last_name: ''
    });
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = e => setFormData({...formData, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.password_confirm) {
            setErrorMsg('Пароли не совпадают');
            return;
        }
        const res = await registerUser(formData);
        if (res.success) {
            navigate('/cabinet');
        } else {
            setErrorMsg(res.error);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto mt-10 bg-white p-8 border border-gray-100 rounded-3xl shadow-sm"
        >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Создание аккаунта</h2>
            {errorMsg && (
                <div className="bg-red-50 text-red-500 p-4 rounded-xl mb-6 text-sm font-medium">
                    {errorMsg}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
                        <input type="text" name="first_name" className="w-full border px-4 py-3 rounded-xl focus:ring-indigo-500" onChange={handleChange} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Фамилия</label>
                        <input type="text" name="last_name" className="w-full border px-4 py-3 rounded-xl focus:ring-indigo-500" onChange={handleChange} required />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Логин (Username)</label>
                    <input type="text" name="username" className="w-full border px-4 py-3 rounded-xl focus:ring-indigo-500" onChange={handleChange} required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" name="email" className="w-full border px-4 py-3 rounded-xl focus:ring-indigo-500" onChange={handleChange} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
                        <input type="password" name="password" className="w-full border px-4 py-3 rounded-xl focus:ring-indigo-500" onChange={handleChange} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Повторите пароль</label>
                        <input type="password" name="password_confirm" className="w-full border px-4 py-3 rounded-xl focus:ring-indigo-500" onChange={handleChange} required />
                    </div>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition mt-4">
                    Зарегистрироваться
                </button>
            </form>
            <p className="mt-6 text-center text-gray-500">
                Уже есть аккаунт? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Войти</Link>
            </p>
        </motion.div>
    );
}
