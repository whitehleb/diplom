import React, { useContext, useState } from 'react';
import { AuthContext } from './AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function LoginPage() {
    const { loginUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await loginUser(username, password);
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
            className="max-w-md mx-auto mt-20 bg-white p-8 border border-gray-100 rounded-3xl shadow-sm"
        >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Вход в систему</h2>
            {errorMsg && (
                <div className="bg-red-50 text-red-500 p-4 rounded-xl mb-6 text-sm font-medium">
                    {errorMsg}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Имя пользователя (Логин)</label>
                    <input 
                        type="text" 
                        required
                        className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        value={username} onChange={e => setUsername(e.target.value)} 
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
                    <input 
                        type="password" 
                        required
                        className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        value={password} onChange={e => setPassword(e.target.value)} 
                    />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition">
                    Войти
                </button>
            </form>
            <p className="mt-6 text-center text-gray-500">
                Нет аккаунта? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Зарегистрироваться</Link>
            </p>
        </motion.div>
    );
}
