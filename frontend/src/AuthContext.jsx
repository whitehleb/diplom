import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from "jwt-decode";
import api from './api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [authTokens, setAuthTokens] = useState(() => localStorage.getItem('authTokens') ? JSON.parse(localStorage.getItem('authTokens')) : null);
    const [user, setUser] = useState(() => localStorage.getItem('authTokens') ? jwtDecode(localStorage.getItem('authTokens')) : null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = async () => {
        try {
            const res = await api.get('users/me/');
            setProfile(res.data);
        } catch (e) {
            console.error("Failed to fetch profile");
        }
    };

    const loginUser = async (username, password) => {
        try {
            const response = await api.post('auth/token/', { username, password });
            if (response.status === 200) {
                setAuthTokens(response.data);
                setUser(jwtDecode(response.data.access));
                localStorage.setItem('authTokens', JSON.stringify(response.data));
                return { success: true };
            }
        } catch (error) {
            return { success: false, error: 'Неверный логин или пароль' };
        }
    };

    const registerUser = async (userData) => {
        try {
            const response = await api.post('auth/register/', userData);
            if (response.status === 201) {
                return await loginUser(userData.username, userData.password);
            }
        } catch (error) {
            let msg = 'Ошибка регистрации';
            if (error.response && error.response.data) {
                msg = Object.values(error.response.data).map(i => i[0]).join(', ');
            }
            return { success: false, error: msg };
        }
    };

    const logoutUser = () => {
        setAuthTokens(null);
        setUser(null);
        setProfile(null);
        localStorage.removeItem('authTokens');
    };

    const toggleFavorite = async (coworkingId) => {
        if (!profile) return false;
        
        const isFav = profile.favorites.includes(coworkingId);
        const newFavs = isFav 
            ? profile.favorites.filter(id => id !== coworkingId) 
            : [...profile.favorites, coworkingId];
            
        try {
            await api.patch('users/me/', { favorites: newFavs });
            // Re-fetch profile to get updated favorites_detail
            await fetchProfile();
            return true;
        } catch (e) {
            console.error("Failed to toggle favorite");
            return false;
        }
    };

    useEffect(() => {
        if (authTokens) {
            fetchProfile().finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [authTokens]);

    const contextData = {
        user,
        profile,
        authTokens,
        loginUser,
        registerUser,
        logoutUser,
        toggleFavorite,
    };

    return (
        <AuthContext.Provider value={contextData}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
